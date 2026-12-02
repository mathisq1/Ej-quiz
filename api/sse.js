// Same-origin streaming test (Edge runtime): 4 server-sent events, one every 700 ms.
export const config = { runtime: 'edge' };
export default async function handler() {
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 1; i <= 4; i++) {
        controller.enqueue(enc.encode(`data: ${JSON.stringify({ i, t: Date.now() })}\n\n`));
        await new Promise(r => setTimeout(r, 700));
      }
      controller.close();
    }
  });
  return new Response(stream, { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' } });
}
