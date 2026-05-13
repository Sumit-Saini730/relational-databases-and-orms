import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import userRoutes from "./routes/user.routes.js";
import postRoutes from "./routes/post.routes.js";
import fileRoutes from "./routes/file.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());
// app.use(express.static("public"));

app.get("/", (req, res) => res.send("Hello World!"));

app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/files", fileRoutes);

app.use((err, req, res, next) => {
    return res.status(500).json({
        success: false,
        message: err.message
    });
});

export default app;