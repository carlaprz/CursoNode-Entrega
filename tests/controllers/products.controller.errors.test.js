import { jest } from "@jest/globals";

jest.unstable_mockModule("../../services/products.service.js", () => ({
    getAllProducts: jest.fn(),
    getProductById: jest.fn(),
    createProduct: jest.fn(),
    deleteProduct: jest.fn(),
}));

const productsService = await import("../../services/products.service.js");
const controllerModule = await import("../../controllers/products.controller.js");

const { getAllProducts, getProductById, createProduct, deleteProduct } = controllerModule;

describe("Products Controller – errores", () => {
    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    };

    test("getAllProducts llama next(err) si el servicio falla", async () => {
        const next = jest.fn();
        productsService.getAllProducts.mockRejectedValue(new Error("Fail"));

        await getAllProducts({}, res, next);

        expect(next).toHaveBeenCalled();
    });

    test("getProductById llama next(err) si el servicio falla", async () => {
        const next = jest.fn();
        productsService.getProductById.mockRejectedValue(new Error("Fail2"));

        await getProductById({ params: { id: "1" } }, res, next);

        expect(next).toHaveBeenCalled();
    });

    test("createProduct llama next(err) si el servicio falla", async () => {
        const next = jest.fn();
        productsService.createProduct.mockRejectedValue(new Error("Fail3"));

        await createProduct({ body: {} }, res, next);

        expect(next).toHaveBeenCalled();
    });

    test("deleteProduct llama next(err) si el servicio falla", async () => {
        const next = jest.fn();
        productsService.deleteProduct.mockRejectedValue(new Error("Fail4"));

        await deleteProduct({ params: { id: "1" } }, res, next);

        expect(next).toHaveBeenCalled();
    });
});
