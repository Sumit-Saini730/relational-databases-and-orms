import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { initDB } from "./database/init.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
    await initDB();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`)
    });
}

startServer();