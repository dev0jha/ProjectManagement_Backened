import { Router } from "express";
import {
  login,
  logoutUser,
  registerUser,
  forgotPasswordRequest,
  resetPassword,
  getcurrentUser,
  verifyEmail,
  resendEmailVerification,
  refreshAccessToken,
  changePassword
} from "../controllers/auth.controllers.js";
import { validate } from "../middlewares/validator.middleware.js";
import {
  userRegisterValidator,
  userForgotPasswordValidator,
  userResetPasswordValidator,
  userChangeCurrentPassword
} from "../vaildators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(userRegisterValidator(), validate, registerUser);
router.route("/login").post(login);
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/forgot-password").post(userForgotPasswordValidator(), validate, forgotPasswordRequest);
router.route("/reset-password/:resetToken").post(userResetPasswordValidator(), validate, resetPassword);
router.route("/current-user").get(verifyJWT, getcurrentUser);
router.route("/verify-email/:verificationToken").get(verifyEmail);
router.route("/resend-email-verification").post(resendEmailVerification);
router.route("/refresh-token").post(refreshAccessToken);
router.route("/change-password").post(verifyJWT, userChangeCurrentPassword(), validate, changePassword);

export default router;
