import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import productsRoutes from "./routes/products.routes.js";
import authRoutes from "./routes/auth.routes.js";
import { notFoundHandler } from "./middlewares/notFound.middleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.use("/api", productsRoutes);
app.use("/auth", authRoutes);
app.use(notFoundHandler);

app.use((err, req, res, next) => {
    console.error(err);

    const statusCode = err.statusCode || 500;
    const message = statusCode === 500 ? "Error interno del servidor" : err.message;

    res.status(statusCode).json({ error: message });
});

export default app;

if (process.env.NODE_ENV !== "test") {
    app.listen(PORT, () => console.log(`Servidor escuchando en ${PORT}`));
}
