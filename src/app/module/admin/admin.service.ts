/* eslint-disable @typescript-eslint/no-explicit-any */
import status from "http-status";
import AppError from "../../errorHelpers/AppError";
import { IRequestUser } from "../../interfaces/requestUser.interface";
import { prisma } from "../../lib/prisma";
import { IUpdateAdminPayload } from "./admin.interface";
import { UserStatus, Role, UsersStatus } from "../../../generated/prisma/enums";

/**
 * Get all admins with user details
 */
const getAllAdmins = async () => {
    const admins = await prisma.admin.findMany({
        include: {
            user: true,
        }
    });
    return admins;
};

/**
 * Get a single admin by ID
 */
const getAdminById = async (id: string) => {
    const admin = await prisma.admin.findUnique({
        where: { id },
        include: {
            user: true,
        }
    });
    return admin;
};

/**
 * Update Admin information
 */
const updateAdmin = async (id: string, payload: IUpdateAdminPayload) => {
    const isAdminExist = await prisma.admin.findUnique({
        where: { id },
        include: { user: true }
    });

    if (!isAdminExist) {
        throw new AppError(status.NOT_FOUND, "Admin or Super Admin not found");
    }

    const { admin } = payload;

    const updatedAdmin = await prisma.admin.update({
        where: { id },
        data: {
            ...admin,
        },
        include: { user: true }
    });

    return updatedAdmin;
};


const deleteAdmin = async (id: string, currentUser: IRequestUser) => {



    //validate self deleting
   
    const targetAdmin = await prisma.admin.findUnique({
        where: { id },
        include: { user: true }
    });

    if (!targetAdmin) {
        throw new AppError(status.NOT_FOUND, "Admin or Super Admin not found");
    }


    if (targetAdmin.userId === currentUser.userId) {
        throw new AppError(status.BAD_REQUEST, "You cannot delete yourself");
    }

   
    if (targetAdmin.user.role === Role.SUPER_ADMIN && currentUser.role !== Role.SUPER_ADMIN) {
        throw new AppError(status.FORBIDDEN, "Only a Super Admin can delete another Super Admin");
    }
    
    if (currentUser.role !== Role.SUPER_ADMIN) {
        throw new AppError(status.FORBIDDEN, "You do not have permission to delete an Admin");
    }

   
    const result = await prisma.$transaction(async (tx) => {

        await tx.admin.update({
            where: { id },
            data: {
                isDeleted: true,
                deletedAt: new Date(),
            },
        });

     
        await tx.user.update({
            where: { id: targetAdmin.userId },
            data: {
                isDeleted: true,
                deletedAt: new Date(),
                status: UserStatus.DELETED 
            },
        });

       
        await tx.session.deleteMany({
            where: { userId: targetAdmin.userId }
        });

        await tx.account.deleteMany({
            where: { userId: targetAdmin.userId }
        });

      
        return await tx.admin.findUnique({
            where: { id },
            include: { user: true }
        });
    });

    return result;
};

export const AdminService = {
    getAllAdmins,
    getAdminById,
    updateAdmin,
    deleteAdmin,
};