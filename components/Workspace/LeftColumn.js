import Image from 'next/image';
import React from 'react';
import profile from '../../data/profile';
import { useWorkspacePrefs } from './WorkspacePrefs';

const isActive = (selection, type, id) => {
  if (!selection || selection.type !== type) return false;
  if (id === undefined) return true;
  return selection.id === id;
};

const LeftColumn = ({ posts, selection, onOpen, currentYear }) => {
  const { locale, setLocale, theme, setTheme, t } = useWorkspacePrefs();

  return (
    <aside className='ws-left'>
      <div className='ws-toolbar'>
        <div className='ws-flags' role='group' aria-label='Language'>
          <button
            type='button'
            className={`ws-flag ${locale === 'en' ? 'is-on' : ''}`}
            onClick={() => setLocale('en')}
            aria-pressed={locale === 'en'}
            title='English'
          >
            <span aria-hidden='true'>🇺🇸</span>
            <span className='ws-flag-label'>EN</span>
          </button>
          <button
            type='button'
            className={`ws-flag ${locale === 'pt' ? 'is-on' : ''}`}
            onClick={() => setLocale('pt')}
            aria-pressed={locale === 'pt'}
            title='Português'
          >
            <span aria-hidden='true'>🇧🇷</span>
            <span className='ws-flag-label'>PT</span>
          </button>
        </div>
        <button
          type='button'
          className='ws-theme'
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? t.theme.light : t.theme.dark}
          title={theme === 'dark' ? t.theme.light : t.theme.dark}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </div>

      <header className='flex items-center gap-6 mb-7'>
        <div className='ws-photo-wrap'>
          <Image
            src={profile.photo}
            alt={profile.name}
            width={220}
            height={220}
            className='ws-photo'
            priority
          />
        </div>
        <div>
          <h1 className='text-[28px] font-semibold tracking-tight m-0 leading-tight'>
            {profile.name}
          </h1>
          <p className='text-[16px] text-[color:var(--ws-muted)] mt-1.5 mb-0'>
            {t.title}
          </p>
          <p className='text-[13px] text-[color:var(--ws-faint)] mt-1 mb-0'>
            {profile.headlineFocus}
          </p>
        </div>
      </header>

      <div className='flex flex-wrap gap-3 mb-2'>
        {profile.socials.map((social) => (
          <a
            key={social.href}
            className='ws-link'
            href={social.href}
            target='_blank'
            rel='noreferrer'
          >
            {social.label}
          </a>
        ))}
        <a className='ws-link' href={`mailto:${profile.email}`}>
          {t.email}
        </a>
        <a
          className='ws-link'
          href={profile.cvPath}
          target='_blank'
          rel='noreferrer'
        >
          {t.cv}
        </a>
      </div>

      <div className='ws-nav-grid'>
        <section className='ws-nav-col'>
          <p className='ws-kicker'>{t.connect}</p>
          <button
            type='button'
            className={`ws-item ${
              isActive(selection, 'about') ? 'is-active' : ''
            }`}
            onClick={() => onOpen({ type: 'about' })}
          >
            <div className='ws-item-title'>{t.about}</div>
            <div className='ws-item-meta'>{t.location}</div>
          </button>

          <p className='ws-kicker'>{t.cases}</p>
          {t.caseStudies.map((study, index) => (
            <button
              key={`${study.company}-${study.title}`}
              type='button'
              className={`ws-item ${
                isActive(selection, 'case', index) ? 'is-active' : ''
              }`}
              onClick={() => onOpen({ type: 'case', id: index })}
            >
              <div className='ws-item-title'>{study.title}</div>
              <div className='ws-item-meta'>{study.company}</div>
            </button>
          ))}
        </section>

        <section className='ws-nav-col'>
          <p className='ws-kicker'>{t.writing}</p>
          {posts.length === 0 && (
            <p className='text-[13px] text-[color:var(--ws-faint)] px-3'>
              {t.noPosts}
            </p>
          )}
          {posts.slice(0, 8).map((post) => (
            <button
              key={post.id}
              type='button'
              className={`ws-item ${
                isActive(selection, 'post', post.id) ? 'is-active' : ''
              }`}
              onClick={() => onOpen({ type: 'post', id: post.id })}
            >
              <div className='ws-item-title'>{post.title}</div>
              <div className='ws-item-meta'>
                {post.reading_time_minutes
                  ? t.minRead(post.reading_time_minutes)
                  : t.article}
              </div>
            </button>
          ))}
        </section>

        <section className='ws-nav-col'>
          <p className='ws-kicker'>{t.experience}</p>
          <button
            type='button'
            className={`ws-item ${
              isActive(selection, 'experience') ? 'is-active' : ''
            }`}
            onClick={() => onOpen({ type: 'experience' })}
          >
            <div className='ws-item-title'>{t.careerTimeline}</div>
            <div className='ws-item-meta'>
              {t.careerMeta(t.experienceItems.length)}
            </div>
          </button>

          <p className='ws-kicker'>{t.skillsEducation}</p>
          <button
            type='button'
            className={`ws-item ${
              isActive(selection, 'skills') ? 'is-active' : ''
            }`}
            onClick={() => onOpen({ type: 'skills' })}
          >
            <div className='ws-item-title'>{t.skillsTitle}</div>
            <div className='ws-item-meta'>{t.skillsMeta}</div>
          </button>
        </section>
      </div>

      <p className='text-[11px] text-[color:var(--ws-faint)] mt-10 px-1'>
        © {currentYear} {profile.name}
      </p>
    </aside>
  );
};

export default LeftColumn;
