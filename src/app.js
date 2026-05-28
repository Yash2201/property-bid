import express from "express";
import dbConnection from "./common/db.js";
import dotenv from "dotenv"
import router from "./common/routes.js";
import errorMiddleware from "./common/middleware/error.middleware.js"

dotenv.config();

const app = express();

app.use(express.json());

const main = async() => {
  await dbConnection();

  app.use('/', router);
  app.get('/health', (req, res)=>{
    res.status(200).send({ success: true, message: "Server is healthy" });
  });
  app.use(errorMiddleware);
  
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, ()=>{
    console.log(`The Application Is Running ON the http://localhost:${PORT}.`);
  });
}

main();
