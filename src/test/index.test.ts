import { describe, test, expect } from "@jest/globals"
import request from "supertest"
import { app } from "../index"

describe("POST/sum", () => {
  it("should return the sum of two numbers", async () => {
    const res = await request(app).post("/sum").send({
      val1: 1,
      val2: 2
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.answer).toBe(3);
  });

  it("should return 411 if no inputs are provided", async () => {
    const res = await request(app).post("/sum").send({});
    expect(res.statusCode).toBe(411);
    expect(res.body.message).toBe("Input incorrect");
  });
});

describe("GET/sum", () => {
  it("should return the sum of two numbers", async () => {
    const res = await request(app)
      .get("/sum")
      .set({
        val1: "1",
        val2: "2"
      })
      .send();
    expect(res.statusCode).toBe(200);
    expect(res.body.answer).toBe(3);
  })
})

//todo for mult and div
describe("POST/divide", () => {
  it("should return the div of 2 nos", async () => {
    const res = await request(app).post("/divide").send({
      val1: 10,
      val2: 2
    })
    expect(res.body.ans).toBe(5);
  })
  it("should not work for divisor 0", async () => {
    const res = await request(app).post("/divide").send({
      val1: 10,
      val2: 0
    })
    expect(res.statusCode).toBe(422);
    expect(res.body.message).toBe("values which are dividing cannot be 0");
  })
})

//for mult
describe("POST/mult", () => {
  it("should contain the mult of 2 nos", async () => {
    const res = await request(app).post("/mult").send({
      val1: 20,
      val2: 10,
    })
    expect(res.body.ans).toBe(200);
  })
})
