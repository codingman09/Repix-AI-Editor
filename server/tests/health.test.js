import request from "supertest";
import app from "../src/app.js";

describe("Healthcheck API", () => {
  it("GET /api/v1/health returns 200 ok", async () => {
    const res = await request(app).get("/api/v1/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.status).toBe("ok");
  });
});
