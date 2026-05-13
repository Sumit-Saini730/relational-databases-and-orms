import expess from "express";
import { verifyJWT } from "../middleware/auth.middleware.js";
import {
    createPostController,
    deletePostController,
    getAllPostsController,
    getPostByIdController,
    getPostWithUserController,
    updatePostController,
    getPostsWithAuthorsController,
    getPostsWithCursorPaginationController,
    getPostsWithOffsetPaginationController
} from "../controllers/post.controller.js";

const router = expess.Router();

router.post("/create", verifyJWT, createPostController);
router.get("/", verifyJWT, getAllPostsController);
router.get("/authors", verifyJWT, getPostsWithAuthorsController);
router.get("/user/:id", verifyJWT, getPostWithUserController);
router.get("/offset-pagination", verifyJWT, getPostsWithOffsetPaginationController);
router.get("/cursor-pagination", verifyJWT, getPostsWithCursorPaginationController);
router.get("/:id", verifyJWT, getPostByIdController);
router.put("/update/:id", verifyJWT, updatePostController);
router.delete("/:id", verifyJWT, deletePostController);


export default router;