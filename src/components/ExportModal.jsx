import { useState } from "react";
import { Check, Copy, Download, X } from "lucide-react";

export default function ExportModal({
  questions,
  thankYou,
  styling,
  onClose,
}) {
  const [copied, setCopied] = useState(false);

  const payload = {
    version: "1.0",
    exportedAt: new Date().toISOString(),
    survey: {
      totalPages: questions.length,
      questions,
      thankYou: {
        ...thankYou,
        media: thankYou.media ? "[embedded-data-url]" : null,
      },
      styling,
    },
  };

  const jsonString = JSON.stringify(payload, null, 2);

  const totalLogicRules = questions.reduce(
    (sum, q) => sum + (q.logic?.length || 0),
    0
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "surveystudio-campaign.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="export-modal">
        <div className="export-modal-header">
          <div>
            <h3>Publish & Export Campaign</h3>
            <p>
              Ready-to-deploy JSON configuration for your survey campaign.
            </p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="export-stats">
          <div className="export-stat">
            <span>Pages</span>
            <strong>{questions.length}</strong>
          </div>
          <div className="export-stat">
            <span>Logic Rules</span>
            <strong>{totalLogicRules}</strong>
          </div>
          <div className="export-stat">
            <span>Thank You</span>
            <strong>{thankYou.enabled ? "Enabled" : "Disabled"}</strong>
          </div>
          <div className="export-stat">
            <span>Display Delay</span>
            <strong>{styling.appearance.displayDelay}s</strong>
          </div>
        </div>

        <pre className="export-json-box">{jsonString}</pre>

        <div className="export-modal-actions">
          <button
            type="button"
            className="secondary-sm-btn"
            onClick={handleCopy}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied!" : "Copy JSON"}
          </button>
          <button
            type="button"
            className="publish-btn"
            onClick={handleDownload}
          >
            <Download size={14} /> Download JSON
          </button>
        </div>
      </div>
    </div>
  );
}
