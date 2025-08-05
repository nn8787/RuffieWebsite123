const ComingSoon = () => {
  return (
    <div className="bg-white">
      <div className="relative w-full overflow-hidden bg-primary whitespace-nowrap py-3 sm:py-4">
        <div className="strip flex items-center md:gap-7 gap-4 md:3xl text-xl md:leading-[32px] md:tracking-[0.32px] custom-hagrid text-white">
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="flex gap-7 items-center">
              <p key={index}>$RUFFIE COMING SOON</p>
              <img src="/images/header/white-paw.svg" className="md:w-[38px] md:h-[38px] w-7 h-7" alt="dog icon" width={38} height={38} />
            </div>
          ))}
        </div>
      </div>

      <div className="border-y-2 border-black xl:pt-[190px] xl:pb-[116px] md:pb-[85px] pt-[57px] 2xl:px-0 flex 2xl:gap-[42px] lg:gap-8 sm:gap-4 gap-10 justify-center md:flex-row flex-col-reverse px-5 items-start">
        <div className="relative w-full h-[360px] md:w-[563px] md:h-[463px] flex justify-end">
          <img src="/images-v2/coming-soon/character.gif" width={563} height={463} className="w-full h-full object-contain" />
        </div>
        <div className="">
          <div className="flex gap-6 flex-wrap xl:flex-nowrap flex-col md:flex-row xl:gap-[26px] md:gap-5 2xl:mb-12 xl:mb-9 sm:mb-7 mb-8">
            <div className="2xl:py-[18px] 2xl:w-[220px] w-[180px] h-[75px] 2xl:h-[132px] xl:h-[100px] border-2 border-black shadow-[3px_4px_0px_0px_#000000] sm:rounded-[24px] rounded-[20px] bg-[#FFFDF6] flex flex-col justify-center items-start md:items-center pl-4 text-black">
              <p className="text-center font-medium 2xl:text-[32px] xl:text-[28px] lg:text-2xl md:text-[22px] 2xl:leading-[48px] custom-hagrid text-black">
                Token
              </p>
              <p className="text-center custom-hagrid 2xl:text-[32px] xl:text-[26px] lg:text-[22px] md:text-[20px] 2xl:leading-[48px] text-black">
                $RUFFIE
              </p>
            </div>
            <div className="2xl:py-[18px] 2xl:w-[320px] w-[250px] 2xl:h-[132px] xl:h-[100px] h-[75px] border-2 text-black border-black shadow-[3px_4px_0px_0px_#000000] sm:rounded-[24px] rounded-[20px] bg-[#FFFDF6] flex flex-col justify-center items-start md:items-center pl-4">
              <p className="text-center custom-hagrid font-medium 2xl:text-[32px] xl:text-[28px] lg:text-2xl md:text-[22px] 2xl:leading-[48px] custom-hagrid text-black">
                Total Supply
              </p>
              <p className="text-center custom-hagrid 2xl:text-[32px] xl:text-[26px] lg:text-[22px] md:text-[20px] 2xl:leading-[48px] text-black">
                1,104,000,000
              </p>
            </div>
            <div className="2xl:py-[18px] 2xl:w-[220px] w-[180px] h-[75px] 2xl:h-[132px] xl:h-[100px] border-2 border-black shadow-[3px_4px_0px_0px_#000000] sm:rounded-[24px] rounded-[20px] bg-[#FFFDF6] flex flex-col justify-center items-start md:items-center pl-4">
              <p className="text-center font-medium 2xl:text-[32px] xl:text-[28px] lg:text-2xl md:text-[22px] 2xl:leading-[48px] custom-hagrid text-black">
                Platform
              </p>
              <p className="text-center custom-hagrid 2xl:text-[32px] xl:text-[26px] lg:text-[22px] md:text-[20px] 2xl:leading-[48px] text-black">
                Solana
              </p>
            </div>
          </div>
          {/* <button  className="landscape:text-sm md:text-2xl custom-hagrid  2xl:w-[273px] xl:w-[240px] w-[100px] 2xl:h-[68px] md:h-[54px] h-[48px] bg-yellowish text-black shadow-[4px_4px_0px_0px_#ed3f0a] rounded-[13px] flex items-center justify-center 2xl:leading-[48px] mb-4">
            Contract Address
          </button> */}
          <button
            className="
              text-sm landscape:text-sm md:text-xl lg:text-xl custom-hagrid  
              2xl:w-[273px] xl:w-[240px] w-[120px] 
              2xl:h-[68px] md:h-[54px] h-[48px] 
              bg-yellowish text-black shadow-[4px_4px_0px_0px_#ed3f0a] 
              rounded-[13px] flex items-center justify-center 
              2xl:leading-[48px] mb-4
  "
          >
            Contract Address
          </button>
          <button className="text-black w-full md:max-w-[815px] max-w-[454px] 2xl:h-[85px] xl:h-[65px] h-[72px] flex items-center px-[30px] border-2 border-black shadow-[3px_4px_0px_0px_#000000] bg-[#FFFDF6] rounded-[24px] custom-hagrid 2xl:text-[32px] 2xl:leading-[48px] xl:text-[26px] lg:text-2xl text-[22px]">
            COMING SOON......
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
