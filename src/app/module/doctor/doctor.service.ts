import { prisma } from "../../lib/prisma"
import { IUpdateDoctorPayload } from "./doctor.interface"


const getAllDoctors=async()=>{
    const doctors=await prisma.doctor.findMany({
        include:{
            user:true,
            specialities:{
                include:{
                    speciality:true
                }
            }

            
        }
    })

    return doctors
}




const updateDoctor= async(id:string,payload:IUpdateDoctorPayload)=>{
    const result=await prisma.doctor.update({
        where:{
            id:id,
            isDeleted:false
        },
        data:payload
    })

    return result
}

const deleteDoctor=async(id:string)=>{
    const result=await prisma.doctor.update({
        where:{
            id:id
        },
        data:{
            isDeleted:true,
            deletedAt: new Date()
        }
    })
    return result
}

export const DoctorService={
    getAllDoctors,
    updateDoctor,
    deleteDoctor
}