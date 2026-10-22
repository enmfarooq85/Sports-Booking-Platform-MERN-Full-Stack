import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = path.join(process.cwd(), "src", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueFileId = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const filename = `${file.fieldname}-${uniqueFileId}-${file.originalname}`;
    req.uploadedFiles = req.uploadedFiles || [];
    req.uploadedFiles.push(path.join("uploads", filename));
    cb(null, filename);
  },
});

const Multer = multer({
  storage: storage,
  limits: { fileSize: 500 * 1024 },
  fileFilter: (req, file, cb) => {
    if (req.files && req.files > 0 && req.files.length < 4) {
      return cb(new Error("Please upload the valid images."), false);
    }
    const allowedMimeTypes = ["image/webp"];
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return cb(
        new Error("Invalid file type. Only WEBP Format is allowed."),
        false
      );
    }
    cb(null, true);
  },
});

export default Multer;