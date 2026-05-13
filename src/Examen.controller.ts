import { Request, Response } from "express";
import ProductoModel from "./Examen.model";


// AGREGAR PRODUCTO
export async function AgregarProducto(req: Request, res: Response) {

    try {

        const { nombre, precio } = req.body;

        const nuevoProducto = await ProductoModel.create({
            nombre,
            precio
        });

        res.status(201).json(nuevoProducto);

    } catch (error) {

        console.error(error);
        res.status(500).json({
            message: "Error al agregar producto"
        });

    }
}


// OBTENER PRODUCTOS
export async function ObtenerProducto(req: Request, res: Response) {

    try {

        const productos = await ProductoModel.find();

        res.json(productos);

    } catch (error) {

        console.error(error);
        res.status(500).json({
            message: "Error al obtener productos"
        });

    }
}


// ELIMINAR PRODUCTO
export async function eliminar(req: Request, res: Response) {

    try {

        const { id } = req.params;

        const productoEliminado = await ProductoModel.findByIdAndDelete(id);

        if (!productoEliminado) {
            res.status(404).json({
                message: "Producto no encontrado"
            });
            return;
        }

        res.json({
            message: "Producto eliminado correctamente"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error al eliminar producto"
        });

    }
}