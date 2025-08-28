import { body } from "express-validator";

const userRegisterValidator = () => {
  return [
    body("email")
      .isEmail()
      .withMessage("Please provide a valid email")
      .notEmpty()
      .withMessage("Email is required"),
    body("username")
      .notEmpty()
      .withMessage("Username is required")
      .isString()
      .withMessage("Username must be a string"),
    body("password")
      .notEmpty()
      .withMessage("Password is required")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
    body("fullName")
      .notEmpty()
      .withMessage("Full name is required")
      .isString()
      .withMessage("Full name must be a string"),
    body("role")
      .optional()
      .isString()
      .withMessage("Role must be a string")
  ];
};
const userLoginValidator = () => {
  return [
    body("email")
      .isEmail()
      .withMessage("Please provide a valid email")
      .notEmpty()
      .withMessage("Email is required"),
    body("password")
      .notEmpty()
      .withMessage("Password is required")
  ];
}

const userForgotPasswordValidator = () => {
  return [
    body("email")
      .isEmail()
      .withMessage("Please provide a valid email")
      .notEmpty()
      .withMessage("Email is required")
  ];
};

const userResetPasswordValidator = () => {
  return [
    body("newPassword")
      .notEmpty()
      .withMessage("New password is required")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long")
  ];
};
const userChangeCurrentPassword =()=>{
  return [
    body("oldPassword")
      .notEmpty()
      .withMessage("Old password is required"),
    body("newPassword")
      .notEmpty()
      .withMessage("New password is required")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long")
    ]}

export { userRegisterValidator, userLoginValidator, userForgotPasswordValidator, userResetPasswordValidator, userChangeCurrentPassword };
