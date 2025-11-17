import * as productsService from "../services/products.service.js";

export const getAllProducts = async (req, res, next) => {
    try {
        const products = await productsService.getAllProducts();
        res.json(products);
    } catch (error) {
        next(error);
    }
};

export const getProductById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await productsService.getProductById(id);
        res.json(product);
    } catch (error) {
        next(error);
    }
};

export const createProduct = async (req, res, next) => {
    try {
        const newProduct = await productsService.createProduct(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        next(error);
    }
};

export const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updated = await productsService.updateProduct(id, req.body);
        res.json(updated);
    } catch (error) {
        next(error);
    }
};

export const patchProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updated = await productsService.patchProduct(id, req.body);
        res.json(updated);
    } catch (error) {
        next(error);
    }
};

export const deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        await productsService.deleteProduct(id);
        res.json({ message: "Producto eliminado correctamente" });
    } catch (error) {
        next(error);
    }
};
