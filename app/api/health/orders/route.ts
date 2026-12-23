import { readPosifloraConfig } from "@/lib/posiflora";
import { createOrdersHealthHandler } from "@/lib/posiflora-order-health";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const check = createOrdersHealthHandler(() => {
  const config = readPosifloraConfig();
  return {
    // The current integration uses an API key; never open a legacy session
    // just to perform a recurring read-only monitoring check.
    config: config && "apiKey" in config ? config : null,
    storeId: process.env.POSIFLORA_STORE_ID,
  };
});

export async function GET() {
  return check();
}
