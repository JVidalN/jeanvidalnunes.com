import React from 'react';
import profile from '../../data/profile';
import ContactMe from './ContactMe';
import Photo from './Photo';

const Hero = () => {
  return (
    <div className='w-full leading-none flex md:flex-row flex-col lg:pt-7 md:justify-around items-center'>
      <div className='pt-16 lg:pt-16 flex flex-col items-start'>
        <h1 className="font-['Baloo_2'] text-4xl font-bold uppercase pl-16 text-th-text">
          Hi!
          <br />
          I´m {profile.name}
        </h1>
        <h2 className="font-['Baloo_2'] text-3xl md:text-4xl font-bold uppercase pl-16 text-th-text mt-2">
          {profile.title}
        </h2>
        <p className="font-['Baloo_2'] text-lg md:text-xl pl-16 text-th-text mt-3 opacity-90">
          {profile.headlineFocus}
        </p>
        <ContactMe />
      </div>
      <Photo />
    </div>
  );
};

export default Hero;
