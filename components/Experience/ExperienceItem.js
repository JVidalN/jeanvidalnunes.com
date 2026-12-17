import React from 'react';

const ExperienceItem = ({ job }) => {
  return (
    <article
      className='
        px-6
        py-5
        bg-th-bg-30
        rounded-lg
        border
        border-dashed
        border-th-title-10
      '
    >
      <div className='flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-2'>
        <h4 className="font-['Baloo_2'] text-lg font-bold text-th-title-10">
          {job.role}
        </h4>
        <span className='text-sm font-bold text-th-short-description whitespace-nowrap'>
          {job.period}
        </span>
      </div>
      <div className='text-base text-th-description mb-2'>
        <span className='font-bold'>{job.company}</span>
        <span className='mx-2'>·</span>
        <span>{job.place}</span>
      </div>
      <p className='text-base text-th-description leading-relaxed'>
        {job.highlight}
      </p>
    </article>
  );
};

export default ExperienceItem;
