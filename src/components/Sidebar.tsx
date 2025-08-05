import { useEffect, useState } from "react";
import { NAVIGATION } from "../constants";
import { ChevronDown, CrossIcon, TelegramIcon, XIcon } from "../svgs";
import { useNavigate } from "react-router";

type SidebarProps = {
  setSidebarOpen: (open: boolean) => void;
};

const Sidebar = ({ setSidebarOpen }: SidebarProps) => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // if click on away from dropdown then close dropdown
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // check if the dropdown is open and the click is outside the dropdown
      if (isDropdownOpen && !(e.target as HTMLElement).closest(".relative")) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [isDropdownOpen]);

  return (
    <div className="mt-10 max-h-[80vh] overflow-y-auto scrollbar">
      <div className="flex justify-between  items-center px-4 pb-4 mb-4 border-b-[0.5px] border-[#ebdbd2]">
        <img
          src="/logo.svg"
          width={100}
          height={49}
          onClick={() => {
            navigate("/");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="cursor-pointer"
        />
        <button className="button-click inline-flex h-8 w-8 justify-center items-center bg-primary rounded border border-dark-brown">
          <CrossIcon
            onClick={() => {
              setSidebarOpen(false);
            }}
          />
        </button>
      </div>
      <div className="flex flex-col p-4 min-h-[600px]">
        {NAVIGATION.map((navItem) => (
          <div key={navItem.id} className="relative">
            <a
              className="custom-hagrid mb-4 text-lg text-primary pb-4 border-b-[0.5px] border-[#ebdbd2] w-full inline-block"
              onClick={() => {
                if (navItem.id === 5) {
                  setIsDropdownOpen(!isDropdownOpen);
                  return;
                }
                if (!navItem.href) return;
                if (navItem?.href.startsWith("#")) {
                  const sectionId = navItem.href.replace("/#", "");
                  navigate("/" + sectionId);
                }
                setSidebarOpen(false);
              }}
              // href={navItem.href}
            >
              {/* {navItem.linkName} */}
              {navItem.id === 5 ? (
                <span className="inline-flex items-center gap-1.5">
                  {navItem.linkName}
                  <span className="inline-block">
                    <ChevronDown fill="#ED3F0A" />
                  </span>
                </span>
              ) : (
                navItem.linkName
              )}
            </a>

            {isDropdownOpen && navItem.subNav && (
              <div
                className="absolute left-0 w-full max-w-[150px] mt-0 bg-white shadow-lg border border-gray-200 rounded-md z-20"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                {isDropdownOpen && (
                  <ul className="flex flex-col">
                    {navItem.subNav.map((subItem) => (
                      <li key={subItem.id}>
                        <a
                          onClick={() => {
                            if (!subItem.href) return;
                            if (subItem?.href.startsWith("#")) {
                              const sectionId = subItem.href.replace("/#", "");
                              navigate("/" + sectionId);
                            }
                            setSidebarOpen(false);
                          }}
                          className="block px-4 py-2 text-sm hover:bg-gray-100 text-primary transition"
                        >
                          {subItem.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        ))}
        <div className="flex gap-8 items-center">
          <a
            href="https://t.me/ruffieAI"
            target="_blank"
            className="cursor-pointer bg-primary rounded-md p-1 px-1.5 group w-[54px] h-[50px] flex items-center justify-center
                    hover:bg-white transition-all duration-300 shadow-[3px_4px_0px_0px_#000000] border border-primary
                    "
          >
            <span className="group-hover:hidden">
              <TelegramIcon fill="white" />
            </span>
            <span className="hidden group-hover:inline">
              <TelegramIcon fill="#ED3F0A" />
            </span>
          </a>
          <a
            href="https://x.com/ruffieai_labs"
            target="_blank"
            className="cursor-pointer bg-primary rounded-md p-2 px-1.5 group w-[54px] h-[50px] flex items-center justify-center
                     hover:bg-white transition-all duration-300 shadow-[3px_4px_0px_0px_#000000] border border-primary 
                     "
          >
            <span className="group-hover:hidden">
              <XIcon fill="white" />
            </span>
            <span className="hidden group-hover:inline">
              <XIcon fill="#ED3F0A" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

//  {/* <button className="mt-3s w-[154px] h-[40px] border-2 rounded-lg bg-orange hover:bg-black text-white hover:text-orange border-[#291F1A] items-center justify-center group transition duration-300 xl:hidden">
//         TELEGRAM
//         <span className="group-hover:hidden">
//           <TelegramIcon fill="white" />
//         </span>
//         <span className="hidden group-hover:inline">
//           <TelegramIcon fill="white" />
//         </span>
//         <span className="pt-1">TELEGRAM</span>
//       </button> */}
