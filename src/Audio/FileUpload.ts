import multer from "multer";
import fs from "node:fs";
import path from "node:path";

const Uploadspath = path.join(__dirname, '..', 'Audio');
if (!fs.existsSync(Uploadspath)) {
    fs.mkdirSync(Uploadspath, { recursive: true });
}
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, Uploadspath);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
})
const fileFilter = (req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedTypes = ['audio/mpeg', 'audio/wav', 'audio/x-wav', 'audio/x-mpeg'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only MP3 and WAV files are allowed.'));
    }
}
export const upload = multer({
    fileFilter: fileFilter,
    storage: storage,
    limits: { fileSize: 50 * 1024 * 1024 }
})