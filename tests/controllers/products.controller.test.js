import { jest } from "@jest/globals";

jest.unstable_mockModule("../../services/products.service.js", () => ({
    getAllProducts: jest.fn(),
    getProductById: jest.fn(),
    createProduct: jest.fn(),
    deleteProduct: jest.fn(),
}));

const productService = await import("../../services/products.service.js");
const { getAllProducts, getProductById, createProduct, deleteProduct } = await import(
    "../../controllers/products.controller.js"
);

describe("Products Controller", () => {
    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    };

    test("getAllProducts debe devolver lista", async () => {
        productService.getAllProducts.mockResolvedValue([{ id: "1" }]);

        await getAllProducts({}, res);

        expect(res.json).toHaveBeenCalledWith([{ id: "1" }]);
    });

    test("getProductById debe devolver un producto", async () => {
        const req = { params: { id: "123" } };

        productService.getProductById.mockResolvedValue({ id: "123" });

        await getProductById(req, res);

        expect(res.json).toHaveBeenCalledWith({ id: "123" });
    });

    test("deleteProduct debe devolver mensaje OK", async () => {
        const req = { params: { id: "1" } };

        productService.deleteProduct.mockResolvedValue(true);

        await deleteProduct(req, res);

        expect(res.json).toHaveBeenCalledWith({
            message: "Producto eliminado correctamente",
        });
    });
});
