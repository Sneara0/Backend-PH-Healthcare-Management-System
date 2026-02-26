import z from "zod";
import { Gender } from "../../../generated/prisma/enums";

 export const createDoctorSchemaZod= z.object({
   
    password: z.string("password is string").min(6,"password must be at least 6 characters").max(20,"must be at most 20 characters"),

  doctor:z.object({
    name:z.string("name is requried must be string ").min(5,"name must be at least 5 characters").max(30,"name must be at most 30 characters"),
    email:z.email("Invalid email address"),
    contactNumber:z.string("contact is required").min(11,"contact must be at least 10 characters").max(14,"contact must be at most 14 characters"),
    address:z.string("Address  is requried").min(10,"Address must be at least 10 characters").max(100,"Address must be at most 100 characters "),
    registrationNumber:z.string("Registration number is requried"),
    experience:z.int("Experience must be an integer").nonnegative("Experience can not be negative").optional(),
    gender:z.enum([Gender.MALE,Gender.FEMALE],"Gender must be either MALE or FEMALE"),
    appointmentFee:z.number("Appointment fee must be a number ").nonnegative("Appointment fee can not be negative"),
    qualification:z.string("qualification is required").min(2,"Qualification must be at least  2 characters").max(50,"Qualification must be at most 50 characters "),
    currentWorkingPlace:z.string("current working place is required").min(2,"current working place must be at least 2 characters").max(50,"current working place at most 50 characters"),
    designation:z.string("Designation is requried").min(2,"Designation at least 2 characters").max(50,"Designation must be at most 50 characters")
    

  }),
  specialities:z.array(z.uuid(),"Specialities must be an array of strings").min(1,"At least one speciality is requried")

  

    
})
