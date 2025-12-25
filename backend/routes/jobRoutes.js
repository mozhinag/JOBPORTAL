import express from "express"
import { addData, getAllData } from "../controllers/jobController.js";
const router = express.Router();

router.get('/', getAllData);
router.post('/', addData);

export default router
