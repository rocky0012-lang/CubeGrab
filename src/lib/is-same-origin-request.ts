export function isSameOriginRequest(request: Request, origin: string): boolean {
  let originUrl: URL;

  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }

  const expectedUrl = new URL(request.url);
  const requestHost = request.headers.get("host");
  if (requestHost) {
    expectedUrl.host = requestHost;
  }

  const forwardedProtocol = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim()
    .toLowerCase();

  if (forwardedProtocol === "http" || forwardedProtocol === "https") {
    expectedUrl.protocol = `${forwardedProtocol}:`;
  }

  return originUrl.origin === expectedUrl.origin;
}
