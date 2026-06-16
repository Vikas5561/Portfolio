import React, { useEffect } from 'react';
import Marquee from 'react-fast-marquee';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Import local assets
import react from '../assets/React.png';
import Github from '../assets/Github.png';
import HTML from '../assets/HTML.png';
import CSS from '../assets/CSS.png';
import Javascript from '../assets/Javascript.png';
import Git from '../assets/git.png';
import TailwindCSS from '../assets/tailwindcss.png';

// Downloaded custom assets for Vikas Barkade
import springboot from '../assets/springboot.png';
import java from '../assets/java.png';
import docker from '../assets/docker.png';
import mysql from '../assets/mysql.png';
import redis from '../assets/redis.png';
import kafka from '../assets/kafka.svg';
import maven from '../assets/maven.svg';
import hibernate from '../assets/hibernate.svg';

const MarqueeComponent = Marquee.default || Marquee;

const Img_prop = ({ img }) => {
  return (
    <div className="w-[100px] max-sm:w-[75px] h-[100px] max-sm:h-[75px] shadow-xl shadow-slate-300 dark:shadow-lg dark:shadow-blue-500/50 bg-gradient-to-bl from-[#ccc] to-[#eee] dark:from-[#051937] dark:to-[#222] rounded-full place-content-center grid translate-x-[100px] max-sm:translate-x-1">
      <img src={img} alt="technology" className="max-sm:h-[45px] h-[55px] object-contain" />
    </div>
  );
};

const Skills = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <section id="skills" className="EXPERIENCE p-5 mx-20 mb-10 font-['Poppins'] max-sm:p-2 max-sm:mx-5">
      <h1 className="text-[#00040f] dark:text-slate-300 font-extrabold text-5xl text-center max-sm:text-4xl">
        Tools & Technologies
      </h1>
      
      {/* Marquee going Left */}
      <MarqueeComponent play={true} speed={100} className="h-60" pauseOnHover={true}>
        <div className="m-5">
          <Img_prop img={java} />
        </div>
        <div className="m-5">
          <Img_prop img={springboot} />
        </div>
        <div className="m-5">
          <Img_prop img={hibernate} />
        </div>
        <div className="m-5">
          <Img_prop img={react} />
        </div>
        <div className="m-5">
          <Img_prop img={TailwindCSS} />
        </div>
        <div className="m-5">
          <Img_prop img={Git} />
        </div>
        <div className="m-5">
          <Img_prop img={docker} />
        </div>
        <div className="m-5">
          <Img_prop img={mysql} />
        </div>
        <div className="m-5">
          <Img_prop img={redis} />
        </div>
        <div className="m-5">
          <Img_prop img={kafka} />
        </div>
        <div className="m-5">
          <Img_prop img={maven} />
        </div>
        <div className="m-5">
          <Img_prop img={HTML} />
        </div>
        <div className="m-5">
          <Img_prop img={CSS} />
        </div>
        <div className="m-5">
          <Img_prop img={Javascript} />
        </div>
      </MarqueeComponent>

      {/* Marquee going Right */}
      <MarqueeComponent play={true} direction="right" pauseOnHover={true} speed={100} className="md:h-60">
        <div className="m-5">
          <Img_prop img={springboot} />
        </div>
        <div className="m-5">
          <Img_prop img={java} />
        </div>
        <div className="m-5">
          <Img_prop img={hibernate} />
        </div>
        <div className="m-5">
          <Img_prop img={docker} />
        </div>
        <div className="m-5">
          <Img_prop img={Git} />
        </div>
        <div className="m-5">
          <Img_prop img={react} />
        </div>
        <div className="m-5">
          <Img_prop img={TailwindCSS} />
        </div>
        <div className="m-5">
          <Img_prop img={mysql} />
        </div>
        <div className="m-5">
          <Img_prop img={redis} />
        </div>
        <div className="m-5">
          <Img_prop img={kafka} />
        </div>
        <div className="m-5">
          <Img_prop img={maven} />
        </div>
        <div className="m-5">
          <Img_prop img={Javascript} />
        </div>
        <div className="m-5">
          <Img_prop img={HTML} />
        </div>
        <div className="m-5">
          <Img_prop img={CSS} />
        </div>
      </MarqueeComponent>
    </section>
  );
};

export default Skills;
