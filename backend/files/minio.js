//Defines the minio server configuration for client connection.
import * as Minio from "minio";
import { configDotenv } from "dotenv";
configDotenv();
const min_client_external=new Minio.Client({
    
    useSSL:true,
    secretKey:process.env.secretKey,
    accessKey:process.env.accessKey,
    endPoint:process.env.endPoint
});
export default min_client_external;
