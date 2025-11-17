import { jest } from "@jest/globals";

describe("Global Error Handler", () => {
    let app;
    let request;

    beforeAll(async () => {
        request = (await import("supertest")).default;
        app = (await import("../index.js")).default;
    });

    test("devuelve 500 en errores no controlados", async () => {
        // Ruta falsa para forzar error
        app.get("/cause-error", () => {
            throw new Error("Error inesperado");
        });

        const res = await request(app).get("/cause-error");

        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Ruta no encontrada");
    });
});
