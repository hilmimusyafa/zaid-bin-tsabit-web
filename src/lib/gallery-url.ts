const GOOGLE_DRIVE_HOST = "drive.google.com";
const APPS_SCRIPT_HOST = "script.google.com";
const DRIVE_ID_PATTERN = /^[a-zA-Z0-9_-]+$/;

export function extractGoogleDriveFolderId(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.hostname !== GOOGLE_DRIVE_HOST) {
      return null;
    }

    const folderMatch = url.pathname.match(/\/folders\/([a-zA-Z0-9_-]+)/);
    const id = folderMatch?.[1] ?? url.searchParams.get("id");

    return id && DRIVE_ID_PATTERN.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function isGoogleDriveFolderUrl(value: string): boolean {
  return extractGoogleDriveFolderId(value) !== null;
}

export function isAppsScriptWebAppUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return (
      url.protocol === "https:" &&
      url.hostname === APPS_SCRIPT_HOST &&
      url.pathname.includes("/macros/") &&
      /\/exec\/?$/.test(url.pathname)
    );
  } catch {
    return false;
  }
}

export function createGalleryValidationUrl(value: string): string | null {
  if (!isAppsScriptWebAppUrl(value)) return null;

  const url = new URL(value.trim());
  url.searchParams.set("route", "validate");
  return url.toString();
}
