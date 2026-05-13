import {
    createPost,
    deletePost,
    getAllPosts,
    getPostById,
    getPostWithUser,
    getPostsWithAuthors,
    updatePost,
    getPostsWithOffsetPagination,
    getPostsWithCursorPagination
} from "../models/post.model.js";

export async function createPostController(req, res) {
    try {
        const { user_id, title, content } = req.body;

        if (!user_id || !title || !content) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const post = await createPost(user_id, title, content);

        return res.status(201).json({
            success: true,
            message: "Post created successfully",
            data: post
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export async function getAllPostsController(req, res) {
    try {
        const posts = await getAllPosts();

        if (posts.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No posts found",
                data: []
            });
        }

        return res.status(200).json({
            success: true,
            message: "Posts fetched successfully",
            data: posts
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export async function getPostByIdController(req, res) {
    try {
        const { id } = req.params;

        const post = await getPostById(id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Post fetched successfully",
            data: post
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export async function getPostWithUserController(req, res) {
    try {
        const { id } = req.params;

        const post = await getPostWithUser(id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Post fetched successfully",
            data: post
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export async function getPostsWithAuthorsController(req, res) {
    try {
        const posts = await getPostsWithAuthors();

        if (posts.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No posts found",
                data: []
            });
        }

        return res.status(200).json({
            success: true,
            message: "Posts fetched successfully",
            data: posts
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export async function updatePostController(req, res) {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        const updates = {};

        if (title) updates.title = title;
        if (content) updates.content = content;

        const updatedPost = await updatePost(id, updates);

        if (!updatedPost) {
            return res.status(500).json({
                success: false,
                message: "Failed to update post"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Post updated successfully",
            data: updatedPost
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export async function deletePostController(req, res) {
    try {
        const { id } = req.params;

        await deletePost(id);
        // console.log(deletedPostId);

        // if (!deletedPostId) {
        //     return res.status(500).json({
        //         success: false,
        //         message: "Failed to delete post",
        //     });
        // }

        return res.status(200).json({
            success: true,
            message: `Post deleted successfully`,
            data: deletedPostId
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export async function getPostsWithOffsetPaginationController(req, res) {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const offset = (page - 1) * limit;

        const posts = await getPostsWithOffsetPagination(limit, offset);

        if (posts.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No post found",
                data: []
            })
        }

        return res.status(200).json({
            success: true,
            message: "Posts fetched successfully",
            data: posts
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export async function getPostsWithCursorPaginationController(req, res) {
    try {
        const limit = Number(req.query.limit) || 10;

        const cursor = req.query.cursor;

        const posts = await getPostsWithCursorPagination(cursor, limit);

        const nextCursor = posts.length > 0 ? posts[posts.length - 1].id : null;

        if (posts.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No post found",
                data: []
            })
        }

        return res.status(200).json({
            success: true,
            message: "Posts fetched successfully",
            data: {
                posts: posts,
                cursor: nextCursor
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}