import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { AuthService } from "./auth.service";

import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";
import { tokenUtils } from "../../utils/token";
import { cookieUtils } from "../../utils/cookie";
import { access } from "node:fs";


const registerPatient=catchAsync(
    async (req:Request,res:Response)=>{
        const payload=req.body;
        console.log(payload)
        const result=await AuthService.registerPatient(payload);

          const {accessToken,refreshToken,token,...rest}=result


        cookieUtils.setAccessTokenCookie(res,accessToken as string);
        cookieUtils.setRefreshTokenCookie(res,refreshToken as string);
        cookieUtils.setBetterAuthSessionCookie(res,token as string)
   
        sendResponse(res,{
            httpStatusCode:status.OK,
            success:true,
            message:"patient registered succesfully ",
            data:result
        })

    }

)

const loginUser= catchAsync(
    async (req:Request,res:Response)=>{
        const payload =req.body;
        const result =await AuthService.loginUser(payload);

        const {accessToken,refreshToken,token,...rest}=result


        cookieUtils.setAccessTokenCookie(res,accessToken as string);
        cookieUtils.setRefreshTokenCookie(res,refreshToken as string);
        cookieUtils.setBetterAuthSessionCookie(res,token)
        sendResponse(res,{
            httpStatusCode:status.OK,
            success:true,
            message:"user logged in successfully ",
            data:{
                token,
                accessToken,
                refreshToken,
                    ...rest
            }
        })
    }
)


export const AuthController={
    registerPatient,
    loginUser
}