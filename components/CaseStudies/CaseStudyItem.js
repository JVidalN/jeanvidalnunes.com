import React from 'react';

const CaseStudyItem = ({ study }) => {
  return (
    <article
      className='
        px-6
        py-6
        bg-th-bg-30
        rounded-lg
        border
        border-dashed
        border-th-title-10
      '
    >
      <div className='flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-3'>
        <h4 className="font-['Baloo_2'] text-xl font-bold text-th-title-10">
          {study.title}
        </h4>
        <span className='text-sm font-bold text-th-short-description'>
          {study.company}
        </span>
      </div>

      <dl className='flex flex-col gap-3 text-base text-th-description leading-relaxed'>
        <div>
          <dt className='font-bold text-th-title-10 text-sm uppercase mb-1'>
            Context
          </dt>
          <dd>{study.context}</dd>
        </div>
        <div>
          <dt className='font-bold text-th-title-10 text-sm uppercase mb-1'>
            What I owned
          </dt>
          <dd>{study.contribution}</dd>
        </div>
        <div>
          <dt className='font-bold text-th-title-10 text-sm uppercase mb-1'>
            Outcome
          </dt>
          <dd>{study.outcome}</dd>
        </div>
      </dl>

      <ul className='flex flex-wrap gap-2 mt-4'>
        {study.stack.map((item) => (
          <li
            key={item}
            className='
              text-sm
              text-th-description
              border
              border-th-title-10
              rounded-[50px]
              px-3
              py-1
            '
          >
            {item}
          </li>
        ))}
      </ul>

      {study.link && (
        <p className='mt-4'>
          <a
            className='underline text-th-title-10 hover:opacity-80'
            href={study.link.href}
            target='_blank'
            rel='noreferrer'
          >
            {study.link.label}
          </a>
        </p>
      )}
    </article>
  );
};

export default CaseStudyItem;
