const request = require("supertest");
const app = require("./app");

describe("POST /login", () => {
  //  Success case
  it("should return 200 when credentials are correct", async () => {
    const res = await request(app).post("/login").send({
      name: "admin",
      password: "admin123",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("login successfully");
  });

  //  Wrong password
  it("should return 401 when password is wrong", async () => {
    const res = await request(app).post("/login").send({
      name: "admin",
      password: "wrong",
    });

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("invalid password or name");
  });

  //  Missing fields
  it("should return 401 when fields are missing", async () => {
    const res = await request(app).post("/login").send({}); // empty body

    expect(res.statusCode).toBe(404);
    expect(res.body.message).toBe("name or password missing");
  });
});
