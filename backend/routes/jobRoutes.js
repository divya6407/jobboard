import { Router } from "express";
import { getJobs ,createJob,getJob,updateJob,deleteJob,getMyJobs} from "../controllers/jobController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get('/',getJobs);
router.post('/post-job',protect,authorize('employer'),createJob)
router.get('/my-jobs', protect, authorize('employer'), getMyJobs);
router.get('/:id',getJob);
router.put('/:id',protect,authorize('employer'),updateJob);
router.delete('/:id', protect, authorize('employer'),deleteJob);
export default router;