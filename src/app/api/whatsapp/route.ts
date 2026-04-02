import { NextResponse } from "next/server";

export async function POST(req: Request) {
  // Webhook for incoming WhatsApp messages or status updates
  // Typically called from Meta Graph API or Twilio WhatsApp API
  try {
    const body = await req.json();
    console.log("WhatsApp Webhook Payload:", body);
    
    // In production:
    // 1. Verify webhook signature
    // 2. Parse incoming message or status event
    // 3. Update Supabase DB order status if applicable
    
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}

export async function GET(req: Request) {
  // Meta webhook verification Challenge
  const url = new URL(req.url);
  const challenge = url.searchParams.get("hub.challenge");
  const verifyToken = url.searchParams.get("hub.verify_token");
  
  const MY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || "greenvibes_secret_123";

  if (verifyToken === MY_TOKEN && challenge) {
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Invalid token" }, { status: 403 });
}
