import { describe, expect, it } from "vitest";
import { newAccessCodeSchema, readJson, translateBodySchema, urlBodySchema } from "@/lib/schemas/api";
import { loginSchema, registerSchema } from "@/lib/schemas/auth";
import { EMPTY_LEGEND, legendSchema, valuesToLegend } from "@/lib/schemas/studio/legend";

const post = (body: string) => new Request("https://x.test", { method: "POST", body });

describe("auth schemas", () => {
  const account = {
    fullName: "Test",
    dateOfBirth: "2000-01-31",
    email: " a@b.co ",
    password: "12345678",
    consent: true,
  };

  it("accepts a complete registration and trims the email", () => {
    expect(registerSchema.parse(account).email).toBe("a@b.co");
  });

  it.each([{ consent: false }, { password: "1234567" }, { email: "a@" }, { dateOfBirth: "2000-02-31" }])(
    "refuses a registration with %j",
    (change) => {
      expect(registerSchema.safeParse({ ...account, ...change }).success).toBe(false);
    }
  );

  it("still lets an account with an older, shorter password log in", () => {
    expect(loginSchema.safeParse({ email: "a@b.co", password: "123456" }).success).toBe(true);
  });
});

describe("API schemas", () => {
  it("returns null for a body that is not JSON or does not match", async () => {
    expect(await readJson(post("{"), urlBodySchema)).toBeNull();
    expect(await readJson(post('{"url":5}'), urlBodySchema)).toBeNull();
    expect(await readJson(post('{"url":" https://a.b "}'), urlBodySchema)).toEqual({ url: "https://a.b" });
  });

  it("caps the size of one translation request", () => {
    const text = { key: "a", value: "x".repeat(20_000) };
    expect(translateBodySchema.safeParse({ texts: [text, text] }).success).toBe(true);
    expect(translateBodySchema.safeParse({ texts: [text, text], pairs: [text] }).success).toBe(false);
  });

  it("bounds an access code", () => {
    const code = { legendId: crypto.randomUUID(), durationHours: 720, maxRedemptions: 1 };
    expect(newAccessCodeSchema.safeParse(code).success).toBe(true);
    expect(newAccessCodeSchema.safeParse({ ...code, durationHours: 721 }).success).toBe(false);
    expect(newAccessCodeSchema.safeParse({ ...code, maxRedemptions: 0 }).success).toBe(false);
  });
});

describe("legend form", () => {
  const legend = { ...EMPTY_LEGEND, slug: " s ", name: "n", title: "t", card_image_url: "https://a.b/c" };

  it("stores empty optional text as null", () => {
    const row = valuesToLegend(legendSchema.parse(legend));
    expect(row).toMatchObject({ slug: "s", quote: null, name_en: null, stats: {}, stats_en: null });
  });

  it.each(["[]", "{", "null"])("refuses stats that are not a JSON object: %s", (statsText) => {
    expect(legendSchema.safeParse({ ...legend, statsText }).success).toBe(false);
  });
});
