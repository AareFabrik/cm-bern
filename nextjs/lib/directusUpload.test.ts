import { describe, expect, it } from "vitest";
import { buildMultipartStream, parseUploadedFiles, sanitizeFileName } from "./directusUpload";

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

function streamOf(...chunks: string[]) {
  const enc = new TextEncoder();
  return new ReadableStream<Uint8Array>({
    start(c) {
      for (const chunk of chunks) c.enqueue(enc.encode(chunk));
      c.close();
    },
  });
}

describe("buildMultipartStream", () => {
  it("emits fields, the file part, the body and the closing boundary", async () => {
    const stream = buildMultipartStream({
      boundary: "B",
      fields: { folder: "f1", title: "T" },
      fileName: "a.jpg",
      fileType: "image/jpeg",
      body: streamOf("abc", "def"),
    });
    const text = await new Response(stream).text();
    expect(text).toBe(
      '--B\r\nContent-Disposition: form-data; name="folder"\r\n\r\nf1\r\n' +
        '--B\r\nContent-Disposition: form-data; name="title"\r\n\r\nT\r\n' +
        '--B\r\nContent-Disposition: form-data; name="file"; filename="a.jpg"\r\nContent-Type: image/jpeg\r\n\r\n' +
        "abcdef\r\n--B--\r\n",
    );
  });
});

describe("sanitizeFileName", () => {
  it("decodes and keeps normal names", () => {
    expect(sanitizeFileName("IMG%20001.jpg")).toBe("IMG 001.jpg");
  });
  it("strips quotes, CR/LF, backslashes and path separators", () => {
    expect(sanitizeFileName('a"b\r\nc\\d/e.jpg')).toBe("abcde.jpg");
    expect(sanitizeFileName("..%2F..%2Fx.jpg")).toBe("....x.jpg");
    expect(sanitizeFileName("x%0D%0AInjected: 1.jpg")).toBe("xInjected: 1.jpg");
  });
  it("falls back for empty input", () => {
    expect(sanitizeFileName("")).toBe("upload");
    expect(sanitizeFileName(null)).toBe("upload");
    expect(sanitizeFileName('"/\\')).toBe("upload");
  });
  it("limits the length", () => {
    expect(sanitizeFileName("a".repeat(500))).toHaveLength(200);
  });
  it("tolerates bad URI encoding", () => {
    expect(sanitizeFileName("100%.jpg")).toBe("100%.jpg");
  });
});
