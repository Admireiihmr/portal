"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SUBMISSION_GUIDELINES } from "@/lib/content";
import Icon from "./Icon";

/** A "Guidelines" button that opens the submission guidelines in a popup. */
export default function GuidelinesButton({ className }: { className: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Icon name="book" size={18} /> Guidelines
      </button>
      {/* rendered on <body> so the styles of the card or section around the button do not reach it */}
      {open && createPortal(<GuidelinesDialog onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function GuidelinesDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  // showModal() keeps keyboard focus inside the popup and lets Esc close it
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  return (
    // a click on the dialog element itself is a click on the dimmed area around the panel
    <dialog ref={ref} className="gl" aria-labelledby="gl-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      <div className="gl-panel">
        <div className="gl-head">
          <h2 id="gl-title">Submission Guidelines</h2>
          <button type="button" className="gl-x" aria-label="Close guidelines" onClick={() => ref.current?.close()}>
            <Icon name="close" size={20} />
          </button>
        </div>
        <ul>
          {SUBMISSION_GUIDELINES.map((g) => (
            <li key={g.k}>
              <b>{g.k}:</b> {g.v}
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn-primary gl-ok" onClick={() => ref.current?.close()}>
          Got it
        </button>
      </div>
    </dialog>
  );
}
