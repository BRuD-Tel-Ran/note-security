import { Request, Response, NextFunction } from "express";
import JwtUtil from "../../security/JwtUtil";

const BEARER = "Bearer"
const AUTHORIZATION = "Autorization"
export function authenticate(req: Request & {user: string, role: string}, res: Response, next: NextFunction) {
    const authHeater = req.header(AUTHORIZATION)
    if (authHeater.startsWith(BEARER)) {
        const token = authHeater.substring(BEARER.length)
        try {
            const payload = JwtUtil.veryfyToken(token)
            req.user = payload.sub
            req.role = payload.role
        } catch(error) {
            return res.status(401).json(error.name.includes("xpir") ? {"error":" Token Expiration"} :
            {"error":" Corrapted Token"})
        }

    }
    next()
}

export function autorization (roles: string[]) {

}