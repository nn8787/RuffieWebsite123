const About = () => {
  // const str = `Welcome To RuffieAI Ecosystem`;

  return (
    <div id="about" className="flex flex-col">
      {/* Scrolling Banner */}
      {/* <div className="relative w-full overflow-hidden bg-primary whitespace-nowrap py-3 md:py-4 border-y-2 border-black">
        <div className="strip flex items-center gap-4 md:gap-7 text-lg sm:text-xl md:text-3xl tracking-wide custom-dream text-white">
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="flex gap-4 md:gap-7 items-center">
              <p className="custom-hagrid">{str.toUpperCase()}</p>
              <img
                src="/images/header/white-paw.svg"
                className="w-6 h-6 sm:w-7 sm:h-7 lg:w-[38px] lg:h-[38px]"
                alt="dog icon"
                width={38}
                height={38}
              />
            </div>
          ))}
        </div>
      </div> */}

      {/* About Section */}
      <div className="block md:grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 w-full max-w-[1512px] mx-auto md:px-10 lg:px-20 scale-[0.92] origin-top">
        {/* Left Section */}
        <div className="w-full max-w-[612px] flex flex-col justify-between px-5 md:px-0 pb-12 md:pb-0">
          <div>
            <h1 className="heading sm:text-[40px] md:text-[50px] lg:text-[60px] custom-dream text-border w-full max-w-[399px] mb-6 md:mb-10">
              ABOUT RUFFIEAI
            </h1>
            <div className="text-black font-medium custom-hagrid text-lg sm:text-xl lg:text-2xl md:pr-6 lg:pr-0">
              <p className="mb-4 text-base sm:text-lg font-bold">
                <span className="font-bold custom-hagrid leading-10 text-lg">
                  RuffieAI,
                </span>{" "}
                is an AI-powered pet care community blending AI and Web3 to
                transform pet adoption and care.
              </p>
              <p className="custom-hagrid text-base sm:text-lg leading-7">
                With an AI healthcare assistant, adoption center partnerships,
                and sustainable pet food collaborations, we aim to make pet care
                accessible and improve lives for pets and owners alike.
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="/images-v2/about/about.gif"
              width={571}
              height={304}
              className="w-full md:w-auto"
              alt="About RuffieAI"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="relative w-full max-w-[612px] border-t-2 md:border-t-0 md:border-l-2 border-black md:pl-10 lg:pl-16 flex flex-col justify-between px-5 md:px-0">
          <div className="mb-8 md:mb-0">
            <h1 className="heading sm:text-[40px] md:text-[50px] lg:text-[60px] text-border w-full max-w-[399px] mb-6 md:mb-10">
              RUFFIEAI VISION
            </h1>
            <p className="text-black font-medium leading-7 custom-hagrid text-lg sm:text-xl">
              A world where pet care is effortless, personalized, and full of
              joy—because they deserve nothing less.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src="/images-v2/about/vision.gif"
              width={604}
              height={331}
              className="w-full md:w-auto"
              alt="RuffieAI Vision"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
