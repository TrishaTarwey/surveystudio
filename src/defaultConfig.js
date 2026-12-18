export const STORAGE_KEY = "surveystudio-campaign-v1";

export const FONT_FAMILIES = [
  "Inter, sans-serif",
  "Arial, sans-serif",
  "Roboto, sans-serif",
  "Georgia, serif",
  "Times New Roman, serif",
  "Courier New, monospace",
];

export const FONT_WEIGHTS = [
  { label: "Regular (400)", value: 400 },
  { label: "Medium (500)", value: 500 },
  { label: "SemiBold (600)", value: 600 },
  { label: "Bold (700)", value: 700 },
  { label: "ExtraBold (800)", value: 800 },
];

export function validateHttpUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: "Please enter a redirect URL." };
  }
  try {
    const parsed = new URL(trimmed);
    if (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      Boolean(parsed.hostname)
    ) {
      return { valid: true, url: parsed.href, error: "" };
    }
  } catch {
    // Invalid URL
  }
  return {
    valid: false,
    error: "Enter a valid HTTP or HTTPS URL (e.g., https://example.com).",
  };
}

export function createQuestion(index) {
  return {
    id: Date.now() + index + Math.random(),
    title: index === 0 ? "How was your experience?" : `Question ${index + 1}`,
    subtitle:
      index === 0 ? "Please select one option." : "Enter your question description",
    options:
      index === 0
        ? ["Excellent", "Good", "Average", "Poor"]
        : ["Option 1", "Option 2"],
    comments: false,
    logic: [],
    buttonText: index === 0 ? "Submit" : "Next",
  };
}

export function createDefaultThankYou() {
  return {
    enabled: true,
    media: null,
    mediaType: "",
    mediaName: "",
    mediaError: "",
    lottieData: null,
    title: "Thank You!",
    subtitle: "Your response has been submitted successfully.",
    ctaText: "Visit Website",
    redirectType: "url",
    redirectUrl: "",
  };
}

export function createDefaultStyling() {
  return {
    appearance: {
      bgColor: "#FFFFFF",
      radiusTopLeft: 14,
      radiusTopRight: 14,
      radiusBottomLeft: 14,
      radiusBottomRight: 14,
      displayDelay: 0,
      backdropColor: "#102B43",
      backdropOpacity: 0.1,
    },
    questionTitle: {
      color: "#102B43",
      fontFamily: "Inter, sans-serif",
      fontSize: 18,
      fontWeight: 700,
      bold: true,
      italic: false,
      underline: false,
      alignment: "left",
      marginTop: 8,
      marginRight: 0,
      marginBottom: 6,
      marginLeft: 0,
    },
    subtitle: {
      color: "#4B6470",
      fontFamily: "Inter, sans-serif",
      fontSize: 12,
      fontWeight: 400,
      bold: false,
      italic: false,
      underline: false,
      alignment: "left",
      marginTop: 0,
      marginRight: 0,
      marginBottom: 14,
      marginLeft: 0,
    },
    optionList: {
      layout: "radio",
      optionHeight: 40,
      bulletSpacing: 10,
      optionSpacing: 8,
      radiusTopLeft: 10,
      radiusTopRight: 10,
      radiusBottomLeft: 10,
      radiusBottomRight: 10,
    },
    selectedOption: {
      borderColor: "#159C91",
      textColor: "#102B43",
      bgColor: "#DFF3F1",
      borderWidth: 2,
      fontFamily: "Inter, sans-serif",
      fontSize: 12,
      fontWeight: 600,
      bold: true,
      italic: false,
      underline: false,
      alignment: "left",
    },
    unselectedOption: {
      borderColor: "#CCE2DF",
      textColor: "#102B43",
      bgColor: "#FFFFFF",
      borderWidth: 1,
      fontFamily: "Inter, sans-serif",
      fontSize: 12,
      fontWeight: 500,
      bold: false,
      italic: false,
      underline: false,
      alignment: "left",
    },
    commentBox: {
      borderColor: "#CCE2DF",
      textColor: "#102B43",
      bgColor: "#FFFFFF",
      borderWidth: 1,
      fontFamily: "Inter, sans-serif",
      fontSize: 11,
      fontWeight: 400,
      bold: false,
      italic: false,
      underline: false,
      alignment: "left",
    },
    ctaButton: {
      fullWidth: true,
      borderColor: "#159C91",
      textColor: "#FFFFFF",
      bgColor: "#159C91",
      fontFamily: "Inter, sans-serif",
      fontSize: 12,
      bold: true,
      italic: false,
      underline: false,
      height: 40,
      width: 180,
      borderWidth: 1,
      radiusTopLeft: 10,
      radiusTopRight: 10,
      radiusBottomLeft: 10,
      radiusBottomRight: 10,
      alignment: "center",
      marginTop: 14,
      marginRight: 0,
      marginBottom: 0,
      marginLeft: 0,
    },
    crossButton: {
      enabled: true,
      preset: "circle",
      customIcon: null,
      crossColor: "#102B43",
      fillColor: "#EAF5F3",
      strokeColor: "#CCE2DF",
      size: 28,
      marginTop: 0,
      marginRight: 0,
      marginBottom: 0,
      marginLeft: 0,
    },
    thankYou: {
      title: {
        color: "#102B43",
        fontFamily: "Inter, sans-serif",
        fontSize: 18,
        bold: true,
        italic: false,
        underline: false,
        alignment: "center",
        marginTop: 8,
        marginRight: 0,
        marginBottom: 6,
        marginLeft: 0,
      },
      subtitle: {
        color: "#4B6470",
        fontFamily: "Inter, sans-serif",
        fontSize: 12,
        bold: false,
        italic: false,
        underline: false,
        alignment: "center",
        marginTop: 0,
        marginRight: 0,
        marginBottom: 14,
        marginLeft: 0,
      },
      image: {
        width: 140,
        height: 110,
        marginTop: 4,
        marginRight: 0,
        marginBottom: 10,
        marginLeft: 0,
      },
      button: {
        fullWidth: true,
        borderColor: "#159C91",
        textColor: "#FFFFFF",
        bgColor: "#159C91",
        fontFamily: "Inter, sans-serif",
        fontSize: 12,
        bold: true,
        italic: false,
        underline: false,
        height: 40,
        width: 180,
        borderWidth: 1,
        radiusTopLeft: 10,
        radiusTopRight: 10,
        radiusBottomLeft: 10,
        radiusBottomRight: 10,
        alignment: "center",
        marginTop: 10,
        marginRight: 0,
        marginBottom: 0,
        marginLeft: 0,
      },
    },
  };
}

function mergeDeep(base, override) {
  if (!override || typeof override !== "object" || Array.isArray(override)) {
    return base;
  }
  const result = { ...base };
  for (const key of Object.keys(base)) {
    if (
      base[key] &&
      typeof base[key] === "object" &&
      !Array.isArray(base[key])
    ) {
      result[key] = mergeDeep(base[key], override[key]);
    } else if (override[key] !== undefined) {
      result[key] = override[key];
    }
  }
  return result;
}

export function loadSavedCampaign() {
  const defaultQuestions = [createQuestion(0)];
  const defaultThankYou = createDefaultThankYou();
  const defaultStyling = createDefaultStyling();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        questions: defaultQuestions,
        activeQuestion: 0,
        thankYou: defaultThankYou,
        styling: defaultStyling,
      };
    }
    const parsed = JSON.parse(raw);
    const questions =
      Array.isArray(parsed.questions) && parsed.questions.length > 0
        ? parsed.questions
        : defaultQuestions;
    const activeQuestion = Math.max(
      0,
      Math.min(Number(parsed.activeQuestion) || 0, questions.length - 1)
    );
    return {
      questions,
      activeQuestion,
      thankYou: { ...defaultThankYou, ...(parsed.thankYou || {}) },
      styling: mergeDeep(defaultStyling, parsed.styling),
    };
  } catch {
    return {
      questions: defaultQuestions,
      activeQuestion: 0,
      thankYou: defaultThankYou,
      styling: defaultStyling,
    };
  }
}

export function saveCampaign(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
