import { Router, type Request, type Response } from "express";
import { desc, eq } from "drizzle-orm";
import { AdminLoginSchema, UpdateServiceRequestSchema } from "@workspace/api-zod";
import { db, serviceRequests } from "@workspace/db";
import {
  clearAdminSession,
  createAdminSession,
  requireAdmin,
} from "../middlewares/admin-auth";

const router: Router = Router();

const ADMIN_USERNAME = process.env["ADMIN_USERNAME"] ?? "admin";
const ADMIN_PASSWORD = process.env["ADMIN_PASSWORD"] ?? "admin123";

router.post("/admin/login", (req: Request, res: Response) => {
  const parsed = AdminLoginSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const { username, password } = parsed.data;

  if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Invalid username or password" });
    return;
  }

  createAdminSession(res, username);
  res.json({ username });
});

router.post("/admin/logout", (_req: Request, res: Response) => {
  clearAdminSession(res);
  res.status(204).end();
});

router.get("/admin/me", requireAdmin, (req: Request, res: Response) => {
  res.json({ username: res.locals["adminUser"] });
});

router.get(
  "/admin/service-requests",
  requireAdmin,
  async (req: Request, res: Response) => {
    const filter = typeof req.query["status"] === "string" ? req.query["status"] : "all";

    let rows;
    if (filter !== "all") {
      rows = await db
        .select()
        .from(serviceRequests)
        .where(eq(serviceRequests.status, filter))
        .orderBy(desc(serviceRequests.createdAt));
    } else {
      rows = await db
        .select()
        .from(serviceRequests)
        .orderBy(desc(serviceRequests.createdAt));
    }

    res.json(rows);
  },
);

router.patch(
  "/admin/service-requests/:id",
  requireAdmin,
  async (req: Request, res: Response) => {
    const id = Number(req.params["id"]);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: "Invalid id" });
      return;
    }

    const parsed = UpdateServiceRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }

    const [updated] = await db
      .update(serviceRequests)
      .set({ status: parsed.data.status, updatedAt: new Date() })
      .where(eq(serviceRequests.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Service request not found" });
      return;
    }

    res.json(updated);
  },
);

router.delete(
  "/admin/service-requests/:id",
  requireAdmin,
  async (req: Request, res: Response) => {
    const id = Number(req.params["id"]);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: "Invalid id" });
      return;
    }

    const deleted = await db
      .delete(serviceRequests)
      .where(eq(serviceRequests.id, id))
      .returning({ id: serviceRequests.id });

    if (deleted.length === 0) {
      res.status(404).json({ error: "Service request not found" });
      return;
    }

    res.status(204).end();
  },
);

export default router;
