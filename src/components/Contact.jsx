import { SiGithub, SiGmail } from 'react-icons/si';
import { FaLinkedin, FaPhoneAlt } from 'react-icons/fa';

import profile from '../assets/profile.jpg';

const Contact = () => {
  return (
    <section id="contact" className="EXPERIENCE dark:bg-[#111827] p-5 mt-[5rem] font-['Poppins'] max-sm:p-2">
      <div className="bg-gradient-to-tl from-[#e1e1e1] to-[#fff] dark:from-[#111827] dark:to-[#111827] dark:shadow-none rounded-2xl shadow-xl WRAPPER mx-2 flex justify-between p-7 mb-7 max-sm:flex-col-reverse max-sm:p-2">
        <div className="ABOUT p-7 max-sm:p-3">
          <h2 className="text-[#00040f] font-semibold dark:text-slate-300 leading-7 text-xl tracking-wider max-sm:text-center">
            Vikas Barkade
          </h2>
          <p className="text-gray-600 dark:text-slate-400 leading-[30.8px] mt-7 max-w-[400px] max-sm:text-center">
            Hey, I'm Vikas Barkade, a Software Development Engineer based in Pune, India. I specialize in Java backend development, Spring Boot, microservices architecture, and API design. I love building scalable systems and working on complex problem-solving challenges.
          </p>
          <div className="SOCIALS text-[#00040f] dark:text-white text-2xl flex gap-7 mt-5 max-sm:justify-evenly">
            <a 
              href="https://github.com/Vikas5561" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-slate-500 dark:hover:text-sky-300 transition-colors"
              title="GitHub"
            >
              <SiGithub />
            </a>
            <a 
              href="https://www.linkedin.com/in/vikas-barkade-8b394626b/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-slate-500 dark:hover:text-sky-300 transition-colors"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a 
              href="mailto:vikasbarkade712@gmail.com" 
              className="hover:text-slate-500 dark:hover:text-sky-300 transition-colors"
              title="Personal Email"
            >
              <SiGmail />
            </a>
            <a 
              href="tel:+917066935070" 
              className="hover:text-slate-500 dark:hover:text-sky-300 transition-colors"
              title="Phone Call"
            >
              <FaPhoneAlt />
            </a>
          </div>
          
          <div className="mt-5 text-sm text-slate-500 dark:text-slate-400 max-sm:text-center space-y-1">
            <p><strong>Primary:</strong> vikasbarkade712@gmail.com</p>
            <p><strong>Institutional:</strong> vabarkade_m23@mc.vjti.ac.in</p>
            <p><strong>Mobile:</strong> +91 7066935070</p>
          </div>

          <div className="flex gap-5 mt-10 max-sm:justify-center">
            <button className="py-3 px-4 bg-gradient-to-t dark:from-cyan-500 dark:to-slate-300 from-blue-600 to-cyan-600 font-medium text-[12px] text-[#e1e1e1] dark:text-black outline-none mr-3 rounded transition-all duration-300 hover:scale-105">
              <a href="#" className="block">Resume</a>
            </button>
            <button className="py-3 px-4 bg-gradient-to-t dark:from-cyan-500 dark:to-slate-300 from-blue-600 to-cyan-600 font-medium text-[12px] text-[#e1e1e1] dark:text-black outline-none mr-3 rounded transition-all duration-300 hover:scale-105">
              <a href="https://github.com/Vikas5561/" target="_blank" rel="noopener noreferrer" className="flex gap-2 items-center justify-center">
                <SiGithub /> Star
              </a>
            </button>
          </div>
        </div>
        <div className="IMG p-0 max-sm:grid max-sm:place-content-center items-center flex justify-center">
          <img 
            src={profile} 
            alt="vikas barkade" 
            className="md:h-[300px] md:w-[300px] max-sm:h-[150px] max-sm:w-[150px] border-[#00040fab] dark:border-slate-300 border-4 rounded-full mt-12 max-sm:mt-4 object-cover shadow-lg" 
          />
        </div>
      </div>
      <p className="text-[#00040f] dark:text-slate-300 mx-2 text-center capitalize tracking-widest max-sm:text-sm p-2">
        made with 💙 by Vikas Barkade
      </p>
    </section>
  );
};

export default Contact;
