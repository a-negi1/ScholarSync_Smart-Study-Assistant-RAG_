export function mongoOptions(env = process.env) {
  const options = { serverSelectionTimeoutMS: 10000, socketTimeoutMS: 45000 };
  const host = env.MONGODB_PROXY_HOST?.trim();
  const port = env.MONGODB_PROXY_PORT?.trim();
  const username = env.MONGODB_PROXY_USERNAME;
  const password = env.MONGODB_PROXY_PASSWORD;

  if (!host) {
    if (port || username || password) {
      throw new Error("MONGODB_PROXY_HOST is required when proxy settings are supplied.");
    }
    return options;
  }

  const proxyPort = Number(port || 1080);
  if (!Number.isInteger(proxyPort) || proxyPort < 1 || proxyPort > 65535) {
    throw new Error("MONGODB_PROXY_PORT must be an integer from 1 to 65535.");
  }
  if (Boolean(username) !== Boolean(password)) {
    throw new Error("Set both MONGODB_PROXY_USERNAME and MONGODB_PROXY_PASSWORD for proxy authentication.");
  }

  options.proxyHost = host;
  options.proxyPort = proxyPort;
  if (username) {
    options.proxyUsername = username;
    options.proxyPassword = password;
  }
  return options;
}
