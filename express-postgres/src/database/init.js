import pool from "../config/db.js";
import { createUsersTable } from "./user.table.js";
import { createPostsTable } from "./post.table.js";
import { createCSVUsersTable } from "./csv_users.table.js";
import { createExcelUsersTable } from "./excel_users.table.js";

export const initDB = async () => {
    try {
        await pool.query(createUsersTable);
        await pool.query(createPostsTable);
        await pool.query(createCSVUsersTable);
        await pool.query(createExcelUsersTable);

        console.log("Database initialized");
    } catch (error) {
        console.log("Database initialization failed", error);
        process.exit(1);
    }
}