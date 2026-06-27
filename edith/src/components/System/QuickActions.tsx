import {
    Code2,
    Folder,
    Terminal,
    MonitorCog
} from "lucide-react";

import {
    openCMD,
    openExplorer,
    openPowerShell,
    openVSCode,
} from "../../api/system";

export default function QuickActions() {

    return (

        <div className="grid grid-cols-2 gap-4">

            <ActionButton
                title="VS Code"
                icon={<Code2 size={22} />}
                action={openVSCode}
            />

            <ActionButton
                title="Explorer"
                icon={<Folder size={22} />}
                action={openExplorer}
            />

            <ActionButton
                title="CMD"
                icon={<Terminal size={22} />}
                action={openCMD}
            />

            <ActionButton
                title="PowerShell"
                icon={<MonitorCog size={22} />}
                action={openPowerShell}
            />

        </div>

    );

}

function ActionButton({

    title,

    icon,

    action,

}: any) {

    return (

        <button

            onClick={action}

            className="rounded-xl bg-zinc-800 p-5 hover:bg-blue-600 transition"

        >

            <div className="flex flex-col items-center gap-3">

                {icon}

                <span>

                    {title}

                </span>

            </div>

        </button>

    );

}