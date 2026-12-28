export class ApiError extends Error {
  status: number;
  fields?: Record<string, string[] | undefined>;

  constructor(
    message: string,
    status: number,
    fields?: Record<string, string[] | undefined>
  ) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

export async function apiRequest<T>(
  url: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    body?: unknown;
    token?: string | null;
    formData?: FormData;
  } = {}
): Promise<T> {
  const headers: Record<string, string> = {};
  if (options.token) {
    headers['Authorization'] = `Bearer ${options.token}`;
  }
  let body: BodyInit | undefined;
  if (options.formData) {
    body = options.formData;
  } else if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(options.body);
  }

  const res = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body,
  });

  const data = (await res.json().catch(() => ({}))) as {
    error?: string;
    fields?: Record<string, string[] | undefined>;
  };

  if (!res.ok) {
    throw new ApiError(
      data.error || `Request failed (${res.status})`,
      res.status,
      data.fields
    );
  }

  return data as T;
}
