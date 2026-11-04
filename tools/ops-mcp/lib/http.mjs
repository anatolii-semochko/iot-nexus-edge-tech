// HTTP checks from this machine: status, time, redirect target, the TLS
// certificate's days left.
import net from "node:net";
import tls from "node:tls";

// Node tries each address family for 250 ms by default - too short for a far server when IPv6 is not routed here
net.setDefaultAutoSelectFamilyAttemptTimeout(Number(process.env.NE_OPS_FAMILY_ATTEMPT_MS ?? 2500));

const certCache = new Map();

/** Days until a host's certificate expires (null - not reachable over TLS). */
export function certDaysLeft(host, port = 443, timeoutMs = 10_000) {
  const key = `${host}:${port}`;
  if (!certCache.has(key)) {
    certCache.set(
      key,
      new Promise((resolve) => {
        const socket = tls.connect({ host, port, servername: host, timeout: timeoutMs }, () => {
          const cert = socket.getPeerCertificate();
          socket.end();
          resolve(cert?.valid_to ? Math.floor((Date.parse(cert.valid_to) - Date.now()) / 86_400_000) : null);
        });
        socket.on("error", () => resolve(null));
        socket.on("timeout", () => {
          socket.destroy();
          resolve(null);
        });
      }),
    );
  }
  return certCache.get(key);
}

/** One request, redirects not followed. */
export async function probe(url, { method = "GET", timeoutMs = 15_000 } = {}) {
  const started = Date.now();
  try {
    const res = await fetch(url, { method, redirect: "manual", signal: AbortSignal.timeout(timeoutMs) });
    const out = { url, status: res.status, ms: Date.now() - started };
    if (res.status >= 300 && res.status < 400) out.location = res.headers.get("location");
    out.contentType = res.headers.get("content-type") ?? undefined;
    return { ...out, res };
  } catch (err) {
    return { url, error: err.cause?.code ?? err.name ?? String(err), ms: Date.now() - started };
  }
}

export async function checkUrls(urls) {
  return Promise.all(
    urls.map(async (url) => {
      const { res, ...r } = await probe(url);
      await res?.body?.cancel();
      const u = new URL(url);
      if (u.protocol === "https:") r.certDaysLeft = await certDaysLeft(u.hostname, Number(u.port) || 443);
      return r;
    }),
  );
}
