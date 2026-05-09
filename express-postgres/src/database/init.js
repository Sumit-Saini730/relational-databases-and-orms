import pool from "../config/db.js";
import { createUsersTable } from "./user.table.js";
import { createPostsTable } from "./post.table.js";

export const initDB = async () => {
    try {
        await pool.query(createUsersTable);
        await pool.query(createPostsTable);

        console.log("Database initialized");
    } catch (error) {
        console.log("Database initialization failed", error);
        process.exit(1);
    }
}