from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="EDITH AI")

from app.database.database import Base, engine
# models
from app.models.chat_session import ChatSession
from app.models.message import Message
# routes
from app.api.routes.chat import router as chat_router
from app.api.routes.session import router as session_router
from app.api.routes.system import router as system_router
from app.api.routes.files import router as files_router
from app.api.routes.voice import router as voice_router
from app.api.routes.status import router as status_router
from app.api.routes.activity import router as activity_router
from app.api.routes.ws import router as ws_router
from app.api.routes.memory import router as memory_router


Base.metadata.create_all(bind=engine)


from app.services.files.index_service import index_service

index_service.start()

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:1420",
        "http://127.0.0.1:1420",
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)

app.include_router(chat_router)
app.include_router(session_router)
app.include_router(system_router)
app.include_router(files_router)
app.include_router(voice_router)
app.include_router(status_router)
app.include_router(activity_router)
app.include_router(ws_router)
app.include_router(memory_router)

@app.get("/")
def home():
    return {
        "status": "EDITH Backend Running"
    }