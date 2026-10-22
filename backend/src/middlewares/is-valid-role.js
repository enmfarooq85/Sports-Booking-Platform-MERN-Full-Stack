import ApiError  from "../utils/api-error.js";

const IsValidRole = (role) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      throw new ApiError({
        message: "Access denied. No role found.",
        statusCode: 400,
      });
    }
    if (req.user.role !== role || req.user.hasAccess === false) {
      throw new ApiError({
        message: "Access denied. Insufficient permissions.",
        statusCode: 400,
      });
    }
    next();
  };
};

export default IsValidRole;