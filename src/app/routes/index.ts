import { Router } from "express";
import { specialityRoutes } from "../module/speciality/speciality.routes";
import { AuthRoutes } from "../module/auth/auth.route";
import { UserRoutes } from "../module/user/user.routes";
import { DoctorRoutes } from "../module/doctor/doctor.route";


const router =Router();
router.use("/auth",AuthRoutes)
router.use("/specialities",specialityRoutes)
router.use("/users",UserRoutes)
router.use("/Doctors",DoctorRoutes)
export const indexRoutes=router;