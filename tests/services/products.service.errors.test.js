import { jest } from "@jest/globals";

jest.unstable_mockModule("../../models/product.model.js", () => ({
    getAllProducts: jest.fn(),
    getProductById: jest.fn(),
    createProduct: jest.fn(),
    deleteProduct: jest.fn(),
}));

const ProductModel = await import("../../models/product.model.js");
const productsService = await import("../../services/products.service.js");
const { HttpError } = await import("../../utils/httpError.js");

describe("Products Service – casos de error", () => {
    test("getAllProducts lanza error si el modelo falla", async () => {
        ProductModel.getAllProducts.mockRejectedValue(new Error("Firestore error"));

        await expect(productsService.getAllProducts()).rejects.toThrow("Firestore error");
    });

    test("getProductById lanza 404 si no existe", async () => {
        ProductModel.getProductById.mockResolvedValue(undefined);

        await expect(productsService.getProductById("999")).rejects.toThrow(HttpError);
    });

    test("createProduct lanza error si falla el modelo", async () => {
        ProductModel.createProduct.mockRejectedValue(new Error("Fire error"));

        await expect(productsService.createProduct({ name: "X", price: 10 })).rejects.toThrow("Fire error");
    });

    test("deleteProduct lanza error si falla el modelo", async () => {
        ProductModel.getProductById.mockResolvedValue({ id: "1" });
        ProductModel.deleteProduct.mockRejectedValue(new Error("Dele fail"));

        await expect(productsService.deleteProduct("1")).rejects.toThrow("Dele fail");
    });
});
