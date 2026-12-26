import { sanitizePhoto } from "../utils/sanitize-photos.js";

export type PublicPhoto = ReturnType<typeof sanitizePhoto>;