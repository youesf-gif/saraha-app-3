import multer from "multer";
import { AppError } from "../common/error/error.js";

function toBytes(size, unit) {
    switch (unit) {
        case "MB":
            return size * 1024 * 1024;
        case "KB":
            return size * 1024;
        default:
            return size;
    }
}

function multerUpload(fileSize) {
    return multer({
        limits: { fileSize },
        fileFilter: (req, file, cb) => {
            const allowedFiletypes = [
                "image/png",
                "image/jpeg",
                "image/jpg",
                "image/webp",
                "image/gif",
            ];

            if (!allowedFiletypes.includes(file.mimetype)) {
                return cb(new AppError("Invalid file format", 400));
            }

            cb(null, true);
        },
        storage: multer.diskStorage({
            destination: "uploads",
            filename: (req, file, cb) => {
                file.originalname = file.originalname.replace(/\s+/g, "-");
                cb(null, file.originalname);
            },
        }),
    });
}

function uploadFile(fieldName, fileSize) {
    return multerUpload(fileSize).single(fieldName);
}

function uploadFiles(fieldName, maxCount = 1, fileSize) {
    return multerUpload(fileSize).array(fieldName, maxCount);
}

export { uploadFile, uploadFiles, toBytes };
