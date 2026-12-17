export async function blogFetcher(url) {
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/vnd.forem.api-v1+json',
      'User-Agent': 'JeanNunesSite/1.0 (https://jeanvidalnunes.dev)',
    },
  });

  if (!res.ok) {
    return null;
  }

  return res.json();
}
