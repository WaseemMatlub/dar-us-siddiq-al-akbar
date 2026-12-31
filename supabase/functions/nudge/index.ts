// Supabase Edge Function "nudge": the app calls it right after a move in a match between friends. It sends the notices that
// the database has written (push_out) to the friend's device. It takes no input: nobody can write a message through it.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return new Response("{}", { status: 405, headers: CORS });
  const { data: rows } = await db.rpc("push_take");
  if (!rows?.length) return new Response("{}", { headers: CORS });
  const { data: k } = await db.from("push_keys").select("public_key, private_key").eq("id", 1).maybeSingle();
  if (!k) return new Response("{}", { headers: CORS });
  webpush.setVapidDetails("mailto:noreply@waseemmatlub.github.io", k.public_key, k.private_key);
  await Promise.all(rows.map(async (r: Record<string, string>) => {
    try {
      await webpush.sendNotification({ endpoint: r.endpoint, keys: { p256dh: r.p256dh, auth: r.auth } },
        JSON.stringify({ title: r.title, body: r.body, tag: r.tag, go: "archery" }), { TTL: 86400 });
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await db.from("push_subs").delete().eq("id", r.sub);   // the device unsubscribed
    }
  }));
  return new Response("{}", { headers: CORS });
});
