/** Minimal structured logger shared across architectural layers. */
export interface Logger {
  /** Logs a message at info level. */
  info: (message: string) => void;
}
