import express, { Application, Request, Response, NextFunction } from "express";

import { globalErrorHandler } from "./app/middleware/globalErrorHandler";
import { notFound } from "./app/middleware/notFound";
import AppError from "./app/errorHelpers/AppError";
import status from "http-status";
import cookieParser from "cookie-parser";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./app/lib/auth";
import path from "path";
import { envVars } from "./config/env";
import cors from "cors";
import qs from "qs";
import { IndexRoutes } from "./app/routes";
import { json } from "stream/consumers";
import { PaymentController } from "./app/module/payment/payment.controller";
import  cron from "node-cron";
import { AppointmentService } from "./app/module/appointment/appointment.service";
const app: Application = express();

app.set("query parser",(str:string)=>qs.parse(str))
app.set("view engine", "ejs");
app.set("views",path.resolve(process.cwd(), `src/app/templates`) )
app.post("/webhook",express.raw({ type: "application/json" }), PaymentController.handleStripeWebhookEvent) 

app.post("/webhook", express.raw({ type: "application/json" }), async (req: Request, res: Response) => {
    console.log("Received webhook:", req.body);
    // Process the webhook data here (e.g., verify signature, update database, etc.)
    res.status(200).json({ received: true });
}
)

app.use(cors({
    origin : [envVars.FRONTEND_URL, envVars.BETTER_AUTH_URL, "http://localhost:3000", "http://localhost:5000"],
    credentials : true,
    methods : ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders : ["Content-Type", "Authorization"]
}))

cron.schedule(" */25 * * * *", async () => {
    try{
        console.log("Running cron job to clean up old appointments...");
    await AppointmentService.cancelUnpaidAppointments();

    }catch(error:any)
    {
        console.error("Error occured whicle running cron job:", error.message);

    }
    // Call your cleanup function here, e.g., cleanUpOldAppointments();
}

)
app.use("/api/auth",toNodeHandler(auth))

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/v1", IndexRoutes);



app.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        // When you throw this, it jumps straight to the catch block
        throw new AppError(status.BAD_REQUEST, "This is a sample error from GET / route");

        // This part is now unreachable due to the throw above
        res.status(200).json({
            success: true,
            message: "Success!"
        });
    } catch (error) {
        // Pass the error to the Global Error Handler
        next(error);
    }
});

// Error Handling Middleware (Order matters!)
app.use(globalErrorHandler);
app.use(notFound);

export default app;