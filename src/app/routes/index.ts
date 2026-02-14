import { Router } from "express";
import { specialityRoutes } from "../module/speciality/speciality.routes";

const router =Router();

router.use("/specialities",specialityRoutes)
export const indexRoutes=router;