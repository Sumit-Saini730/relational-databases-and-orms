import db from "../config/db.js";

export function createUser(name, email, hashedPassword) {
    const statement = db.prepare(`
        INSERT INTO users(name, email, password)
        VALUES(?, ?, ?)
        RETURNING id, name, email;    
    `);

    return statement.get(name, email, hashedPassword);
}

export function getUserByEmail(email) {
    const statement = db.prepare(`
        SELECT * FROM users WHERE email = ?;
    `)

    return statement.get(email);
}

export function getAllUsers() {
    const statement = db.prepare(`
        SELECT id, name, email FROM users;
    `)

    return statement.all();
}

export function deleteUser(id) {
    const statement = db.prepare(`
        DELETE FROM users WHERE id = ?;
    `)

    return statement.run(id);
}

export function getUserById(id) {
    const statement = db.prepare(`
        SELECT id, name, email FROM users WHERE id = ?;
    `)

    return statement.get(id);
}

