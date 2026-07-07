export class ApiError extends Error {
  constructor(message = "The extraction service returned an error.") {
    super(message);
    this.name = "ApiError";
  }
}

export class NetworkTimeoutError extends Error {
  constructor(
    message = "The request timed out while contacting the extraction service.",
  ) {
    super(message);
    this.name = "NetworkTimeoutError";
  }
}

/** Maps any thrown value to a user-friendly message for display in the UI. */
export function getFriendlyErrorMessage(error: unknown): string {
  if (error instanceof NetworkTimeoutError || error instanceof ApiError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Something went wrong while extracting the documents.";
}
