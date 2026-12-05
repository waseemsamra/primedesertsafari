import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const id = body?.id;
    if (!id) return NextResponse.json({ ok: false }, { status: 400 });

    const { error } = await supabase.rpc("increment_tour_view", { tour_id: id });
    return NextResponse.json({ ok: !error });
  } catch {
    return NextResponse.json({ ok: false });
  }
}