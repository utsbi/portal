import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/lib/data/projects";

const project = projects.find((entry) => entry.slug === "sienna-point-home");

describe("Sienna Point Home 3D model", () => {
  it("keeps its concept status, cover and nine gallery images", () => {
    expect(project?.status).toBe("concept");
    expect(project?.galleryImages).toHaveLength(9);
    expect(project?.coverImage).toBe(project?.galleryImages[0]);
  });

  it("points at a GLB that exists and matches the advertised size", () => {
    expect(project?.has3D).toBe(true);
    const file = project?.modelUrl?.split("?")[0] ?? "";
    const glb = readFileSync(path.join(process.cwd(), "public", file));
    expect(glb.toString("latin1", 0, 4)).toBe("glTF");
    expect(glb.readUInt32LE(8)).toBe(glb.byteLength);
    expect(project?.modelSizeMB).toBeCloseTo(glb.byteLength / 1e6, 0);
  });

  it("keeps every camera inside the zoom limits and above the ground clamp", () => {
    const limits = project?.cameraLimits;
    const cameras = [project?.defaultCamera, ...(project?.cameraPresets ?? [])];
    expect(cameras).toHaveLength(7);
    for (const camera of cameras) {
      if (!camera || !limits) throw new Error("camera or limits missing");
      const distance = Math.hypot(
        ...camera.position.map((value, axis) => value - camera.target[axis]),
      );
      expect(distance).toBeGreaterThanOrEqual(limits.minDistance);
      expect(distance).toBeLessThanOrEqual(limits.maxDistance);
      expect(camera.position[1]).toBeGreaterThanOrEqual(5);
    }
  });
});
