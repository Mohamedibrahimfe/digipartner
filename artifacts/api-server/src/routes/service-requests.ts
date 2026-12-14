import { Router, type IRouter } from "express";
import { CreateServiceRequestBody } from "@workspace/api-zod";
import { db, serviceRequests } from "@workspace/db";

const router: IRouter = Router();

router.post("/service-requests", async (req, res) => {
  const parsed = CreateServiceRequestBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const [created] = await db
    .insert(serviceRequests)
    .values(parsed.data)
    .returning();

  res.status(201).json(created);
});

export default router;
