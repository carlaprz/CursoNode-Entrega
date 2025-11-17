import { jest } from "@jest/globals";

jest.unstable_mockModule("jsonwebtoken", () => ({
    default: {
        verify: jest.fn(),
    },
}));

const jwt = (await import("jsonwebtoken")).default;
const { authenticateToken } = await import("../../middlewares/auth.middleware.js");

describe("Auth Middleware", () => {
    test("next() si token es válido", () => {
        const req = {
            headers: { authorization: "Bearer VALID" },
        };
        const res = {};
        const next = jest.fn();

        jwt.verify.mockImplementation((token, secret, cb) => {
            cb(null, { id: "1" });
        });

        authenticateToken(req, res, next);

        expect(next).toHaveBeenCalled();
    });

    test("401 si no hay token", () => {
        const req = { headers: {} };
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        const next = jest.fn();

        authenticateToken(req, res, next);

        expect(res.status).toHaveBeenCalledWith(401);
    });

    test("403 si token inválido", () => {
        const req = {
            headers: { authorization: "Bearer INVALID" },
        };
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        const next = jest.fn();

        jwt.verify.mockImplementation((token, secret, cb) => {
            cb(new Error("Invalid token"));
        });

        authenticateToken(req, res, next);

        expect(res.status).toHaveBeenCalledWith(403);
    });
});
