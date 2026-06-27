import { useEffect, useRef } from "react";

import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import TypingIndicator from "./TypingIndicator";

import { useChatStore } from "../../stores/chatStore";

import {
    sendMessage,
    getConversation,
} from "../../api/chat";

export default function ChatWindow() {

    const {

        sessionId,

        messages,

        addMessage,

        setMessages,

        loading,

        setLoading,

        setSessionId,

    } = useChatStore();

    const bottomRef = useRef<HTMLDivElement>(null);

    async function handleSend(text: string) {

        addMessage({
            role: "user",
            content: text,
        });

        setLoading(true);

        try {

            const data = await sendMessage(
                sessionId,
                text
            );

            setSessionId(data.session_id);

            addMessage({
                role: "assistant",
                content: data.response,
            });

        } catch (error) {

            console.error(error);

            addMessage({
                role: "assistant",
                content: "Unable to connect to EDITH backend.",
            });

        } finally {

            setLoading(false);

        }

    }

    async function loadChat(session: number) {

        try {

            setLoading(true);

            const history = await getConversation(
                session
            );

            setMessages(history);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        if (sessionId !== null) {

            loadChat(sessionId);

        }

    }, [sessionId]);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({

            behavior: "smooth",

        });

    }, [messages, loading]);

    return (

        <div className="flex flex-col flex-1 bg-zinc-950">

            <div className="flex-1 overflow-y-auto px-8 py-8 space-y-6">

                {

                    messages.length === 0 && (

                        <div className="h-full flex flex-col items-center justify-center">

                            <h1 className="text-6xl font-bold text-blue-400">

                                EDITH

                            </h1>

                            <p className="mt-5 text-xl text-zinc-400">

                                Good Evening, Priyan 👋

                            </p>

                            <p className="mt-2 text-zinc-500">

                                What would you like to accomplish today?

                            </p>

                        </div>

                    )

                }

                {

                    messages.map((message, index) => (

                        <MessageBubble

                            key={index}

                            role={message.role}

                            content={message.content}

                        />

                    ))

                }

                {

                    loading && (

                        <TypingIndicator />

                    )

                }

                <div ref={bottomRef} />

            </div>

            <MessageInput

                onSend={handleSend}

            />

        </div>

    );

}