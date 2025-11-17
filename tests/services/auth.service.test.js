import { jest } from "@jest/globals";

process.env.AUTH_EMAIL = "user@example.com";
process.env.AUTH_PASSWORD = "password123";
process.env.JWT_SECRET = "secret";

jest.unstable_mockModule("jsonwebtoken", () => ({
    default: {
        sign: jest.fn().mockReturnValue("TOKEN123"),
    },
}));

const jwt = (await import("jsonwebtoken")).default;
const authService = await import("../../services/auth.service.js");

describe("Auth Service", () => {
    test("login devuelve token si usuario válido", async () => {
        const result = await authService.login("user@example.com", "password123");

        expect(result).toBe("TOKEN123");
        expect(jwt.sign).toHaveBeenCalled();
    });

    test("login lanza error si credenciales inválidas", async () => {
        await expect(authService.login("invalid", "wrong")).rejects.toThrow("Credenciales inválidas");
    });
});
