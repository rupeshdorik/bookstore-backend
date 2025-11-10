import express from 'express';
import { protectRoute } from '../middleware/auth.middleware.js';
import { getOrderHistory, placeOrder } from '../controller/order.controller.js';
const router = express.Router();

router.post("/placeorder", protectRoute, placeOrder)
router.get("/history", protectRoute, getOrderHistory)
export default router;
