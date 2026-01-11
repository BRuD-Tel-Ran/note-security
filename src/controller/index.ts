import "dotenv/config";
import JwtUtil from "../security/JwtUtil.ts";
import { JwtPayload } from "jsonwebtoken";

const token = JwtUtil.getJWT("superUser", "USER")
console.log(token)

const payload: JwtPayload = JwtUtil.veryfyToken(token)
console.log(payload)

token
