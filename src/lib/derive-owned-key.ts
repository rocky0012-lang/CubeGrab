
export function deriveOwnedKey(
  photoUrl: string,
  publicUrl: string,
  userId: string
): string | null {
  try {
    const publicBase = new URL(publicUrl);
    const storedUrl = new URL(photoUrl);

    // Only accept URLs from the configured public R2 domain.
    if (
      storedUrl.origin !== publicBase.origin ||
      storedUrl.search ||
      storedUrl.hash ||
      storedUrl.username ||
      storedUrl.password
    ) {
      return null;
    }

    const basePath = publicBase.pathname.replace(/\/+$/, "");
    const storedPath = storedUrl.pathname;

    if (!storedPath.startsWith(`${basePath}/`)) {
      return null;
    }

    const encodedKey = storedPath.slice(basePath.length + 1);

    // Decode each path segment independently.
    const key = encodedKey
      .split("/")
      .map((segment) => decodeURIComponent(segment))
      .join("/");

    // Only allow UUID-named photos in this user's own folder.
    const escapedUserId = userId.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const safeKeyPattern = new RegExp(
      `^profile-photos/${escapedUserId}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$`,
      "i"
    );

    return safeKeyPattern.test(key) ? key : null;
  } catch {
    return null;
  }
}
