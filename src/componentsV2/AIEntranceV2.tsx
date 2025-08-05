import { useState, useEffect, useRef } from "react";

const AIEntranceV2 = () => {
  const [mainText, setMainText] = useState("");
  const [isRemovingText, setIsRemovingText] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const componentRef = useRef(null);

  const fullText = "NOW ENTERING THE AI REALM";

  // Intersection Observer to detect section visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true); // Start animations when visible
          setIsRemovingText(false); // Ensure text is written before removal starts
        } else if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
          // Start hiding text only when scrolling up past the section
          setIsVisible(false);
          setIsRemovingText(true);
        }
      },
      {
        threshold: 0.7, // Trigger animations when 70% of the section is visible
      }
    );

    if (componentRef.current) {
      observer.observe(componentRef.current);
    }

    return () => {
      if (componentRef.current) {
        observer.disconnect();
      }
    };
  }, []);

  // Typing effect logic
  useEffect(() => {
    if (isVisible && !isRemovingText && mainText.length < fullText.length) {
      // Start typing only if the section is visible and not removing text
      let currentIndex = mainText.length;
      const typingInterval = setInterval(() => {
        if (currentIndex < fullText.length) {
          setMainText(fullText.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
        }
      }, 80);

      return () => clearInterval(typingInterval);
    }
  }, [isVisible, isRemovingText, mainText]);

  // Reverse typing effect for removing text
  useEffect(() => {
    if (isRemovingText) {
      let currentIndex = mainText.length;
      const removingInterval = setInterval(() => {
        if (currentIndex > 0) {
          setMainText((prev) => prev.slice(0, -1)); // Remove the last character
          currentIndex--;
        } else {
          clearInterval(removingInterval);
        }
      }, 100);

      return () => clearInterval(removingInterval);
    }
  }, [isRemovingText, mainText]);

  return (
    <div>
      <div ref={componentRef} className="relative min-h-[600px] h-[80vh] border-t-2 border-black flex items-center">
        <div className="flex flex-col gap-0 items-center w-full max-w-[1180px] mx-auto px-5 h-full">
          <img src="/images-v2/ai-tech/animation.gif" className="w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] object-contain" />
          <h4 className="text-white text-border text-4xl sm:text-5xl tracking-[0.18px] custom-VT323 text-center uppercase font-bold">
            {mainText}
            <span className="animate-pulse">|</span>
          </h4>
        </div>
      </div>
    </div>
  );
};

export default AIEntranceV2;
