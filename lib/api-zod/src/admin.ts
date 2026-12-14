import * as zod from "zod";

export const AdminLoginSchema = zod.object({
  username: zod.string().min(1, "Username is required"),
  password: zod.string().min(1, "Password is required"),
});

export const ServiceRequestStatus = zod.enum([
  "pending",
  "contacted",
  "in-progress",
  "completed",
  "rejected",
]);

export const UpdateServiceRequestSchema = zod.object({
  status: ServiceRequestStatus,
});

export type AdminLogin = zod.infer<typeof AdminLoginSchema>;
export type UpdateServiceRequest = zod.infer<typeof UpdateServiceRequestSchema>;
export const ServiceRequestStatusValues = ServiceRequestStatus.options;
