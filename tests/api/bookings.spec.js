const { test: baseTest, expect } = require("@playwright/test");
const { bookingSchema } = require("./schemas/booking.schema");
const { validateSchema } = require("./schemas/validate-schema");

const baseURL =
  process.env.API_BASE_URL || "https://restful-booker.herokuapp.com";
const bookingPayload = () => ({
  firstname: "QA",
  lastname: "Automation",
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: "2026-12-01", checkout: "2026-12-05" },
  additionalneeds: "Breakfast",
});

async function createToken(request) {
  const response = await request.post(`${baseURL}/auth`, {
    data: { username: "admin", password: "password123" },
    headers: { "Content-Type": "application/json" },
  });
  expect(
    response.ok(),
    "Authentication endpoint should return success",
  ).toBeTruthy();
  const body = await response.json();
  expect(body.token).toBeTruthy();
  return body.token;
}
const test = baseTest.extend({
  authToken: async ({ request }, use) => {
    const token = await createToken(request);
    await use(token);
  },

  booking: async ({ request, authToken }, use) => {
    const createResponse = await request.post(`${baseURL}/booking`, {
      data: bookingPayload(),
    });

    expect(createResponse.status()).toBe(200);

    const body = await createResponse.json();
    const bookingId = body.bookingid;

    expect(bookingId).toBeTruthy();

    try {
      await use({
        bookingId,
        token: authToken,
        bookingData: body.booking,
      });
    } finally {
      const checkResponse = await request.get(
        `${baseURL}/booking/${bookingId}`,
      );

      if (checkResponse.status() === 200) {
        const deleteResponse = await request.delete(
          `${baseURL}/booking/${bookingId}`,
          {
            headers: { Cookie: `token=${authToken}` },
          },
        );

        expect(deleteResponse.status()).toBe(201);
      } else {
        expect(checkResponse.status()).toBe(404);
      }
    }
  },
});

test.describe("Restful Booker API - booking lifecycle", () => {
  test("GET: list booking IDs and validate status, content type, and body", async ({
    request,
  }) => {
    const response = await request.get(`${baseURL}/booking`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/json");
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    if (body.length) expect(body[0]).toHaveProperty("bookingid");
  });

  test("GET: retrieve a booking by ID and validate response schema", async ({
    request,
    booking,
  }) => {
    const { bookingId } = booking;
    const response = await request.get(`${baseURL}/booking/${bookingId}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(validateSchema(bookingSchema, body)).toBe(true);
    expect(body.firstname).toBe("QA");
    expect(body.lastname).toBe("Automation");
  });

  test("POST: create booking and validate returned fields", async ({
    booking,
  }) => {
    const { bookingId, bookingData } = booking;
    expect(bookingId).toBeTruthy();
    expect(validateSchema(bookingSchema, bookingData)).toBe(true);
    expect(bookingData).toMatchObject({
      firstname: "QA",
      lastname: "Automation",
      totalprice: 150,
      depositpaid: true,
    });
  });

  test("PUT: update a created booking using a valid token", async ({
    request,
    booking,
  }) => {
    const { bookingId, token } = booking;
    const updated = {
      ...bookingPayload(),
      firstname: "UpdatedQA",
      totalprice: 250,
    };
    const response = await request.put(`${baseURL}/booking/${bookingId}`, {
      data: updated,
      headers: { Cookie: `token=${token}` },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(validateSchema(bookingSchema, body)).toBe(true);
    expect(body).toMatchObject({
      firstname: "UpdatedQA",
      lastname: "Automation",
      totalprice: 250,
      depositpaid: true,
    });
  });

  test("PATCH: partially update a created booking using a valid token", async ({
    request,
    booking,
  }) => {
    const { bookingId, token } = booking;
    const response = await request.patch(`${baseURL}/booking/${bookingId}`, {
      data: { totalprice: 250 },
      headers: { Cookie: `token=${token}` },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(validateSchema(bookingSchema, body)).toBe(true);
    expect(body.totalprice).toBe(250);
    expect(body.firstname).toBe("QA");
    expect(body.lastname).toBe("Automation");
    expect(body.depositpaid).toBe(true);
    expect(body.bookingdates).toEqual({
      checkin: "2026-12-01",
      checkout: "2026-12-05",
    });
  });

  test("DELETE: delete a created booking with valid authentication", async ({
    request,
    booking,
  }) => {
    const { bookingId, token } = booking;
    const response = await request.delete(`${baseURL}/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect(response.status()).toBe(201);
    const check = await request.get(`${baseURL}/booking/${bookingId}`);
    expect(check.status()).toBe(404);
  });

  test("Negative: GET a non-existent booking should return not found", async ({
    request,
  }) => {
    const response = await request.get(`${baseURL}/booking/99999999`);
    expect(response.status()).toBe(404);
  });

  test("Negative: create booking with missing required data should be rejected or not create a valid booking", async ({
    request,
  }) => {
    const response = await request.post(`${baseURL}/booking`, {
      data: { firstname: "OnlyFirstName" },
    });
    expect(response.status()).toBe(500);
  });

  test("Negative: update without authentication should be rejected", async ({
    request,
    booking,
  }) => {
    const { bookingId } = booking;
    const response = await request.put(`${baseURL}/booking/${bookingId}`, {
      data: bookingPayload(),
    });
    expect(response.status()).toBe(403);
  });
});
