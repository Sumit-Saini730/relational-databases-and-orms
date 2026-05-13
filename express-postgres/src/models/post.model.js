import pool from "../config/db.js";

export async function createPost(user_id, title, content) {
    const query = `
        INSERT INTO posts(user_id, title, content)
        VALUES($1, $2, $3)
        RETURNING id, user_id, title, content, created_at;
    `

    const values = [user_id, title, content];

    const result = await pool.query(query, values);

    return result.rows[0];
}

export async function getAllPosts() {
    const query = `
        SELECT id, user_id, title, content, created_at FROM posts;
    `

    const result = await pool.query(query);

    return result.rows;
}

export async function getPostsWithOffsetPagination(limit, offset) {
    const query = `
        SELECT id, user_id, title, content, created_at FROM posts ORDER BY created_at DESC LIMIT $1 OFFSET $2;
    `

    const values = [limit, offset]

    const result = await pool.query(query, values);

    return result.rows;
}

export async function getPostsWithCursorPagination(cursor, limit) {

    let query;
    let values;
    if (cursor) {
        query = `
            SELECT id, user_id, title, content, created_at FROM posts WHERE id < $1 ORDER BY id DESC LIMIT $2;
        `
        values = [cursor, limit]
    } else {
        query = `
            SELECT id, user_id, title, content, created_at FROM posts ORDER BY id DESC LIMIT $1;
        `
        values = [limit]
    }

    const result = await pool.query(query, values);

    return result.rows;
}

export async function getPostById(id) {
    const query = `
        SELECT id, user_id, title, content, created_at FROM posts WHERE id = $1;
    `

    const values = [id];

    const result = await pool.query(query, values);

    return result.rows[0];
}

export async function getPostWithUser(id) {
    const query = `
        SELECT p.id, p.title, p.content, p.created_at, u.name as author FROM posts p JOIN users u ON p.user_id = u.id WHERE p.id = $1;
    `

    const values = [id];

    const result = await pool.query(query, values);

    return result.rows[0];
}

export async function getPostsWithAuthors() {
    const query = `
        SELECT p.id, p.title, p.content, p.created_at, u.name AS author FROM posts p JOIN users u ON p.user_id = u.id;
    `

    const result = await pool.query(query);

    return result.rows;
}

export async function updatePost(id, updates) {
    const fields = [];
    const values = [];

    if (updates.title !== undefined) {
        values.push(updates.title);
        fields.push(`title = $${values.length}`);
    }

    if (updates.content !== undefined) {
        values.push(updates.content);
        fields.push(`content = $${values.length}`);
    }

    values.push(id);

    const query = `
        UPDATE posts SET ${fields.join(", ")} WHERE id = $${values.length}
        RETURNING id, user_id, title, content, created_at;
    `

    const result = await pool.query(query, values);

    return result.rows[0];
}

export async function deletePost(id) {
    const query = `
        DELETE FROM posts WHERE id = $1;
    `

    const values = [id];

    await pool.query(query, values);
}