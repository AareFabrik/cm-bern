import { describe, expect, it } from "vitest";
import { toSubmissionMedia } from "./rides";

describe("toSubmissionMedia", () => {
  it("maps approved submission files to gallery media", () => {
    expect(
      toSubmissionMedia([
        {
          file: { id: "a", type: "image/jpeg", title: "Einsendung Critical Mass Juli 2026", width: 800, height: 600 },
          credit: "  Anna  Muster ",
        },
        { file: { id: "b", type: "video/mp4", title: null, width: null, height: null } },
      ]),
    ).toEqual([
      { id: "a", kind: "image", type: "image/jpeg", title: null, width: 800, height: 600, submitted: true, credit: "Anna Muster" },
      { id: "b", kind: "video", type: "video/mp4", title: null, width: null, height: null, submitted: true, credit: null },
    ]);
  });

  it("drops missing and non-media files", () => {
    expect(toSubmissionMedia([{ file: null }, { file: { id: "c", type: "application/pdf" } }])).toEqual([]);
  });
});
