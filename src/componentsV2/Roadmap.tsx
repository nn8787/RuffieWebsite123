import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";

const RoadMap: React.FC = () => {
  const [rocketPosition, setRocketPosition] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const phaseRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target instanceof HTMLElement) {
              const containerTop = containerRef.current?.getBoundingClientRect().top || 0;
              const phaseTop = entry.target.getBoundingClientRect().top;
              const relativePosition = phaseTop - containerTop;
              setRocketPosition(relativePosition);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: "-45% 0px -45% 0px", // Adjust the margins to trigger closer to center
        threshold: [0, 0.5, 1],
      }
    );

    // Observe each phase section
    phaseRefs.current.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div id="roadmap" className="bg-white">
      {" "}
      <div className="hidden md:block md:pt-32 pt-[74px] xl:pb-72 lg:pb-52 sm:pb-36 pb-20 relative">
        <h3 className="heading text-border text-center md:mb-[90px] mb-10">ROADMAP</h3>
        <div
          ref={containerRef}
          className="md:relative flex flex-col xl:gap-[134px] md:gap-[90px] gap-8 max-w-[1100px] mx-auto lg:px-8 px-5"
        >
          {/* Roadmap line */}
          <div className="absolute left-1/2 -translate-x-1/2 md:max-h-full-available md:top-0 top-5 md:h-auto h-[3150px] md:flex hidden">
            <img src="/images-v2/roadmap/roadmap-line.svg" alt="roadmap-line" className="" />
            <span className="bg-primary border border-black w-[14px] h-[14px] rounded-full absolute bottom-0 inline-block" />
          </div>

          {/* Rocket icon */}
          <img
            src="/images-v2/roadmap/roadmap-rocket.svg"
            alt="rocket"
            className="absolute left-1/2 -translate-x-1/2 z-10 md:flex hidden lg:w-[103px] lg:h-[103px] w-[80px] h-[80px]"
            style={{
              top: `${rocketPosition}px`,
              transition: "top 0.5s ease-in-out",
            }}
          />

          {/* Phases */}
          {phases.map((phase, index) => (
            <div
              ref={(el) => (phaseRefs.current[index] = el!)}
              data-phase-index={index + 1}
              key={phase.id}
              className={`flex justify-between md:flex-row ${index % 2 === 0 ? "flex-col-reverse" : "flex-col md:flex-row-reverse"}`}
            >
              {/* Phase Card */}
              <div
                className={`xl:w-[484px] xl:h-[404px] lg:w-[420px] lg:h-[350px] lg:bg-roadmap-card-shape bg-no-repeat bg-cover pt-[26px] pb-[26px] pl-[26px] pr-[42px] md:w-[42vw] ${
                  index % 2 === 0 ? "bg-yellowish" : "bg-yellowish lg:!bg-roadmap-card-shape-right pl-9"
                } rounded-[35px] border-2 border-black lg:border-0 lg:rounded-none lg:bg-transparent`}
              >
                <h6 className="text-black xl:text-4xl md:text-3xl text-2xl custom-hagrid mb-1.5">{phase.title}</h6>
                <p className="font-bold xl:text-2xl text-xl xl:leading-9 mb-2.5 text-black custom-hagrid ">{phase.subtitle}</p>
                <div className="text-white xl:text-[40px] xl:leading-[60px] md:text-[32px] text-2xl custom-hagrid mb-0.5 mt-2 gap-2.5 flex flex-col">
                  {phase.details.map((detail, i) => (
                    <div key={i} className="flex items-start gap-3 custom-hagrid ">
                      <div className="bg-[#FFE0CB] w-[9px] h-[9px] min-w-[9px] min-h-[9px] border border-black rounded-full relative top-1" />
                      <p className="font-medium xl:text-xl text-lg leading-5 xl:leading-[30px] custom-hagrid ">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Phase Image */}
              <div className="flex justify-center items-center xl:w-[484px] xl:h-[404px] lg:w-[420px] lg:h-[350px] md:w-[42vw]">
                <img src={phase.image} alt={`phase-${phase.id}`} width={506} height={398} className="" />
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* //! Mobile view */}
      <div className="md:hidden py-20 px-5">
        <div className="relative bg-roadmap-line-sm bg-no-repeat bg-center bg-contain h-[3850px] w-full">
          <h3 className="heading text-border text-center md:mb-[90px] mb-10 pt-14">ROADMAP</h3>
          <div>
            {phases.map((phase, index) => (
              <div key={index} className="relative flex flex-col items-center">
                <div
                  className={classNames(
                    "w-full max-w-[392px] bg-roadmap-card-shape bg-no-repeat bg-contain bg-center h-[327px] mb-[74px] mt-8 flex flex-col justify-center pl-6 pr-5",
                    {
                      "!bg-roadmap-card-shape-right": index % 2 === 0,
                    }
                  )}
                >
                  <h6 className="text-black text-lg xxs:text-xl custom-hagrid mb-0.5">{phase.title}</h6>
                  <p className="font-bold text-base xxs:text-lg leading-normal mb-0 text-black">{phase.subtitle}</p>
                  <div className="text-white text-2xl custom-hagrid mb-0.5 mt-2 gap-1.5 flex flex-col">
                    {phase.details.map((detail, i) => (
                      <div key={i} className="flex items-start gap-[9px]">
                        <div className="bg-[#FFE0CB] w-1.5 h-1.5 min-w-1.5 min-h-1.5 border border-black rounded-full relative top-1" />
                        <p className="font-medium text-sm xxs:text-base leading-4 xxs:leading-5 custom-hagrid ">{detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-center items-center">
                  <img src={phase.image} alt={`phase-${phase.id}`} width={380} height={358} className="" />
                </div>
              </div>
            ))}
          </div>
          <div
            className="bg-primary w-[14px] h-[14px] rounded-full absolute bottom-1 left-1/2 transform -translate-x-1/2"
            style={{ zIndex: 1 }}
          />
        </div>
      </div>
    </div>
  );
};

export default RoadMap;

const phases = [
  {
    id: 1,
    title: "PHASE 1",
    subtitle: "Project Launch & Community Engagement",
    details: [
      "Project launch: Launch of the RuffieAI with detailed informations of project executions",
      "Social Media & Marketing : Creation of social media channels and Launch of large-scale promotion of RuffieAI as an innovative solution for pet care through AI technology.",
    ],
    image: "/images-v2/roadmap/phase-1.svg",
  },
  {
    id: 2,
    title: "PHASE 2",
    subtitle: "Birth of $Ruffie Community Token",
    details: ["Token launch: Official release of the RuffieAI token ($RUFFIE), which will be used within the RuffieAI ecosystem."],
    image: "/images-v2/roadmap/phase-2.svg",
  },
  {
    id: 3,
    title: "PHASE 3",
    subtitle: "Token Launchpad",
    details: [
      "Token Presale: Official Presale of the $RUFFIE token.",
      "End of Pre-Sale: Conclusion of the pre-sale phases.",
      "Token Listing on Exchanges: Listing $RUFFIE token on DEX and CEX exchanges.",
    ],
    image: "/images-v2/roadmap/phase-3.svg",
  },
  {
    id: 4,
    title: "PHASE 4",
    subtitle: "Launch of  RuffieAI Assistant & Global Adoption",
    details: [
      "BETA release of web App of AI assistant.",
      "Launch of web app of AI assistant.",
      "BETA release of iOS app of AI assistant.",
      "Launch of iOS app of AI Assistant.",
      "BETA release of Android app of AI assistant.",
      "Launch of Android app of AI assistant.",
    ],
    image: "/images-v2/roadmap/phase-4.svg",
  },
  {
    id: 5,
    title: "PHASE 5",
    subtitle: "RuffieAI NFT Marketplace",
    details: [
      "Launch of RuffieAI NFT marketplace.",
      "Partner with sustainable brands for e-commerce benefits via tokens/NFTs.",
      "Certification Program with exclusive perks for adopters.",
      "Global awareness campaigns promoting pet adoption.",
    ],
    image: "/images-v2/roadmap/phase-5.svg",
  },
];
