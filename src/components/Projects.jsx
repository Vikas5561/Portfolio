import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { 
  SiSpringboot, 
  SiRedis, 
  SiApachekafka, 
  SiApachemaven, 
  SiHibernate, 
  SiMysql, 
  SiReact, 
  SiTailwindcss, 
  SiJavascript, 
  SiGithub 
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { SlLink } from 'react-icons/sl';
import { TbPlugConnected } from 'react-icons/tb'; // WebSockets representation

// Import project thumbnail
import Game from '../assets/Stone.jpg';

const ProjectProp = ({ 
  title, 
  para, 
  img, 
  link, 
  github_link, 
  java,
  springboot,
  hibernate,
  kafka,
  redis,
  mysql,
  react,
  tailwindcss,
  javascript,
  maven,
  websockets
}) => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div 
      className="border-[#00040f] shadow-xl bg-[#e1e1e1] dark:bg-transparent dark:border-white border rounded-xl min-h-[380px] max-sm:h-auto p-7 max-sm:p-5 hover:bg-gradient-to-tl from-[#ccc] to-[#e1e1e1] dark:from-[#00040F] dark:to-[#0B274C] transition-all duration-300 flex flex-col justify-between"
      data-aos="fade-up"
    >
      <div className="HEADER">
        <div className="HEADING flex items-center max-sm:gap-0">
          <div className="p-3">
            <img src={img} alt={title} className="max-w-[100px] max-sm:max-w-[70px] rounded-full border border-[#00040f]" />
          </div>
          <div className="p-3">
            <h1 className="flex font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r p-1 from-blue-600 to-cyan-600 dark:from-cyan-500 dark:to-slate-200 text-2xl max-sm:text-lg mb-2">
              {title}
            </h1>
            <h3 className="text-[#00040f] dark:text-slate-200 p-1 font-semibold">Tech Stack</h3>
            <div className="flex flex-wrap gap-2 p-1 -translate-x-1">
              {java}
              {springboot}
              {hibernate}
              {kafka}
              {redis}
              {mysql}
              {react}
              {tailwindcss}
              {javascript}
              {maven}
              {websockets}
            </div>
          </div>
        </div>
        <p className="text-slate-500 dark:text-slate-400 mt-5 text-[15px] px-5 max-sm:px-2 max-sm:text-sm leading-6">
          {para}
        </p>
      </div>
      <div className="flex text-[#00040f] dark:text-slate-200 gap-8 p-2 pl-5 mt-5 text-3xl">
        {github_link && (
          <a href={github_link} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 transition-colors">
            <SiGithub />
          </a>
        )}
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 transition-colors">
            <SlLink />
          </a>
        )}
      </div>
    </div>
  );
};

const Projects = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  const iconClass = "dark:text-slate-200 text-black text-xl";

  return (
    <section id="projects" className="EXPERIENCE p-5 mx-20 min-h-screen font-['Poppins'] max-sm:p-2 max-sm:mx-5">
      <div className="WRAPPER mt-10" data-aos="fade-right">
        <h1 className="text-[#00040f] dark:text-slate-300 text-center font-extrabold text-5xl mb-5 max-sm:text-4xl">
          Projects
        </h1>
        <div className="PROJECTS mt-16 grid gap-10 grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {/* FinCore */}
          <ProjectProp
            title="FinCore"
            para="A microservices-based financial transaction and portfolio system built using Spring Boot and Spring Cloud, utilizing Kafka for event-driven messaging, Redis caching, and JWT auth."
            img={Game}
            github_link="https://github.com/Vikas5561"
            java={<FaJava className={iconClass} title="Java" />}
            springboot={<SiSpringboot className={iconClass} title="Spring Boot" />}
            hibernate={<SiHibernate className={iconClass} title="Hibernate" />}
            kafka={<SiApachekafka className={iconClass} title="Apache Kafka" />}
            redis={<SiRedis className={iconClass} title="Redis" />}
            maven={<SiApachemaven className={iconClass} title="Maven" />}
          />

          {/* BidSphere */}
          <ProjectProp
            title="BidSphere"
            para="A real-time online auction platform with live bidding, WebSockets for instant state updates, concurrency handling for concurrent bids, and a modern React frontend."
            img={Game}
            github_link="https://github.com/Vikas5561"
            java={<FaJava className={iconClass} title="Java" />}
            springboot={<SiSpringboot className={iconClass} title="Spring Boot" />}
            react={<SiReact className={iconClass} title="React" />}
            javascript={<SiJavascript className={iconClass} title="JavaScript" />}
            mysql={<SiMysql className={iconClass} title="MySQL" />}
            websockets={<TbPlugConnected className={iconClass} title="WebSockets" />}
          />

          {/* Cartify */}
          <ProjectProp
            title="Cartify"
            para="A scalable e-commerce backend platform offering product cataloging, order lifecycle workflows, secure JWT authentication, and automated inventory control."
            img={Game}
            github_link="https://github.com/Vikas5561"
            java={<FaJava className={iconClass} title="Java" />}
            springboot={<SiSpringboot className={iconClass} title="Spring Boot" />}
            mysql={<SiMysql className={iconClass} title="MySQL" />}
            maven={<SiApachemaven className={iconClass} title="Maven" />}
          />

          {/* JobConnect */}
          <ProjectProp
            title="JobConnect"
            para="A dynamic job portal facilitating end-to-end job postings, applications, role-based controls, dynamic resume uploads, and session handling."
            img={Game}
            github_link="https://github.com/Vikas5561"
            java={<FaJava className={iconClass} title="Java" />}
            mysql={<SiMysql className={iconClass} title="MySQL" />}
            javascript={<SiJavascript className={iconClass} title="JSP/Servlets" />}
          />

          {/* Online Food Ordering */}
          <ProjectProp
            title="Food Ordering App"
            para="An interactive platform featuring food item browsing, real-time cart tracking, multi-device logins, checkout workflows, and user cart transaction logs."
            img={Game}
            github_link="https://github.com/Vikas5561"
            java={<FaJava className={iconClass} title="Java" />}
            mysql={<SiMysql className={iconClass} title="MySQL" />}
            javascript={<SiJavascript className={iconClass} title="JSP/Servlets" />}
          />

          {/* Campus Control Software */}
          <ProjectProp
            title="Campus Control"
            para="A comprehensive desktop institute management system featuring leave tracking, exam schedules, faculty allocations, and fee management utility dashboards."
            img={Game}
            github_link="https://github.com/Vikas5561"
            java={<FaJava className={iconClass} title="Java Swing/AWT" />}
            mysql={<SiMysql className={iconClass} title="MySQL" />}
          />
        </div>
      </div>
    </section>
  );
};

export default Projects;
