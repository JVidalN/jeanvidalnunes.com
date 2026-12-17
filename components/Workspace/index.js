import React, { useCallback, useEffect, useRef, useState } from 'react';
import LeftColumn from './LeftColumn';
import RightPanel from './RightPanel';
import { WorkspacePrefsProvider, useWorkspacePrefs } from './WorkspacePrefs';

const DEFAULT_PANEL_PCT = 48;
const MIN_PANEL_PCT = 28;
const MAX_PANEL_PCT = 72;

const WorkspaceShell = ({ posts = [], currentYear }) => {
  const { theme } = useWorkspacePrefs();
  const [selection, setSelection] = useState(null);
  const [panelPct, setPanelPct] = useState(DEFAULT_PANEL_PCT);
  const dragging = useRef(false);

  const open = (next) => setSelection(next);
  const close = () => setSelection(null);
  const panelOpen = Boolean(selection);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelection(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!dragging.current) return;
    const shell = document.querySelector('.ws-shell');
    if (!shell) return;
    const rect = shell.getBoundingClientRect();
    const fromRight = ((rect.right - e.clientX) / rect.width) * 100;
    const next = Math.min(MAX_PANEL_PCT, Math.max(MIN_PANEL_PCT, fromRight));
    setPanelPct(next);
  }, []);

  const stopDrag = useCallback(() => {
    dragging.current = false;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }, []);

  useEffect(() => {
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('pointercancel', stopDrag);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', stopDrag);
      window.removeEventListener('pointercancel', stopDrag);
    };
  }, [onPointerMove, stopDrag]);

  const startDrag = (e) => {
    e.preventDefault();
    dragging.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  return (
    <div className='ws-root' data-theme={theme}>
      <div
        className={`ws-shell ${panelOpen ? 'is-split' : 'is-full'}`}
        style={
          panelOpen
            ? {
                gridTemplateColumns: `minmax(0, 1fr) 6px minmax(0, ${panelPct}%)`,
              }
            : undefined
        }
      >
        <LeftColumn
          posts={posts}
          selection={selection}
          onOpen={open}
          currentYear={currentYear}
        />

        {panelOpen && (
          <>
            <div
              className='ws-resizer'
              onPointerDown={startDrag}
              role='separator'
              aria-orientation='vertical'
              aria-label='Resize panel'
            />
            <RightPanel
              posts={posts}
              selection={selection}
              onClose={close}
            />
          </>
        )}
      </div>

      <style jsx global>{`
        .ws-root {
          --ws-bg: #0a0a0a;
          --ws-panel: #111111;
          --ws-border: #262626;
          --ws-text: #ececec;
          --ws-muted: #a3a3a3;
          --ws-faint: #737373;
          --ws-hover: #1a1a1a;
          --ws-active: #1f1f1f;
          min-height: 100vh;
          background: var(--ws-bg);
          color: var(--ws-text);
          font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
            'Segoe UI', sans-serif;
        }

        .ws-root[data-theme='light'] {
          --ws-bg: #f7f6f3;
          --ws-panel: #ffffff;
          --ws-border: #e4e2dc;
          --ws-text: #1a1a1a;
          --ws-muted: #5c5c5c;
          --ws-faint: #8a8a8a;
          --ws-hover: #efeee9;
          --ws-active: #e8e6df;
        }

        .ws-shell {
          display: grid;
          min-height: 100vh;
          width: 100%;
          margin: 0 auto;
        }

        .ws-shell.is-full {
          grid-template-columns: minmax(0, 1fr);
          max-width: none;
        }

        .ws-shell.is-split {
          max-width: 1600px;
        }

        .ws-left,
        .ws-right {
          min-height: 100vh;
          max-height: 100vh;
        }

        .ws-left {
          overflow-y: auto;
          padding: 28px 28px 48px;
        }

        .ws-shell.is-full .ws-left {
          max-width: none;
          width: 100%;
          padding: 32px clamp(24px, 4vw, 56px) 56px;
        }

        .ws-shell.is-split .ws-left {
          border-right: none;
          padding: 28px 20px 48px 28px;
        }

        .ws-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
        }

        .ws-flags {
          display: inline-flex;
          gap: 4px;
        }

        .ws-flag {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ws-faint);
          border-radius: 6px;
          padding: 3px 7px;
          font-size: 11px;
          cursor: pointer;
          opacity: 0.7;
        }

        .ws-flag:hover {
          opacity: 1;
          color: var(--ws-muted);
        }

        .ws-flag.is-on {
          opacity: 1;
          color: var(--ws-text);
          border-color: var(--ws-border);
          background: var(--ws-hover);
        }

        .ws-flag-label {
          letter-spacing: 0.04em;
          font-weight: 600;
        }

        .ws-theme {
          border: 1px solid var(--ws-border);
          background: transparent;
          color: var(--ws-muted);
          border-radius: 6px;
          width: 30px;
          height: 30px;
          cursor: pointer;
          font-size: 13px;
          line-height: 1;
        }

        .ws-theme:hover {
          color: var(--ws-text);
          background: var(--ws-hover);
        }

        .ws-nav-grid {
          display: grid;
          gap: 8px 32px;
        }

        .ws-shell.is-full .ws-nav-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          align-items: start;
          margin-top: 12px;
        }

        .ws-shell.is-split .ws-nav-grid {
          grid-template-columns: 1fr;
        }

        .ws-nav-col .ws-kicker:first-child {
          margin-top: 16px;
        }

        .ws-shell.is-full .ws-nav-col .ws-kicker:first-child {
          margin-top: 8px;
        }

        .ws-resizer {
          background: var(--ws-border);
          cursor: col-resize;
          position: relative;
        }

        .ws-resizer::after {
          content: '';
          position: absolute;
          inset: 0 -4px;
        }

        .ws-resizer:hover,
        .ws-resizer:active {
          background: #404040;
        }

        .ws-root[data-theme='light'] .ws-resizer:hover,
        .ws-root[data-theme='light'] .ws-resizer:active {
          background: #c9c6bd;
        }

        .ws-right {
          background: var(--ws-panel);
          position: relative;
          border-left: 1px solid var(--ws-border);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          padding: 0;
        }

        .ws-panel {
          display: flex;
          flex-direction: column;
          min-height: 0;
          height: 100%;
          max-height: 100vh;
        }

        .ws-panel-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          flex-shrink: 0;
          position: sticky;
          top: 0;
          z-index: 2;
          background: var(--ws-panel);
          padding: 24px 28px 16px;
          border-bottom: 1px solid var(--ws-border);
        }

        .ws-panel-body {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          padding: 20px 28px 48px;
        }

        .ws-empty {
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: var(--ws-muted);
        }

        .ws-kicker {
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--ws-faint);
          margin: 28px 0 10px;
        }

        .ws-item {
          width: 100%;
          text-align: left;
          background: transparent;
          border: 1px solid transparent;
          border-radius: 8px;
          padding: 10px 12px;
          color: var(--ws-text);
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }

        .ws-item:hover {
          background: var(--ws-hover);
          border-color: var(--ws-border);
        }

        .ws-item.is-active {
          background: var(--ws-active);
          border-color: var(--ws-border);
        }

        .ws-item-title {
          font-size: 14px;
          font-weight: 600;
          line-height: 1.35;
        }

        .ws-item-meta {
          font-size: 12px;
          color: var(--ws-muted);
          margin-top: 4px;
        }

        .ws-link {
          color: var(--ws-muted);
          text-decoration: none;
          font-size: 13px;
        }

        .ws-link:hover {
          color: var(--ws-text);
        }

        .ws-close {
          border: 1px solid var(--ws-border);
          background: transparent;
          color: var(--ws-muted);
          border-radius: 8px;
          width: 32px;
          height: 32px;
          cursor: pointer;
          flex-shrink: 0;
        }

        .ws-close:hover {
          color: var(--ws-text);
          background: var(--ws-hover);
        }

        .ws-prose p {
          color: var(--ws-muted);
          line-height: 1.65;
          font-size: 14px;
          margin: 0 0 12px;
        }

        .ws-prose h3 {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--ws-faint);
          margin: 18px 0 6px;
        }

        .ws-article {
          color: var(--ws-muted);
          font-size: 15px;
          line-height: 1.7;
        }

        .ws-article h1,
        .ws-article h2,
        .ws-article h3,
        .ws-article h4 {
          color: var(--ws-text);
          line-height: 1.3;
          margin: 1.4em 0 0.5em;
        }

        .ws-article h2 {
          font-size: 1.25rem;
        }

        .ws-article h3 {
          font-size: 1.05rem;
          text-transform: none;
          letter-spacing: normal;
        }

        .ws-article p {
          margin: 0 0 1em;
        }

        .ws-article a {
          color: var(--ws-text);
          text-decoration: underline;
          text-underline-offset: 2px;
          opacity: 0.85;
        }

        .ws-article img,
        .ws-article video {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 1em 0;
        }

        .ws-article pre {
          overflow-x: auto;
          background: var(--ws-bg);
          border: 1px solid var(--ws-border);
          border-radius: 8px;
          padding: 12px;
          font-size: 12px;
        }

        .ws-article code {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            monospace;
          font-size: 0.9em;
        }

        .ws-article ul,
        .ws-article ol {
          padding-left: 1.25rem;
          margin: 0 0 1em;
        }

        .ws-article blockquote {
          border-left: 3px solid var(--ws-border);
          margin: 0 0 1em;
          padding-left: 12px;
          color: var(--ws-faint);
        }

        .ws-article-source {
          margin-top: 28px;
          padding-top: 16px;
          border-top: 1px solid var(--ws-border);
          font-size: 12px;
          color: var(--ws-faint);
        }

        .ws-article-source a {
          color: var(--ws-muted);
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        .ws-article-source a:hover {
          color: var(--ws-text);
        }

        .ws-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 16px;
        }

        .ws-tag {
          font-size: 11px;
          color: var(--ws-muted);
          border: 1px solid var(--ws-border);
          border-radius: 999px;
          padding: 3px 8px;
        }

        .ws-photo-wrap {
          width: 176px;
          height: 176px;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid var(--ws-border);
          flex-shrink: 0;
        }

        .ws-shell.is-full .ws-photo-wrap {
          width: 220px;
          height: 220px;
          border-radius: 20px;
        }

        .ws-shell.is-split .ws-photo-wrap {
          width: 148px;
          height: 148px;
        }

        .ws-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 20%;
        }

        @media (max-width: 1100px) {
          .ws-shell.is-full .ws-nav-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 900px) {
          .ws-shell.is-split {
            grid-template-columns: 1fr !important;
          }

          .ws-resizer {
            display: none;
          }

          .ws-left {
            max-height: none;
            min-height: auto;
          }

          .ws-shell.is-full .ws-nav-grid {
            grid-template-columns: 1fr;
          }

          .ws-shell.is-full .ws-photo-wrap,
          .ws-shell.is-split .ws-photo-wrap {
            width: 140px;
            height: 140px;
          }

          .ws-right {
            position: fixed;
            inset: 0;
            z-index: 40;
            border-left: none;
            max-height: none;
            height: 100vh;
          }

          .ws-panel-head {
            padding: 20px 20px 14px;
          }

          .ws-panel-body {
            padding: 16px 20px 40px;
          }
        }

        @media (max-width: 480px) {
          .ws-shell.is-full .ws-left,
          .ws-shell.is-split .ws-left {
            padding: 20px 16px 40px;
          }

          .ws-left header {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 14px !important;
          }

          .ws-shell.is-full .ws-photo-wrap,
          .ws-shell.is-split .ws-photo-wrap {
            width: 120px;
            height: 120px;
          }
        }
      `}</style>
    </div>
  );
};

const Workspace = (props) => (
  <WorkspacePrefsProvider>
    <WorkspaceShell {...props} />
  </WorkspacePrefsProvider>
);

export default Workspace;
