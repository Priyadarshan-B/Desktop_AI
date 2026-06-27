import Sidebar from "../components/Sidebar/Sidebar";
import Header from "../components/Header/Header";
import ChatWindow from "../components/Chat/ChatWindow";

export default function MainLayout() {

    return (

        <div className="flex h-screen bg-zinc-950 text-white">

            <Sidebar />

            <div className="flex flex-col flex-1">

                <Header />

                <ChatWindow />

            </div>

        </div>

    );

}