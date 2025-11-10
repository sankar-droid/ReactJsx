import { http } from "./http";

export async function getToken(req) {
    const res = await http.post("Token", req);
    return res.data;
}