import express from 'express';
import { getMonitorData } from '../controllers/monitor.controller.js'; // I'll create this one
import { monitorAuth } from '../middleware/monitor.middleware.js';

const router = express.Router();

router.get('/', monitorAuth, getMonitorData);

export default router;
