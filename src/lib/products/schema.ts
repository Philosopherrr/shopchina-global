/**
 * Runtime validation (Zod) for anything that enters the catalogue from outside
 * the app, i.e. marketplace adapter output. Invalid products are dropped, not
 * repaired, so bad upstream data can never reach customers.
 */
import { z } from "zod";
import { detectMarketplace } from "../marketplaces.ts";

const httpsUrl = z
  .string()
  .url()
  .max(2048)
  .refine((u) => u.startsWith("https://"), "must be https");

export const normalizedProductSchema = z
  .object({
    id: z.string().min(3).max(200),
    externalId: z.string().min(1).max(150),
    marketplace: z.enum(["1688", "taobao", "pinduoduo", "xianyu"]),
    title: z.string().min(1).max(300),
    originalTitle: z.string().max(500).optional(),
    titleTranslation: z.enum(["original_english", "machine", "human", "not_translated"]),
    description: z.string().max(20000).optional(),
    originalDescription: z.string().max(20000).optional(),
    images: z.array(httpsUrl).max(20),
    priceCny: z.number().nonnegative().finite().nullable(),
    priceCnyMax: z.number().nonnegative().finite().nullable().optional(),
    condition: z.enum(["new", "used", "unknown"]),
    category: z.string().min(1).max(100),
    variants: z.array(z.object({ name: z.string().max(60), options: z.array(z.string().max(100)).max(100) })).max(10),
    specs: z.array(z.object({ label: z.string().max(100), value: z.string().max(500) })).max(60),
    seller: z.object({ name: z.string().max(150), location: z.string().max(150).optional() }).optional(),
    /** Optional: some APIs supply no link. If present it must be https and on the product's marketplace (checked below). */
    sourceUrl: httpsUrl.nullable().optional(),
    isDemo: z.literal(false),
    fetchedAt: z.string().datetime(),
  })
  .refine((p) => p.id === `${p.marketplace}-${p.externalId}`, "id must equal marketplace-externalId")
  .refine((p) => {
    if (p.sourceUrl == null) return true;
    const d = detectMarketplace(p.sourceUrl);
    return d.ok && d.marketplace.id === p.marketplace;
  }, "sourceUrl must belong to the product's marketplace");

export function validateAdapterProducts(raw: unknown[]): { valid: z.infer<typeof normalizedProductSchema>[]; rejected: number } {
  const valid: z.infer<typeof normalizedProductSchema>[] = [];
  let rejected = 0;
  for (const item of raw) {
    const r = normalizedProductSchema.safeParse(item);
    if (r.success) valid.push(r.data);
    else rejected++;
  }
  return { valid, rejected };
}
