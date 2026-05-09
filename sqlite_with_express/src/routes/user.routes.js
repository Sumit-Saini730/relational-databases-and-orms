import express from "express";
import { createUserController, getAllUsersController, getUserByEmailController, loginController, logoutController, deleteUserController } from "../controllers/user.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", createUserController);
router.post("/login", loginController);
router.post("/logout", verifyJWT, logoutController);
router.get("/all-users", verifyJWT, getAllUsersController);
router.get("/:email", verifyJWT, getUserByEmailController);
router.delete("/:id", verifyJWT, deleteUserController);

export default router;