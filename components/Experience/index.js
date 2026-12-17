import React from 'react';
import profile from '../../data/profile';
import ExperienceItem from './ExperienceItem';

const Experience = () => {
  return (
    <div className='py-12 px-8 mx-8 md:mx-0 md:px-16' id='experience'>
      <h3 className='text-base text-center text-th-short-description'>
        Career timeline
      </h3>
      <h2 className="font-['Baloo_2'] text-2xl text-center font-bold text-th-title-10 mt-2 mb-3">
        Experience
      </h2>
      <p className='text-center text-th-description mb-7 max-w-2xl mx-auto'>
        One highlight per role. Full bullets, stacks, and certifications are in
        the{' '}
        <a
          className='underline hover:text-th-title-10'
          href={profile.cvPath}
          target='_blank'
          rel='noreferrer'
        >
          CV
        </a>{' '}
        and{' '}
        <a
          className='underline hover:text-th-title-10'
          href='https://linkedin.com/in/jvidalnunes'
          target='_blank'
          rel='noreferrer'
        >
          LinkedIn
        </a>
        .
      </p>
      <div className='flex flex-col gap-4'>
        {profile.experience.map((job, i) => (
          <ExperienceItem key={`${job.company}-${job.period}-${i}`} job={job} />
        ))}
      </div>
    </div>
  );
};

export default Experience;
