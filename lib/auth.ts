import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDb } from "./db";
const COOKIE = "auth_token";
function secret() { const value=process.env.JWT_SECRET; if(!value) throw new Error("JWT_SECRET is not configured"); return value; }
export function signToken(userId:string) { return jwt.sign({sub:userId},secret(),{expiresIn:"7d"}); }
export async function currentUser() {
 const token=cookies().get(COOKIE)?.value; if(!token) return null;
 try { const payload=jwt.verify(token,secret()) as jwt.JwtPayload; if(!payload.sub || !ObjectId.isValid(payload.sub)) return null;
 const db=await getDb(); return await db.collection("users").findOne({_id:new ObjectId(payload.sub)},{projection:{password:0}});
 } catch { return null; }
}
export const authCookie=(token:string)=>({name:COOKIE,value:token,httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax" as const,path:"/",maxAge:60*60*24*7});
