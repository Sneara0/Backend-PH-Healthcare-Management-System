import { error } from "node:console";
import { Role, Speciality } from "../../../generated/prisma/client";
import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import { ICreateDoctorPayload } from "./user.interface";
import { truncate } from "node:fs";
import status from "http-status";
import AppError from "../../errorHelpers/AppError";


const createDoctor=async(Payload:ICreateDoctorPayload)=>{
    const specialities:Speciality[]=[];
    for(const specialityId of Payload.specialities){
        const speciality=await prisma.speciality.findUnique({
            where:{
                id:specialityId
            }
        })
        if(!speciality){
            throw new AppError(status.NOT_FOUND,`Speciality with id ${specialityId} not found`)
        }
        specialities.push(speciality);

    }

    const userExits=await prisma.user.findUnique({
        where:{
            email:Payload.doctor.email
        }

    })

    if(userExits){
    throw new AppError(status.CONFLICT,"user with this email already exists")
    }

    const userData= await auth.api.signUpEmail({
        body:{
            email:Payload.doctor.email,
            password:Payload.password,
            role:Role.DOCTOR,
            name:Payload.doctor.name,
            needPasswordChange:true
        }
    })

    try{
        const result= await prisma.$transaction(async(tx)=>{

       const doctorData=   await tx.doctor.create({
                data:{
                    userId:userData.user.id , 
                    ...Payload.doctor
                }
            })

            const doctorSpecialityData=specialities.map((speciality)=>{
                return{
                    doctorId:doctorData.id,
                    specialityId:speciality.id
                }
            })

            await tx.doctorSpeciaity.createMany({
                data:doctorSpecialityData
            })

            const doctor=await tx.doctor.findUnique({
                where:{
                    id:doctorData.id
                },
                select:{
                    id:true,
                    userId:true,
                    name:true,
                    email:true,
                    profilePhoto:true,
                    contactNumber:true,
                    address:true,
                    registrationNumber:true,
                    experience:true,
                    gender:true,
                    appointmentFee:true,
                    qualificaton:true,
                    currentWorkingPlace:true,
                    designation:true,
                    createdAt:true,
                    updatedAt:true,

                    user:{
                        select:{
                            id:true,
                            email:true,
                            name:true,
                            role:true,
                            status:true,
                            emailVerified:true,
                            image:true,
                            isDeleted:true,
                            deletedAt:true,
                            createdAt:true,
                            updatedAt:true,
                        },
                    },
                    specialities:{
                        select:{
                            speciality:{
                                select:{
                                    title:true,
                                    id:true
                                }
                            }
                        }
                    }
                }
            })
            return doctor

        })

        return result

    }catch(error){

        console.log("Transaction Error:",error)
        await prisma.user.delete({
            where:{
                id:userData.user.id
            }
        })
        throw error;

    }
}


export const UserService={
    createDoctor
}