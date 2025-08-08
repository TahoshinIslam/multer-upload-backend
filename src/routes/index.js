import { Router } from 'express';
import { upload } from '../middlewares/upload.js';
import { singleUpload } from '../controllers/uploadController.js';

const router = Router();

router.post('/upload', upload.single('file'), singleUpload);

export default router;