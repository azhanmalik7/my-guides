// Finishes the GitHub login and hands the token to the /admin page.
function page(message) {
  const msg = JSON.stringify(message).replace(/</g, "\\u003c");
  const html = `<!doctype html><meta charset="utf-8"><script>
(function () {
  var msg = ${msg};
  function receive(e) { window.opener.postMessage(msg, e.origin); }
  window.addEventListener("message", receive, false);
  window.opener.postMessage("authorizing:github", "*");
})();
</script>`;
  return new Response(html, { headers: { "Content-Type": "text/html;charset=UTF-8" } });
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = (request.headers.get("Cookie") || "").match(/oauth_state=([^;]+)/);
  if (!code || !state || !cookie || cookie[1] !== state) {
    return page("authorization:github:error:" + JSON.stringify({ message: "Login check failed. Try again." }));
  }
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });
  const data = await res.json();
  if (!data.access_token) {
    return page("authorization:github:error:" + JSON.stringify(data));
  }
  return page("authorization:github:success:" + JSON.stringify({ token: data.access_token, provider: "github" }));
}
