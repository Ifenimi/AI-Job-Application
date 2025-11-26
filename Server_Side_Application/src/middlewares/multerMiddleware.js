// src/middlewares/multer.middleware.js
import multer from 'multer';
import path from 'path';

const storage = multer.memoryStorage(); // keep file in memory; you may switch to disk or cloud
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === '.pdf' || ext === '.docx' || ext === '.doc') cb(null, true);
    else cb(new Error('Only PDF/DOCX allowed'));
  },
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

export default upload;
