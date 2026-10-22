import * as Yup from "yup";

export const signupYupSchema = Yup.object({
  name: Yup.string().min(2).max(50).required("Please enter name."),
  email: Yup.string().trim().email().required("Please enter valid email."),
  role: Yup.string()
    .oneOf(["user", "vendor"], "Role must be either user or vendor")
    .required("Role is required"),
  password: Yup.string()
    .min(8)
    .required("Please enter valid 8 characters long password."),
  cpassword: Yup.string()
    .required("Please enter confirm password.")
    .oneOf([Yup.ref("password")], "Password doesn't match."),
});

export const signinYupSchema = Yup.object({
  email: Yup.string().trim().email().required("Please enter valid email."),
  password: Yup.string()
    .min(8)
    .required("Please enter valid 8 characters long password."),
});

export const forgotPasswordYupSchema = Yup.object({
  email: Yup.string().trim().email().required("Please enter valid email."),
});

export const resetPasswordYupSchema = Yup.object({
  newPassword: Yup.string()
    .min(8)
    .required("Please enter valid 8 characters long password."),
  cPassword: Yup.string()
    .required("Please enter confirm password.")

    .oneOf([Yup.ref("newPassword")], "Password doesn't match."),
});
