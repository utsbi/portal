import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/lib/data/projects";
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

describe("project video data", () => {
  it("only references video files that exist", () => {
    for (const project of projects) {
      const video = getProjectVideo(project.videoUrl);
      if (video?.kind !== "file") continue;
      const file = path.join(process.cwd(), "public", video.src.split("?")[0]);
      expect(existsSync(file), project.slug).toBe(true);
    }
  });

  it("adds the Sienna Point video without changing its concept entry", () => {
    const project = projects.find((p) => p.slug === "sienna-point-home");
    expect(project?.status).toBe("concept");
    expect(project?.galleryImages).toHaveLength(9);
    expect(getProjectVideo(project?.videoUrl)?.kind).toBe("file");
  });
});
