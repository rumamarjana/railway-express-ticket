import { Router } from "express";
import { trainRouter } from "../modules/train/train.route.ts";
import { availabilityRouter } from "../modules/availability/availability.route.ts";
import {paymentRouter} from "../modules/payment/payment.route.ts";
import { adminRouter } from "../modules/admin/admin.route.ts";

const router = Router();
router.use('/train', trainRouter);
router.use('/payment',paymentRouter);
router.use('/availability', availabilityRouter);
router.use('/admin', adminRouter);

export default router;  