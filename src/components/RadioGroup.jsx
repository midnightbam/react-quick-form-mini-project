export default function RadioGroup({ options, name, selected, onChange, error }) {
  return (
    <div className="mb-4">
      {options.map((opt, index) => (
        <label key={index} className="block">
          <input
            type="radio"
            name={name}
            value={opt.title}
            checked={selected === opt.title}
            onChange={onChange}
            className="mr-2"
          />
          {opt.title} ({opt.year}) — {opt.director}
        </label>
      ))}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
