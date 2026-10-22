import { Router } from "express";
import { IsUserAuthenticated } from "../../middlewares/auth.js";
import IsValidRole from "../../middlewares/is-valid-role.js";
import {
  GetAdminUsers,
  UpdateAdminUser,
} from "../../controllers/admin/user.js";

const adminUserRouter = Router();

adminUserRouter.get(
  "/users",
  IsUserAuthenticated,
  IsValidRole("admin"),
  GetAdminUsers,
);

adminUserRouter.put(
  "/user/by-id/:userId",
  IsUserAuthenticated,
  IsValidRole("admin"),
  UpdateAdminUser,
);

export default adminUserRouter;
