import jwt from "jsonwebtoken";
import ApiError from "../utils/api-error.js";

export const decodeToken = (token, tokenSecret) => {
  let decodedToken;
  try {
    decodedToken = jwt.verify(token, tokenSecret);
  } catch (error) {
    const message =
      error.name === "TokenExpiredError"
        ? "Token has expired."
        : "Invalid token.";
    throw new ApiError({
      message,
      statusCode: 400,
    });
  }
  return decodedToken;
};
