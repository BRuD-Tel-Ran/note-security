import "dotenv/config";
import JwtUtil from "../security/JwtUtil.ts";
import { JwtPayload } from "jsonwebtoken";

const token = JwtUtil.getJWT("superUser", "USER")
console.log(token)

try {

    const corruptetToken = token.slice(0, 20) + 'g' + token.slice(21)
    const payloadCr: JwtPayload = JwtUtil.veryfyToken(corruptetToken)
    console.log(payloadCr)

} catch (error){
    console.log(error.message)
}

