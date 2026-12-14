import { Router, type IRouter } from "express";
import healthRouter from "./health";
import serviceRequestsRouter from "./service-requests";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(serviceRequestsRouter);
router.use(adminRouter);

export default router;
