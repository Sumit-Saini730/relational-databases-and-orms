import db from "../config/db.js";
import { createUsersTable } from "./user.table.js";
import { createPostsTable } from "./post.table.js";

export async function initDB() {

    db.prepare(createUsersTable).run();

    db.prepare(createPostsTable).run();

    // later we can add more tables

    console.log("Database initialized");
}