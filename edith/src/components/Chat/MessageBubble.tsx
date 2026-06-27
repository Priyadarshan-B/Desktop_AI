import ReactMarkdown from "react-markdown";

interface Props {
    role: "user" | "assistant";
    content: string;
}

export default function MessageBubble({
    role,
    content,
}: Props) {

    const isUser = role === "user";

    return (
        <div
            className={`flex ${
                isUser ? "justify-end" : "justify-start"
            }`}
        >
            <div
                className={`max-w-[75%] rounded-2xl px-5 py-4 shadow-lg

                ${
                    isUser
                        ? "bg-blue-600 text-white"
                        : "bg-zinc-800 text-zinc-100"
                }`}
            >
                <ReactMarkdown>

                    {content}

                </ReactMarkdown>
            </div>
        </div>
    );
}