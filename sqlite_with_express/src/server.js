import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { initDB } from "./database/init.js";

const PORT = process.env.PORT || 8000;

initDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        })
    })
    .catch((error) => console.log(error));