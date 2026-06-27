import api from "./axios";

export async function getSessions() {

    const response = await api.get("/sessions");

    return response.data;

}

export async function getMessages(sessionId:number){

    const response = await api.get(

        `/chat/${sessionId}`

    );

    return response.data;

}