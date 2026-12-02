/** Use the original providers' size/format endpoints; never forward private URLs. */
export function optimizedImage(value: string, width: number): string {
  try {
    const url = new URL(value);
    if (url.hostname === 'miro.medium.com') {
      const id = url.pathname.split('/').pop();
      if (id) return `https://miro.medium.com/v2/resize:fit:${width}/format:webp/${id}`;
    }
    if (url.hostname === 'yt3.googleusercontent.com') return value.replace(/=s\d+/, `=s${width}`);
    return value;
  } catch { return value; }
}
