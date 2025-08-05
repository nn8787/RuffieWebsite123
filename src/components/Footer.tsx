import { useNavigate } from "react-router";

const Footer = () => {
  const navigate = useNavigate();

  const handleNavigation = (navItem: { href: string }) => {
    if (navItem.href.startsWith("/#")) {
      const sectionId = navItem.href.replace("/#", "");
      navigate(`/${navItem.href}`); // Navigate to the route with the hash
      setTimeout(() => {
        const sectionElement = document.getElementById(sectionId);
        if (sectionElement) {
          sectionElement.scrollIntoView({ behavior: "smooth" }); // Smooth scroll after navigation
        }
      }, 0); // Wait for the page to render
    } else {
      navigate(navItem.href); // Regular navigation
    }
  };
  return (
    <footer className="md:pt-[72px] pt-12 bg-black max-w-screen overflow-hidden">
      <h6 className="sm:text-[48px] text-[36px] sm:leading-[58px] text-center heading text-orange pb-10">JUMP ONBOARD</h6>

      <div className="flex justify-center md:gap-5 gap-3 items-center">
        <a href="https://x.com/ruffieai_labs" target="_blank" rel="noreferrer">
          <img src="/images/footer/x.svg" alt="telegram" width={58} height={58} className="md:w-[58px] md:h-[58px] w-11 h-11" />
        </a>
        <a href="https://t.me/ruffieAI" target="_blank" rel="noreferrer">
          <img src="/images/footer/telegram.svg" alt="telegram" width={58} height={58} className="md:w-[58px] md:h-[58px] w-11 h-11" />
        </a>
        <a href="/" target="_blank" rel="noreferrer">
          <img src="/images/footer/github.svg" alt="telegram" width={58} height={58} className="md:w-[58px] md:h-[58px] w-11 h-11" />
        </a>
      </div>
      <img
        src="/images/footer/background.gif"
        alt="line"
        height={529}
        className="relative md:max-w-[650px] sm:w-[450px] max-w-[80vw] mx-auto"
      />
      <div className="flex md:px-16 md:py-10 sm:p-8 pt-5 px-5 pb-3 text-white md:justify-between items-center md:flex-row flex-col-reverse md:text-base text-sm text-center">
        <p className="mt-4">Copyright © 2024- RuffieAI - All rights reserved</p>
        <div className="flex flex-wrap justify-center gap-4">
          <p className="custom-hagrid">Github</p>
          <a href="https://ruffieai.gitbook.io/ruffieai-whitepaper" target="_blank"  className="custom-hagrid">Whitepaper</a>
          <a  className="custom-hagrid" href="https://medium.com/@RuffieAI" target="_blank">
            Blog
          </a>
          <a  className="custom-hagrid" href="/terms-and-conditions" onClick={() => handleNavigation({ href: "/terms-and-conditions" })}>
            Terms of Use
          </a>
          <a  className="custom-hagrid" href="/privacy-policy" onClick={() => handleNavigation({ href: "/privacy-policy" })}>
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
