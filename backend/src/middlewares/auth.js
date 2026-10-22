import User from "../models/user.js";
import ApiResponse  from "../utils/api-response.js";
import  ApiError  from "../utils/api-error.js";
import { decodeToken } from "../helpers/auth.js";
import {
  ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET,
} from "../secrets/secrets.js";

export const IsUserAuthenticated = async (req, res, next) => {
  try {
    const accessToken =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");
    const refreshToken =
      req.cookies?.refreshToken ||
      req.header("Authorization")?.replace("Bearer ", "");
    if (!accessToken || !refreshToken) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: "Tokens not found. Please signin or signup.",
          statusCode: 400,
          success: false,
        })
      );
    }
    let decodedRefreshToken;
    try {
      decodedRefreshToken = decodeToken(refreshToken, REFRESH_TOKEN_SECRET);
    } catch (error) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: `Tokens-${error.message} Please sigin again.`,
          statusCode: error.statusCode,
          success: false,
        })
      );
    }
    let decodedAccessToken;
    try {
      decodedAccessToken = decodeToken(accessToken, ACCESS_TOKEN_SECRET);
    } catch (error) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: `Tokens-${error.message} Please sigin again.`,
          statusCode: error.statusCode,
          success: false,
        })
      );
    }
    const user = await User.findById(decodedRefreshToken?.id);
    if (!user) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: "User not found.",
          statusCode: 400,
          success: false,
        })
      );
    }
    req.user = user;
    next();
  } catch (error) {
    return next(
      new ApiError({
        message: "Please try again.",
        statusCode: 500,
      })
    );
  }
};