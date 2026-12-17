import React from 'react';
import profile from '../../data/profile';

const Skills = () => {
  return (
    <div className='py-12 px-8 mx-8 md:mx-0 md:px-16' id='skills'>
      <h3 className='text-base text-center text-th-short-description'>
        Day-to-day stack
      </h3>
      <h2 className="font-['Baloo_2'] text-2xl text-center font-bold text-th-title-10 mt-2 mb-7">
        Skills
      </h2>
      <div className='grid sm:grid-cols-2 gap-4'>
        {profile.skillGroups.map((group) => (
          <div
            key={group.label}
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
            <h4 className="font-['Baloo_2'] text-base uppercase font-bold mb-3 text-th-title-10">
              {group.label}
            </h4>
            <ul className='flex flex-wrap gap-2'>
              {group.items.map((item) => (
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
          </div>
        ))}
      </div>
      <p className='text-center text-th-description mt-6 text-sm'>
        {profile.languages
          .map((lang) => `${lang.name}: ${lang.level}`)
          .join(' · ')}
      </p>
    </div>
  );
};

export default Skills;
