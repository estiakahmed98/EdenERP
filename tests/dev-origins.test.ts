import { test } from "node:test";
import assert from "node:assert/strict";
import { getDevAllowedOrigins } from "../lib/dev-origins.mjs";

test("development origins accept configured URLs and exact tunnel hostnames", () => {
  assert.deepEqual(getDevAllowedOrigins({
    NEXT_PUBLIC_SITE_URL: "https://demo.example.com/en",
    NEXTAUTH_URL: "http://localhost:3000",
    DEV_ALLOWED_ORIGINS: "demo.example.com, preview.trycloudflare.com",
  }), ["demo.example.com", "localhost", "preview.trycloudflare.com"]);
});

test("development origins do not grant access to arbitrary tunnel hosts", () => {
  assert.deepEqual(getDevAllowedOrigins({
    DEV_ALLOWED_ORIGINS: "*.trycloudflare.com,*,https://user:secret@example.com,https://,ftp://example.com",
  }), []);
  assert.deepEqual(getDevAllowedOrigins({}), []);
});
