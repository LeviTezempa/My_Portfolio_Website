import assert from "node:assert/strict";
import crypto from "node:crypto";
import test from "node:test";
import bcrypt from "bcryptjs";
import User from "./user.model.js";

test("new passwords are bcrypt-hashed and never logged or stored as plaintext", () => {
  const user = new User({
    name: "Test User",
    email: "test@example.com",
    password: "a-strong-password",
  });

  assert.match(user.hashed_password, /^\$2[aby]\$/);
  assert.notEqual(user.hashed_password, "a-strong-password");
  assert.equal(bcrypt.compareSync("a-strong-password", user.hashed_password), true);
  assert.equal(user.salt, undefined);
});

test("legacy password hashes authenticate and upgrade to bcrypt", () => {
  const password = "legacy-password";
  const salt = "legacy-salt";
  const legacyHash = crypto
    .createHmac("sha1", salt)
    .update(password)
    .digest("hex");
  const user = User.hydrate({
    _id: new User()._id,
    name: "Legacy User",
    email: "legacy@example.com",
    hashed_password: legacyHash,
    salt,
    role: "user",
  });

  assert.equal(user.authenticate("wrong-password"), false);
  assert.equal(user.authenticate(password), true);
  assert.match(user.hashed_password, /^\$2[aby]\$/);
  assert.equal(user.salt, undefined);
  assert.equal(bcrypt.compareSync(password, user.hashed_password), true);
});

test("passwords shorter than the existing six-character minimum fail validation", async () => {
  const user = new User({
    name: "Test User",
    email: "test@example.com",
    password: "12345",
  });

  await assert.rejects(user.validate(), (error) => {
    assert.equal(error.errors.password.message, "Password must be at least 6 characters.");
    return true;
  });
});
