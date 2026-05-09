import express from "express";
import {
    createUserController,
    deleteUserController,
    getAllUsersController,
    getUserByEmailController,
    getUserByIdController,
    loginController,
    logoutController
} from "../controllers/user.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", createUserController);
router.post("/login", loginController);
router.post("/logout", verifyJWT, logoutController);

router.get("/users", verifyJWT, getAllUsersController);

router.get("/email/:email", verifyJWT, getUserByEmailController);
router.get("/id/:id", verifyJWT, getUserByIdController);

router.delete("/:id", verifyJWT, deleteUserController);


export default router;