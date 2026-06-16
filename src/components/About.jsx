import React from 'react';
import Lottie from 'lottie-react';
import { TypeAnimation } from 'react-type-animation';
import computer from '../assets/computer.json';

const LottieComponent = Lottie.default || Lottie;

const About = () => {
  return (
    <section 
      id="about" 
      className="EXPERIENCE md:p-5 md:mx-20 h-auto flex flex-col md:flex-row justify-center items-center md:mb-10 min-h-screen font-['Poppins'] max-sm:p-2 max-sm:mx-5"
    >
      <div className="WRAPPER mt-12 flex min-w-[50%] max-sm:flex-col gap-5 justify-between">
        <div className="INTRO text-[70px] leading-[80px] font-semibold max-sm:text-[50px] max-sm:leading-[70px] max-sm:font-semibold">
          <h3 className="text-[#00040f] dark:text-white">
            Hi, there! <br />
            I am <br />
            <span className="bg-clip-text flex md:min-h-24 flex-wrap text-transparent bg-gradient-to-r text-[35px] md:text-[70px] from-blue-600 to-cyan-600 dark:from-cyan-500 dark:to-slate-200">
              <TypeAnimation
                sequence={[
                  "Vikas Barkade ",
                  1000,
                  "an SDE",
                  1000,
                  "a Backend Developer",
                  1000
                ]}
                wrapper="span"
                speed={50}
                style={{ fontSize: "1em", display: "inline-block" }}
                repeat={Infinity}
              />
            </span>
          </h3>
          <p className="ABOUT text-xl max-sm:text-[15px] bg-clip-text text-transparent bg-gradient-to-r from-[#00040f] to-slate-500 dark:from-slate-500 dark:to-slate-200 max-w-[470px] mt-5 pl-1">
            Software Development Engineer focused on building scalable backend systems, designing secure REST APIs, and writing clean, robust code.
          </p>
        </div>
      </div>
      <div>
        <LottieComponent 
          animationData={computer} 
          loop={true} 
          className="max-w-[950px] shadow-xl rounded-xl border border-[#00040f] dark:border-slate-800" 
        />
      </div>
    </section>
  );
};

export default About;
