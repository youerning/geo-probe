export type ProviderApiErrorOptions = {
  status?: number;
  retryable?: boolean;
  code?: string;
};

export class ProviderApiError extends Error {
  status: number;
  retryable: boolean;
  code?: string;

  constructor(message: string, options: ProviderApiErrorOptions = {}) {
    super(message);
    this.name = "ProviderApiError";
    this.status = options.status ?? 0;
    this.retryable = options.retryable ?? false;
    this.code = options.code;
  }
}

export class ProviderConfigError extends ProviderApiError {
  constructor(message: string, options: ProviderApiErrorOptions = {}) {
    super(message, { ...options, retryable: false, code: options.code ?? "missing_config" });
    this.name = "ProviderConfigError";
  }
}
