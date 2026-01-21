type LogLevel = "INFO" | "WARN" | "ERROR";

function log(level: LogLevel, message: string, meta?: unknown) {
  const timestamp = new Date().toISOString();
  const base = `[${timestamp}] [${level}] ${message}`;

  if (meta) {
    console.log(base, JSON.stringify(meta, null, 2));
  } else {
    console.log(base);
  }
}

export const logger = {
  info: (message: string, meta?: unknown) =>
    log("INFO", message, meta),

  warn: (message: string, meta?: unknown) =>
    log("WARN", message, meta),

  error: (message: string, meta?: unknown) =>
    log("ERROR", message, meta),
};
