export async function fetcher(url, body = {}, headers = {}) {
  const query = new URLSearchParams(body).toString();
  const fullUrl = query ? `${url}?${query}` : url;

  const respond = await fetch(fullUrl, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json;charset=UTF-8',
      Accept: 'application/json, text/plain, */*',
      'Cache-Control': 'no-cache',
      ...headers,
    },
  });
  const text = await respond.text();

  try {
    return JSON.parse(text);
  } catch (e) {
    return text;
  }
}
