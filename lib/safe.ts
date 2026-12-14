/** Only same-site paths, to prevent open redirects. */
export const safePath = (p: unknown, fallback = "/app") => (typeof p === "string" && /^\/(?![\/\\])[\w\-./?=&%]*$/.test(p) ? p : fallback);
