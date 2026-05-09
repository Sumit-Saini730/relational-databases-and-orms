import db from "../config/db.js";

export function createPost(user_id, title, content) {
    const statement = db.prepare(`
        INSERT INTO posts(user_id, title, content)
        VALUES(?, ?, ?)
        RETURNING id, user_id, title, content, created_at;    
    `)

    return statement.get(user_id, title, content);
}

export function getAllPosts() {
    const statement = db.prepare(`
        SELECT id, user_id, title, content, created_at FROM posts;
    `)

    return statement.all();
}

export function getPostsWithAuthors() {
    const statement = db.prepare(`
        SELECT p.id, p.title, p.content, p.created_at, u.name AS author FROM posts p JOIN users u ON p.user_id = u.id;
    `)

    return statement.all();
}

export function getPostWithUser(id) {
    const statement = db.prepare(`
        SELECT p.id, p.title, p.content, p.created_at, u.name as author FROM posts p JOIN users u ON p.user_id = u.id WHERE p.id = ?;
    `)

    return statement.get(id);
}

export function getPostById(id) {
    const statement = db.prepare(`
        SELECT id, user_id, title, content, created_at FROM posts WHERE id = ?;
    `)

    return statement.get(id);
}

export function deletePost(id) {
    const statement = db.prepare(`
        DELETE FROM posts WHERE id = ?;
    `)

    return statement.run(id);
}

export function updatePost(id, updates) {
    const fields = [];
    const values = [];

    if (updates.title !== undefined) {
        fields.push("title = ?");
        values.push(updates.title);
    }

    if (updates.content !== undefined) {
        fields.push("content = ?");
        values.push(updates.content);
    }

    values.push(id);

    const statement = db.prepare(`
        UPDATE posts SET ${fields.join(", ")} WHERE id = ?
        RETURNING id, user_id, title, content, created_at;
    `)

    return statement.get(...values);
}