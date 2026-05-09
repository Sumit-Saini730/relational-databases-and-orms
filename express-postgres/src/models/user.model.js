import pool from "../config/db.js";

export async function createUser(name, email, hashedPassword) {
    const query = `
        INSERT INTO users(name, email, password)
        VALUES($1, $2, $3)
        RETURNING *;
    `

    const values = [name, email, hashedPassword];

    const result = await pool.query(query, values);

    return result.rows[0];
}

export async function getUserByEmail(email) {
    const query = `
        SELECT * FROM users
        WHERE email = $1;
    `

    const values = [email];

    const result = await pool.query(query, values);

    return result.rows[0];
}

export async function getUserById(id) {
    const query = `
        SELECT * FROM users
        WHERE id = $1;
    `

    const values = [id];

    const result = await pool.query(query, values);

    return result.rows[0];
}

export async function getAllUsers() {
    const query = `
        SELECT * FROM users;
    `

    const result = await pool.query(query);

    return result.rows;
}

export async function deleteUser(id) {
    const query = `
        DELETE FROM users
        WHERE id = $1;
    `

    const values = [id];

    await pool.query(query, values);
}