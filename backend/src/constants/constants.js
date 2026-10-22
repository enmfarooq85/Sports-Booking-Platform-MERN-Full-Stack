// Local Imports
import { NODE_ENV } from "../secrets/secrets.js";

export const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: NODE_ENV === "production",
  sameSite: NODE_ENV === "production" ? "None" : "Lax",
};