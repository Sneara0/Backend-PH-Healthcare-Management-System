import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { DoctorService } from "./doctor.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";


const getAllDoctors=catchAsync(async (req: Request, res: Response) => {
    const payload = req.body;
    const result = await DoctorService.getAllDoctors()
    sendResponse(res,{
        httpStatusCode:status.OK,
        success:true,
        message:"Doctor registered  successfully",
        data:result

    })
});

const updateDoctor=catchAsync(
    async (req:Request,res:Response)=>{
        const {id}=req.params;
        const payload=req.body;
        console.log(payload)
        const result=await DoctorService.updateDoctor(id as string,payload);
   
        sendResponse(res,{
            httpStatusCode:status.OK,
            success:true,
            message:"Doctor profile updated successfully ",
            data:result
        })

    })

    const deleteDoctor=catchAsync(
    async (req:Request,res:Response)=>{
        const {id}=req.params;
        
        const result=await DoctorService.deleteDoctor(id as string);
   
        sendResponse(res,{
            httpStatusCode:status.OK,
            success:true,
            message:"Doctor profile deleted successfully ",
            data:result
        })

    })

export const DoctorController={
    getAllDoctors,
    updateDoctor,
    deleteDoctor
}