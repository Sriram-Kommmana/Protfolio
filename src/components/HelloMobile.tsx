import React from 'react';
import { useState } from 'react';
import one from '/mobilPhoto1.png';
import two from '/mobilePhoto2.png';
import code from '/code.png';
import deploy from '/deploy.png';
import design from '/design.png';

const HelloMobile: React.FunctionComponent= () => {

    const [hover, setHover] = useState(false);

  return(
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-6 w-full max-w-md text-center shadow-lg flex flex-col items-center gap-14 md:gap-10">

        <div className="flex items-center border rounded-full justify-center gap-4 mb-4 p-10 !p-4">
          <img
            src={hover ? two : one}
            alt="Profile"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className="w-25 h-25 rounded-full object-cover"
          />
          <h1 className="text-4xl font-bold">HI, I AM SRIRAM</h1>
        </div>
        
        <img src={design} alt="Design" className="absolute top-95 md:top-65 right-20 md:right-60 w-20 h-auto floating-img" />
        
        <div className='!pt-24 md:!pt-0'>
            <h2 className="text-6xl font-bold leading-tight roboto-mono-regular ">FULL-STACK</h2>
            <h2 className="text-6xl font-bold leading-tight roboto-mono-regular ">DEVELOPER &</h2>
            <h2 className="text-6xl font-bold leading-tight mb-4 roboto-mono-regular ">DESIGNER</h2>
        </div>

        <img src={code} alt="Code" className="absolute w-20 h-auto top-125 md:top-87 md:left-50 left-10 floating-img" />
        <img src={deploy} alt="Deploy" className=" absolute w-20 h-auto top-172 md:top-125 right-5 md:right-55 floating-img" />

        <p className="opacity-80 mb-2 text-xl roboto-mono-regular">
          Building seamless stories in code.
        </p>
            
        <a
          href="#"
          className="roboto-mono-regular underline text-2xl font-medium"
        >
          [Let’s Connect]
        </a>
      </div>
    </div>

  )
};
export default HelloMobile;