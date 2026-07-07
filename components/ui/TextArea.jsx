export default function TextArea({
  label,
  value,
  onChange,
  required = false,
  rows = 5,
  name,
}) {
  return (
    <div className="mb-4">
      <label className="block font-serif text-cream text-sm mb-2">{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        rows={rows}
        className="w-full bg-forest-dark/60 border border-gold/20 rounded-lg px-4 py-3 text-cream font-serif text-sm transition-colors duration-300 focus:border-gold resize-none"
      />
    </div>
  );
}
