import { NextResponse } from "next/server";

export async function POST(req: Request) {
  // Webhook for Twilio Programmable Voice
  // Returns TwiML describing how to handle the call
  
  const twiml = `
    <Response>
      <Say voice="Polly.Aditi">Welcome to Green Vibe Salad. Your health is our priority. Please wait while we connect you to our support agent.</Say>
      <Dial>
         <Number>+919899912259</Number>
      </Dial>
    </Response>
  `;

  return new NextResponse(twiml, {
    status: 200,
    headers: { "Content-Type": "text/xml" }
  });
}
