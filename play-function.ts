// Supabase Edge Function named "play": gives logged-in students a signed Bunny link
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
};
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const auth = req.headers.get("Authorization") ?? "";
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: auth } } });
  const { data: { user } } = await db.auth.getUser(auth.replace("Bearer ", ""));
  if (!user) return reply({ error: "Not logged in" }, 401);

  const { id } = await req.json();
  const { data: lesson } = await db.from("lessons").select("file").eq("id", id).single();
  if (!lesson) return reply({ error: "No such lesson" }, 404);

  const library = Deno.env.get("BUNNY_LIBRARY_ID")!;
  const key = Deno.env.get("BUNNY_TOKEN_KEY")!;
  const expires = Math.floor(Date.now() / 1000) + 7200;
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key + lesson.file + expires));
  const token = [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return reply({ url: `https://iframe.mediadelivery.net/embed/${library}/${lesson.file}?token=${token}&expires=${expires}&autoplay=false` });
});
