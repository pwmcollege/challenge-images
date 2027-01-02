function host(r) {
    const port = r.variables.server_port;

    if (r.variables.http_host !== `127.0.0.1:${port}` || r.variables.http_sec_fetch_site !== "same-origin") {
        return "";
    }

    const uuid = process.env.PWN_WORKSPACE_UUID;
    const origin = r.variables.http_origin;

    if (!origin || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(uuid)) {
        return "";
    }

    const prefix = `https://${uuid}--${port}.`;

    if (!origin.startsWith(prefix)) {
        return "";
    }

    const domain = origin.slice(prefix.length);

    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.workspace\.pwn\.college$/.test(domain)) {
        return "";
    }

    return origin.slice("https://".length);
}

export default { host };
