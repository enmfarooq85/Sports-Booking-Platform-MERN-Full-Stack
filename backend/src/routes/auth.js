import { Router } from "express";

import {
  Signup,
  Signin,
  SignOut,
  VerifyUserEmail,
  ForgotPassword,
  ResetPassword,
  ChangePassword,
} from "../controllers/auth.js";
import { AssignAccessAndRefereshTokens } from "../controllers/auth.js";
import { IsUserAuthenticated } from "../middlewares/auth.js";
import IsUserExist from "../middlewares/is-user.js";

const authRouter = Router();

// POST:
authRouter.post("/signup", Signup);
authRouter.post("/signin", Signin);
authRouter.post("/signout", IsUserAuthenticated, SignOut);
authRouter.post("/forgot-password", ForgotPassword);

// GET:
authRouter.get("/verify-email/:token", VerifyUserEmail);
authRouter.get("/authenticate", IsUserAuthenticated, IsUserExist);

// PUT:
authRouter.put("/change-password", IsUserAuthenticated, ChangePassword);
authRouter.put("/reset-password/:token", ResetPassword);
authRouter.put("/refresh-tokens/:userId", AssignAccessAndRefereshTokens);

export default authRouter;