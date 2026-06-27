import ReactMarkdown from "react-markdown";

interface Props {

    role: string;

    content: string;
}

export default function Message({
    role,
    content,
}: Props) {

    return (

        <div
            className={
                role === "user"
                    ? "user-message"
                    : "assistant-message"
            }
        >
            <ReactMarkdown>
                {content}
            </ReactMarkdown>

        </div>

    );
}