import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { bindings } from "../bindings.server";

// Lead capture for contact, free-trial and newsletter submissions.
// Persists to D1 when the binding is present; otherwise returns success (no crash).
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().min(1).max(120).optional(),
      email: z.string().email().max(160),
      phone: z.string().max(40).optional(),
      message: z.string().max(2000).optional(),
      type: z.enum(["contact", "newsletter", "trial"]).default("contact"),
    }),
  )
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (DB) {
      await DB.prepare(
        "INSERT INTO leads (name, email, phone, message, type, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      )
        .bind(
          data.name ?? "",
          data.email,
          data.phone ?? "",
          data.message ?? "",
          data.type,
          Date.now(),
        )
        .run();
    }
    return { ok: true as const };
  });
