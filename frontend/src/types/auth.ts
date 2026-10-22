export interface SignupFormTypes {
  name: string;
  email: string;
  password: string;
  cpassword: string;
  role: "user" | "vendor";
}

export interface SigninFormTypes {
  email: string;
  password: string;
}

export interface ForgotPasswordFormTypes {
  email: string;
}

export interface ResetPasswordFormTypes {
  newPassword: string;
  cPassword: string;
}
