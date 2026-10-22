import User from "../../models/user.js";
import { CLIENT_URL } from "../../secrets/secrets.js";
import ApiError from "../../utils/api-error.js";
import { SendEmailVerificationLinkService } from "../auth.js";


export const GetAdminUsersService = async ({ page = 1, limit = 10 }) => {
  const skip = (page - 1) * limit;

  const filter = {
    role: {
      $in: ["user", "vendor"],
    },
  };

  const [users, totalUsers] = await Promise.all([
    User.find(filter)
      .select("-password -refreshToken -accessToken")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    User.countDocuments(filter),
  ]);

  return {
    users,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      totalUsers,
      limit,
    },
  };
};

export const UpdateAdminUserService = async (userId, data) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError({
      statusCode: 400,
      message: "User not found.",
    });
  }

  // Do not allow admin accounts to be modified
  if (user.role === "admin") {
    throw new ApiError({
      statusCode: 400,
      message: "Admin users cannot be updated through this endpoint.",
    });
  }

  const emailChanged =
    data.email !== undefined &&
    data.email.toLowerCase() !== user.email.toLowerCase();

  if (emailChanged) {
    const newEmail = data.email.toLowerCase();

    // Check if another account already has this email
    const existingUser = await User.findOne({
      email: newEmail,
      _id: { $ne: userId },
    });

    if (existingUser) {
      throw new ApiError({
        statusCode: 400,
        message: "Email is already in use by another account.",
      });
    }

    // Update email
    user.email = newEmail;

    // New email must be verified again
    user.isVerified = false;

    await user.save();

    // Send verification email to the NEW email
    await SendEmailVerificationLinkService(
      user._id,
      user.email,
      "email-verification",
      `${CLIENT_URL}/verify-email`,
      "Email Verification",
    );

    return user;
  }

  if (data.name !== undefined) {
    user.name = data.name;
  }

  if (data.hasAccess !== undefined) {
    user.hasAccess = data.hasAccess;
  }

  if (data.isVerified !== undefined) {
    user.isVerified = data.isVerified;
  }

  const updatedUser = await user.save();

  return updatedUser;
};
