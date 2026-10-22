import  ApiResponse  from "../utils/api-response.js";

const IsUserExist = (req, res) => {
  try {
    const user = {
      _id: req?.user?._id,
      name: req?.user?.name,
      email: req?.user?.email,
      role: req?.user?.role,
      isVerified: req?.user?.isVerified,
      hasAccess: req?.user?.hasAccess,
    };
    return res.status(200).send(
      new ApiResponse({
        data: user,
        message: "User is authenticated.",
        statusCode: 200,
        success: true,
      })
    );
  } catch (error) {
    return res.status(error?.statusCode).send(
      new ApiResponse({
        data: null,
        message: error?.message || "User is not signin. Please signin.",
        statusCode: error?.statusCode,
        success: false,
      })
    );
  }
};

export default IsUserExist;