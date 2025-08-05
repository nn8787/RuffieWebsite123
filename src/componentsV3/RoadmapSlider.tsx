import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const RoadmapSlider = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 5000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    centerMode: false,
    variableWidth: true,
    responsive: [
      {
        breakpoint: 1536,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          variableWidth: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          variableWidth: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          variableWidth: true,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          variableWidth: true,
        },
      },
    ],
  };

  const roadmapData = [
    {
      id: 1,
      phase: "Phase 1",
      title: "Private Beta",
      items: [
        {
          description: "AI diagnostics + Pet-ID mint."
        },
        {
          description: "Auto-bundled basic insurance."
        }
      ],
      image: "/images-v2/roadmap/phase-1.svg",
      imageClass: "w-[54%] object-contain",
      bgImage: "/images-v2/roadmap/roadmap-bg1.svg",
      bgPosition: "bottom"
    },
    {
      id: 2,
      phase: "Phase 2",
      title: "Data Capture",
      items: [
        {
          description: "AI enhancement through real-time data."
        },
        {
          description: "Connecting to DeSci Metadata Library."
        },
      ],
      image: "/images-v2/roadmap/phase-2.svg",
      imageClass: "w-[72%] object-contain",
      bgImage: "/images-v2/roadmap/roadmap-bg2.svg",
      bgPosition: "bottom"
    },
    {
      id: 3,
      phase: "Phase 3",
      title: "IDO + TGE",
      items: [
        {
          description: "TGE + airdrop to top data contributors."
        },
        {
          description: "Effective data translates into airdrop."
        },
      ],
      image: "/images-v2/roadmap/phase-3.svg",
      imageClass: "w-[48%] object-contain",
      bgImage: "/images-v2/roadmap/phase3-bg.svg",
      bgPosition: "right bottom",
      bgSize: "55%"
    },
    {
      id: 4,
      phase: "Phase 4",
      title: "DeSci Metadata Library",
      items: [
        {
          description: "Launch of DeSci layer."
        },
        {
          description: "Partnerships with universities and shelters."
        }
      ],
      image: "/images-v2/roadmap/phase-04.svg",
      imageClass: "w-[66%] object-contain",
      bgImage: "/images-v2/roadmap/phase5-bg.svg",
      bgPosition: "bottom"
    },
    {
      id: 5,
      phase: "Phase 5",
      title: "Social Scale + Talent Loop",
      items: [
        {
          description: "Linked virtual companion app."
        },
        {
          description: "Vet-Student Talent Incubator alpha."
        },
      ],
      image: "/images-v2/roadmap/phase-05.svg",
      imageClass: "w-[50%] md:w-[40%] object-contain",
      bgImage: "/images-v2/roadmap/phase5-bg.svg",
      bgPosition: "bottom"
    }
  ];

  return (
    <div id="roadmap" className="bg-white custom-hagrid py-14 px-4">
      <div className="w-full max-w-[1120px] xlPlus:max-w-fit mx-auto">
        <div className="mb-16 text-center flex flex-col items-center">
          <h2 className="heading text-border mb-6">ROADMAP</h2>
        </div>
        
        <div className="slider-container">
          <Slider {...settings}>
            {roadmapData.map((phaseData) => (
              <div key={phaseData.id} className="px-2">
                <div
                  className="relative border-[1.5px] border-black bg-secondary rounded-br-[50px] rounded-bl-[50px] w-[400px] h-[600px] md:w-[350px] lg:w-[400px]"
                  style={{
                    backgroundImage: `url('${phaseData.bgImage}')`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: phaseData.bgSize || "contain",
                    backgroundPosition: phaseData.bgPosition,
                  }}
                >
                  <div className="p-[30px] pb-3 flex flex-col h-full">
                    <div className="bg-[url('/images-v2/roadmap/phase-vector.svg')] bg-no-repeat md:bg-auto w-[106px] h-9 bg-contain md:w-[155px] md:h-14 flex justify-center items-center mb-2">
                      <p className="text-white text-base md:text-2xl font-bold flex items-center">{phaseData.phase}</p>
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="text-black custom-hagrid text-base md:text-xl font-bold mb-2">{phaseData.title}</h3>
                        
                        <div className="space-y-1.5">
                          {phaseData.items.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-start gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-primary border border-black flex-shrink-0 mt-2" />
                              <p className="text-black md:text-lg font-normal sm:text-sm">
                                {item.title && (
                                  <span className="text-black text-base md:text-lg font-bold sm:text-sm">{item.title} </span>
                                )}
                                {item.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex justify-center mt-4">
                        <img 
                          src={phaseData.image} 
                          className={phaseData.imageClass} 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Duplicate items for seamless infinite scroll */}
            {roadmapData.map((phaseData) => (
              <div key={`duplicate-${phaseData.id}`} className="px-2">
                <div
                  className="relative border-[1.5px] border-black bg-secondary rounded-br-[50px] rounded-bl-[50px] w-[400px] h-[600px] md:w-[350px] lg:w-[400px]"
                  style={{
                    backgroundImage: `url('${phaseData.bgImage}')`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: phaseData.bgSize || "contain",
                    backgroundPosition: phaseData.bgPosition,
                  }}
                >
                  <div className="p-[30px] pb-3 flex flex-col h-full">
                    <div className="bg-[url('/images-v2/roadmap/phase-vector.svg')] bg-no-repeat md:bg-auto w-[106px] h-9 bg-contain md:w-[155px] md:h-14 flex justify-center items-center mb-2">
                      <p className="text-white text-base md:text-2xl font-bold flex items-center">{phaseData.phase}</p>
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="text-black custom-hagrid text-base md:text-xl font-bold mb-2">{phaseData.title}</h3>
                        
                        <div className="space-y-1.5">
                          {phaseData.items.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-start gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-primary border border-black flex-shrink-0 mt-2" />
                              <p className="text-black md:text-lg font-normal sm:text-sm">
                                {item.title && (
                                  <span className="text-black text-base md:text-lg font-bold sm:text-sm">{item.title} </span>
                                )}
                                {item.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex justify-center mt-4">
                        <img 
                          src={phaseData.image} 
                          className={phaseData.imageClass} 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default RoadmapSlider;