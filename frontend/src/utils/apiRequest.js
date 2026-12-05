export async function apiRequest(url, method, body, token, tokenSetup) {
  const response = await fetch(url, {
    method: method,
    body: method === "GET" ? undefined : JSON.stringify(body),
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json; charset=UTF-8",
    },
  });

  if (response.status === 401) {
    tokenSetup(null, false);
  }

  return response;
}
