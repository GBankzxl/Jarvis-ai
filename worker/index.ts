interface Env {
  GROQ_API_KEY?: string;
  FISH_AUDIO_API_KEY?: string;
}

export default {
  async fetch(request: Request, _env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        app: "JARVIS",
        status: "online",
        integrations: {
          groq: Boolean(_env.GROQ_API_KEY),
          fishAudio: Boolean(_env.FISH_AUDIO_API_KEY)
        }
      });
    }

    return new Response("JARVIS API", { status: 200 });
  }
};