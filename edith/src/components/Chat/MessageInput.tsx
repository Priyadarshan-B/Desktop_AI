import { Send, Paperclip, Mic } from "lucide-react";
import { useState } from "react";

interface Props {

    onSend: (message: string) => void;

}

export default function MessageInput({

    onSend,

}: Props) {

    const [text, setText] = useState("");

    function send() {

        if (!text.trim()) return;

        onSend(text);

        setText("");

    }

    return (

        <div className="border-t border-zinc-800 bg-zinc-900 p-5">

            <div className="flex items-center gap-3 rounded-xl bg-zinc-800 px-4 py-3">

                <button>

                    <Paperclip size={20} />

                </button>

                <textarea

                    value={text}

                    rows={1}

                    placeholder="Ask EDITH anything..."

                    className="flex-1 bg-transparent outline-none resize-none"

                    onChange={(e) =>
                        setText(e.target.value)
                    }

                    onKeyDown={(e) => {

                        if (

                            e.key === "Enter" &&

                            !e.shiftKey

                        ) {

                            e.preventDefault();

                            send();

                        }

                    }}

                />

                <button>

                    <Mic size={20} />

                </button>

                <button

                    onClick={send}

                    className="rounded-lg bg-blue-600 p-2 hover:bg-blue-500"

                >

                    <Send size={18} />

                </button>

            </div>

        </div>

    );

}