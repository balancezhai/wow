// Deploy separately as a Cloudflare module worker.
export default {
  async fetch(request) {
    const {pathname} = new URL(request.url);
    if (request.method !== "GET" || !/^\/character\/[a-z]{2,12}\/(Icecrown|Lordaeron|Blackrock|Onyxia)\/profile$/i.test(pathname))
      return new Response("Unknown profile", {status:404});
    const upstream = await fetch("https://armory.warmane.com"+pathname,{redirect:"error"});
    return new Response(upstream.body,{
      status:upstream.status,
      headers:{"Content-Type":"text/plain; charset=utf-8","Access-Control-Allow-Origin":"*",
        "X-Content-Type-Options":"nosniff","Cache-Control":"public, max-age=300"}
    });
  }
};
