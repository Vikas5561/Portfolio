import React, { useState, useEffect } from 'react';
import HashLoader from 'react-spinners/HashLoader';

// Component imports
import Navbar from './components/Navbar';
import About from './components/About';
import Achievements from './components/Achievements';
import Skills from './components/Skills';
import Leetcode from './components/Leetcode';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';

const HashLoaderComponent = HashLoader.default || HashLoader;

const override = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "5rem",
  borderColor: "red"
};

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <div className="flex h-screen w-screen justify-center items-center bg-[#00040f]">
          <HashLoaderComponent
            color="#0891b2"
            loading={loading}
            cssOverride={override}
            size={90}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </div>
      ) : (
        <div className="min-h-screen bg-white text-black dark:bg-[#00040f] dark:text-[#e1e1e1] transition-colors duration-300">
          <Navbar />
          <About />
          <Achievements />
          <Skills />
          <Leetcode />
          <Education />
          <Projects />
          <Contact />
        </div>
      )}
    </>
  );
};

export default App;
