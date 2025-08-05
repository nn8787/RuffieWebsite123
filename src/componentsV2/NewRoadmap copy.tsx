import { CurvedArrow, CurvedRightArrow } from "../svgs";

const NewRoadmap = () => {
  return (
    <div id="roadmap" className="bg-white custom-hagrid pb-[150px] pt-14 px-4">
      <div className="w-full max-w-[1120px]  xlPlus:max-w-fit  mx-auto">
        <div className="mb-16 lg:mb-[150px] text-center flex flex-col items-center">
          <h2 className="heading text-border mb-6">ROADMAP</h2>
          {/* <p className="text-black text-base md:text-2xl leading-9 w-full max-w-[663px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
          </p> */}
        </div>
        <div className="relative">
          <div className="lg:hidden h-[2000px] w-[1.5px] bg-black absolute top-12 left-1/2 roadmap-intersection-transform" />
          {/* 1st row */}
          <div className="flex flex-col lg:flex-row gap-24 mb-24 lg:mb-0 items-center lg:items-start">
            <div
              className="relative border-[1.5px] border-black bg-secondary w-full max-w-[598px] h-auto max-h-fit rounded-br-[50px]"
              style={{
                backgroundImage: "url('/images-v2/roadmap/roadmap-bg1.svg')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "contain",
                backgroundPosition: "bottom",
              }}
            >
              <div className="p-[30px] pb-3">
                <div className="bg-[url('/images-v2/roadmap/phase-vector.svg')] bg-no-repeat md:bg-auto w-[106px] h-9 bg-contain md:w-[155px] md:h-14 flex justify-center items-center] mb-2">
                  <p className="text-white text-base md:text-2xl font-bold flex items-center">Phase 1</p>
                </div>
                <div>
                  <h3 className="text-black custom-hagrid text-base md:text-xl sm:text-sm font-bold mb-2">Project Launch & Community Engagement</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary sm:mb-0 mb-4 border border-black  flex-shrink-0" />
                    {/* <div className="flex items">
                      <span className="text-black text-base md:text-lg font-bold sm:text-sm leading-10">Launch: &nbsp; </span>
                      <p className="text-black  md:text-lg font-normal sm:text-sm leading-20">
                        Introducing RuffieAI with execution details.
                      </p>

                    </div> */}
                    <p className="text-black  md:text-lg font-normal sm:text-sm sm:leading-10">
                      <span className="text-black text-base md:text-lg font-bold sm:text-sm leading-10">Launch: </span>
                      Introducing RuffieAI with execution details.
                    </p>
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-primary border border-black flex-shrink-0" />
                    <p className="text-black text-base md:text-lg font-normal sm:text-sm">
                      <span className="text-black text-base md:text-lg font-bold flex-shrink-0 sm:text-sm">Social Media & Marketing: &nbsp; </span>
                      Establishing channels and promoting RuffieAI as an innovative AI pet care solution.
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <img src="/images-v2/roadmap/phase-1.svg" width={322} height={172} className="w-[54%] object-contain" />
                  </div>
                </div>
              </div>
              <span className="absolute top-8 right-[-175px] hidden lg:block">
                <CurvedArrow />
              </span>
            </div>
            {/* //right side */}
            <div
              className="relative border-[1.5px] border-black bg-secondary w-full max-w-[598px] h-[400px] rounded-bl-[50px] lg:mt-[148px]"
              style={{
                backgroundImage: "url('/images-v2/roadmap/roadmap-bg2.svg')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "contain",
                backgroundPosition: "bottom",
              }}
            >
              <div className="p-[30px] pb-0 h-full">
                <div className="bg-[url('/images-v2/roadmap/phase-vector.svg')] bg-no-repeat w-[106px] h-9 bg-contain md:bg-auto md:w-[155px] md:h-14 flex justify-center items-center] mb-3">
                  <p className="text-white text-base md:text-2xl font-bold flex items-center sm:text-sm">Phase 2</p>
                </div>
                <div className="h-[81%] flex flex-col justify-between">
                  <div>
                    <h3 className="text-black text-base md:text-xl font-bold mb-2 sm:text-sm">Birth of $Ruffie Community Token</h3>
                    <div className="flex items-baseline gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-primary border border-black flex-shrink-0" />
                      <p className="text-black text-base md:text-lg font-normal sm:text-sm">
                        <span className="text-black text-base md:text-lg font-bold sm:text-sm">Token launch: &nbsp;</span>
                        Official release of the RuffieAI token ($RUFFIE), which will be used within the RuffieAI ecosystem.
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <img src="/images-v2/roadmap/phase-2.svg" width={407} height={187} className="w-[72%] object-contain" />
                  </div>
                </div>
              </div>

              <span className="absolute bottom-0 left-[-175px] hidden lg:block">
                <CurvedRightArrow />
              </span>
            </div>
          </div>
          {/* 2nd row-- */}
          <div className="flex gap-24 mb-24 lg:mb-0 flex-col lg:flex-row items-center lg:items-start">
            <div
              className="relative border-[1.5px] border-black bg-secondary w-full max-w-[598px] h-[400px] rounded-br-[50px]"
              style={{
                backgroundImage: "url('/images-v2/roadmap/phase3-bg.svg')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "55%",
                backgroundPosition: "right bottom",
              }}
            >
              <div className="p-[30px]">
                <div className="bg-[url('/images-v2/roadmap/phase-vector.svg')] bg-no-repeat w-[106px] h-9 bg-contain md:bg-auto md:w-[155px] md:h-14 flex justify-center items-center] mb-2">
                  <p className="text-white text-base md:text-2xl font-bold flex items-center sm:text-sm">Phase 3</p>
                </div>
                <div className="w-full max-w-[347px]">
                  <h3 className="text-black text-base md:text-xl font-bold mb-2 sm:text-sm">Token Launchpad </h3>
                  <div className="flex items-baseline gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary border border-black" />
                    <p className="text-black text-base md:text-lg font-normal sm:text-sm">
                      <span className="text-black text-base custom-hagrid md:text-lg font-bold sm:text-sm">Token Presale: &nbsp;</span>
                      Official Presale of the $RUFFIE token.
                    </p>
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-primary border border-black flex-shrink-0 sm:text-sm" />
                    <p className="text-black text-base md:text-lg font-normal">
                      <span className="text-black text-base md:text-lg font-bold flex-shrink-0 sm:text-sm">End of Pre-Sale: &nbsp; </span>
                      Conclusion of the pre-sale phases.
                    </p>
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-primary border border-black flex-shrink-0" />
                    <p className="text-black text-base md:text-xl font-normal sm:text-sm">
                      <span className="text-black text-base md:text-lg font-bold flex-shrink-0 sm:text-sm">Token Listing on Exchanges: &nbsp; </span>
                      Listing $RUFFIE token on DEX and CEX exchanges.
                    </p>
                  </div>
                  <div className="flex justify-end absolute right-1 bottom-3 xl:bottom-4">
                    <img
                      src="/images-v2/roadmap/phase-3.svg"
                      // width={322}
                      // height={172}
                      className="w-[48%]  object-contain"
                    />
                  </div>
                </div>
              </div>
              <span className="absolute top-8 right-[-175px] hidden lg:block">
                <CurvedArrow />
              </span>
            </div>
            <div
              className="relative border-[1.5px] border-black bg-secondary w-full max-w-[598px] h-fit rounded-bl-[50px] lg:mt-[148px] lg:mb-12"
              style={{
                backgroundImage: "url('/images-v2/roadmap/phase5-bg.svg')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "contain",
                backgroundPosition: "bottom",
              }}
            >
              <div className="p-[30px] pb-2">
                <div className="bg-[url('/images-v2/roadmap/phase-vector.svg')] bg-no-repeat w-[106px] h-9 bg-contain md:bg-auto md:w-[155px] md:h-14 flex justify-center items-center] mb-2">
                  <p className="text-white text-base md:text-2xl font-bold flex items-center sm:text-sm">Phase 4</p>
                </div>
                <div className="h-[81%] flex flex-col justify-between">
                  <div>
                    <h3 className="text-black text-base md:text-xl font-bold mb-2 sm:text-sm">Launch of RuffieAI Assistant & Global Adoption</h3>
                    <div className="flex items-baseline gap-1.5 mb-1">
                      <span className="w-2 h-2 rounded-full bg-primary border border-black flex-shrink-0 sm:text-sm" />
                      <p className="text-black text-base md:text-lg font-normal sm:text-sm">
                        BETA release across all platforms (Web, iOS, and Android application)
                      </p>
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-primary border border-black flex-shrink-0 sm:text-sm" />
                      <p className="text-black text-base md:text-lg font-normal sm:text-sm">
                        Official launch across all platforms (Web, iOS, and Android applications)
                      </p>
                    </div>
                  </div>
                  <div className=" right-5 bottom-0 flex justify-end ">
                    <img src="/images-v2/roadmap/phase-04.svg" width={407} height={187} className="w-[66%] object-contain" />
                  </div>
                </div>
              </div>
              <span className="absolute -bottom-[50px] left-[-175px] hidden lg:block">
                <CurvedRightArrow />
              </span>
            </div>
          </div>
          {/* 3nd row-- */}
          <div className="flex gap-24 flex-col lg:flex-row items-center lg:items-start">
            <div
              className="relative border-[1.5px] border-black bg-secondary w-full max-w-[598px] h-fit rounded-br-[50px]"
              style={{
                backgroundImage: "url('/images-v2/roadmap/phase5-bg.svg')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "contain",
                backgroundPosition: "bottom",
              }}
            >
              <div className="p-[30px] pb-0">
                <div className="bg-[url('/images-v2/roadmap/phase-vector.svg')] bg-no-repeat  flex justify-center w-[106px] h-9 bg-contain md:bg-auto md:w-[155px] md:h-14 md:h-14ems-center] mb-3">
                  <p className="text-white text-base md:text-2xl font-bold flex items-center sm:text-sm">Phase 5</p>
                </div>
                <div>
                  <h3 className="text-black text-base md:text-2xl font-bold mb-2 sm:text-sm">RuffieAI NFT Marketplace</h3>
                  <div className="flex items-baseline md:items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary border border-black flex-shrink-0 sm:text-sm" />
                    <p className="text-black  md:text-lg font-normal sm:text-sm">Launch of RuffieAI NFT marketplace.</p>
                  </div>
                  <div className="flex mt-2 md:items-center gap-1.5 sm:text-sm">
                    <span className="w-2 h-2 rounded-full bg-primary mt-2 sm:mb-8 border border-black flex-shrink-0 sm:text-sm" />
                    <p className="text-black  text-base md:text-lg font-normal sm:text-sm">
                      Partner with sustainable brands for e-commerce benefits via tokens/NFTs.
                    </p>
                  </div>
                  <div className="flex sm:mt-1 mt-2 items-baseline md:items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary border mb-5 border-black flex-shrink-0 sm:text-sm" />
                    <p className="text-black text-base md:text-lg font-normal sm:text-sm">Certification Program with exclusive perks for adopters.</p>
                  </div>
                  <div className="flex sm:mt-1 mt-2 items-baseline md:items-center gap-1.5">
                    <span className="w-2 h-2  rounded-full bg-primary border border-black flex-shrink-0" />
                    <p className="text-black text-base md:text-lg font-normal sm:text-sm">Global awareness campaigns promoting pet adoption.</p>
                  </div>
                </div>
                <div className="flex justify-center">
                  <img src="/images-v2/roadmap/phase-05.svg" width={277} height={181} className="w-[50%] md:w-[40%] object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewRoadmap;
