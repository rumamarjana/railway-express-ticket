import { Router } from "express";
import { trainRouter } from "../modules/train/train.route.ts";
import { availabilityRouter } from "../modules/availability/availability.route.ts";
import {paymentRouter} from "../modules/payment/payment.route.ts";

const router = Router();
router.use('/train', trainRouter);
router.use('/payment',paymentRouter);
router.use('/availability', availabilityRouter);

export default router;  