import { Request, Response } from "express";
import { specialityService } from "./speciality.service";


const createSpeciality =  async(req:Request,res:Response)=>{
   try{

     const payload =req.body;
    const result =await specialityService.createSpeciality(payload)
    res.status(201).json({
        success:true,
        message:"Speciality created successfully",
        data:result
    })

   }catch(error:any){
    console.log(error.message),
    res.status(500).json({


        success:false,
        message:"failed to create speciality",
        error:error.message
    })
    
}

const getAllSpecialities= async (req:Request,res:Response)=>{

}












export const specialityController ={
    createSpeciality
}