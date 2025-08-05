import Navbar from "./Navbar";

const Header = () => {
  return (
    <>
      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Content */}
      <header className="md:pt-20 bg-header-bg-lg bg-no-repeat bg-center bg-cover h-screen border-b min-h-[800px] lg:min-h-[1000px]">
        <div className="flex justify-center pt-24 md:pt-4">
          <img
            src="/logo.svg"
            width={603}
            height={298}
            className="w-[390px] h-[158px] md:w-[503px] md:h-[198px] lg:w-[550px] lg:h-[250px] xl:w-[603px] xl:h-[298px] object-contain"
          />
        </div>
        <h3 className="w-full max-w-[546px] mx-auto text-2xl leading-15 tracking-[0.86px] custom-hagrid font-bold text-center text-dark-brown mt-10 px-6 md:px-0 relative whitespace-nowrap">
          <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-dark-brown via-orange-600 to-dark-brown animate-pulse">
            Pet Healthcare, re-coded for the on-chain future
          </span>
          <span className="absolute inset-0 z-0 bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-dark-brown to-orange-600 opacity-30 blur-sm"></span>
        </h3>
        <div className="flex justify-center mt-1">
          <img src="/images-v2/header/character1.gif" className="w-full h-[234px] md:w-[506px] md:h-[340px] object-contain" />
        </div>
      </header>
    </>
  );
};

export default Header;
