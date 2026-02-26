import { NextFunction, Request, Response, Router } from "express"
import { UserController } from "./user.controller"
import z from "zod"
import { Gender } from "../../../generated/prisma/enums"
import { ZodSchema } from "zod/v3"
import { validateRequest } from "../../middleware/validateRequest"
import { createDoctorSchemaZod } from "./user.validation"










const router=Router()








router.post("/create-doctor",
//   (req:Request,res:Response,next:NextFunction)=>{
  
//   const parsedResult=createDoctorSchemaZod.safeParse(req.body);
//   if(!parsedResult.success){
//     next(parsedResult.error)
//   }
//   //sanitizing the data
//   req.body=parsedResult.data;

//   next()







// },
validateRequest(createDoctorSchemaZod),
UserController.createDoctor)
// router.post("/create-admin",UserController.createDoctor)
// router.post("/create-superadmin",UserController.createDoctor)



export const UserRoutes=router