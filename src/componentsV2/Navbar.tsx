import { useEffect, useState } from "react";
import { ChevronDown, TelegramIcon, XIcon } from "../svgs";
import { NAVIGATION } from "../constants";
import classNames from "classnames";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router";

const Navbar = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNavbarVisible, setNavbarVisible] = useState(true); // State for navbar visibility
  const [lastScrollY, setLastScrollY] = useState(0); // Tracks last scroll position
  const navigate = useNavigate();

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden"; // Prevent scrolling when sidebar is open
    } else {
      document.body.style.overflowY = "auto"; // Allow scrolling when sidebar is closed
    }
  }, [isSidebarOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past threshold
        setNavbarVisible(false);
      } else {
        // Scrolling up or at the top
        setNavbarVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <>
      <div className={classNames("sidebar z-50 ", { open: isSidebarOpen, close: !isSidebarOpen })}>
        {isSidebarOpen ? <Sidebar setSidebarOpen={setSidebarOpen} /> : null}
      </div>
      <nav
        className={classNames(
          "fixed top-5 left-5 right-5 w-auto h-[62px] xl:max-w-[88%] max-w-[95%] mx-auto border-2 border-[#291F1A] shadow-[3px_4px_0px_0px_#000000] rounded-lg z-50 custom-hagrid font-bold xl:text-2xl text-xl xl:leading-6 xl:tracking-[0.32px] bg-[#FFFDF6] flex items-center justify-end md:justify-center px-2.5 py-1.5 md:p-0 transition-transform duration-300",
          {
            "translate-y-0": isNavbarVisible, // Fully visible
            "translate-y-[-100px]": !isNavbarVisible, // Fully hidden (100px is more than navbar height)
          }
        )}
      >
        <div className="w-full items-center h-full xl:gap-10 gap-6 uppercase lg:flex justify-between hidden px-5">
          <img
            src="/logo.svg"
            width={100}
            height={42}
            onClick={() => {
              navigate("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="cursor-pointer object-contain"
          />
          <div className="flex xl:gap-10 gap-6">
            {NAVIGATION.map((navItem) => (
              <div
                key={navItem.id}
                className="relative custom-hagrid"
                onMouseEnter={() => navItem.subNav && setIsDropdownOpen(true)} // Open dropdown on hover
                onMouseLeave={() => navItem.subNav && setIsDropdownOpen(false)} // Close dropdown when mouse leaves
              >
                <a
                  onClick={() => {
                    if (!navItem.href) return;
                    if (navItem?.href.startsWith("#")) {
                      const sectionId = navItem.href.replace("/#", "");
                      navigate("/" + sectionId);
                    }
                  }}
                  className="cursor-pointer text-black hover:text-primary duration-300 transition-all text-xl"
                >
                  {navItem.id === 5 ? (
                    <span
                      className="inline-flex items-center gap-1.5 custom-hagrid text-[1rem]"
                      onMouseEnter={() => setIsDropdownOpen(true)} // Keep open when hovering dropdown
                      onMouseLeave={() => setIsDropdownOpen(false)} // Close dropdown when mouse leaves dropdown
                    >
                      {navItem.linkName}
                      <span className="inline-block pb-1">
                        <ChevronDown fill={isDropdownOpen ? "#ED3F0A" : "black"} weight="2.5" />
                      </span>
                    </span>
                  ) : (
                    <span className="text-[1rem]">{navItem.linkName}</span>
                  )}
                </a>

                {/* Dropdown Menu for "Resources" */}
                {navItem.subNav && isDropdownOpen && (
                  <div
                    className="absolute left-0 mt-0"
                    onMouseEnter={() => setIsDropdownOpen(true)} // Keep open when hovering dropdown
                    onMouseLeave={() => setIsDropdownOpen(false)} // Close dropdown when mouse leaves dropdown
                  >
                    <ul className="bg-white text-black shadow-lg border border-gray-200 rounded-md min-w-[150px]">
                      {navItem.subNav.map((subItem) => (
                        <li key={subItem.id}>
                          <a
                            onClick={() => {
                              if (!subItem.href) return;
                              if (subItem?.href.startsWith("#")) {
                                const sectionId = subItem.href.replace("/#", "");
                                navigate("/" + sectionId);
                              }else{
                                window.open(`${subItem.href}`)
                              }
                            }}
                            className="block custom-hagrid px-4 py-2 hover:bg-gray-100 text-black transition cursor-pointer
                                hover:text-primary duration-300 text-[1rem]"
                          >
                            <span className="text-[1rem]">{subItem.name}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-8 items-center">
            <a
              href="https://t.me/ruffieAI"
              target="_blank"
              className="cursor-pointer bg-primary rounded-md p-1 px-1.5 group w-[40px] h-[42px] flex items-center justify-center
            hover:bg-white transition-all duration-300 shadow-[3px_4px_0px_0px_#000000] border border-primary
            "
            >
              <span className="group-hover:hidden">
                <TelegramIcon fill="white" width="30" height="32" />
              </span>
              <span className="hidden group-hover:inline">
                <TelegramIcon fill="#ED3F0A" width="30" height="32" />
              </span>
            </a>
            <a
              href="https://x.com/ruffieai_labs"
              target="_blank"
              className="cursor-pointer bg-primary rounded-md p-1 px-1.5 group w-[40px] h-[42px] flex items-center justify-center
             hover:bg-white transition-all duration-300 shadow-[3px_4px_0px_0px_#000000] border border-primary
             "
            >
              <span className="group-hover:hidden">
                <XIcon fill="white" width="26" height="28" />
              </span>
              <span className="hidden group-hover:inline">
                <XIcon fill="#ED3F0A" width="26" height="28" />
              </span>
            </a>
          </div>
        </div>

        <div className="lg:hidden flex justify-between items-center w-full px-1">
          <img
            src="/logo.svg"
            width={90}
            height={42}
            onClick={() => {
              navigate("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="cursor-pointer"
          />
          <button className="p-1.5 border-2 border-[#201A17] rounded-[8px] bg-primary" onClick={() => setSidebarOpen(!isSidebarOpen)}>
            <img src="/images/header/hamburger.svg" alt="menu" className="w-7 h-7" />
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
