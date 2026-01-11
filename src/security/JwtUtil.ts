import jwt, {JwtPayload} from "jsonwebtoken";

export default class JwtUtil {
    
    static getJWT(username: string, role: string): string {
        return jwt.sign({role}, process.env.JWT_SECRET, {
            subject: username
        });
    }

    static veryfyToken(token: string): JwtPayload{
        return jwt.verify(token, process.env.JWT_SECRET) as JwtPayload
    }
}