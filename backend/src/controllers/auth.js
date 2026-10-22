import mongoose from "mongoose";

import {
  AssignAccessAndRefereshTokensService,
  ChangePasswordService,
  ForgotPasswordService,
  ResetPasswordService,
  SigninService,
  SignOutService,
  SignupService,
  VerifyUserEmailService,
} from "../services/auth.js";
import {
  signupJoiSchema,
  signinJoiSchema,
  verifyUserEmailJoiSchema,
  forgotPasswordJoiSchema,
  resetPasswordJoiSchema,
  changePasswordJoiSchema,
} from "../validations/auth.js";
import ApiResponse from "../utils/api-response.js";
import { COOKIE_OPTIONS } from "../constants/constants.js";
import {
  ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET,
} from "../secrets/secrets.js";
import { decodeToken } from "../helpers/auth.js";

export const Signup = async (req, res) => {
  try {
    const { error } = signupJoiSchema.validate(req.body);
    if (error) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: error?.details[0].message,
          statusCode: 400,
          success: false,
        }),
      );
    }

    if (req.body.role == "admin") {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: "Role can only be user or vendor.",
          statusCode: 400,
          success: false,
        }),
      );
    }

    const user = await SignupService(req.body);
    return res.status(200).send(
      new ApiResponse({
        data: user,
        message:
          "User registered successfully. A verification link has been sent to your email.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "User registeration failed. Please try again.",
        statusCode: error?.statusCode,
        success: false,
      }),
    );
  }
};

export const Signin = async (req, res) => {
  try {
    const { error } = signinJoiSchema.validate(req.body);

    if (error) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: error.details[0].message,
          statusCode: 400,
          success: false,
        }),
      );
    }

    const { email, password } = req.body;

    const { user, accessToken, refreshToken } = await SigninService(
      email,
      password,
    );

    return res
      .status(200)
      .cookie("accessToken", accessToken, COOKIE_OPTIONS)
      .cookie("refreshToken", refreshToken, COOKIE_OPTIONS)
      .send(
        new ApiResponse({
          data: user,
          message: "User signed in successfully.",
          statusCode: 200,
          success: true,
        }),
      );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Signin failed. Please try again.",
        statusCode: error?.statusCode,
        success: false,
      }),
    );
  }
};

export const AssignAccessAndRefereshTokens = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: "Invalid user id.",
          statusCode: 400,
          success: false,
        }),
      );
    }
    const extractedAccessToken =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");
    const extractedRefreshToken =
      req.cookies?.refreshToken ||
      req.header("Authorization")?.replace("Bearer ", "");
    if (extractedAccessToken && extractedRefreshToken) {
      try {
        const decodedAccessToken = decodeToken(
          extractedAccessToken,
          ACCESS_TOKEN_SECRET,
        );
        const decodedRefreshToken = decodeToken(
          extractedRefreshToken,
          REFRESH_TOKEN_SECRET,
        );
        if (
          decodedAccessToken.id === userId &&
          decodedRefreshToken.id === userId
        ) {
          const accessTokenRemaining =
            decodedAccessToken.exp - Math.floor(Date.now() / 1000);
          const refreshTokenRemaining =
            decodedRefreshToken.exp - Math.floor(Date.now() / 1000);
          return res.status(200).send(
            new ApiResponse({
              data: {
                tokensValid: true,
                accessTokenExpiresIn: accessTokenRemaining,
                refreshTokenExpiresIn: refreshTokenRemaining,
              },
              message: "You already have valid tokens.",
              statusCode: 200,
              success: true,
            }),
          );
        }
      } catch {}
    }
    const { accessToken, refreshToken } =
      await AssignAccessAndRefereshTokensService(userId);
    return res
      .status(200)
      .cookie("accessToken", accessToken, COOKIE_OPTIONS)
      .cookie("refreshToken", refreshToken, COOKIE_OPTIONS)
      .send(
        new ApiResponse({
          data: {
            tokensValid: false,
            newTokensIssued: true,
          },
          message: "Tokens generated and assigned successfully.",
          statusCode: 200,
          success: true,
        }),
      );
  } catch (error) {
    return res.status(error?.statusCode).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Token generation failed. Please try again.",
        statusCode: error?.statusCode,
        success: false,
      }),
    );
  }
};

export const SignOut = async (req, res) => {
  try {
    const { id } = req?.user;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: "Invalid user id.",
          statusCode: 400,
          success: false,
        }),
      );
    }
    await SignOutService(id);
    return res
      .status(200)
      .clearCookie("accessToken", COOKIE_OPTIONS)
      .clearCookie("refreshToken", COOKIE_OPTIONS)
      .send(
        new ApiResponse({
          data: null,
          message: "User Signout successfully.",
          statusCode: 200,
          success: true,
        }),
      );
  } catch (error) {
    return res.status(error?.statusCode).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Signout failed. Please try again.",
        statusCode: error?.statusCode,
        success: false,
      }),
    );
  }
};

export const VerifyUserEmail = async (req, res) => {
  try {
    const { token } = req.params;
    const { error } = verifyUserEmailJoiSchema.validate(req.params);
    if (error) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: error?.details[0].message,
          statusCode: 400,
          success: false,
        }),
      );
    }
    const user = await VerifyUserEmailService(token);
    return res.status(200).send(
      new ApiResponse({
        data: user,
        message: "Email is verified successfully. Now you can signin.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Email verification failed. Please try again.",
        statusCode: error?.statusCode,
        success: false,
      }),
    );
  }
};

export const ChangePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const { error } = changePasswordJoiSchema.validate(req.body);
    if (error) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: error?.details[0].message,
          statusCode: 400,
          success: false,
        }),
      );
    }
    await ChangePasswordService(oldPassword, newPassword, req?.user?.email);
    return res.status(200).send(
      new ApiResponse({
        data: null,
        message: "Password changed successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error.statusCode).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Password change request failed. Please try again.",
        statusCode: error.statusCode,
        success: true,
      }),
    );
  }
};

export const ForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const { error } = forgotPasswordJoiSchema.validate(req.body);
    if (error) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: error?.details[0].message,
          statusCode: 400,
          success: false,
        }),
      );
    }
    await ForgotPasswordService(email);
    return res.status(200).send(
      new ApiResponse({
        data: null,
        message:
          "Password reset request successfully approved. Please check your email.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Forgot Password request failed. Please try again.",
        statusCode: error.statusCode,
        success: false,
      }),
    );
  }
};

export const ResetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { newPassword } = req.body;
    const resetPasswordData = {
      token,
      newPassword,
    };
    const { error } = resetPasswordJoiSchema.validate(resetPasswordData);
    if (error) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: error?.details[0].message,
          statusCode: 400,
          success: false,
        }),
      );
    }
    await ResetPasswordService(token, newPassword);
    return res.status(200).send(
      new ApiResponse({
        data: null,
        message: "Your password is successfully changed. Now you can signin.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Password changing failed. Please try again.",
        statusCode: error?.statusCode,
        success: false,
      }),
    );
  }
};
