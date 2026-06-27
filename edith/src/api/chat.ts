const API = "http://127.0.0.1:8000";

export async function sendMessage(
    sessionId: number | null,
    message: string
) {

    const response = await fetch(

        `${API}/chat`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

            },

            body: JSON.stringify({

                session_id: sessionId,

                message,

            }),

        }

    );

    if (!response.ok)

        throw new Error("Failed to send message.");

    return await response.json();

}

export async function getConversation(
    sessionId: number
) {

    const response = await fetch(

        `${API}/chat/${sessionId}`

    );

    if (!response.ok)

        throw new Error("Failed to load conversation.");

    return await response.json();

}