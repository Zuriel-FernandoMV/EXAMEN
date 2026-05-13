import {Router} from "express"
import { AgregarProducto, eliminar, ObtenerProducto } from "./Examen.controller"
import { todo } from "node:test";



const todoRouter = Router ()
                                        //URL                                               METODO
todoRouter.post("/", AgregarProducto);       //http://localhost:3000/task/                       POST
todoRouter.get("/",ObtenerProducto);
todoRouter.delete("/:id",eliminar); 
export default todoRouter