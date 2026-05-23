import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  describe as describeStatus,
  getStatus,
  isClientError,
  isRedirect,
  isServerError,
  isSuccess,
} from "#self";

describe("getStatus", () => {
  it("returns status info for known codes", () => {
    assert.deepEqual(getStatus(200), {
      code: 200,
      message: "OK",
      category: "success",
    });
    assert.deepEqual(getStatus(404), {
      code: 404,
      message: "Not Found",
      category: "client-error",
    });
    assert.deepEqual(getStatus(503), {
      code: 503,
      message: "Service Unavailable",
      category: "server-error",
    });
  });

  it("returns undefined for unknown or invalid codes", () => {
    assert.equal(getStatus(199), undefined);
    assert.equal(getStatus(600), undefined);
    assert.equal(getStatus(999), undefined);
    assert.equal(getStatus(99), undefined);
    assert.equal(getStatus(404.5), undefined);
  });
});

describe("category predicates", () => {
  it("identifies success responses", () => {
    assert.equal(isSuccess(200), true);
    assert.equal(isSuccess(204), true);
    assert.equal(isSuccess(404), false);
    assert.equal(isSuccess(500), false);
    assert.equal(isSuccess(301), false);
  });

  it("identifies client errors", () => {
    assert.equal(isClientError(404), true);
    assert.equal(isClientError(429), true);
    assert.equal(isClientError(200), false);
    assert.equal(isClientError(502), false);
  });

  it("identifies server errors", () => {
    assert.equal(isServerError(500), true);
    assert.equal(isServerError(503), true);
    assert.equal(isServerError(400), false);
    assert.equal(isServerError(200), false);
  });

  it("identifies redirects", () => {
    assert.equal(isRedirect(301), true);
    assert.equal(isRedirect(308), true);
    assert.equal(isRedirect(200), false);
    assert.equal(isRedirect(404), false);
  });

  it("returns false for unknown codes", () => {
    assert.equal(isSuccess(199), false);
    assert.equal(isClientError(999), false);
    assert.equal(isServerError(0), false);
    assert.equal(isRedirect(-1), false);
  });
});

describe("describe", () => {
  it("formats known codes as code plus message", () => {
    assert.equal(describeStatus(404), "404 Not Found");
    assert.equal(describeStatus(200), "200 OK");
    assert.equal(describeStatus(301), "301 Moved Permanently");
  });

  it("returns undefined for unknown codes", () => {
    assert.equal(describeStatus(199), undefined);
    assert.equal(describeStatus(999), undefined);
  });
});
