import Link from 'next/link';
import React from 'react';
import profile from '../data/profile';

const Summary = () => {
  return (
    <div className='md:py-12 py-28 px-8 mx-8 md:mx-0 md:px-16' id='about'>
      <h3 className='text-base text-center text-th-short-description'>Who Am I?</h3>
      <h2 className="font-['Baloo_2'] text-2xl text-center font-bold text-th-title-10 mt-2 mb-7">
        About me
      </h2>
      {profile.about.map((paragraph) => (
        <p key={paragraph.slice(0, 32)} className='text-xl text-th-description mb-4'>
          {paragraph}
        </p>
      ))}
      <p className='text-base text-th-short-description mb-5'>
        Based in {profile.location}.
      </p>
      <div className='pt-2 flex flex-wrap gap-3'>
        <Link
          className='
              rounded-[50px]
              py-[5px]
              px-[18px]
              border
              border-th-bg-button
              bg-th-bg-button
              text-th-text
              transition-colors 
              duration-500 
              hover:bg-th-text 
              hover:text-th-bg-button
              hover:border
              hover:border-th-bg-button
            '
          href={profile.cvPath}
          target='_blank'
        >
          Download CV
        </Link>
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
          href='https://linkedin.com/in/jvidalnunes'
          target='_blank'
        >
          LinkedIn
        </Link>
      </div>
    </div>
  );
};

export default Summary;
