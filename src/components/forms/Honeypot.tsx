/** A field people never see. Bots fill it in, and /api/lead then drops the lead. */
export function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <input
      type="text"
      name="company_website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="hidden"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
