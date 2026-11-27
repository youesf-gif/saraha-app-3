import { Router } from "express";
import { toBytes, uploadFile } from "../../middleware/multer.middleware.js";
import { fileValidation } from "../../middleware/fileValdation.middleware.js";

const userRouter = Router();

userRouter.post(
    "/upload-profile-pic",
    uploadFile("pp", toBytes(5, "MB")),
    fileValidation,
    (req, res, next) => {
        console.log(req.file);
        res.send("File uploaded successfully");
    },
);

export default userRouter;
