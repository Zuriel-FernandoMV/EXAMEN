
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { error } from "node:console";
import todoRouter from "./Examen.routes";

const app = express();

mongoose.connect("mongodb://localhost:27018/examen").then(()=>console.log("conectado a db")).catch((error)=>console.error(error))

app.use(express.json());
app.use(cors());

app.use("/task", todoRouter)

app.listen(3000,()=> console.log("http://localhost:3000"))