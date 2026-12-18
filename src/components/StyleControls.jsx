import { FONT_FAMILIES, FONT_WEIGHTS } from "../defaultConfig";

export function ToggleSwitch({ checked, onChange, ariaLabel }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      className={`toggle-switch ${checked ? "is-on" : ""}`}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-thumb" />
    </button>
  );
}

export function ColorInput({ label, value, onChange }) {
  return (
    <div className="control-field">
      <label>{label}</label>
      <div className="color-field">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span>{value.toUpperCase()}</span>
      </div>
    </div>
  );
}

export function NumberInput({
  label,
  value,
  onChange,
  min = 0,
  max = 500,
  step = 1,
  unit = "px",
}) {
  return (
    <div className="control-field">
      <label>{label}</label>
      <div className="unit-input">
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        {unit && <span>{unit}</span>}
      </div>
    </div>
  );
}

export function SelectInput({ label, value, options, onChange }) {
  return (
    <div className="control-field">
      <label>{label}</label>
      <select
        className="field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => {
          const optValue = typeof opt === "string" ? opt : opt.value;
          const optLabel =
            typeof opt === "string" ? opt.split(",")[0] : opt.label;
          return (
            <option key={optValue} value={optValue}>
              {optLabel}
            </option>
          );
        })}
      </select>
    </div>
  );
}

export function StyleToggles({ value, onChange }) {
  return (
    <div className="control-field">
      <label>Font Style</label>
      <div className="segmented-group">
        <button
          type="button"
          className={value.bold ? "seg-btn active" : "seg-btn"}
          onClick={() => onChange("bold", !value.bold)}
          title="Bold"
        >
          <strong>B</strong>
        </button>
        <button
          type="button"
          className={value.italic ? "seg-btn active" : "seg-btn"}
          onClick={() => onChange("italic", !value.italic)}
          title="Italic"
        >
          <em>I</em>
        </button>
        <button
          type="button"
          className={value.underline ? "seg-btn active" : "seg-btn"}
          onClick={() => onChange("underline", !value.underline)}
          title="Underline"
        >
          <u>U</u>
        </button>
      </div>
    </div>
  );
}

export function AlignmentControl({ value, onChange }) {
  return (
    <div className="control-field">
      <label>Alignment</label>
      <div className="segmented-group">
        {["left", "center", "right"].map((align) => (
          <button
            key={align}
            type="button"
            className={value === align ? "seg-btn active" : "seg-btn"}
            onClick={() => onChange(align)}
          >
            {align.charAt(0).toUpperCase() + align.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MarginsControl({ value, onChange }) {
  const sides = [
    { key: "marginTop", label: "Top" },
    { key: "marginRight", label: "Right" },
    { key: "marginBottom", label: "Bottom" },
    { key: "marginLeft", label: "Left" },
  ];

  return (
    <div className="sub-group">
      <p className="sub-group-title">Margins (px)</p>
      <div className="quad-grid">
        {sides.map((s) => (
          <div key={s.key} className="mini-field">
            <span>{s.label}</span>
            <input
              type="number"
              min={-40}
              max={100}
              value={value[s.key]}
              onChange={(e) => onChange(s.key, Number(e.target.value) || 0)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CornersControl({ label = "Corner Radius (px)", value, onChange }) {
  const corners = [
    { key: "radiusTopLeft", label: "Top Left" },
    { key: "radiusTopRight", label: "Top Right" },
    { key: "radiusBottomLeft", label: "Bottom Left" },
    { key: "radiusBottomRight", label: "Bottom Right" },
  ];

  return (
    <div className="sub-group">
      <p className="sub-group-title">{label}</p>
      <div className="quad-grid">
        {corners.map((c) => (
          <div key={c.key} className="mini-field">
            <span>{c.label}</span>
            <input
              type="number"
              min={0}
              max={60}
              value={value[c.key]}
              onChange={(e) =>
                onChange(c.key, Math.max(0, Number(e.target.value) || 0))
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TypographyGroup({ value, onChange, showWeight = true }) {
  return (
    <div className="style-block">
      <div className="two-col-grid">
        <ColorInput
          label="Color"
          value={value.color}
          onChange={(v) => onChange("color", v)}
        />
        <SelectInput
          label="Font Family"
          value={value.fontFamily}
          options={FONT_FAMILIES}
          onChange={(v) => onChange("fontFamily", v)}
        />
        <NumberInput
          label="Font Size"
          value={value.fontSize}
          min={10}
          max={40}
          onChange={(v) => onChange("fontSize", Math.max(10, v || 10))}
        />
        {showWeight && (
          <SelectInput
            label="Font Weight"
            value={value.fontWeight}
            options={FONT_WEIGHTS}
            onChange={(v) => onChange("fontWeight", Number(v))}
          />
        )}
        <StyleToggles value={value} onChange={onChange} />
        <AlignmentControl
          value={value.alignment}
          onChange={(v) => onChange("alignment", v)}
        />
      </div>
      <MarginsControl value={value} onChange={onChange} />
    </div>
  );
}

export function OptionStateGroup({ value, onChange }) {
  return (
    <div className="two-col-grid">
      <ColorInput
        label="Border Color"
        value={value.borderColor}
        onChange={(v) => onChange("borderColor", v)}
      />
      <ColorInput
        label="Text Color"
        value={value.textColor}
        onChange={(v) => onChange("textColor", v)}
      />
      <ColorInput
        label="Background Color"
        value={value.bgColor}
        onChange={(v) => onChange("bgColor", v)}
      />
      <NumberInput
        label="Border Width"
        value={value.borderWidth}
        min={0}
        max={8}
        onChange={(v) => onChange("borderWidth", Math.max(0, v || 0))}
      />
      <SelectInput
        label="Font Family"
        value={value.fontFamily}
        options={FONT_FAMILIES}
        onChange={(v) => onChange("fontFamily", v)}
      />
      <NumberInput
        label="Font Size"
        value={value.fontSize}
        min={10}
        max={28}
        onChange={(v) => onChange("fontSize", Math.max(10, v || 10))}
      />
      <SelectInput
        label="Font Weight"
        value={value.fontWeight}
        options={FONT_WEIGHTS}
        onChange={(v) => onChange("fontWeight", Number(v))}
      />
      <StyleToggles value={value} onChange={onChange} />
      <AlignmentControl
        value={value.alignment}
        onChange={(v) => onChange("alignment", v)}
      />
    </div>
  );
}

export function ButtonStyleGroup({ value, onChange }) {
  return (
    <div className="style-block">
      <div className="setting-row compact">
        <div>
          <strong>Occupy Full Width</strong>
          <small>Stretch button across the container width.</small>
        </div>
        <ToggleSwitch
          checked={value.fullWidth}
          ariaLabel="Occupy Full Width"
          onChange={(checked) => onChange("fullWidth", checked)}
        />
      </div>

      <div className="two-col-grid">
        <ColorInput
          label="Border Color"
          value={value.borderColor}
          onChange={(v) => onChange("borderColor", v)}
        />
        <ColorInput
          label="Text Color"
          value={value.textColor}
          onChange={(v) => onChange("textColor", v)}
        />
        <ColorInput
          label="Background Color"
          value={value.bgColor}
          onChange={(v) => onChange("bgColor", v)}
        />
        <SelectInput
          label="Font"
          value={value.fontFamily}
          options={FONT_FAMILIES}
          onChange={(v) => onChange("fontFamily", v)}
        />
        <NumberInput
          label="Font Size"
          value={value.fontSize}
          min={10}
          max={28}
          onChange={(v) => onChange("fontSize", Math.max(10, v || 10))}
        />
        <NumberInput
          label="Border Width"
          value={value.borderWidth}
          min={0}
          max={8}
          onChange={(v) => onChange("borderWidth", Math.max(0, v || 0))}
        />
        <NumberInput
          label="Height"
          value={value.height}
          min={28}
          max={80}
          onChange={(v) => onChange("height", Math.max(28, v || 28))}
        />
        {!value.fullWidth && (
          <NumberInput
            label="Width"
            value={value.width}
            min={80}
            max={260}
            onChange={(v) => onChange("width", Math.max(80, v || 80))}
          />
        )}
        <StyleToggles value={value} onChange={onChange} />
        <AlignmentControl
          value={value.alignment}
          onChange={(v) => onChange("alignment", v)}
        />
      </div>

      <CornersControl value={value} onChange={onChange} />
      <MarginsControl value={value} onChange={onChange} />
    </div>
  );
}
