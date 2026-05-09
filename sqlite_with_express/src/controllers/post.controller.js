import { createPost, deletePost, getAllPosts, getPostById, getPostWithUser, getPostsWithAuthors, updatePost } from "../models/post.model.js";

export function createPostController(req, res) {
    try {
        const { user_id, title, content } = req.body;

        if (!user_id || !title || !content) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const post = createPost(user_id, title, content);

        if (!post) {
            return res.status(500).json({
                success: false,
                message: "Failed to create post"
            });
        }

        return res.status(201).json({
            success: true,
            message: "Post created successfully",
            data: post
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export function getAllPostsController(req, res) {
    try {
        const posts = getAllPosts();

        if (posts.length === 0) {
            return res.status(500).json({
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
        })
    }
}

export function getPostByIdController(req, res) {
    try {
        const { id } = req.params;

        const post = getPostById(id);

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
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export function getPostWithUserController(req, res) {
    try {
        const { id } = req.params;

        const post = getPostWithUser(id);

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
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export function getPostsWithAuthorsController(req, res) {
    try {
        const posts = getPostsWithAuthors();

        console.log(posts);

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
        })
    }
}

export function updatePostController(req, res) {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        const updates = {};

        if (title) updates.title = title;
        if (content) updates.content = content;

        const updatedPost = updatePost(id, updates);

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
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export function deletePostController(req, res) {
    try {
        const { id } = req.params;

        const deletedPostId = deletePost(id);
        console.log(deletedPostId);

        if (!deletedPostId) {
            return res.status(500).json({
                success: false,
                message: "Failed to delete post",
            });
        }

        return res.status(200).json({
            success: true,
            message: `Post deleted successfully`,
            data: deletedPostId
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}