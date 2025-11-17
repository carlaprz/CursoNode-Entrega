import { jest } from "@jest/globals";
import request from "supertest";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const middlewarePath = path.resolve(__dirname, "../middlewares/auth.middleware.js");
const modelPath = path.resolve(__dirname, "../models/product.model.js");

jest.unstable_mockModule(middlewarePath, () => ({
    authenticateToken: (req, res, next) => next(),
}));

jest.unstable_mockModule(modelPath, () => ({
    getAllProducts: jest.fn().mockResolvedValue([{ id: "1" }]),
    getProductById: jest.fn().mockResolvedValue({ id: "1" }),
    createProduct: jest.fn().mockResolvedValue({ id: "2" }),
    deleteProduct: jest.fn().mockResolvedValue(true),
}));

const app = (await import("../index.js")).default;

describe("Products Endpoints", () => {
    test("GET /api/products", async () => {
        const res = await request(app).get("/api/products");
        expect(res.statusCode).toBe(200);
    });
});
