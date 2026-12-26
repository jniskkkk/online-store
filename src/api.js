export const API_URL = import.meta.env.VITE_API_URL;

// GET when there is no body, POST when there is one
export async function apiFetch(path, { body, token } = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: body ? "POST" : "GET",
      headers: {
        ...(body && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Can't reach the server. Wait a minute and try again.");
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const error = new Error(data?.error || "Something went wrong.");
    error.status = res.status;
    throw error;
  }
  return data;
}
