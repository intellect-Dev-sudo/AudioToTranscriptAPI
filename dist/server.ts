import bodyParser from 'body-parser';
import cors from 'cors';
import express from 'express';
import { upload } from '../src/Audio/FileUpload';
import Connection from "../src/Database/Connection";

const app = express();
const port = 4001;
app.use(cors());
app.use(bodyParser.json());
const db = Connection.getInstance();
(async () => {
    try {
        await db.query("SELECT 1");
        console.log("Database connected successfully");
    } catch (err) {
        console.error("Database connection failed:", err);
        process.exit(1);
    }
})();
app.get("/", (req, res) => {
    res.send("Welcome to the Audio to Transcript API");
});
app.post("/upload", upload.single("audio"), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }
        res.json({
            message: "Audio uploaded successfully",
            file: req.file.filename,
        });
    } catch (err) {
        res.status(500).json({ error: "Internal Server Error" });
    }
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
