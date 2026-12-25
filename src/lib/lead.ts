/** Posts a lead to /api/lead. Returns true only if the server accepted it. */
export async function submitLead(payload: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, page: typeof window !== "undefined" ? window.location.pathname : undefined }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export const isPhone = (v: string) => v.replace(/\D/g, "").length === 10;
export const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);
