import { error } from "node:console";
import { Role, UsersStatus } from "../../../generated/prisma/client";
import { auth } from "../../lib/auth";// Ensure you have your prisma client imported
import { prisma } from "../../lib/prisma";

interface IRegisterPatientPayload {
    name: string;
    email: string;
    password: string;
}

const registerPatient = async (payload: IRegisterPatientPayload) => {
    const { name, email, password } = payload;

    
    const authResponse = await auth.api.signUpEmail({
        body: {
            name,
            email,
            password,
            
        }
    });

    if (!authResponse.user) {
        throw new Error("Failed to register user account");
    }

    try {
       
        const result = await prisma.$transaction(async (tx) => {
          
            const updatedUser = await tx.user.update({
                where: { id: authResponse.user.id },
                data: { role: Role.PATIENT }
            });

            
            const patientProfile = await tx.patient.create({
                data: {
                    userId: updatedUser.id,
                   
                }
            });

            return { user: updatedUser, patient: patientProfile };
        });

        return result;
    } catch (error) {
        // Log error and handle cleanup if necessary
        console.error("Transaction failed:", error);
        throw new Error("User created but patient profile setup failed.");
    }
};

interface ILoginUserPayload{
    email:string,
    password:string
}

const loginUser= async(payload:ILoginUserPayload)=>{
    const {email,password}=payload

    const data =await auth.api.signInEmail({
         body:{
        email,
        password
    }
    })
    if (data.user.status === UsersStatus.BLOCKED){
        throw new Error("User is blocked")
    }
    if(data.user.isDeleted || data.user.status === UsersStatus.DELETED){
        throw new Error("User is deleted");

    }

    return data
    
    
    
   
}




export const AuthService = {
    registerPatient,
    loginUser
};