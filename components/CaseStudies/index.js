import Link from 'next/link';
import React from 'react';
import profile from '../../data/profile';
import CaseStudyItem from './CaseStudyItem';

const CaseStudies = () => {
  return (
    <div className='py-12 px-8 mx-8 md:mx-0 md:px-16' id='work'>
      <h3 className='text-base text-center text-th-short-description'>
        Depth over a repo dump
      </h3>
      <h2 className="font-['Baloo_2'] text-2xl text-center font-bold text-th-title-10 mt-2 mb-3">
        Selected work
      </h2>
      <p className='text-center text-th-description mb-7 max-w-2xl mx-auto'>
        Three cases with context, ownership and outcome — most of this was
        employer or client work, so the source stays private. Full role history
        is on the CV and LinkedIn; public/open-source samples (when they exist)
        are on{' '}
        <a
          className='underline hover:text-th-title-10'
          href='https://github.com/jvidaln'
          target='_blank'
          rel='noreferrer'
        >
          GitHub
        </a>
        .
      </p>
      <div className='flex flex-col gap-4'>
        {profile.caseStudies.map((study) => (
          <CaseStudyItem key={`${study.company}-${study.title}`} study={study} />
        ))}
      </div>
      <div className='pt-8 text-center'>
        <Link
          className='
            rounded-[50px]
            py-[5px]
            px-[18px]
            border
            border-th-bg-button
            text-th-title-10
            transition-colors
            duration-500
            hover:bg-th-bg-button
            hover:text-th-text
          '
          href='https://github.com/jvidaln'
          target='_blank'
        >
          Public repos on GitHub
        </Link>
      </div>
    </div>
  );
};

export default CaseStudies;
