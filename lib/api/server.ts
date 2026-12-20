const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_BASE_URL) {
  throw new Error("API URL is not defined");
}

export async function serverFetch<T>(
  endpoint: string,
  revalidate: number | false = 60
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    next:
      revalidate === false
        ? { revalidate: 0 }
        : { revalidate },
  });

  if (!res.ok) {
    throw new Error(`Server API Error: ${res.status}`);
  }

  return res.json();
}
