import { Router, type IRouter } from "express";
import healthRouter from "./health";
import aiRouter from "./ai";
import biographyRouter from "./biography";

const router: IRouter = Router();

router.use(healthRouter);
router.use(aiRouter);
router.use(biographyRouter);

export default router;
