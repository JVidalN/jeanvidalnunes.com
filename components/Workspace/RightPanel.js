import React, { useMemo } from 'react';
import { useWorkspacePrefs } from './WorkspacePrefs';

const PanelShell = ({ title, meta, onClose, closeLabel, children }) => (
  <div className='ws-panel'>
    <div className='ws-panel-head'>
      <div>
        <h2 className='text-[20px] font-semibold m-0 tracking-tight'>{title}</h2>
        {meta && (
          <p className='text-[13px] text-[color:var(--ws-muted)] mt-2 mb-0'>
            {meta}
          </p>
        )}
      </div>
      <button
        type='button'
        className='ws-close'
        onClick={onClose}
        aria-label={closeLabel || 'Close'}
      >
        ×
      </button>
    </div>
    <div className='ws-panel-body ws-prose'>{children}</div>
  </div>
);

const RightPanel = ({ posts, selection, onClose }) => {
  const { locale, t } = useWorkspacePrefs();
  const open = Boolean(selection);

  const post = useMemo(() => {
    if (!selection || selection.type !== 'post') return null;
    return posts.find((p) => p.id === selection.id) || null;
  }, [posts, selection]);

  const study =
    selection?.type === 'case' ? t.caseStudies[selection.id] : null;

  return (
    <section
      className={`ws-right ${open ? 'is-open' : 'is-closed'}`}
      aria-live='polite'
    >
      {!selection && (
        <div className='ws-empty'>
          <strong>{t.emptyTitle}</strong>
          <span>{t.emptyBody}</span>
        </div>
      )}

      {selection?.type === 'about' && (
        <PanelShell
          title={t.about}
          meta={t.location}
          onClose={onClose}
          closeLabel={t.close}
        >
          {t.aboutParagraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </PanelShell>
      )}

      {study && (
        <PanelShell
          title={study.title}
          meta={study.company}
          onClose={onClose}
          closeLabel={t.close}
        >
          <h3>{t.context}</h3>
          <p>{study.context}</p>
          <h3>{t.whatIOwned}</h3>
          <p>{study.contribution}</p>
          <h3>{t.outcome}</h3>
          <p>{study.outcome}</p>
          <div className='ws-tags'>
            {study.stack.map((item) => (
              <span key={item} className='ws-tag'>
                {item}
              </span>
            ))}
          </div>
          {study.link && (
            <p className='mt-4'>
              <a
                className='ws-link'
                href={study.link.href}
                target='_blank'
                rel='noreferrer'
              >
                {study.link.label}
              </a>
            </p>
          )}
          <p className='text-[12px] text-[color:var(--ws-faint)] mt-6'>
            {t.casePrivateNote}
          </p>
        </PanelShell>
      )}

      {post && (
        <PanelShell
          title={post.title}
          meta={
            post.published_at
              ? new Date(post.published_at).toLocaleDateString(
                  locale === 'pt' ? 'pt-BR' : 'en-US',
                  {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  }
                )
              : undefined
          }
          onClose={onClose}
          closeLabel={t.close}
        >
          {post.body_html ? (
            <div
              className='ws-article'
              dangerouslySetInnerHTML={{ __html: post.body_html }}
            />
          ) : (
            <p>{post.description}</p>
          )}
          <p className='ws-article-source'>
            {t.articleSource}{' '}
            <a href={post.url} target='_blank' rel='noreferrer'>
              {t.openOnDevto}
            </a>
          </p>
        </PanelShell>
      )}

      {selection?.type === 'experience' && (
        <PanelShell
          title={t.experience}
          meta={t.experienceMeta}
          onClose={onClose}
          closeLabel={t.close}
        >
          {t.experienceItems.map((job) => (
            <div key={`${job.company}-${job.period}`} className='mb-5'>
              <p className='mb-1'>
                <strong className='text-[color:var(--ws-text)]'>{job.role}</strong>
              </p>
              <p className='text-[12px] text-[color:var(--ws-faint)] mt-0 mb-2'>
                {job.company} · {job.place} · {job.period}
              </p>
              <p>{job.highlight}</p>
            </div>
          ))}
        </PanelShell>
      )}

      {selection?.type === 'skills' && (
        <PanelShell
          title={t.skillsEducation}
          onClose={onClose}
          closeLabel={t.close}
        >
          {t.skillGroups.map((group) => (
            <div key={group.label} className='mb-4'>
              <h3>{group.label}</h3>
              <div className='ws-tags'>
                {group.items.map((item) => (
                  <span key={item} className='ws-tag'>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <h3>{t.languages}</h3>
          <p>
            {t.languageLevels
              .map((lang) => `${lang.name}: ${lang.level}`)
              .join(' · ')}
          </p>
          <h3>{t.education}</h3>
          {t.educationItems.map((ed) => (
            <p key={ed.subject}>
              <strong className='text-[color:var(--ws-text)]'>{ed.degree}</strong>
              {' — '}
              {ed.subject}
              <br />
              <span className='text-[12px] text-[color:var(--ws-faint)]'>
                {ed.institution}
              </span>
            </p>
          ))}
        </PanelShell>
      )}
    </section>
  );
};

export default RightPanel;
