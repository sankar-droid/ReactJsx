import { http } from "./auth/http";
export async function getGames() {
    const games = await http.get("/Games");
    return games.data;
}

export async function PostGame(creategame) {
    const req = await http.post("/Games", creategame);
    return req.data;
}