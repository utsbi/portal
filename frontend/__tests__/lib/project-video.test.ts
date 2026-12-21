import { describe, expect, it } from "vitest";
import { getProjectVideo } from "@/lib/viewer/video";

describe("getProjectVideo()", () => {
  it("returns null without a usable URL", () => {
    expect(getProjectVideo()).toBeNull();
    expect(getProjectVideo("")).toBeNull();
  });

  it.each([
    "https://www.youtube.com/watch?v=uuex1wIOf8Y",
    "https://youtu.be/uuex1wIOf8Y",
    "https://www.youtube.com/embed/uuex1wIOf8Y",
  ])("reads the YouTube id from %s", (url) => {
    expect(getProjectVideo(url)).toEqual({
      kind: "youtube",
      id: "uuex1wIOf8Y",
    });
  });

  it("plays files under /videos directly", () => {
    const src = "/videos/garcia_lantern_hall.mp4?v=1";
    expect(getProjectVideo(src)).toEqual({ kind: "file", src });
  });

  it("does not treat MP4s on other hosts as files", () => {
    expect(getProjectVideo("https://example.com/videos/a.mp4")?.kind).not.toBe(
      "file",
    );
  });
});
