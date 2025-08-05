const AITech = () => {


  const goToWebsite = ()=>{
    // window.location.href = `https://ruffieai.gitbook.io/ruffieai-whitepaper`
    window.open("https://ruffieai.gitbook.io/ruffieai-whitepaper", "_blank")
  }


  return (
    <div id="ruffie-ai" className="xl:pb-[213px] lg:pb-[150px] md:pb-32 pb-20 bg-black lg:px-10 px-5 flex flex-col items-center">
      <h2 
      
      // style={{fontSize:100}}
       className="aiheading landscape:leading-none text-border lg:mb-20 md:mb-16 mb-12">RUFFIEAI TECHNOLOGY</h2>

      <div className="flex gap-10 text-white max-w-[1350px] mx-auto xl:mb-[250px] lg:mb-[200px] md:mb-[150px] mb-20 md:flex-row flex-col">
        <div className="flex-1 max-w-[583px]">
          <h6 className="xl:text-[40px] lg:text-[32px] md:text-[28px] text-xl xl:leading-[60px] lg:leading-[52px] md:leading-[40px] leading-8 xl:mb-11 md:mb-7 mb-3 custom-VT323">
            AI Healthcare Assistant Analysis Through Pictures
          </h6>
          <div className="xl:text-[28px] md:text-2xl xl:leading-[42px] custom-VT323 xl:mb-11 md:mb-7 mb-4">
            <p>Users upload pictures of their pets.</p>
            <p>AI analyzes the photos to provide:</p>
            <p>{"->"} Daily Nutrient Recommendations.</p>
            <p>{"->"} Simple Vet Advice and Health Analysis.</p>
          </div>
          <button
          onClick={goToWebsite}
          className="border border-white custom-VT323 rounded-[8px] md:w-[190px] w-[160px] md:h-[58px] h-12 uppercase xl:text-2xl lg:text-xl text-base hover:bg-primary hover:border-black transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">
            Learn More
          </button>
        </div>
        <div className="flex-1 flex items-center">
          <video className="w-full" autoPlay loop muted>
            <source src="/images-v2/ai-tech/ai-1.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      <div className="flex gap-10 text-white max-w-[1350px] mx-auto xl:mb-[250px] lg:mb-[200px] md:mb-[150px] mb-20 md:flex-row flex-col-reverse">
        <div className="flex-1 flex items-center justify-center">
          <video className="w-full" autoPlay loop muted>
            <source src="/images-v2/ai-tech/ai-2.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="flex-1 max-w-[583px]">
          <h6 className="xl:text-[40px] lg:text-[32px] md:text-[28px] text-xl xl:leading-[60px] lg:leading-[52px] md:leading-[40px] leading-8 xl:mb-11 md:mb-7 mb-3 custom-VT323">
            DeSci Metadata Library
          </h6>
          <div className="xl:text-[28px] md:text-2xl xl:leading-[42px] custom-VT323 xl:mb-11 md:mb-7 mb-4">
            <p>{"->"} Data-Backed Medical Research</p>
            <p>{"->"} “Data Maturity” score & vet-verified tags guarantee quality</p>
            <p>{"->"} Veterinarian Talent Incubation</p>
          </div>
          <button 
          onClick={goToWebsite}
          
          className="border border-white custom-VT323 rounded-[8px] md:w-[190px] w-[160px] md:h-[58px] h-12 uppercase xl:text-2xl lg:text-xl text-base hover:bg-primary hover:border-black transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">
            Learn More
          </button>
        </div>
      </div>
      <div className="flex gap-10 text-white max-w-[1350px] mx-auto xl:mb-[250px] lg:mb-[200px] md:mb-[150px] mb-20 md:flex-row flex-col">
        <div className="flex-1 max-w-[583px]">
          <h6 className="xl:text-[40px] lg:text-[32px] md:text-[28px] text-xl xl:leading-[60px] lg:leading-[52px] md:leading-[40px] leading-8 custom-VT323">
            RWA Pet-ID
          </h6>
          <div className="xl:text-[28px] md:text-2xl xl:leading-[42px] custom-VT323 xl:mb-11 md:mb-7 mb-4">
            <p>Verifiable, blockchain secured pet credentials</p>
          </div>
          <div className="xl:text-[28px] md:text-2xl xl:leading-[42px] custom-VT323 xl:mb-11 md:mb-7 mb-4">
            <p>{"->"} Pet ID NFT verifies ownership, medical history</p>
            <p>{"->"} Interactive Dashboard with data sharing options</p>
          </div>
          <button 
          onClick={goToWebsite}
          
          className="border custom-VT323 border-white rounded-[8px] md:w-[190px] w-[160px] md:h-[58px] h-12 uppercase xl:text-2xl lg:text-xl text-base hover:bg-primary hover:border-black transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">
            Learn More
          </button>
        </div>
        <div className="flex-1 flex items-center">
          <video className="w-full" autoPlay loop muted>
            <source src="/images-v2/ai-tech/ai-3.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      <div className="flex lg:gap-10 gap-5 text-white max-w-[1350px] mx-auto md:flex-row flex-col-reverse">
        <div className="flex-1 items-center flex">
          <video className="w-full" autoPlay loop muted>
            <source src="/images-v2/ai-tech/ai-4.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="flex-1 max-w-[583px]">
          <h6 className="xl:text-[40px] lg:text-[32px] md:text-[28px] text-xl xl:leading-[60px] lg:leading-[52px] md:leading-[40px] leading-8 custom-VT323">
            Virtual RUFFIE Companion
          </h6>
          <div className="xl:text-[28px] md:text-2xl xl:leading-[42px] custom-VT323 xl:mb-11 md:mb-7 mb-4">
            <p>Each RUFFIE is linked to an adoptable pet</p>
          </div>
          <div className="xl:text-[28px] md:text-2xl xl:leading-[42px] custom-VT323 xl:mb-11 md:mb-7 mb-4">
            <p>{"->"} Raises awareness for adoption</p>
            <p>{"->"} Completing daily care quests and we donate</p>
            <p>{"->"} Interactive Dashboard with data sharing options</p>
          </div>
          <button
          
          onClick={goToWebsite}
          className="border border-white custom-VT323 rounded-[8px] md:w-[190px] w-[160px] md:h-[58px] h-12 uppercase xl:text-2xl lg:text-xl text-base hover:bg-primary hover:border-black transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};
export default AITech;
