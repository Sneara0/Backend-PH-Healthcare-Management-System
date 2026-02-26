import app from "./app";
import { envVars } from "./config/env";

const bootstrap=async()=>{

    try{
        app.listen(envVars.PORT,()=>{
            console.log(`server is running on port ${envVars.PORT}`);
        })

    }catch (error: any){
        console.log(error.message);
    }



}




 
bootstrap();