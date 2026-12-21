/**
 * Where a project's walkthrough video plays from: a file under
 * public/videos, or YouTube.
 */
export type ProjectVideo =
  | { kind: "file"; src: string }
  | { kind: "youtube"; id: string };

const VIDEO_FILE = /^\/videos\/[\w-]+\.mp4(?:\?v=\d+)?$/;

export function getProjectVideo(url?: string): ProjectVideo | null {
  if (!url) return null;
  // Checked first: the YouTube pattern below also matches parts of file paths.
  if (VIDEO_FILE.test(url)) return { kind: "file", src: url };
  const id = url.match(/(?:v=|\/)([\w-]{11})/)?.[1];
  return id ? { kind: "youtube", id } : null;
}
