import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

import User from "../models/user.js";
import {
  CLIENT_URL,
  EMAIL_APP_SECRET,
  EMAIL_VERIFICATION_EXPIRY,
  EMAIL_VERIFICATION_SECRET,
  SENDER_EMAIL,
} from "../secrets/secrets.js";
import ApiError from "../utils/api-error.js";
import { decodeToken } from "../helpers/auth.js";

export const SignupService = async (signupData) => {
  const existingUser = await User.findOne({
    email: signupData.email,
  });

  if (existingUser) {
    if (!existingUser.isVerified) {
      await SendEmailVerificationLinkService(
        existingUser._id,
        signupData.email,
        "email-verification",
        `${CLIENT_URL}/verify-email`,
        "Email Verification",
      );

      throw new ApiError({
        message:
          "This email is already registered but not verified. A new verification link has been sent.",
        statusCode: 400,
      });
    }

    throw new ApiError({
      message: "An account with this email already exists. Please login.",
      statusCode: 400,
    });
  }

  const hasAccess = signupData.role === "user";

  const user = await User.create({
    ...signupData,
    isVerified: false,
    hasAccess,
  });

  await SendEmailVerificationLinkService(
    user._id,
    signupData.email,
    "email-verification",
    `${CLIENT_URL}/verify-email`,
    "Email Verification",
  );

  return user;
};

export const SigninService = async (email, password) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError({
      message: "Invalid email or password.",
      statusCode: 401,
    });
  }

  const isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    throw new ApiError({
      message: "Invalid email or password.",
      statusCode: 401,
    });
  }

  if (!user.isVerified) {
    await SendEmailVerificationLinkService(
      user._id,
      email,
      "email-verification",
      `${CLIENT_URL}/verify-email`,
      "Email Verification",
    );

    throw new ApiError({
      message:
        "You must verify your account before login. A new verification link has been sent to your email.",
      statusCode: 403,
    });
  }

  const { accessToken, refreshToken } =
    await AssignAccessAndRefereshTokensService(user._id);

  const userResponse = user.toObject();

  delete userResponse.password;

  return {
    user: userResponse,
    accessToken,
    refreshToken,
  };
};

export const SignOutService = async (id) => {
  await User.findByIdAndUpdate(id, {
    $unset: {
      refreshToken: 1,
    },
  });
};

export const AssignAccessAndRefereshTokensService = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError({
      message: "User not found. Please register yourself first.",
      statusCode: 400,
    });
  }

  const accessToken = user.assignAccessToken();
  const refreshToken = user.assignRefreshToken();
  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });
  return { accessToken, refreshToken };
};

export const SendEmailVerificationLinkService = async (
  userId,
  receiverEmail,
  purpose,
  verificationLink,
  subject,
) => {
  const token = jwt.sign(
    { id: userId, purpose: purpose },
    EMAIL_VERIFICATION_SECRET,
    { expiresIn: EMAIL_VERIFICATION_EXPIRY },
  );
  verificationLink += `/${token}`;
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: SENDER_EMAIL,
      pass: EMAIL_APP_SECRET,
    },
  });
  const mailOptions = {
    from: `"Muhammad Farooq" <${SENDER_EMAIL}>`,
    to: receiverEmail,
    subject: `${subject}`,
    html: `<p>Please click on this link: <a href="${verificationLink}">CLICK HERE</a></p>`,
  };
  const info = await transporter.sendMail(mailOptions);
  return info;
};

export const VerifyUserEmailService = async (token) => {
  const decodedToken = decodeToken(token, EMAIL_VERIFICATION_SECRET);
  const user = await User.findById(decodedToken?.id);
  if (!user) {
    throw new ApiError({
      message: "User not found. Please register yourself first.",
      statusCode: 400,
    });
  }
  let updatedUser = await User.findByIdAndUpdate(
    user._id,
    { isVerified: true },
    { new: true },
  );
  return updatedUser;
};

export const ForgotPasswordService = async (email) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError({
      message:
        "If an account with this email exists, a password reset link has been sent.",
      statusCode: 400,
    });
  }
  await SendEmailVerificationLinkService(
    user._id,
    user.email,
    "password-reset-request",
    `${CLIENT_URL}/reset-password`,
    "Password Reset Request",
  );
};

export const ChangePasswordService = async (
  oldPassword,
  newPassword,
  email,
) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new ApiError({
      message: "User not found. Please register yourself first.",
      statusCode: 400,
    });
  }

  const isPasswordCorrect = await user.comparePassword(oldPassword);
  if (!isPasswordCorrect) {
    throw new ApiError({
      message: "Provided password is not correct.",
      statusCode: 400,
    });
  }

  if (await user.comparePassword(newPassword)) {
    throw new ApiError({
      message: "Please provide new password.",
      statusCode: 400,
    });
  }
  user.password = newPassword;
  await user.save();
  return user;
};

export const ResetPasswordService = async (token, newPassword) => {
  const decodedToken = decodeToken(token, EMAIL_VERIFICATION_SECRET);
  let user = await User.findById(decodedToken?.id).select("+password");
  if (!user) {
    throw new ApiError({
      message: "Invalid password reset request.",
      statusCode: 400,
    });
  }
  user.password = newPassword;
  await user.save();
  user = user.toObject();
  delete user.password;
  return user;
};
