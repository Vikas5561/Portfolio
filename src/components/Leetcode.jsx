import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Leetcode = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    AOS.init();
    
    const fetchStats = async () => {
      try {
        const res = await axios.get("https://leetcode-stats-api.herokuapp.com/vikasbarkade712");
        setData(res.data);
      } catch (err) {
        console.error("Error fetching LeetCode data:", err);
      }
    };
    
    fetchStats();
  }, []);

  const renderStats = () => {
    if (!data) return <p className="text-slate-800 dark:text-slate-300">Loading...</p>;

    const styles = {
      acceptanceRate: data.acceptanceRate >= 60 ? "text-green-500 font-semibold" : "text-red-500 font-semibold",
      contributionPoints: data.contributionPoints >= 300 ? "text-green-500 font-semibold" : "text-red-500 font-semibold",
      easySolved: data.easySolved >= 50 ? "text-green-500 font-semibold" : "text-red-500 font-semibold",
      hardSolved: data.hardSolved >= 10 ? "text-green-500 font-semibold" : "text-red-500 font-semibold",
      mediumSolved: data.mediumSolved >= 100 ? "text-green-500 font-semibold" : "text-red-500 font-semibold",
      totalSolved: data.totalSolved >= 100 ? "text-green-500 font-semibold" : "text-red-500 font-semibold"
    };

    return (
      <div className="flex flex-wrap justify-center gap-5 text-lg" data-aos="fade-right">
        <div className="p-3 border rounded-xl dark:border-slate-800 dark:bg-[#111827] shadow bg-white dark:shadow-none min-w-[200px] text-center">
          <p className="text-slate-600 dark:text-slate-400">Acceptance Rate</p>
          <span className={styles.acceptanceRate}>{data.acceptanceRate}%</span>
        </div>
        <div className="p-3 border rounded-xl dark:border-slate-800 dark:bg-[#111827] shadow bg-white dark:shadow-none min-w-[200px] text-center">
          <p className="text-slate-600 dark:text-slate-400">Contribution Points</p>
          <span className={styles.contributionPoints}>{data.contributionPoints}</span>
        </div>
        <div className="p-3 border rounded-xl dark:border-slate-800 dark:bg-[#111827] shadow bg-white dark:shadow-none min-w-[200px] text-center">
          <p className="text-slate-600 dark:text-slate-400">Easy Solved</p>
          <span className={styles.easySolved}>{data.easySolved}</span>
        </div>
        <div className="p-3 border rounded-xl dark:border-slate-800 dark:bg-[#111827] shadow bg-white dark:shadow-none min-w-[200px] text-center">
          <p className="text-slate-600 dark:text-slate-400">Medium Solved</p>
          <span className={styles.mediumSolved}>{data.mediumSolved}</span>
        </div>
        <div className="p-3 border rounded-xl dark:border-slate-800 dark:bg-[#111827] shadow bg-white dark:shadow-none min-w-[200px] text-center">
          <p className="text-slate-600 dark:text-slate-400">Hard Solved</p>
          <span className={styles.hardSolved}>{data.hardSolved}</span>
        </div>
        <div className="p-3 border rounded-xl dark:border-slate-800 dark:bg-[#111827] shadow bg-white dark:shadow-none min-w-[200px] text-center">
          <p className="text-slate-600 dark:text-slate-400">Total Solved</p>
          <span className={styles.totalSolved}>{data.totalSolved} / {data.totalQuestions}</span>
        </div>
      </div>
    );
  };

  return (
    <section id="leetcode" className="EXPERIENCE p-5 flex flex-col justify-center items-center min-h-[20rem] font-['Poppins'] max-sm:p-2 max-sm:mx-5">
      <div className="w-full max-w-4xl flex flex-col items-center">
        <h1 className="text-[#00040f] dark:text-slate-300 text-center font-extrabold text-5xl mb-10 max-sm:text-4xl">
          LeetCode Profile
        </h1>
        <div className="w-full">
          {renderStats()}
        </div>
      </div>
    </section>
  );
};

export default Leetcode;
