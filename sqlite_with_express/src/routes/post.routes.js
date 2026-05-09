import expess from "express";
import { verifyJWT } from "../middleware/auth.middleware.js";
import {
    createPostController,
    deletePostController,
    getAllPostsController,
    getPostByIdController,
    getPostWithUserController,
    updatePostController,
    getPostsWithAuthorsController
} from "../controllers/post.controller.js";

const router = expess.Router();

router.post("/create", verifyJWT, createPostController);
router.get("/authors", verifyJWT, getPostsWithAuthorsController);
router.get("/user/:id", verifyJWT, getPostWithUserController);
router.get("/", verifyJWT, getAllPostsController);
router.get("/:id", verifyJWT, getPostByIdController);
router.put("/update/:id", verifyJWT, updatePostController);
router.delete("/delete/:id", verifyJWT, deletePostController);

export default router;