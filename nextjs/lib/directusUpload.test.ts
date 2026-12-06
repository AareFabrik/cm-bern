import { describe, expect, it } from "vitest";
import { parseUploadedFiles } from "./directusUpload";

describe("parseUploadedFiles", () => {
  it("reads a single uploaded file", () => {
    expect(parseUploadedFiles({ data: { id: "a", type: "image/png" } })).toEqual([{ id: "a", type: "image/png" }]);
  });
  it("reads several uploaded files", () => {
    expect(parseUploadedFiles({ data: [{ id: "a", type: null }, { id: "b", type: "video/mp4" }] })).toEqual([
      { id: "a", type: null },
      { id: "b", type: "video/mp4" },
    ]);
  });
  it("ignores malformed responses", () => {
    expect(parseUploadedFiles(null)).toEqual([]);
    expect(parseUploadedFiles({ data: [null, { type: "x" }] })).toEqual([]);
  });
});
