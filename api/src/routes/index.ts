import { Router } from "express";
import { trainRouter } from "../modules/train/train.route.ts";
import { availabilityRouter } from "../modules/availability/availability.route.ts";
import {paymentRouter} from "../modules/payment/payment.route.ts";
import { adminRouter } from "../modules/admin/admin.route.ts";

const router = Router();
router.use('/train', trainRouter);
// API_DESIGN.md documents the plural surface; keep the singular mount for compatibility.
router.use('/trains', trainRouter);
router.use('/payment',paymentRouter);
router.use('/availability', availabilityRouter);
router.use('/admin', adminRouter);

export default router;  