/**
 * Central client-side error reporter.
 * Logs boundary errors so they can be inspected during development
 * and wired to a monitoring service later.
 */
export function reportError(error, context = {}) {
  const message =
    error instanceof Response
      ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`
      : error instanceof Error
        ? error.message
        : String(error);

  if (typeof window !== "undefined") {
    // eslint-disable-next-line no-console
    console.error("[app:error]", message, {
      route: window.location.pathname,
      ...context,
    });
  }
}
