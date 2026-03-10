export async function generateTextTo3D(prompt: string) {
  const res = await fetch('http://localhost:4000/api/ai/text-to-3d', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  return res.json();
}
