import { expect, test } from "@playwright/test";

const VIDEO_PATH = "/videos/garcia_lantern_hall.mp4?v=1";

test("Lantern Hall video file supports range requests", async ({ request }) => {
  // Safari refuses to play video from a server that ignores Range.
  const response = await request.get(VIDEO_PATH, {
    headers: { Range: "bytes=0-1023" },
  });
  expect(response.status()).toBe(206);
  expect(response.headers()["content-type"]).toBe("video/mp4");
  expect((await response.body()).length).toBe(1024);
});
