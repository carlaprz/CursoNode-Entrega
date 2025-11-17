import { HttpError } from "../../utils/httpError.js";

describe("HttpError", () => {
    test("crea error con statusCode y mensaje", () => {
        const err = new HttpError(400, "Bad Request");

        expect(err.statusCode).toBe(400);
        expect(err.message).toBe("Bad Request");
    });

    test("si no hay mensaje, debe ser string vacío", () => {
        const err = new HttpError(404);

        expect(err.statusCode).toBe(404);
        expect(err.message).toBe("");
    });
});
