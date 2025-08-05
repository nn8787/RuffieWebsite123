import AdoptionSlider from "../components/AdoptionSlider";

const Adoption = () => {
  return (
    <div id="adoption" className="relative custom-hagrid  bg-adoption-bg bg-no-repeat bg-center bg-cover min-h-screen py-4 bg-white">
      <div className="absolute w-full px-12 adoption-cloud">
        <img src="/images-v2/adoption/clouds.svg" className="w-full" />
      </div>
      <div className="flex flex-col gap-10 md:gap-20 items-center relative z-10 px-1.5">
        <h2 className="heading text-border">ADOPTION</h2>
        {/* <div className="shadow-adoption-partnership text-dark-brown custom-hagrid bg-yellowish w-full max-w-[775px] h-full md:h-[399px] border-4 border-black rounded-[30px] px-6 md:px-8 py-6 pb-0 md:pb-6 flex flex-col md:flex-row items-center gap-5">
          <div className="w-full max-w-[414px]">
            <h4 className="text-2xl font-bold  tracking-[0.86px] uppercase custom-hagrid">Partnership</h4>
            <div className="text-2xl mt-3 mb-7 custom-hagrid">
              <p className="text-lg">We will be partnering worldwide with:</p>
              <ul className="list-disc pl-6">
                <li className="text-lg">Adoption centres and charities</li>
                <li className="text-lg"> Sustainable pet food businesses</li>
              </ul>
            </div>
            <h4 className="text-lg font-bold tracking-[0.86px] uppercase custom-hagrid ">NFT Certificates</h4>
            <p className="text-lg font-normal custom-hagrid">
              RuffieAI will hand out certificates to individuals who adopt animals, recognizing their commitment to animal welfare.
            </p>
          </div>
        </div> */}
        <div className="shadow-adoption-partnership text-dark-brown custom-hagrid bg-yellowish w-full max-w-[775px] h-full md:h-[399px] border-4 border-black rounded-[30px] px-6 md:px-8 py-6 pb-0 md:pb-6 flex flex-col md:flex-row items-center gap-5">
          <div className="flex flex-col gap-2">
            <p className="text-2xl font-bold tracking-[0.86px] custom-hagrid mt-3 mb-7">Not only are we innovating pet healthcare</p>
            <p className="text-2xl font-bold tracking-[0.86px] custom-hagrid mt-3 mb-7">A % of every transaction and reward will be staked for shelter donations.</p>
            <p className="text-4xl font-bold tracking-[0.86px] custom-hagrid mt-3 mb-7">{"<"}1M Annually</p>
          </div>
          <div className="w-full h-[216px] xl:w-[88%] xl:h-[272px]">
            <img src="/images-v2/adoption/character.gif" className="w-full h-full object-contain" />
          </div>
        </div>
      </div>
      {/* Slider */}
      <div className="my-20 md:my-[112px] w-full overflow-x-hidden">
        <AdoptionSlider />
      </div>
    </div>
  );
};

export default Adoption;
