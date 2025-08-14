import React, { useState } from 'react'; // Import useState
import Globe from "react-globe.gl";
import Button from '../components/Button';

const About = () => {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("madhanm2211@gmail.com");
    setHasCopied(true);
    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  };

  return (
    <section className='c-space my-20' id='about'>
      <div className='grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full'>
        <div className='col-span-1 xl:row-span-3'>
          <div className='grid-container'>
            <img src='/assets/grid1.png' alt='grid-1' className='w-full sm:h-[276px] h-fit object-contain' />
            <div>
              <p className='grid-headtext'>Hi, I'm Madhan</p>
              <p className='grid-subtext'>
                With 3 years of experience, I have honed my skills in frontend, backend, and AI/ML with a focus on animated 3D websites and chatbots.
              </p>
            </div>
          </div>
        </div>
        <div className='col-span-1 xl:row-span-3'>
          <div className='grid-container'>
            <img src='/assets/grid2.png' alt='grid-2' className='w-full sm:h-[276px] h-fit object-contain' />
            <div>
              <p className='grid-headtext'>My Skills</p>
              <p className='grid-subtext'>
                I specialize in creating interactive and engaging web experiences using the latest technologies, including React, Node.js, and machine learning frameworks.
              </p>
            </div>
          </div>
        </div>
        <div className='col-span-1 xl:row-span-4'>
          <div className='grid-container'>
            <div className='rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center'>
              <Globe
                height={326}
                width={326}
                globeRadius={1000}
                backgroundColor='rgba(0,0,0,0)'
                backgroundImageOpacity={0.5}
                showAtmosphere
                showGraticules
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
              />
            </div>
            <div>
              <p className='grid-headtext'>My Journey And Remote Work</p>
              <p className='grid-subtext'>
                From my early days of coding to becoming a full-stack developer, my journey has been filled with learning and growth. I am passionate about pushing the boundaries of web development and creating innovative solutions.
              </p>
              <Button name="Contact Me" isBeam containerClass="w-full mt-10" />
            </div>
          </div>
        </div>
        <div className='xl:col-span-2 xl:row-span-3'>
          <div className='grid-container'>
            <img src="/assets/grid3.png" alt="grid-3" className='w-full sm:h-[266px] h-fit object-contain' />
            <div>
              <p className='grid-headtext'>My Passion</p>
              <p className='grid-subtext'>
                Passionate about Full-Stack Development and curious to learn and implement the current technologies. Additionally, I'm aware of AI development.
              </p>
            </div>
          </div>
        </div>
        <div className='xl:col-span-1 xl:row-span-2'> {/* Fixed the className */}
          <div className='grid-container'>
            <img src="/assets/grid4.png" alt="grid-4" className='w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top' />
            <div className='space-y-2'>
              <p className='grid-headtext text-center'>Contact Me</p>
              <div className='copy-container' onClick={handleCopy}>
                <img src={hasCopied ? "/assets/tick.svg" : "/assets/copy.svg"} alt="copy" />
              </div>
              <p className='lg:text-2xl md:text-xl font-medium text-gray_gradient text-white'>madhanm2211@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
