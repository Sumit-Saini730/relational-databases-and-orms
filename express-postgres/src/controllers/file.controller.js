import fs from "fs";
import csvParser from "csv-parser";
import { Parser } from "json2csv";
import ExcelJS from "exceljs";
import { createCSVUser, getAllCSVUsers, bulkInsertCSVUsers } from "../models/csv_users.model.js";
import { createExcelUsers, getAllExcelUsers, bulkInsertExcelUsers } from "../models/excel_users.model.js";

export async function uploadCSVFileController(req, res) {
    try {
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            })
        }

        // console.log(file);

        const results = await new Promise((resolve, reject) => {
            const rows = [];
            fs.createReadStream(file.path)
                .pipe(csvParser())
                .on("data", (data) => rows.push(data))
                .on("end", () => resolve(rows))
                .on("error", (error) => reject(error));
        });

        // console.log(results);

        await Promise.all(
            results.map((result) => createCSVUser(result))
        );

        fs.unlinkSync(file.path);


        return res.status(200).json({
            success: true,
            message: "File uploaded successfully",
            data: results
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export async function bulkInsertCSVUsersController(req, res) {
    try {
        const file = req.file;


        if (!file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            })
        }

        const results = await new Promise((resolve, reject) => {
            const rows = [];
            fs.createReadStream(file.path)
                .pipe(csvParser())
                .on("data", (data) => rows.push(data))
                .on("end", () => resolve(rows))
                .on("error", (error) => reject(error))
        })

        // validation

        await bulkInsertCSVUsers(results);

        await fs.promises.unlink(file.path);

        return res.status(200).json({
            success: true,
            message: "File uploaded successfully"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export async function downloadUsersCSV(req, res) {
    try {
        const users = await getAllCSVUsers();

        const fields = ["id", "name", "email", "age"];

        const json2csvParser = new Parser({ fields });

        const csv = json2csvParser.parse(users);

        res.header("Content-Type", "text/csv");

        res.attachment("users.csv");

        // res.setHeader("Content-Type", "text/csv");
        // res.setHeader("Content-Disposition", "attachment; filename=users.csv");

        return res.status(200).send(csv);
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export async function uploadExcelFileController(req, res) {
    try {
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            })
        }

        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(file.path);

        const worksheet = workbook.getWorksheet("Sheet1");

        if (!worksheet) {
            return res.status(400).json({
                success: false,
                message: "Sheet not found"
            })
        }

        const rows = [];

        worksheet.eachRow((row, rowNum) => {
            if (rowNum === 1) return;

            rows.push({
                name: row.getCell(1).value,
                email: row.getCell(2).value,
                age: row.getCell(3).value
            })
        })

        console.log(rows);

        await Promise.all(
            rows.map((row) => createExcelUsers(row))
        )

        await fs.promises.unlink(file.path);

        return res.status(200).json({
            success: true,
            message: "File uploaded successfully"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export async function bulkInsertExcelUsersController(req, res) {
    try {
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            })
        }

        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(file.path);

        const worksheet = workbook.getWorksheet("Sheet1");

        if (!worksheet) {
            return res.status(400).json({
                success: false,
                message: "Sheet not found"
            })
        }

        const rows = [];

        worksheet.eachRow((row, rowNum) => {
            if (rowNum === 1) return;

            rows.push({
                name: row.getCell(1).value,
                email: row.getCell(2).value,
                age: row.getCell(3).value
            })
        })

        console.log(rows);

        await bulkInsertExcelUsers(rows);

        await fs.promises.unlink(file.path);

        return res.status(200).json({
            success: true,
            message: "File uploaded successfully"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export async function downloadUsersExcel(req, res) {
    try {
        const users = await getAllExcelUsers();

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet("Sheet1");

        worksheet.columns = [
            { header: "ID", key: "id", width: 10 },
            { header: "Name", key: "name", width: 30 },
            { header: "Email", key: "email", width: 30 },
            { header: "Age", key: "age", width: 10 }
        ];

        worksheet.addRows(users);

        res.header("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");

        res.attachment("users.xlsx");


        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}