import { useEffect, useState } from "react";
import {
  FileText,
  Palette,
  Plus,
  RotateCcw,
  Share2,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";
import "./App.css";
import {
  STORAGE_KEY,
  createDefaultStyling,
  createDefaultThankYou,
  createQuestion,
  loadSavedCampaign,
  saveCampaign,
} from "./defaultConfig";
import ContentEditor from "./components/ContentEditor";
import StylingEditor from "./components/StylingEditor";
import MobilePreview from "./components/MobilePreview";
import ExportModal from "./components/ExportModal";

function App() {
  const [initial] = useState(() => loadSavedCampaign());
  const [activeTab, setActiveTab] = useState("Content");
  const [questions, setQuestions] = useState(initial.questions);
  const [activeQuestion, setActiveQuestion] = useState(initial.activeQuestion);
  const [thankYou, setThankYou] = useState(initial.thankYou);
  const [styling, setStyling] = useState(initial.styling);

  const [selectedOptions, setSelectedOptions] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [completed, setCompleted] = useState(false);
  const [selectionError, setSelectionError] = useState("");
  const [showExportModal, setShowExportModal] = useState(false);

  useEffect(() => {
    saveCampaign({
      questions,
      activeQuestion,
      thankYou,
      styling,
    });
  }, [questions, activeQuestion, thankYou, styling]);

  const handleQuestionCountChange = (rawValue) => {
    const count = Math.max(1, Math.min(30, Number(rawValue) || 1));
    if (count > questions.length) {
      const extra = Array.from(
        { length: count - questions.length },
        (_, i) => createQuestion(questions.length + i)
      );
      setQuestions([...questions, ...extra]);
    } else if (count < questions.length) {
      setQuestions(questions.slice(0, count));
      setActiveQuestion((prev) => Math.min(prev, count - 1));
    }
  };

  const updateQuestion = (field, value) => {
    setQuestions((prev) =>
      prev.map((q, index) => {
        if (index !== activeQuestion) return q;

        // Keep conditional logic rules synced when options are edited or removed
        if (field === "options" && Array.isArray(value)) {
          const oldOptions = q.options;
          const syncedLogic = (q.logic || [])
            .map((rule) => {
              const oldIdx = oldOptions.indexOf(rule.option);
              if (oldIdx !== -1 && value[oldIdx] !== undefined) {
                return { ...rule, option: value[oldIdx] };
              }
              if (value.includes(rule.option)) {
                return rule;
              }
              return value[0] ? { ...rule, option: value[0] } : null;
            })
            .filter(Boolean);

          return { ...q, options: value, logic: syncedLogic };
        }

        return { ...q, [field]: value };
      })
    );
  };

  const addQuestion = () => {
    const nextIdx = questions.length;
    setQuestions((prev) => [...prev, createQuestion(prev.length)]);
    setActiveQuestion(nextIdx);
    setSelectedOptions([]);
    setCommentText("");
    setSelectionError("");
    setCompleted(false);
  };

  const deleteQuestion = (index) => {
    if (questions.length <= 1) return;
    const updated = questions.filter((_, i) => i !== index);
    setQuestions(updated);
    setActiveQuestion(Math.max(0, Math.min(activeQuestion, updated.length - 1)));
    setSelectedOptions([]);
    setCommentText("");
    setSelectionError("");
  };

  const updateThankYou = (patch) => {
    setThankYou((prev) => ({ ...prev, ...patch }));
  };

  const updateStylingSection = (section, patch) => {
    setStyling((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...patch },
    }));
  };

  const handleSelectOption = (option) => {
    setSelectionError("");
    if (styling.optionList.layout === "checkbox") {
      setSelectedOptions((prev) =>
        prev.includes(option)
          ? prev.filter((item) => item !== option)
          : [...prev, option]
      );
    } else {
      setSelectedOptions([option]);
    }
  };

  const handleNext = () => {
    if (selectedOptions.length === 0) {
      setSelectionError("Please select an option before continuing.");
      return;
    }

    setSelectionError("");
    const current = questions[activeQuestion];
    const matchedRule = (current.logic || []).find((rule) =>
      selectedOptions.includes(rule.option)
    );

    if (matchedRule) {
      if (matchedRule.target === "thankyou") {
        setCompleted(true);
        return;
      }
      if (matchedRule.target?.startsWith("q:")) {
        const targetIdx = Number(matchedRule.target.slice(2));
        if (!Number.isNaN(targetIdx) && questions[targetIdx]) {
          setActiveQuestion(targetIdx);
          setSelectedOptions([]);
          setCommentText("");
          return;
        }
      }
    }

    if (activeQuestion < questions.length - 1) {
      setActiveQuestion(activeQuestion + 1);
      setSelectedOptions([]);
      setCommentText("");
    } else {
      setCompleted(true);
    }
  };

  const resetPreview = () => {
    setCompleted(false);
    setActiveQuestion(0);
    setSelectedOptions([]);
    setCommentText("");
    setSelectionError("");
  };

  const resetCampaignToDefault = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setQuestions([createQuestion(0)]);
    setActiveQuestion(0);
    setThankYou(createDefaultThankYou());
    setStyling(createDefaultStyling());
    setSelectedOptions([]);
    setCommentText("");
    setSelectionError("");
    setCompleted(false);
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>
            Survey<span>Studio</span>
          </span>
        </div>

        <div className="topbar-center">
          <span className="status-dot"></span>
          Survey Campaign Builder
        </div>

        <div className="topbar-right">
          <span className="draft-label">
            <CheckCircle2 size={13} /> Saved locally
          </span>
          <button
            type="button"
            className="reset-draft-btn"
            onClick={resetCampaignToDefault}
            title="Reset campaign to default template"
          >
            <RotateCcw size={13} /> Reset
          </button>
          <button
            type="button"
            className="publish-btn"
            onClick={() => setShowExportModal(true)}
          >
            <Share2 size={14} /> Publish / Export
          </button>
        </div>
      </header>

      <main className="workspace">
        <aside className="sidebar">
          <p className="side-heading">CAMPAIGN BUILDER</p>

          <button
            type="button"
            className={activeTab === "Content" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveTab("Content")}
          >
            <FileText size={16} /> Content
          </button>

          <button
            type="button"
            className={activeTab === "Styling" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveTab("Styling")}
          >
            <Palette size={16} /> Styling
          </button>

          <div className="side-divider"></div>

          <p className="side-heading">SURVEY PAGES</p>

          {questions.map((q, index) => (
            <button
              type="button"
              key={q.id}
              className={
                activeQuestion === index
                  ? "question-nav active"
                  : "question-nav"
              }
              onClick={() => {
                setActiveQuestion(index);
                setSelectedOptions([]);
                setCommentText("");
                setSelectionError("");
                setCompleted(false);
              }}
            >
              <span className="question-number">{index + 1}</span>
              <span className="question-nav-label">
                Question {index + 1}
              </span>
            </button>
          ))}

          <button
            type="button"
            className="add-question-side"
            onClick={addQuestion}
          >
            <Plus size={15} /> Add Question
          </button>

          <div className="sidebar-bottom">
            <div className="help-icon">
              <HelpCircle size={17} />
            </div>
            <div>
              <strong>Live Sync Active</strong>
              <small>Edits update preview instantly</small>
            </div>
          </div>
        </aside>

        <section className="editor">
          <div className="editor-heading">
            <div>
              <p className="eyebrow">CAMPAIGN CONFIGURATION</p>
              <h1>{activeTab === "Content" ? "Content" : "Styling"}</h1>
              <p className="subheading">
                {activeTab === "Content"
                  ? "Configure survey pages, questions, conditional logic, and thank you screen."
                  : "Customize appearance, typography, option layouts, buttons, and thank you styling."}
              </p>
            </div>
            <span className="step-count">
              {activeTab === "Content"
                ? `${questions.length} ${
                    questions.length === 1 ? "Question" : "Questions"
                  }`
                : "10 Style Sections"}
            </span>
          </div>

          {activeTab === "Content" ? (
            <ContentEditor
              key="content-editor"
              questions={questions}
              activeQuestion={activeQuestion}
              onQuestionCountChange={handleQuestionCountChange}
              onUpdateQuestion={updateQuestion}
              onAddQuestion={addQuestion}
              onDeleteQuestion={deleteQuestion}
              thankYou={thankYou}
              onUpdateThankYou={updateThankYou}
              onPreviewThankYou={() => setCompleted(true)}
            />
          ) : (
            <StylingEditor
              key="styling-editor"
              styling={styling}
              onUpdateSection={updateStylingSection}
            />
          )}
        </section>

        <MobilePreview
          questions={questions}
          activeQuestion={activeQuestion}
          selectedOptions={selectedOptions}
          commentText={commentText}
          completed={completed}
          selectionError={selectionError}
          thankYou={thankYou}
          styling={styling}
          onSelectOption={handleSelectOption}
          onCommentChange={setCommentText}
          onNext={handleNext}
          onReset={resetPreview}
          onToggleScreen={(showThankYou) => {
            setCompleted(showThankYou);
            setSelectionError("");
          }}
        />
      </main>

      {showExportModal && (
        <ExportModal
          questions={questions}
          thankYou={thankYou}
          styling={styling}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  );
}

export default App;
