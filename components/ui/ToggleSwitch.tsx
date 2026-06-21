type ToggleVariant = "primary" | "success";

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  variant?: ToggleVariant;
}

const activeColor: Record<ToggleVariant, string> = {
  primary: "bg-primary",
  success: "bg-success",
};

export function ToggleSwitch({ checked, onChange, label, variant = "primary" }: ToggleSwitchProps) {
  return (
    <div className="flex items-center gap-2">
      {label && <span className="text-sm text-foreground-subtle">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={[
          "relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent",
          "transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          checked ? activeColor[variant] : "bg-border",
        ].join(" ")}
      >
        <span
          className={[
            "pointer-events-none inline-block size-5 rounded-full bg-white shadow-card transition-transform duration-200",
            checked ? "translate-x-5" : "translate-x-0",
          ].join(" ")}
        />
      </button>
    </div>
  );
}
