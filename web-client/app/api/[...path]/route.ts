import { environment } from "@/shared/config/environment";

const proxyRequest = async (request: Request): Promise<Response> => {
  try {
    const requestUrl = new URL(request.url);

    const targetUrl = new URL(
      `${requestUrl.pathname}${requestUrl.search}`,
      environment.backendUrl,
    );

    const headers = new Headers(request.headers);

    // Remove headers managed by the fetch implementation.
    headers.delete("host");
    headers.delete("connection");
    headers.delete("content-length");

    const hasBody = !["GET", "HEAD"].includes(request.method);

    const upstreamResponse = await fetch(targetUrl, {
      method: request.method,
      headers,
      ...(hasBody && { body: await request.arrayBuffer() }),
      cache: "no-store",
      redirect: "manual",
    });

    const responseHeaders = new Headers(upstreamResponse.headers);

    responseHeaders.delete("connection");
    responseHeaders.delete("transfer-encoding");

    return new Response(
      request.method === "HEAD" ? null : upstreamResponse.body,
      {
        status: upstreamResponse.status,
        statusText: upstreamResponse.statusText,
        headers: responseHeaders,
      },
    );
  } catch (error) {
    console.error("Backend proxy error:", error);

    return Response.json(
      { message: "Unable to connect to backend" },
      { status: 502 },
    );
  }
};

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
export const HEAD = proxyRequest;
export const OPTIONS = proxyRequest;
