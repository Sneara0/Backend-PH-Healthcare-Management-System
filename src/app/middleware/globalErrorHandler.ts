import { NextFunction, Request, Response } from "express";
import { envVars } from "../../config/env";
import { statusCodes } from "better-auth";
import status from "http-status";
import z from "zod/v3";
import { error } from "node:console";
import { TErrorResponse, TErrorSources } from "../interfaces/error.interfaces";
import { handleZodError } from "../errorHelpers/handleZodError";
import AppError from "../errorHelpers/AppError";
import { deleteFileFromCloudinary } from "../../config/cloudinary.config";








export const globalErrorHandler= async(err:any,req:Request,res:Response,next:NextFunction)=>{
   if(envVars.NODE_ENV ==='development'){
     console.log("Error from Global Error Handler",err);
   }


   if(req.file){
    await deleteFileFromCloudinary(req.file.path)


   }
   if(req.files && Array.isArray(req.files) && req.files.length >0
   ){
    const imageUrls= req.files.map ((file:any)=> file.path);
    await Promise.all(imageUrls.map((url:string)=> deleteFileFromCloudinary(url)))

   }

  
let errorSources: TErrorSources[]=[];
   let statusCode:number=status.INTERNAL_SERVER_ERROR;
   let message:string='Internal server Error';
   let  stack:string|undefined=undefined;


   /* [
      {
        expected: 'string',
        code: 'invalid_type',
        path: [ 'username' ],
        message: 'Invalid input: expected string'
      },
      {
        expected: 'number',
        code: 'invalid_type',
        path: [ 'xp' ],
        message: 'Invalid input: expected number'
      }
    ] */


    

  //  if(err instanceof z.ZodError){

  //   const simplifiedError=handleZodError(err)
  //   statusCode=simplifiedError.statusCodes as number
  //   message=simplifiedError.message

  //   errorSources=[...simplifiedError.errorSources]

   
  //  }
   


   
    if(err instanceof z.ZodError){
    
     const simplifiedError=handleZodError(err)
      statusCode=simplifiedError.statusCodes as number
    
    stack=err.stack
     errorSources=[...simplifiedError.errorSources]


   } else if(err instanceof AppError){
    statusCode=err.statusCode;
    message=err.message;
    stack=err.stack;


    errorSources=[
      {
        path:"",
        message:err.message
      }
    ]

    
   }
   
   
   
   else if(err instanceof Error){

   statusCode= status.INTERNAL_SERVER_ERROR
   
    message=err.message
    stack=err.stack

    

   
   }

   
   



   const errorResponse:TErrorResponse={
    success: false,
    message:message,
    statusCodes: statusCode,
    errorSources,
    stack:envVars.NODE_ENV ==='development'? stack:undefined,
    error: envVars.NODE_ENV ==='development' ? err:undefined
   }


    res.status(statusCode).json({
        errorResponse

    })

}