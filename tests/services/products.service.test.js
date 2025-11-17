import { jest } from "@jest/globals";

jest.unstable_mockModule("../../models/product.model.js", () => ({
    getAllProducts: jest.fn(),
    getProductById: jest.fn(),
    createProduct: jest.fn(),
    updateProduct: jest.fn(),
    patchProduct: jest.fn(),
    deleteProduct: jest.fn(),
}));

const productsService = await import("../../services/products.service.js");
const ProductModel = await import("../../models/product.model.js");

import { HttpError } from "../../utils/httpError.js";

describe("Products Service", () => {
    test("getAllProducts debe devolver una lista", async () => {
        ProductModel.getAllProducts.mockResolvedValue([{ id: "1", name: "Producto" }]);

        const result = await productsService.getAllProducts();

        expect(result).toHaveLength(1);
        expect(result[0].id).toBe("1");
    });

    test("getProductById debe lanzar 404 si no existe", async () => {
        ProductModel.getProductById.mockResolvedValue(null);

        await expect(productsService.getProductById("123")).rejects.toThrow(HttpError);
    });

    test("deleteProduct debe eliminar si existe", async () => {
        ProductModel.getProductById.mockResolvedValue({ id: "1" });
        ProductModel.deleteProduct.mockResolvedValue(true);

        const result = await productsService.deleteProduct("1");

        expect(result).toBe(true);
    });
});
