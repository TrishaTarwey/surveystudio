import { useEffect, useState } from "react";
import { Lottie } from "lottie-react";
import { Check, Clock, RotateCcw, X } from "lucide-react";
import { validateHttpUrl } from "../defaultConfig";

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return `rgba(16, 43, 67, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function buildTypographyStyle(cfg) {
  const baseWeight = cfg.fontWeight || 400;
  return {
    color: cfg.color,
    fontFamily: cfg.fontFamily,
    fontSize: `${cfg.fontSize}px`,
    fontWeight: cfg.bold ? Math.max(700, baseWeight) : baseWeight,
    fontStyle: cfg.italic ? "italic" : "normal",
    textDecoration: cfg.underline ? "underline" : "none",
    textAlign: cfg.alignment,
    marginTop: `${cfg.marginTop}px`,
    marginRight: `${cfg.marginRight}px`,
    marginBottom: `${cfg.marginBottom}px`,
    marginLeft: `${cfg.marginLeft}px`,
  };
}

function buildButtonStyle(cfg) {
  return {
    width: cfg.fullWidth ? "100%" : `${cfg.width}px`,
    height: `${cfg.height}px`,
    backgroundColor: cfg.bgColor,
    color: cfg.textColor,
    borderColor: cfg.borderColor,
    borderWidth: `${cfg.borderWidth}px`,
    borderStyle: "solid",
    fontFamily: cfg.fontFamily,
    fontSize: `${cfg.fontSize}px`,
    fontWeight: cfg.bold ? 700 : 500,
    fontStyle: cfg.italic ? "italic" : "normal",
    textDecoration: cfg.underline ? "underline" : "none",
    borderTopLeftRadius: `${cfg.radiusTopLeft}px`,
    borderTopRightRadius: `${cfg.radiusTopRight}px`,
    borderBottomLeftRadius: `${cfg.radiusBottomLeft}px`,
    borderBottomRightRadius: `${cfg.radiusBottomRight}px`,
    marginTop: `${cfg.marginTop}px`,
    marginRight: `${cfg.marginRight}px`,
    marginBottom: `${cfg.marginBottom}px`,
    marginLeft: `${cfg.marginLeft}px`,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };
}

export default function MobilePreview({
  questions,
  activeQuestion,
  selectedOptions,
  commentText,
  completed,
  selectionError,
  thankYou,
  styling,
  onSelectOption,
  onCommentChange,
  onNext,
  onReset,
  onToggleScreen,
}) {
  const [ctaError, setCtaError] = useState("");
  const [delayRemaining, setDelayRemaining] = useState(0);
  const question = questions[activeQuestion] || questions[0];

  const {
    appearance,
    questionTitle,
    subtitle,
    optionList,
    selectedOption: selStyle,
    unselectedOption: unselStyle,
    commentBox,
    ctaButton,
    crossButton,
    thankYou: tyStyle,
  } = styling;

  useEffect(() => {
    if (delayRemaining <= 0) return undefined;
    const timer = setTimeout(() => {
      setDelayRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [delayRemaining]);

  const simulateDisplayDelay = () => {
    if (appearance.displayDelay > 0) {
      setDelayRemaining(appearance.displayDelay);
    }
  };

  const backdropRgba = hexToRgba(
    appearance.backdropColor,
    appearance.backdropOpacity
  );

  const cardRadius = `${appearance.radiusTopLeft}px ${appearance.radiusTopRight}px ${appearance.radiusBottomRight}px ${appearance.radiusBottomLeft}px`;
  const optionRadius = `${optionList.radiusTopLeft}px ${optionList.radiusTopRight}px ${optionList.radiusBottomRight}px ${optionList.radiusBottomLeft}px`;

  const renderCrossButton = () => {
    if (!crossButton.enabled) return null;

    const preset = crossButton.preset;
    const isCircle = preset === "circle" || preset === "outline";
    const bg =
      preset === "minimal" || preset === "outline"
        ? "transparent"
        : crossButton.fillColor;
    const border =
      preset === "minimal"
        ? "none"
        : `1.5px solid ${crossButton.strokeColor}`;

    return (
      <button
        type="button"
        className="preview-cross-btn"
        onClick={onReset}
        title="Close / Reset Preview"
        style={{
          width: `${crossButton.size}px`,
          height: `${crossButton.size}px`,
          color: crossButton.crossColor,
          backgroundColor: bg,
          border,
          borderRadius: isCircle ? "50%" : preset === "square" ? "6px" : "0",
          marginTop: `${crossButton.marginTop}px`,
          marginRight: `${crossButton.marginRight}px`,
          marginBottom: `${crossButton.marginBottom}px`,
          marginLeft: `${crossButton.marginLeft}px`,
        }}
      >
        {crossButton.customIcon ? (
          <img
            src={crossButton.customIcon}
            alt="Close"
            className="custom-cross-img"
          />
        ) : (
          <X size={Math.max(12, Math.round(crossButton.size * 0.55))} />
        )}
      </button>
    );
  };

  const handleThankYouCta = () => {
    if (thankYou.redirectType === "none") {
      setCtaError("");
      return;
    }
    if (thankYou.redirectType === "close") {
      setCtaError("");
      onReset();
      return;
    }
    const validation = validateHttpUrl(thankYou.redirectUrl);
    if (!validation.valid) {
      setCtaError(validation.error);
      return;
    }
    setCtaError("");
    window.open(validation.url, "_blank", "noopener,noreferrer");
  };

  const isGridLayout = optionList.layout === "alternative";

  return (
    <section className="preview-panel">
      <div className="preview-heading">
        <div>
          <h2>Live Preview</h2>
          <p>
            Updates instantly
            {appearance.displayDelay > 0
              ? ` · Delay: ${appearance.displayDelay}s`
              : ""}
          </p>
        </div>
        <span className="live-badge">
          <span></span> Live
        </span>
      </div>

      <div className="preview-controls-bar">
        {thankYou.enabled && (
          <div className="preview-screen-switch">
            <button
              type="button"
              className={!completed ? "active" : ""}
              onClick={() => onToggleScreen(false)}
            >
              Question
            </button>
            <button
              type="button"
              className={completed ? "active" : ""}
              onClick={() => onToggleScreen(true)}
            >
              Thank You
            </button>
          </div>
        )}
        {appearance.displayDelay > 0 && (
          <button
            type="button"
            className="delay-test-btn"
            onClick={simulateDisplayDelay}
            title="Simulate configured display delay"
          >
            <Clock size={12} /> Test Delay ({appearance.displayDelay}s)
          </button>
        )}
      </div>

      <div className="phone">
        <div className="phone-notch"></div>

        <div
          className="phone-backdrop"
          style={{ backgroundColor: backdropRgba }}
        >
          {delayRemaining > 0 ? (
            <div className="delay-waiting-state">
              <Clock size={22} />
              <strong>Showing survey in {delayRemaining}s…</strong>
              <small>Simulating {appearance.displayDelay}s display delay</small>
            </div>
          ) : (
            <div
              className="phone-screen"
              style={{
                backgroundColor: appearance.bgColor,
                borderRadius: cardRadius,
              }}
            >
              <div className="phone-top">
                <span>✦ Survey</span>
                {renderCrossButton()}
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: completed
                      ? "100%"
                      : `${((activeQuestion + 1) / questions.length) * 100}%`,
                  }}
                ></div>
              </div>

              <div className="phone-content">
                {completed ? (
                  <div className="thank-you">
                    {thankYou.enabled &&
                    thankYou.mediaType === "image" &&
                    thankYou.media ? (
                      <div className="thank-media-wrap">
                        <img
                          src={thankYou.media}
                          alt="Thank you visual"
                          className="thank-image"
                          style={{
                            width: `${tyStyle.image.width}px`,
                            height: `${tyStyle.image.height}px`,
                            marginTop: `${tyStyle.image.marginTop}px`,
                            marginRight: `${tyStyle.image.marginRight}px`,
                            marginBottom: `${tyStyle.image.marginBottom}px`,
                            marginLeft: `${tyStyle.image.marginLeft}px`,
                          }}
                        />
                      </div>
                    ) : thankYou.enabled &&
                      thankYou.mediaType === "lottie" &&
                      thankYou.lottieData ? (
                      <div className="thank-media-wrap">
                        <div
                          className="thank-lottie-box"
                          style={{
                            width: `${tyStyle.image.width}px`,
                            height: `${tyStyle.image.height}px`,
                            marginTop: `${tyStyle.image.marginTop}px`,
                            marginRight: `${tyStyle.image.marginRight}px`,
                            marginBottom: `${tyStyle.image.marginBottom}px`,
                            marginLeft: `${tyStyle.image.marginLeft}px`,
                          }}
                        >
                          <Lottie
                            animationData={thankYou.lottieData}
                            loop
                            style={{ width: "100%", height: "100%" }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="thank-icon">
                        <Check size={24} strokeWidth={2.5} />
                      </div>
                    )}

                    <h2 style={buildTypographyStyle(tyStyle.title)}>
                      {thankYou.enabled
                        ? thankYou.title || "Thank You!"
                        : "Survey Completed!"}
                    </h2>

                    <p style={buildTypographyStyle(tyStyle.subtitle)}>
                      {thankYou.enabled
                        ? thankYou.subtitle
                        : "Thank you for your response."}
                    </p>

                    {thankYou.enabled && thankYou.ctaText.trim() && (
                      <div style={{ textAlign: tyStyle.button.alignment }}>
                        <button
                          type="button"
                          style={buildButtonStyle(tyStyle.button)}
                          onClick={handleThankYouCta}
                        >
                          {thankYou.ctaText}
                        </button>
                        {ctaError && (
                          <p className="preview-url-error" role="alert">
                            {ctaError}
                          </p>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      className="thank-reset-btn"
                      onClick={() => {
                        setCtaError("");
                        onReset();
                      }}
                    >
                      Start Again
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="question-progress">
                      QUESTION {activeQuestion + 1} OF {questions.length}
                    </span>

                    <h2 style={buildTypographyStyle(questionTitle)}>
                      {question.title}
                    </h2>

                    <p style={buildTypographyStyle(subtitle)}>
                      {question.subtitle}
                    </p>

                    <div
                      className={`phone-options layout-${optionList.layout}`}
                      style={{
                        display: isGridLayout ? "grid" : "flex",
                        gridTemplateColumns: isGridLayout
                          ? "repeat(2, minmax(0, 1fr))"
                          : undefined,
                        flexDirection: isGridLayout ? undefined : "column",
                        gap: `${optionList.optionSpacing}px`,
                      }}
                    >
                      {question.options.map((option, index) => {
                        const isSelected = selectedOptions.includes(option);
                        const st = isSelected ? selStyle : unselStyle;
                        const justifyMap = {
                          left: "flex-start",
                          center: "center",
                          right: "flex-end",
                        };
                        const letterBadge = String.fromCharCode(
                          65 + (index % 26)
                        );

                        return (
                          <button
                            key={index}
                            type="button"
                            className={`phone-option ${
                              isSelected ? "selected" : ""
                            }`}
                            style={{
                              minHeight: `${optionList.optionHeight}px`,
                              borderRadius: optionRadius,
                              borderColor: st.borderColor,
                              borderWidth: `${st.borderWidth}px`,
                              borderStyle: "solid",
                              backgroundColor:
                                optionList.layout === "filled" && !isSelected
                                  ? hexToRgba(unselStyle.borderColor, 0.28)
                                  : st.bgColor,
                              color: st.textColor,
                              fontFamily: st.fontFamily,
                              fontSize: `${st.fontSize}px`,
                              fontWeight: st.bold ? 700 : st.fontWeight,
                              fontStyle: st.italic ? "italic" : "normal",
                              textDecoration: st.underline
                                ? "underline"
                                : "none",
                              justifyContent:
                                justifyMap[st.alignment] || "flex-start",
                              gap: `${optionList.bulletSpacing}px`,
                            }}
                            onClick={() => onSelectOption(option)}
                          >
                            {optionList.layout === "alternative" ? (
                              <span
                                className="option-alt-badge"
                                style={{
                                  borderColor: isSelected
                                    ? selStyle.borderColor
                                    : unselStyle.borderColor,
                                  backgroundColor: isSelected
                                    ? selStyle.borderColor
                                    : "transparent",
                                  color: isSelected ? "#FFFFFF" : st.textColor,
                                }}
                              >
                                {letterBadge}
                              </span>
                            ) : optionList.layout !== "filled" ? (
                              <span
                                className={`option-indicator ${
                                  optionList.layout === "checkbox"
                                    ? "is-checkbox"
                                    : "is-radio"
                                }`}
                                style={{
                                  borderColor: isSelected
                                    ? selStyle.borderColor
                                    : unselStyle.borderColor,
                                  backgroundColor: isSelected
                                    ? selStyle.borderColor
                                    : "transparent",
                                }}
                              >
                                {optionList.layout === "checkbox" &&
                                  isSelected && <Check size={10} strokeWidth={3} />}
                                {optionList.layout === "radio" &&
                                  isSelected && (
                                    <span className="radio-inner-dot" />
                                  )}
                              </span>
                            ) : null}
                            <span className="option-label-text">{option}</span>
                            {optionList.layout === "filled" && isSelected && (
                              <Check
                                size={13}
                                strokeWidth={2.5}
                                className="filled-check-icon"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {question.comments && (
                      <textarea
                        className="preview-comments"
                        placeholder="Add your comments..."
                        value={commentText}
                        onChange={(e) => onCommentChange(e.target.value)}
                        style={{
                          borderColor: commentBox.borderColor,
                          borderWidth: `${commentBox.borderWidth}px`,
                          borderStyle: "solid",
                          backgroundColor: commentBox.bgColor,
                          color: commentBox.textColor,
                          fontFamily: commentBox.fontFamily,
                          fontSize: `${commentBox.fontSize}px`,
                          fontWeight: commentBox.bold
                            ? 700
                            : commentBox.fontWeight,
                          fontStyle: commentBox.italic ? "italic" : "normal",
                          textDecoration: commentBox.underline
                            ? "underline"
                            : "none",
                          textAlign: commentBox.alignment,
                        }}
                      />
                    )}

                    {selectionError && (
                      <p className="preview-inline-error" role="alert">
                        {selectionError}
                      </p>
                    )}

                    <div style={{ textAlign: ctaButton.alignment }}>
                      <button
                        type="button"
                        style={buildButtonStyle(ctaButton)}
                        onClick={onNext}
                      >
                        {question.buttonText || "Next"} →
                      </button>
                    </div>

                    <p className="phone-footer">
                      Powered by <strong>SurveyStudio</strong>
                    </p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="phone-home"></div>
      </div>

      <button type="button" className="reset-preview" onClick={onReset}>
        <RotateCcw size={13} /> Reset Preview
      </button>
    </section>
  );
}
