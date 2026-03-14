import { Router } from "express";

import { AppointmentRoutes } from "../module/appointment/appointment.route";
import { AuthRoutes } from "../module/auth/auth.route";
import { DoctorRoutes } from "../module/doctor/doctor.route";
import { DoctorScheduleRoutes } from "../module/doctorSchedule/doctorSchedule.route";

import { scheduleRoutes } from "../module/schedule/schedule.route";


import { AdminRoutes } from "../module/admin/admin.routes";
import { specialityRoutes } from "../module/speciality/speciality.routes";
import { UserRoutes } from "../module/user/user.routes";

const router = Router();

router.use("/auth", AuthRoutes);
router.use("/specialities", specialityRoutes)
router.use("/users", UserRoutes)

router.use("/doctors", DoctorRoutes)
router.use("/admins", AdminRoutes)
router.use("/schedules", scheduleRoutes)
router.use("/doctor-schedules", DoctorScheduleRoutes)
router.use("/appointments", AppointmentRoutes)



export const IndexRoutes = router;