export default function TypingIndicator() {

    return (

        <div className="flex items-center gap-2">

            <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"></div>

            <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce delay-100"></div>

            <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce delay-200"></div>

            <span className="text-zinc-400 ml-2">

                EDITH is thinking...

            </span>

        </div>

    );

}