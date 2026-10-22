import path from "path";
import fs from "fs";
import { v2 as cloudinary } from "cloudinary";

import {
  CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET,
  CLOUDINARY_CLOUD_NAME,
} from "../secrets/secrets.js";
import ApiError from "../utils/api-error.js";

// Cloudinary configs
cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
});

export const uploadFiles = async (fileDestination, fileName) => {
  const filePath = path.join(fileDestination, fileName);
  const uploadResult = await cloudinary.uploader.upload(filePath, {
    folder: "PlayBook",
    transformation: [
      { width: 800, crop: "scale" },
      { fetch_format: "webp" },
      { quality: "auto:low" },
    ],
  });
  fs.unlinkSync(filePath);
  return uploadResult;
};

export const deleteFileFromCloudinary = async (imagePublicId) => {
  await cloudinary.uploader.destroy(imagePublicId);
};
