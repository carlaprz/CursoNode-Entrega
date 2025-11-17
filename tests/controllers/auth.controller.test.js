import { jest } from "@jest/globals";

jest.unstable_mockModule("../../services/auth.service.js", () => ({
    login: jest.fn(),
}));

const authService = await import("../../services/auth.service.js");
const { login } = await import("../../controllers/auth.controller.js");

describe("Auth Controller", () => {
    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    };

    test("login debe devolver token", async () => {
        const req = { body: { email: "a@a.com", password: "123" } };

        authService.login.mockResolvedValue("TOKEN123");

        await login(req, res);

        expect(res.json).toHaveBeenCalledWith({
            message: "Login exitoso",
            token: "Bearer TOKEN123",
        });
    });
});
