import { getUser, userLogin,userLogout,userRegister, userUpdate } from "../controllers/userController.js";
import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { singleUpload } from "../middlewares/multerData.js";

const router = express.Router();

router.route("/register").post(singleUpload,userRegister);
router.route("/login").post(userLogin);
router.route("/logout").get(userLogout);
router.route("/get/:id").get(getUser);
router.route("/update").post(isAuthenticated,singleUpload,userUpdate);

export default router;