import { createUser, getAllUsers, getUserByEmail, deleteUser } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export function createUserController(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        const existingUser = getUserByEmail(email);

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword = bcrypt.hashSync(password, 10);

        const user = createUser(name, email, hashedPassword);

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user.lastInsertRowid
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export function loginController(req, res) {
    try {
        const { email, password } = req.body;

        const user = getUserByEmail(email);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isPasswordValid = bcrypt.compareSync(password, user.password);

        console.log(isPasswordValid)

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export function logoutController(req, res) {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        });

        return res.status(200).json({
            success: true,
            message: "Logout successful",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export function getAllUsersController(req, res) {
    try {
        const users = getAllUsers();

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export function getUserByEmailController(req, res) {
    try {
        const { email } = req.params;

        const user = getUserByEmail(email);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export function deleteUserController(req, res) {
    try {
        const { id } = req.params;

        const result = deleteUser(id);

        return res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: result.lastInsertRowid
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}