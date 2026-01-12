import "dotenv/config";
import JwtUtil from "../security/JwtUtil.ts";
import { JwtPayload } from "jsonwebtoken";

const token = JwtUtil.getJWT("superUser", "USER")
console.log(token)

try {

    const payload: JwtPayload = JwtUtil.veryfyToken(token)
    console.log(payload)

} catch (error){
    console.log(error.message)
}

