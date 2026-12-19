// Starts the GitHub login for the /admin page (Decap CMS).
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const state = crypto.randomUUID();
  const gh = new URL("https://github.com/login/oauth/authorize");
  gh.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
  gh.searchParams.set("scope", "public_repo");
  gh.searchParams.set("state", state);
  gh.searchParams.set("redirect_uri", `${url.origin}/api/callback`);
  return new Response(null, {
    status: 302,
    headers: {
      Location: gh.toString(),
      "Set-Cookie": `oauth_state=${state}; HttpOnly; Secure; Path=/api; SameSite=Lax; Max-Age=600`,
    },
  });
}
