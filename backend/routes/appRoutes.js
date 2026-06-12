import { Router } from "express";
import { applytoJob, getapplications, getMyApplications, updateStatus } from "../controllers/appController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js"; // ✅ added

const router = Router();

router.get('/my', protect, authorize('seeker'), getMyApplications);
router.post('/:jobId', protect, authorize('seeker'), upload.single('resume'), applytoJob); // ✅ added upload
router.patch('/:id/status', protect, authorize('employer'), updateStatus);
router.get('/:jobId', protect, authorize('employer'), getapplications);

export default router;