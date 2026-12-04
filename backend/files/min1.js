//Defines the minio server configuration for client connection.
import * as Minio from "minio";
import { configDotenv } from "dotenv";
configDotenv();
const min_client_internal=new Minio.Client({
    port:process.env.port1,
    useSSL:false,
    secretKey:process.env.secretKey,
    accessKey:process.env.accessKey,
    endPoint:process.env.endPoint1
});
export default min_client_internal;
