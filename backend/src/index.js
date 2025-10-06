import express from "express";
import notesRoute from "./routes/notesRoute.js";
import { connectDB } from "./config/db.js";
import dotenv from 'dotenv';
import ratelimiter from "../middleware/ratelimiter.js";
import cors from 'cors';

dotenv.config(); // use for show .env file data

// console.log(process.env.MONGO_URI);

const app = express();
const PORT = process.env.PORT || 8081;



//middleware
app.use(cors()); //use for solve cross error for fetch data from api
app.use(express.json()); //middleware for use req.body data.
app.use(ratelimiter); //create custom middleware for handel number of request.


app.use("/api/notes",notesRoute);


connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log("Server Started on PORT: 8081");
    });
})
