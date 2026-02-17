import { Router } from "express";
import { specialityRoutes } from "../module/speciality/speciality.routes";
import { AuthRoutes } from "../module/auth/auth.route";

const router =Router();
router.use("/auth",AuthRoutes)
router.use("/specialities",specialityRoutes)
export const indexRoutes=router;