import express from "express";
import { upload } from "../middleware/multer.middleware.js";
import {
    uploadCSVFileController,
    downloadUsersCSV,
    bulkInsertCSVUsersController,
    uploadExcelFileController,
    bulkInsertExcelUsersController,
    downloadUsersExcel
} from "../controllers/file.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = express.Router();

export function homePage(req, res) {
    res.send(`
        <h1>File Operations</h1>

        <a href="/api/files/csv-page">
            <button>CSV Operations</button>
        </a>

        <a href="/api/files/excel-page">
            <button>Excel Operations</button>
        </a>
    `);
}

export function csvPage(req, res) {
    res.send(`
        <h1>CSV Download</h1>

        <a href="/api/files/download-csv">
            <button>Download CSV</button>
        </a>
    `);
}

export function excelPage(req, res) {
    res.send(`
        <h1>Excel Download</h1>

        <a href="/api/files/download-excel">
            <button>Download Excel</button>
        </a>
    `);
}

router.get("/", homePage);

router.get("/csv-page", csvPage);

router.get("/excel-page", excelPage);

router.post(
    "/upload-csv",
    upload.single("csvFile"),
    uploadCSVFileController
);

router.post(
    "/upload-excel",
    upload.single("excelFile"),
    uploadExcelFileController
);

router.get(
    "/download-csv",
    downloadUsersCSV
);

router.get(
    "/download-excel",
    downloadUsersExcel
);

router.post(
    "/bulk-insert-csv",
    bulkInsertCSVUsersController
);

router.post(
    "/bulk-insert-excel",
    bulkInsertExcelUsersController
);

export default router;