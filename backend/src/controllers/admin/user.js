import {
  GetAdminUsersService,
  UpdateAdminUserService,
} from "../../services/admin/user.js";
import ApiResponse from "../../utils/api-response.js";
import { updateAdminUserJoiSchema } from "../../validations/admin/user.js";

export const GetAdminUsers = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10),
    );

    const { users, pagination } = await GetAdminUsersService({
      page,
      limit,
    });

    return res.status(200).json(
      new ApiResponse({
        data: users,
        pagination,
        message: "Users fetched successfully",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).json(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to fetch users",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const UpdateAdminUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const { error, value } = updateAdminUserJoiSchema.validate(req.body);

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

    const updatedUser = await UpdateAdminUserService(userId, value);

    return res.status(200).json(
      new ApiResponse({
        data: updatedUser,
        message: "User updated successfully",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).json(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to update user",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};
