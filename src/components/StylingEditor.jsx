import { useState } from "react";
import { ChevronDown, ChevronUp, Upload } from "lucide-react";
import {
  ButtonStyleGroup,
  ColorInput,
  CornersControl,
  MarginsControl,
  NumberInput,
  OptionStateGroup,
  SelectInput,
  ToggleSwitch,
  TypographyGroup,
} from "./StyleControls";

const SECTIONS = [
  { id: "A", title: "Appearance" },
  { id: "B", title: "Question Title Styling" },
  { id: "C", title: "Subtitle Styling" },
  { id: "D", title: "Option List Style" },
  { id: "E", title: "Selected Option Styling" },
  { id: "F", title: "Unselected Option Styling" },
  { id: "G", title: "Additional Comment Styling" },
  { id: "H", title: "CTA Button Styling" },
  { id: "I", title: "Cross Button Styling" },
  { id: "J", title: "Thank You Page Styling" },
];

export default function StylingEditor({ styling, onUpdateSection }) {
  const [openSections, setOpenSections] = useState({
    A: true,
    B: false,
    C: false,
    D: false,
    E: false,
    F: false,
    G: false,
    H: false,
    I: false,
    J: false,
  });

  const toggleSection = (id) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllOpen = (isOpen) => {
    const next = {};
    SECTIONS.forEach((s) => {
      next[s.id] = isOpen;
    });
    setOpenSections(next);
  };

  const updateField = (section) => (field, value) => {
    onUpdateSection(section, { [field]: value });
  };

  const updateThankYouSub = (sub) => (field, value) => {
    onUpdateSection("thankYou", {
      [sub]: { ...styling.thankYou[sub], [field]: value },
    });
  };

  const [crossUploadError, setCrossUploadError] = useState("");

  const handleCustomCrossUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setCrossUploadError("Icon file must be 2 MB or smaller.");
      e.target.value = "";
      return;
    }
    if (!file.type.startsWith("image/")) {
      setCrossUploadError("Please upload a valid image or SVG icon.");
      e.target.value = "";
      return;
    }
    setCrossUploadError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUpdateSection("crossButton", { customIcon: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const renderSectionBody = (id) => {
    switch (id) {
      case "A":
        return (
          <div className="style-block">
            <div className="two-col-grid">
              <ColorInput
                label="Background Color"
                value={styling.appearance.bgColor}
                onChange={(v) => updateField("appearance")("bgColor", v)}
              />
              <NumberInput
                label="Display Delay"
                value={styling.appearance.displayDelay}
                min={0}
                max={60}
                unit="sec"
                onChange={(v) =>
                  updateField("appearance")(
                    "displayDelay",
                    Math.max(0, v || 0)
                  )
                }
              />
              <ColorInput
                label="Backdrop Color"
                value={styling.appearance.backdropColor}
                onChange={(v) =>
                  updateField("appearance")("backdropColor", v)
                }
              />
              <div className="control-field">
                <label>
                  Backdrop Opacity:{" "}
                  {Math.round(styling.appearance.backdropOpacity * 100)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={styling.appearance.backdropOpacity}
                  onChange={(e) =>
                    updateField("appearance")(
                      "backdropOpacity",
                      Number(e.target.value)
                    )
                  }
                />
              </div>
            </div>
            <CornersControl
              value={styling.appearance}
              onChange={updateField("appearance")}
            />
          </div>
        );

      case "B":
        return (
          <TypographyGroup
            value={styling.questionTitle}
            onChange={updateField("questionTitle")}
          />
        );

      case "C":
        return (
          <TypographyGroup
            value={styling.subtitle}
            onChange={updateField("subtitle")}
          />
        );

      case "D":
        return (
          <div className="style-block">
            <div className="two-col-grid">
              <SelectInput
                label="Option Layout"
                value={styling.optionList.layout}
                options={[
                  { label: "Radio Style", value: "radio" },
                  { label: "Checkbox Style", value: "checkbox" },
                  { label: "Filled Option", value: "filled" },
                  { label: "Alternative Layout", value: "alternative" },
                ]}
                onChange={(v) => updateField("optionList")("layout", v)}
              />
              <NumberInput
                label="Option Height"
                value={styling.optionList.optionHeight}
                min={28}
                max={80}
                onChange={(v) =>
                  updateField("optionList")(
                    "optionHeight",
                    Math.max(28, v || 28)
                  )
                }
              />
              <NumberInput
                label="Bullet Spacing"
                value={styling.optionList.bulletSpacing}
                min={0}
                max={32}
                onChange={(v) =>
                  updateField("optionList")(
                    "bulletSpacing",
                    Math.max(0, v || 0)
                  )
                }
              />
              <NumberInput
                label="Option Spacing"
                value={styling.optionList.optionSpacing}
                min={0}
                max={32}
                onChange={(v) =>
                  updateField("optionList")(
                    "optionSpacing",
                    Math.max(0, v || 0)
                  )
                }
              />
            </div>
            <CornersControl
              value={styling.optionList}
              onChange={updateField("optionList")}
            />
          </div>
        );

      case "E":
        return (
          <OptionStateGroup
            value={styling.selectedOption}
            onChange={updateField("selectedOption")}
          />
        );

      case "F":
        return (
          <OptionStateGroup
            value={styling.unselectedOption}
            onChange={updateField("unselectedOption")}
          />
        );

      case "G":
        return (
          <OptionStateGroup
            value={styling.commentBox}
            onChange={updateField("commentBox")}
          />
        );

      case "H":
        return (
          <ButtonStyleGroup
            value={styling.ctaButton}
            onChange={updateField("ctaButton")}
          />
        );

      case "I":
        return (
          <div className="style-block">
            <div className="setting-row compact">
              <div>
                <strong>Enable Cross Button</strong>
                <small>Show close button in top corner of survey.</small>
              </div>
              <ToggleSwitch
                checked={styling.crossButton.enabled}
                ariaLabel="Enable Cross Button"
                onChange={(checked) =>
                  updateField("crossButton")("enabled", checked)
                }
              />
            </div>

            <div className="two-col-grid">
              <SelectInput
                label="Predefined Cross Style"
                value={styling.crossButton.preset}
                options={[
                  { label: "Minimal (×)", value: "minimal" },
                  { label: "Circle Badge", value: "circle" },
                  { label: "Square Badge", value: "square" },
                  { label: "Outline Ring", value: "outline" },
                ]}
                onChange={(v) => updateField("crossButton")("preset", v)}
              />
              <NumberInput
                label="Button Size"
                value={styling.crossButton.size}
                min={18}
                max={48}
                onChange={(v) =>
                  updateField("crossButton")("size", Math.max(18, v || 18))
                }
              />
              <ColorInput
                label="Cross Color"
                value={styling.crossButton.crossColor}
                onChange={(v) => updateField("crossButton")("crossColor", v)}
              />
              <ColorInput
                label="Fill Color"
                value={styling.crossButton.fillColor}
                onChange={(v) => updateField("crossButton")("fillColor", v)}
              />
              <ColorInput
                label="Stroke Color"
                value={styling.crossButton.strokeColor}
                onChange={(v) => updateField("crossButton")("strokeColor", v)}
              />
            </div>

            <div className="sub-group">
              <p className="sub-group-title">Upload Custom Cross Icon</p>
              <div className="image-upload-box">
                <input
                  id="cross-icon-upload"
                  type="file"
                  accept="image/*"
                  className="image-file-input"
                  onChange={handleCustomCrossUpload}
                />
                <label
                  htmlFor="cross-icon-upload"
                  className="image-upload-trigger"
                >
                  <Upload size={14} />
                  {styling.crossButton.customIcon
                    ? "Change Custom Icon"
                    : "Upload Custom Icon"}
                </label>
                {styling.crossButton.customIcon && (
                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={() =>
                      updateField("crossButton")("customIcon", null)
                    }
                  >
                    Reset to Default
                  </button>
                )}
              </div>
              {crossUploadError && (
                <p className="field-error" role="alert">
                  {crossUploadError}
                </p>
              )}
            </div>

            <MarginsControl
              value={styling.crossButton}
              onChange={updateField("crossButton")}
            />
          </div>
        );

      case "J":
        return (
          <div className="style-block">
            <p className="sub-section-label">Thank You Title</p>
            <TypographyGroup
              value={styling.thankYou.title}
              onChange={updateThankYouSub("title")}
              showWeight={false}
            />

            <p className="sub-section-label">Thank You Subtitle</p>
            <TypographyGroup
              value={styling.thankYou.subtitle}
              onChange={updateThankYouSub("subtitle")}
              showWeight={false}
            />

            <p className="sub-section-label">Image Styling</p>
            <div className="two-col-grid">
              <NumberInput
                label="Image Width"
                value={styling.thankYou.image.width}
                min={40}
                max={240}
                onChange={(v) =>
                  updateThankYouSub("image")("width", Math.max(40, v || 40))
                }
              />
              <NumberInput
                label="Image Height"
                value={styling.thankYou.image.height}
                min={40}
                max={220}
                onChange={(v) =>
                  updateThankYouSub("image")("height", Math.max(40, v || 40))
                }
              />
            </div>
            <MarginsControl
              value={styling.thankYou.image}
              onChange={updateThankYouSub("image")}
            />

            <p className="sub-section-label">Thank You Button Styling</p>
            <ButtonStyleGroup
              value={styling.thankYou.button}
              onChange={updateThankYouSub("button")}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="editor-content">
      <div className="styling-toolbar">
        <span className="muted">10 styling sections (A–J)</span>
        <div className="toolbar-actions">
          <button
            type="button"
            className="secondary-sm-btn"
            onClick={() => setAllOpen(true)}
          >
            Expand All
          </button>
          <button
            type="button"
            className="secondary-sm-btn"
            onClick={() => setAllOpen(false)}
          >
            Collapse All
          </button>
        </div>
      </div>

      {SECTIONS.map((sec) => {
        const isOpen = openSections[sec.id];
        return (
          <div className="section-card" key={sec.id}>
            <button
              type="button"
              className="accordion-header"
              onClick={() => toggleSection(sec.id)}
              aria-expanded={isOpen}
            >
              <div className="accordion-title">
                <span className="section-tag">{sec.id}</span>
                <h2>{sec.title}</h2>
              </div>
              <span className="accordion-chevron">
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            </button>

            {isOpen && (
              <div className="accordion-body">{renderSectionBody(sec.id)}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
