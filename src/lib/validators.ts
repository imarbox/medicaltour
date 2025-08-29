import { z } from "zod";

export const leadSchema = z.object({
  entityType: z.enum(["PROVIDER","DOCTOR","PACKAGE"]),
  entityId: z.string().min(1),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().nullable(),
  message: z.string().optional().nullable(),
  kvkkConsent: z.boolean().refine(v=>v===true, "consent-required"),
  filesJSON: z.array(z.object({ key:z.string(), url:z.string().url(), type:z.string(), size:z.number().max(10*1024*1024) })).optional().nullable(),
  turnstileToken: z.string().optional().nullable()
});



