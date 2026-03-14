import { NextFunction, Request, RequestHandler, Response } from "express";
import { specialityService } from "./speciality.service";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";



const createSpeciality = catchAsync(async (req: Request, res: Response) => {
    const payload = {
        ...req.body,
        icon: req.file?.path, // Assuming you're using multer and the file is uploaded with the field name "file"
    }
    const result = await specialityService.createSpeciality(payload);
    sendResponse(res,{
        httpStatusCode:200,
        success:true,
        message:"speciality created successfully",
        data:result

    })
});


const getAllSpecialities = catchAsync(async (req: Request, res: Response) => {
 
    const result = await specialityService.getAllSpecialities();
    sendResponse(res,{
        httpStatusCode:200,
        success:true,
        message:"speciality fetched successfully",
        data:result

    })
});


const updateSpeciality = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const payload = req.body;
    const result = await specialityService.updateSpeciality(id as string, payload);

    sendResponse(res,{
        httpStatusCode:200,
        success:true,
        message:"speciality updated successfully",
        data:result

    })
});


const deleteSpeciality = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await specialityService.deleteSpeciality(id as string);

    sendResponse(res,{
        httpStatusCode:200,
        success:true,
        message:"speciality deleted successfully",
        data:result

    })
});

export const specialityController = {
    createSpeciality,
    getAllSpecialities,
    deleteSpeciality,
    updateSpeciality
};