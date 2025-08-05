import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ADOPTED_PETS } from "../constants";

const AdoptionSlider = () => {
  const settings = {
    dots: false,
    infinite: true, // Enable infinite scrolling
    speed: 3000, // Transition speed
    slidesToShow: 4,
    slidesToScroll: 1, // Scroll one slide at a time
    autoplay: true,
    autoplaySpeed: 0, // Continuous scrolling
    cssEase: "linear", // Smooth linear transition
    responsive: [
      {
        breakpoint: 1500,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 880,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
      {
        breakpoint: 540,
        settings: {
          speed: 4000,
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        {ADOPTED_PETS.map((pet, i) => (
          <div key={i}>
            <div className="border border-yellowish custom-hagrid shadow-adoption-card w-[90%] xs:w-[250px] sm:w-[290px] md:w-[340px] mdPlus:w-[280px] lg:w-[320px] min-[1120px]:w-[350px] h-[450px] rounded-3xl p-4">
              <div
                className="h-full rounded-[18px] flex justify-end items-end p-4"
                style={{
                  backgroundImage: `url(${pet.dogImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <img src={pet.stamp} className="w-[100px] h-[100px]" />
              </div>
              {/* <div className="flex justify-between items-center gap-3 mt-4">
                <h5 className="text-dark-brown text-2xl font-bold custom-hagrid">{pet.name}</h5>
                <div className="w-[86px] h-[82px]">
                  <img src={pet.pawImage} alt="" className="w-full h-full object-contain" />
                </div>
              </div> */}
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default AdoptionSlider;
