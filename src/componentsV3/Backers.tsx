import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const BackerSlider = () => {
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

    const backerImages = [
        { id: 1, src: "/images-v3/backers/AF_navy.png", alt: "Arb", size: "arb" },
        { id: 2, src: "/images-v3/backers/hku.png", alt: "HKU", size: "hku" },
        { id: 3, src: "/images-v3/backers/hlogo-1.png", alt: "Gate", size: "gate" },
        { id: 4, src: "/images-v3/backers/kucoin.png", alt: "KuCoin", size: "kucoin" },
        { id: 5, src: "/images-v3/backers/logo.png", alt: "3XCapital", size: "3xcapital" },
    ];

    const getSizeStyles = (size: string) => {
        switch (size) {
            case "gate":
                return "w-[160px] h-[80px] md:w-[200px] lg:w-[220px]";
            case "kucoin":
                return "w-[250px] h-[125px] md:w-[280px] lg:w-[320px]";
            case "3xcapital":
                return "w-[300px] h-[150px] md:w-[340px] lg:w-[400px]";
            case "arb":
                return "w-[300px] h-[150px] md:w-[340px] lg:w-[400px]";
            case "hku":
                return "w-[300px] h-[150px] md:w-[340px] lg:w-[400px]";
            default:
                return "w-[250px] h-[125px] md:w-[300px] lg:w-[350px]";
        }
    };

    return (
        <div id="backers" className="bg-gradient-to-r to-indigo-50 py-14 px-4">
            <div className="w-full max-w-[1120px] xlPlus:max-w-fit mx-auto">
                <div className="mb-16 text-center flex flex-col items-center">
                    <h2 className="heading text-border mb-6">BACKERS</h2>
                </div>

                <div className="slider-container">
                    <Slider {...settings}>
                        {backerImages.map((image) => (
                            <div key={image.id} className="px-2">
                                <div className="relative border-[1.5px] border-gray-300 bg-white rounded-3xl shadow-md hover:shadow-lg transition-shadow w-[250px] h-[125px] md:w-[300px] lg:w-[350px] flex items-center justify-center p-4">
                                    <div className="${getSizeStyles(image.size)}">
                                        <img
                                            src={image.src}
                                            alt={image.alt}
                                            className="max-w-full max-h-full object-contain"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Duplicate items for seamless infinite scroll */}
                        {backerImages.map((image) => (
                            <div key={`duplicate-${image.id}`} className="px-2">
                                <div className="relative border-[1.5px] border-gray-300 bg-white rounded-3xl shadow-md hover:shadow-lg transition-shadow w-[250px] h-[125px] md:w-[300px] lg:w-[350px] flex items-center justify-center p-4">
                                    <div className="${getSizeStyles(image.size)}">
                                        <img
                                            src={image.src}
                                            alt={image.alt}
                                            className="max-w-full max-h-full object-contain"
                                        />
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

export default BackerSlider;