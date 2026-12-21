import { expect, test } from "@playwright/test";

const VIDEOS = [
  { name: "Lantern Hall", path: "/videos/garcia_lantern_hall.mp4?v=1" },
  { name: "Sienna Point", path: "/videos/sienna_point.mp4?v=1" },
];

for (const { name, path } of VIDEOS) {
  test(`${name} video file supports range requests`, async ({ request }) => {
    // Safari refuses to play video from a server that ignores Range.
    const response = await request.get(path, {
      headers: { Range: "bytes=0-1023" },
    });
    expect(response.status()).toBe(206);
    expect(response.headers()["content-type"]).toBe("video/mp4");
    expect((await response.body()).length).toBe(1024);
  });
}
