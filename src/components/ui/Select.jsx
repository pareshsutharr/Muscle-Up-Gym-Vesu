const Select = ({ label, options = [], className = '', ...props }) => {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-studio-ink">{label}</span>
      <select
        className={`h-11 w-full rounded-xl border border-studio-line bg-white px-3 text-sm text-studio-ink outline-none ring-studio-cyan/40 transition focus:ring ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default Select;
