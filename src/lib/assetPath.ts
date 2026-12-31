const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/ziyad-raziq-portfolio" : "";

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  if (BASE_PATH && path.startsWith(BASE_PATH)) return path;
  return `${BASE_PATH}${path}`;
}
