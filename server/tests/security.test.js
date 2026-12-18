import request from "supertest";
import app from "../src/app.js";

describe("Security & Protected Routes", () => {
  it("GET /api/v1/dashboard rejects unauthenticated requests with 401", async () => {
    const res = await request(app).get("/api/v1/dashboard");
    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.code).toBe("UNAUTHORIZED");
  });

  it("GET /api/v1/images/history rejects unauthenticated requests with 401", async () => {
    const res = await request(app).get("/api/v1/images/history");
    expect(res.statusCode).toBe(401);
  });

  it("POST /api/v1/payments/create-order rejects unauthenticated requests with 401", async () => {
    const res = await request(app).post("/api/v1/payments/create-order").send({ planId: "pro" });
    expect(res.statusCode).toBe(401);
  });

  it("POST /api/v1/process/remove-bg rejects invalid JWT with 401", async () => {
    const res = await request(app)
      .post("/api/v1/process/remove-bg")
      .set("Authorization", "Bearer invalid_token");
    expect(res.statusCode).toBe(401);
    expect(res.body.code).toBe("TOKEN_INVALID");
  });
});
