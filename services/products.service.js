// services/products.service.js
import * as ProductModel from "../models/product.model.js";
import { HttpError } from "../utils/httpError.js";

export const getAllProducts = async () => {
    return await ProductModel.getAllProducts();
};

export const getProductById = async (id) => {
    const product = await ProductModel.getProductById(id);
    if (!product) {
        throw new HttpError(404, "Producto no encontrado");
    }
    return product;
};

export const createProduct = async (data) => {
    // Validación mínima – puedes ampliarla
    if (!data.name || !data.price) {
        throw new HttpError(400, "name y price son campos obligatorios");
    }

    return await ProductModel.createProduct(data);
};

export const deleteProduct = async (id) => {
    const product = await ProductModel.getProductById(id);
    if (!product) {
        throw new HttpError(404, "Producto no encontrado");
    }

    await ProductModel.deleteProduct(id);
    return true;
};

export const updateProduct = async (id, data) => {
    if (!data.name || !data.price) {
        throw new HttpError(400, "Los campos 'name' y 'price' son obligatorios para PUT.");
    }

    const exists = await ProductModel.getProductById(id);

    if (!exists) {
        throw new HttpError(404, "Producto no encontrado");
    }

    return await ProductModel.updateProduct(id, data);
};

export const patchProduct = async (id, data) => {
    const exists = await ProductModel.getProductById(id);

    if (!exists) {
        throw new HttpError(404, "Producto no encontrado");
    }

    return await ProductModel.patchProduct(id, data);
};
