import { fileTypeFromBuffer } from "file-type";
import fs from "fs";
import { AppError } from "../common/error/error.js";

// allowed file types
const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "image/webp",
    "image/gif",
];

// Middleware to validate file type by magic number (file signatures)
export const fileValidation = async (req, res, next) => {
    const files = req.file ? [req.file] : req.files ? req.files : [];

    try {
        for (const file of files) {
            // get the file path
            const filePath = file.path;
            // read the file and return buffer
            const buffer = fs.readFileSync(filePath);
            // get the file type
            const type = await fileTypeFromBuffer(buffer);
            // validate
            if (!type || !allowedTypes.includes(type.mime))
                return next(new AppError("Invalid file type", 400));
        }
        return next();
    } catch (error) {
        for (const file of files) {
            if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
        }
        return next(new AppError("Internal server error", 500));
    }
};
