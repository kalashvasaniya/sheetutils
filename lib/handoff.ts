// Carries files from the home page drop zone to a tool page. Client-side
// navigation keeps this module alive, so the File objects never leave memory.

let pending: File[] = [];

export function setHandoff(files: File[]) {
  pending = files;
}

export function takeHandoff(): File[] {
  const files = pending;
  pending = [];
  return files;
}
