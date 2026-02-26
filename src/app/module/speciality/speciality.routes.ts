import { Router } from "express";
import { specialityController } from "./speciality.controller";
import { Role } from "../../../generated/prisma/browser";
import { checkAuth } from "../../middleware/checkAuth";

const router=Router();


router.post('/',checkAuth(Role.ADMIN, Role.SUPER_ADMIN),specialityController.createSpeciality);
router.get("/",specialityController.getAllSpecialities)
router.delete('/:id', checkAuth(Role.ADMIN, Role.SUPER_ADMIN), specialityController.deleteSpeciality);
router.patch("/:id",specialityController.updateSpeciality)

export const specialityRoutes=router;

