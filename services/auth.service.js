import jwt from "jsonwebtoken";
import { HttpError } from "../utils/httpError.js";

export const login = async (email, password) => {
    const validEmail = process.env.AUTH_EMAIL;
    const validPassword = process.env.AUTH_PASSWORD;

    if (!email || !password) {
        throw new HttpError(400, "Email y contraseña son obligatorios");
    }

    if (email !== validEmail || password !== validPassword) {
        // 401: credenciales inválidas
        throw new HttpError(401, "Credenciales inválidas");
    }

    const payload = { email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "1h",
    });

    return token;
};
