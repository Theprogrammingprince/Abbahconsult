import manifest from "./profile-manifest.json";

export interface ProfileDocument {
  originalName: string;
  fileName: string;
  path: string;
  format: string;
  sizeBytes: number;
  movedFrom: string;
}

export interface ProfilePicture {
  originalName: string;
  fileName: string;
  path: string;
  width: number;
  height: number;
  origBytes: number;
  sizeBytes: number;
  compressed: boolean;
}

export const profileDocuments: ProfileDocument[] = manifest.documents;
export const profilePictures: ProfilePicture[] = manifest.pictures;

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

/**
 * Derives a neutral display label strictly from the normalized filename
 * without inventing captions or descriptions.
 */
export function labelFromFileName(fileName: string): string {
  const withoutExt = fileName.replace(/\.[^.]+$/, "");
  return withoutExt
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
