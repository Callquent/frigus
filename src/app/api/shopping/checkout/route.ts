import { handle, json } from "@/lib/server/http";
import { checkoutShopping } from "@/lib/server/shopping";

export async function POST() {
  return handle(async () => json(await checkoutShopping()));
}
