import jwt from "jsonwebtoken";
import { getUserById } from "../models/user.model.js";

export function verifyJWT(req, res, next) {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        if (!decodedToken.id) {
            return res.status(401).json({
                success: false,
                message: "Invalid token"
            })
        }

        const user = getUserById(decodedToken.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        req.user = user;

        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

// for roles later

// export function authorizeRoles(...roles){
//     return (req, res, next) => {
//         if(!roles.includes(req.user.role)){
//             return res.status(403).json({
//                 success: false,
//                 message: "Unauthorized"
//             })
//         }

//         next();
//     }
// }