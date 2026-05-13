import mongoose from "mongoose";

const ProductoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },

    precio: {
        type: Number,
        required: true
    }
});

const ProductoModel = mongoose.model("Producto", ProductoSchema);

export default ProductoModel;