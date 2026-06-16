import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Achievements = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <section id="achievements" className="p-10 mx-20 max-sm:p-2 max-sm:mx-5 font-['Poppins']">
      <div data-aos="fade-right" className="space-y-8">
        <h1 className="text-[#00040f] dark:text-slate-300 py-5 font-extrabold text-5xl text-center max-sm:text-4xl">
          Leadership & Certifications
        </h1>

        {/* Leadership Items */}
        <div className="text-slate-800 dark:text-slate-300 text-xl max-sm:text-lg">
          <h2 className="bg-clip-text text-transparent font-semibold text-2xl bg-gradient-to-r max-sm:text-[17px] from-amber-500 via-orange-600 to-yellow-500 dark:from-[#ff6600] dark:to-slate-100">
            • Department Manager — Enthusia (VJTI's Annual Sports Festival)
          </h2>
          <p className="text-gray-500 dark:text-slate-500 text-md leading-9 mt-1">
            Organized and managed sporting events, supervised team distributions, and coordinated logistics for VJTI's signature annual sports festival (Jul 2024 - Jul 2025).
          </p>
        </div>

        <div className="text-slate-800 dark:text-slate-300 text-xl max-sm:text-lg">
          <h2 className="bg-clip-text text-transparent font-semibold text-2xl bg-gradient-to-r max-sm:text-[17px] from-amber-500 via-orange-600 to-yellow-500 dark:from-[#ff6600] dark:to-slate-100">
            • Secretary — Yantrika (SM Joshi College's Annual Technical Festival)
          </h2>
          <p className="text-gray-500 dark:text-slate-500 text-md leading-9 mt-1">
            Led student committees, organized coding competitions, and orchestrated technical workshops for the annual college tech fest (Jun 2022 - Jun 2023).
          </p>
        </div>

        <div className="text-slate-800 dark:text-slate-300 text-xl max-sm:text-lg">
          <h2 className="bg-clip-text text-transparent font-semibold text-2xl bg-gradient-to-r max-sm:text-[17px] from-amber-500 via-orange-600 to-yellow-500 dark:from-[#ff6600] dark:to-slate-100">
            • Hackathons & CTF Team Leader
          </h2>
          <p className="text-gray-500 dark:text-slate-500 text-md leading-9 mt-1">
            Mentored development teams and served as the technical team leader for regional Capture the Flag (CTF) cybersecurity competitions and the Smart India Hackathon (April 2024).
          </p>
        </div>

        {/* Certifications Block */}
        <div className="pt-5 border-t border-slate-300 dark:border-slate-800">
          <h2 className="text-[#00040f] dark:text-slate-300 font-bold text-3xl mb-5 max-sm:text-2xl">
            Professional Certifications
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-slate-800 dark:text-slate-300 text-lg max-sm:text-md">
            <li>
              <span className="font-semibold text-amber-500 dark:text-[#ff6600]">SpringBoot and Microservices Mastery</span> — Udemy
            </li>
            <li>
              <span className="font-semibold text-amber-500 dark:text-[#ff6600]">Java Backend Mastery</span> — GeeksforGeeks
            </li>
            <li>
              <span className="font-semibold text-amber-500 dark:text-[#ff6600]">React.js Certification</span> — GeeksforGeeks
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
