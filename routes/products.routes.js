import { Router } from "express";
import * as productsController from "../controllers/products.controller.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/products", productsController.getAllProducts);

router.get("/products/:id", productsController.getProductById);

router.post("/products/create", authenticateToken, productsController.createProduct);

router.delete("/products/:id", authenticateToken, productsController.deleteProduct);

router.put("/products/:id", authenticateToken, productsController.updateProduct);

router.patch("/products/:id", authenticateToken, productsController.patchProduct);

export default router;
