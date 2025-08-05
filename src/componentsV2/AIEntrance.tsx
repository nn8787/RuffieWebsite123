import { useState, useEffect, useRef } from "react";

const AIEntrance = () => {
  const [mainText, setMainText] = useState("");
  const [scrollDirection, setScrollDirection] = useState<"down" | "up" | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const componentRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  const fullText = "NOW ENTERING THE AI REALM";

  // Scroll tracking within section
  useEffect(() => {
    const handleScroll = () => {
      if (!componentRef.current) return;

      const rect = componentRef.current.getBoundingClientRect();
      const currentScrollY = window.scrollY;
      const sectionHeight = rect.height;
      const scrolledPastRatio = Math.abs(rect.top) / sectionHeight;

      // Determine scroll direction
      setScrollDirection(currentScrollY > lastScrollY.current ? "down" : "up");

      // Check visibility and scrolling direction
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        // Start typing text only when scrolling down and not already typing or removing
        if (scrollDirection === "down" && mainText.length < fullText.length && !isRemoving) {
          setIsTyping(true);
        }

        // Start removing text only when scrolling up and past 50% visibility
        if (scrollDirection === "up" && scrolledPastRatio > 0.5) {
          if (!isRemoving && mainText.length > 0) {
            setIsTyping(false); // Stop typing
            setIsRemoving(true); // Start removing
          }
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollDirection, mainText, isRemoving]);

  // Typing effect logic
  useEffect(() => {
    if (!isTyping) return;

    let currentIndex = mainText.length;

    const typingInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setMainText(fullText.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false); // Stop typing when done
      }
    }, 70); // Typing speed

    return () => clearInterval(typingInterval);
  }, [isTyping, mainText]);

  // Reverse typing effect for removing text
  useEffect(() => {
    if (!isRemoving) return;

    const removingInterval = setInterval(() => {
      setMainText((prev) => {
        if (prev.length > 0) {
          return prev.slice(0, -1); // Remove the last character
        } else {
          clearInterval(removingInterval);
          setIsRemoving(false); // Stop removing when text is gone
          return prev;
        }
      });
    }, 150); // Slower speed for removing text

    return () => clearInterval(removingInterval);
  }, [isRemoving]);

  return (
    <div>
      <div ref={componentRef} className="relative bg-black h-[400px] w-full top-0 flex justify-center">
        <div className="h-[300px] px-5 flex items-end">
          <h4 className="text-white text-4xl sm:text-5xl tracking-[0.18px] custom-hagrid text-center uppercase font-bold">
            {mainText}
            <span className="animate-pulse">|</span>
          </h4>
        </div>
      </div>
    </div>
  );
};

export default AIEntrance;
