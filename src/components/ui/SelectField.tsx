import type { SelectOption } from '../../types/fleet';

interface SelectFieldProps<Value extends string> {
  label: string;
  value: Value;
  options: SelectOption<Value>[];
  onChange: (newValue: Value) => void;
  /** Puts the label beside the select instead of above it. */
  isLabelInline?: boolean;
}

export function SelectField<Value extends string>({
  label,
  value,
  options,
  onChange,
  isLabelInline = false,
}: SelectFieldProps<Value>) {
  const layoutClasses = isLabelInline ? 'flex-row items-center gap-3' : 'flex-col gap-1.5';

  return (
    <label className={`flex flex-1 text-sm font-semibold text-ink-soft ${layoutClasses}`}>
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as Value)}
        className="h-12 rounded-lg border border-line-strong bg-white px-3 text-base font-normal text-ink"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
