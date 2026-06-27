import threading

from .file_index import file_indexer


class IndexService:

    def __init__(self):

        self.running = False

    def start(self):

        if self.running:
            return

        self.running = True

        thread = threading.Thread(

            target=self.worker,

            daemon=True,

        )

        thread.start()

    def worker(self):

        print("Starting file indexing...")

        total = file_indexer.build()

        print(f"Indexed {total} new files.")

        self.running = False


index_service = IndexService()