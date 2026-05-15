import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

export const createUploadRouter = () => {
    const router = Router();
    const uploadDir = 'uploads';
    
    if (!fs.existsSync(uploadDir)){
        fs.mkdirSync(uploadDir);
    }

    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, uploadDir);
        },
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            cb(null, uniqueSuffix + path.extname(file.originalname));
        }
    });

    const upload = multer({ storage });

    router.post('/', upload.single('image'), (req, res) => {
        if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
        const imageUrl = `http://localhost:3001/uploads/${req.file.filename}`;
        res.json({ imageUrl });
    });

    return router;
};
