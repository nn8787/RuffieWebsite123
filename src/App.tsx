import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router";
import Header from "./componentsV2/Header";
import BackerSlider from "./componentsV3/Backers";
import About from "./componentsV2/About";
import AITech from "./components/AITech";
import Adoption from "./componentsV2/Adoption";
// import AdoptionNetwork from "./componentsV2/AdoptionNetwork";
// import Tokenomics from "./components/Tokenomics";
// import ComingSoon from "./componentsV2/ComingSoon";
import PetDay from "./componentsV2/PetDay";
import Faq from "./componentsV2/Faq";
import Footer from "./components/Footer";
import { ChevronUp } from "./svgs";
import NewRoadmap from "./componentsV2/NewRoadmap";
import AIEntranceV2 from "./componentsV2/AIEntranceV2";

const App = () => {
  const [bgColor, setBgColor] = useState("light"); // Background color state
  const [opacity, setOpacity] = useState(0); // Opacity for transition
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768); // Check if screen width < 768px
  const [isLoading, setIsLoading] = useState(true); // Loading state
  const [progress, setProgress] = useState(0); // Loading progress
  const location = useLocation();
  const hashRef = useRef<string | null>(null); // Store the hash for section scrolling

  // Handle loading and progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 150); // Small delay after loading
          return 100;
        }
        return prev + 1.67; // Increment progress
      });
    }, 30); // Update every 30ms for smooth progress

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  // Store the hash in a ref during loading
  useEffect(() => {
    if (isLoading && location.hash) {
      hashRef.current = location.hash; // Save the hash
    }
  }, [isLoading, location.hash]);

  // Scroll to the section after loading completes
  useEffect(() => {
    if (!isLoading) {
      const sectionId = location.hash.replace("#", ""); // Extract the section ID
      const sectionElement = document.getElementById(sectionId);
      if (sectionElement) {
        sectionElement.scrollIntoView({ behavior: "smooth" }); // Scroll to the section
      }
      hashRef.current = null; // Clear the hash after scrolling
    }
  }, [isLoading, location.hash]);

  // Scroll when the hash changes, even if you're on the same route
  useEffect(() => {
    if (!isLoading && location.hash) {
      const sectionId = location.hash.replace("#", ""); // Extract the section ID
      const sectionElement = document.getElementById(sectionId);
      if (sectionElement) {
        sectionElement.scrollIntoView({ behavior: "smooth" }); // Scroll to the section
      }
    }
  }, [location.hash]);

  // Handle screen resizing
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle scroll-based background color transitions
  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById("about");
      const aiEntranceSection = document.getElementById("ai-entrance");
      const aiTechSection = document.getElementById("ai-tech");

      if (aboutSection && aiEntranceSection && aiTechSection) {
        const aboutRect = aboutSection.getBoundingClientRect();
        const aboutHeight = aboutSection.offsetHeight;
        const aiEntranceRect = aiEntranceSection.getBoundingClientRect();
        const aiTechRect = aiTechSection.getBoundingClientRect();

        // Use different thresholds for mobile and desktop
        const threshold = aboutHeight * (isMobile ? 0.4 : 0.9);

        if (aboutRect.bottom <= window.innerHeight - threshold && aiTechRect.top > 0) {
          const entranceToTechDistance = aiTechRect.top - aiEntranceRect.top;
          const scrolledDistance = Math.max(0, window.innerHeight - aiEntranceRect.top);

          const scrolledPercent = Math.min(scrolledDistance / entranceToTechDistance, 1);

          setOpacity(scrolledPercent);

          if (scrolledPercent >= 1) {
            setBgColor("dark");
          } else if (scrolledPercent > 0) {
            setBgColor("transition");
          }
        } else {
          setOpacity(0);
          setBgColor("light");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  if (isLoading) {
    return (
      <div className="loading-body">
        <div className="loading-container">
          <img src="/logo.svg" width={300} height={200} />

          <div className="flex justify-between items-center w-[80%] mt-8 mb-2">
            <strong className="custom-hagrid text-base lg:text-2xl text-primary">Loading</strong>
            <span className="text-primary text-base lg:text-2xl custom-hagrid">{progress.toFixed(0)}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: bgColor === "light" ? "#f9f9f9" : bgColor === "transition" ? `rgba(50, 50, 50, ${opacity})` : "#000",
        color: bgColor === "dark" || opacity > 0.5 ? "#fff" : "#000",
        transition: "background-color 0.3s ease, color 0.3s ease",
      }}
      // className="h-"
    >
      <Header />
        <BackerSlider />

      <div>
        <About />
      </div>
      <div id="ai-entrance">
        <AIEntranceV2 />
      </div>
      <div id="ai-tech">
        <AITech />
      </div>
      <Adoption />
      {/* <AdoptionNetwork /> */}
      {/* <Tokenomics /> */}
      {/* <ComingSoon /> */}
      <NewRoadmap />
      <PetDay />
      <Faq />
      <Footer />
      {opacity > 0 && (
        <div
          className="fixed bottom-6 right-6 bg-white z-50 rounded-full w-10 h-10 cursor-pointer shadow-xl flex justify-center items-center hover:shadow-md hover:shadow-[#FFD796]"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <ChevronUp fill="#ED3F0A" />
        </div>
      )}
    </div>
  );
};

export default App;
