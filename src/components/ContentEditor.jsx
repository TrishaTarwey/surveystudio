import { useRef, useState } from "react";
import { Lottie } from "lottie-react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  GripVertical,
  Minus,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { validateHttpUrl } from "../defaultConfig";
import { ToggleSwitch } from "./StyleControls";

const ALLOWED_IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
];
const ALLOWED_IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".gif", ".webp"];
const MAX_MEDIA_SIZE_BYTES = 5 * 1024 * 1024;

export default function ContentEditor({
  questions,
  activeQuestion,
  onQuestionCountChange,
  onUpdateQuestion,
  onAddQuestion,
  onDeleteQuestion,
  thankYou,
  onUpdateThankYou,
  onPreviewThankYou,
}) {
  const fileInputRef = useRef(null);
  const [dragIndex, setDragIndex] = useState(null);
  const question = questions[activeQuestion];

  const addOption = () => {
    onUpdateQuestion("options", [
      ...question.options,
      `Option ${question.options.length + 1}`,
    ]);
  };

  const updateOption = (index, value) => {
    const updated = [...question.options];
    updated[index] = value;
    onUpdateQuestion("options", updated);
  };

  const deleteOption = (index) => {
    if (question.options.length <= 2) return;
    onUpdateQuestion(
      "options",
      question.options.filter((_, i) => i !== index)
    );
  };

  const moveOption = (fromIdx, toIdx) => {
    if (
      toIdx < 0 ||
      toIdx >= question.options.length ||
      fromIdx === toIdx
    ) {
      return;
    }
    const updated = [...question.options];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);
    onUpdateQuestion("options", updated);
  };

  const addLogicCondition = () => {
    const newCondition = {
      id: Date.now() + Math.random(),
      option: question.options[0] || "",
      target: "thankyou",
    };
    onUpdateQuestion("logic", [...(question.logic || []), newCondition]);
  };

  const updateLogicCondition = (id, field, value) => {
    const updated = (question.logic || []).map((rule) =>
      rule.id === id ? { ...rule, [field]: value } : rule
    );
    onUpdateQuestion("logic", updated);
  };

  const deleteLogicCondition = (id) => {
    onUpdateQuestion(
      "logic",
      (question.logic || []).filter((rule) => rule.id !== id)
    );
  };

  const handleMediaUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_MEDIA_SIZE_BYTES) {
      onUpdateThankYou({
        mediaError: "Media file size must be 5 MB or smaller.",
      });
      event.target.value = "";
      return;
    }

    const lowerName = file.name.toLowerCase();
    const isLottie =
      lowerName.endsWith(".json") || file.type === "application/json";

    if (isLottie) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ""));
          if (!parsed || typeof parsed !== "object" || !parsed.layers) {
            onUpdateThankYou({
              mediaError:
                "Invalid Lottie JSON file. Expected animation layers.",
            });
            return;
          }
          onUpdateThankYou({
            media: null,
            lottieData: parsed,
            mediaType: "lottie",
            mediaName: file.name,
            mediaError: "",
          });
        } catch {
          onUpdateThankYou({
            mediaError: "Could not parse Lottie JSON file.",
          });
        }
      };
      reader.readAsText(file);
      return;
    }

    const hasAllowedExt = ALLOWED_IMAGE_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );
    const hasAllowedType = ALLOWED_IMAGE_TYPES.includes(file.type);

    if (!hasAllowedType && !(file.type === "" && hasAllowedExt)) {
      onUpdateThankYou({
        mediaError:
          "Please upload a valid PNG, JPG, JPEG, GIF, WEBP, or Lottie (.json) file.",
      });
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUpdateThankYou({
          media: reader.result,
          lottieData: null,
          mediaType: "image",
          mediaName: file.name,
          mediaError: "",
        });
      }
    };
    reader.onerror = () => {
      onUpdateThankYou({ mediaError: "Unable to read the selected file." });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveMedia = () => {
    onUpdateThankYou({
      media: null,
      lottieData: null,
      mediaType: "",
      mediaName: "",
      mediaError: "",
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const urlValidation =
    thankYou.redirectType === "url" && thankYou.redirectUrl.trim()
      ? validateHttpUrl(thankYou.redirectUrl)
      : null;

  return (
    <div className="editor-content">
      {/* A. Introduction Page */}
      <div className="section-card">
        <div className="section-title">
          <div>
            <span className="section-tag">A</span>
            <h2>Introduction Page</h2>
          </div>
          <span className="muted">Survey structure</span>
        </div>

        <label htmlFor="question-count-input">
          Number of Survey Pages / Questions
        </label>
        <div className="number-control">
          <div className="stepper-control">
            <button
              type="button"
              className="stepper-btn"
              onClick={() => onQuestionCountChange(questions.length - 1)}
              disabled={questions.length <= 1}
              aria-label="Decrease survey pages"
            >
              <Minus size={14} />
            </button>
            <input
              id="question-count-input"
              type="number"
              min="1"
              max="30"
              value={questions.length}
              onChange={(e) => onQuestionCountChange(e.target.value)}
            />
            <button
              type="button"
              className="stepper-btn"
              onClick={() => onQuestionCountChange(questions.length + 1)}
              disabled={questions.length >= 30}
              aria-label="Increase survey pages"
            >
              <Plus size={14} />
            </button>
          </div>
          <span>
            {questions.length} {questions.length === 1 ? "Page" : "Pages"} (1
            question per page)
          </span>
        </div>
      </div>

      {/* B. Question Page */}
      <div className="section-card">
        <div className="section-title">
          <div>
            <span className="section-tag">B</span>
            <h2>Question Page</h2>
          </div>
          <span className="muted">
            Question {activeQuestion + 1} of {questions.length}
          </span>
        </div>

        <label htmlFor="question-title-input">Question Title</label>
        <input
          id="question-title-input"
          className="field"
          value={question.title}
          onChange={(e) => onUpdateQuestion("title", e.target.value)}
          placeholder="Enter question title"
        />

        <label htmlFor="question-subtitle-input">Question Description</label>
        <textarea
          id="question-subtitle-input"
          className="field textarea"
          value={question.subtitle}
          onChange={(e) => onUpdateQuestion("subtitle", e.target.value)}
          placeholder="Enter description"
        />

        <div className="section-title options-heading">
          <h3>Answer Options</h3>
          <span className="muted">
            {question.options.length} options (min 2)
          </span>
        </div>

        {question.options.map((option, index) => (
          <div
            className={`option-editor ${
              dragIndex === index ? "is-dragging" : ""
            }`}
            key={index}
            draggable
            onDragStart={() => setDragIndex(index)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragIndex !== null) {
                moveOption(dragIndex, index);
                setDragIndex(null);
              }
            }}
            onDragEnd={() => setDragIndex(null)}
          >
            <span className="option-drag" title="Drag to reorder">
              <GripVertical size={15} />
            </span>
            <input
              value={option}
              onChange={(e) => updateOption(index, e.target.value)}
              placeholder={`Option ${index + 1}`}
            />
            <button
              type="button"
              className="move-option-btn"
              onClick={() => moveOption(index, index - 1)}
              disabled={index === 0}
              title="Move up"
              aria-label={`Move option ${index + 1} up`}
            >
              <ArrowUp size={13} />
            </button>
            <button
              type="button"
              className="move-option-btn"
              onClick={() => moveOption(index, index + 1)}
              disabled={index === question.options.length - 1}
              title="Move down"
              aria-label={`Move option ${index + 1} down`}
            >
              <ArrowDown size={13} />
            </button>
            <button
              type="button"
              className="delete-option"
              onClick={() => deleteOption(index)}
              disabled={question.options.length <= 2}
              title="Delete option (minimum 2 required)"
              aria-label={`Delete option ${index + 1}`}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}

        <button type="button" className="add-option" onClick={addOption}>
          <Plus size={14} /> Add Option
        </button>

        <div className="setting-row">
          <div>
            <strong>Additional Comments</strong>
            <small>Display an additional comments input field in preview.</small>
          </div>
          <ToggleSwitch
            checked={question.comments}
            ariaLabel="Toggle Additional Comments"
            onChange={(checked) => onUpdateQuestion("comments", checked)}
          />
        </div>

        <div className="logic-section">
          <div className="logic-header">
            <div>
              <strong>Conditional Logic</strong>
              <small>Redirect to a specific page based on selected option.</small>
            </div>
            <button
              type="button"
              className="secondary-sm-btn"
              onClick={addLogicCondition}
            >
              <Plus size={13} /> Add Condition
            </button>
          </div>

          {(question.logic || []).length === 0 ? (
            <p className="muted logic-empty">
              No conditions added. Next question plays in default order.
            </p>
          ) : (
            <div className="logic-list">
              {(question.logic || []).map((rule) => (
                <div className="logic-row" key={rule.id}>
                  <span className="logic-label">If</span>
                  <select
                    className="field"
                    value={rule.option}
                    onChange={(e) =>
                      updateLogicCondition(rule.id, "option", e.target.value)
                    }
                  >
                    {question.options.map((opt, idx) => (
                      <option key={idx} value={opt}>
                        {opt || `Option ${idx + 1}`}
                      </option>
                    ))}
                  </select>
                  <span className="logic-label">→</span>
                  <select
                    className="field"
                    value={rule.target}
                    onChange={(e) =>
                      updateLogicCondition(rule.id, "target", e.target.value)
                    }
                  >
                    {questions.map((q, idx) => (
                      <option key={q.id} value={`q:${idx}`}>
                        Question {idx + 1}
                      </option>
                    ))}
                    <option value="thankyou">Thank You Page</option>
                  </select>
                  <button
                    type="button"
                    className="delete-option"
                    onClick={() => deleteLogicCondition(rule.id)}
                    title="Remove condition"
                    aria-label="Remove condition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <label htmlFor="question-btn-input">Submit / Next Button Text</label>
        <input
          id="question-btn-input"
          className="field"
          value={question.buttonText}
          onChange={(e) => onUpdateQuestion("buttonText", e.target.value)}
        />

        <button
          type="button"
          className="delete-question"
          onClick={() => onDeleteQuestion(activeQuestion)}
          disabled={questions.length === 1}
        >
          <Trash2 size={14} /> Delete This Question
        </button>
      </div>

      {/* C. Thank You Page */}
      <div className="section-card">
        <div className="section-title">
          <div>
            <span className="section-tag">C</span>
            <h2>Thank You Page</h2>
          </div>
          <div className="thank-header-actions">
            {thankYou.enabled && (
              <button
                type="button"
                className="secondary-sm-btn"
                onClick={onPreviewThankYou}
              >
                <Eye size={13} /> Preview Screen
              </button>
            )}
            <ToggleSwitch
              checked={thankYou.enabled}
              ariaLabel="Enable Thank You Page"
              onChange={(checked) => onUpdateThankYou({ enabled: checked })}
            />
          </div>
        </div>

        {thankYou.enabled && (
          <>
            <label htmlFor="thank-media-input">
              Upload Media (PNG, JPG, JPEG, GIF, Lottie JSON · Max 5MB)
            </label>
            <div className="image-upload-box">
              <input
                ref={fileInputRef}
                id="thank-media-input"
                type="file"
                accept=".png,.jpg,.jpeg,.gif,.webp,.json,image/png,image/jpeg,image/gif,image/webp,application/json"
                className="image-file-input"
                onChange={handleMediaUpload}
              />
              <label
                htmlFor="thank-media-input"
                className="image-upload-trigger"
              >
                <Upload size={14} />
                {thankYou.media || thankYou.lottieData
                  ? "Change Media"
                  : "Upload Media"}
              </label>
              {thankYou.mediaName && (
                <span className="image-file-name" title={thankYou.mediaName}>
                  {thankYou.mediaName}
                </span>
              )}
            </div>

            {thankYou.mediaError && (
              <p className="field-error" role="alert">
                {thankYou.mediaError}
              </p>
            )}

            {(thankYou.media || thankYou.lottieData) && (
              <div className="image-preview-card">
                {thankYou.mediaType === "lottie" ? (
                  <div className="lottie-editor-preview">
                    <Lottie
                      animationData={thankYou.lottieData}
                      loop
                      style={{ width: 64, height: 64 }}
                    />
                    <div>
                      <strong>Lottie Animation</strong>
                      <small>{thankYou.lottieData?.nm || thankYou.mediaName}</small>
                    </div>
                  </div>
                ) : (
                  <img
                    src={thankYou.media}
                    alt="Thank you preview"
                    className="editor-image-preview"
                  />
                )}
                <button
                  type="button"
                  className="remove-image-btn"
                  onClick={handleRemoveMedia}
                >
                  Remove Media
                </button>
              </div>
            )}

            <label htmlFor="thank-title-input">Thank You Title</label>
            <input
              id="thank-title-input"
              className="field"
              value={thankYou.title}
              onChange={(e) => onUpdateThankYou({ title: e.target.value })}
              placeholder="Enter thank you heading"
            />

            <label htmlFor="thank-desc-input">Thank You Description</label>
            <textarea
              id="thank-desc-input"
              className="field textarea"
              value={thankYou.subtitle}
              onChange={(e) => onUpdateThankYou({ subtitle: e.target.value })}
              placeholder="Enter thank you description"
            />

            <label htmlFor="thank-cta-text-input">CTA Button Text</label>
            <input
              id="thank-cta-text-input"
              className="field"
              value={thankYou.ctaText}
              onChange={(e) => onUpdateThankYou({ ctaText: e.target.value })}
              placeholder="e.g., Visit Website"
            />

            <label htmlFor="thank-redirect-type">Redirect Action</label>
            <select
              id="thank-redirect-type"
              className="field"
              value={thankYou.redirectType}
              onChange={(e) =>
                onUpdateThankYou({ redirectType: e.target.value })
              }
            >
              <option value="url">Redirect to URL</option>
              <option value="close">Close / Reset Survey</option>
              <option value="none">No Redirect</option>
            </select>

            {thankYou.redirectType === "url" && (
              <>
                <label htmlFor="thank-cta-url-input">Redirect URL</label>
                <input
                  id="thank-cta-url-input"
                  type="url"
                  className={`field ${
                    urlValidation && !urlValidation.valid ? "field-invalid" : ""
                  }`}
                  value={thankYou.redirectUrl}
                  onChange={(e) =>
                    onUpdateThankYou({ redirectUrl: e.target.value })
                  }
                  placeholder="https://example.com"
                />
                {urlValidation && !urlValidation.valid && (
                  <p className="field-error" role="alert">
                    {urlValidation.error}
                  </p>
                )}
              </>
            )}
          </>
        )}
      </div>

      <button
        type="button"
        className="main-add-question"
        onClick={onAddQuestion}
      >
        <Plus size={15} /> Add New Question
      </button>
    </div>
  );
}
