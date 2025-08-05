import { PETS } from "../constants";

const PetDay = () => {
  // Duplicating pets to create an infinite scroll effect
  const extendedPets = [...PETS];
  const reversedPets = [...PETS].reverse();

  return (
    <div id="pet-day" className="border-t-2 border-black bg-white">
      <div className="w-full max-w-[1207px] mx-auto">
        <div className="flex flex-col md:flex-row gap-[84px] justify-center md:justify-around xl:justify-between px-5 lg:px-0">
          <div className="w-full md:max-w-[320px] min-[870px]:max-w-[387px]">
            <h1 className="heading sm:text-[60px] text-border mb-8 md:mb-12">PET OF THE DAY</h1>
            <div className="text-dark-brown text-2xl font-normal custom-hagrid leading-8">
              <p className="mb-8 text-lg  leading-8 custom-hagrid">
                Make your pet go viral and featured, by interacting with pet photos, upload your pet diaries daily and earn rewards of Pet
                of The Day.
              </p>
            </div>
          </div>
          <div>
            <div className="flex justify-center gap-8 h-[900px]">
              <div className="overflow-y-auto hide-scroll">
                <div className="h-full flex flex-col gap-4 animate-column-up hover:[animation-play-state:paused]">
                  {extendedPets.map((pet, index) => (
                    <PetCard key={`first-${index}`} {...pet} />
                  ))}
                </div>
              </div>

              <div className="hidden xl:block overflow-y-auto hide-scroll">
                <div className="h-full flex flex-col gap-4 animate-column-down hover:[animation-play-state:paused]">
                  {reversedPets.map((pet, index) => (
                    <PetCard key={`second-${index}`} {...pet} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetDay;

type PetCardProps = {
  name: string;
  image: string;
  description: string;
  paw: string;
};

export const PetCard = ({ name, description, image, paw }: PetCardProps) => (
  <div className="border border-yellowish w-full max-w-[350px] h-[488px] rounded-3xl p-4">
    <div
      className="h-[322px] rounded-[18px] mb-[26px] flex justify-end items-end"
      style={{ backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div
        style={{ backgroundImage: "url('/images-v2/adoption/unfilled-stamp.svg')", backgroundSize: "cover", backgroundPosition: "center" }}
        className="w-[100px] h-[100px] m-3 flex justify-center items-center"
      >
        <img src={paw} alt={name} className="" width={30} height={30} />
      </div>
    </div>
    <h3 className="text-dark-brown custom-hagrid text-xl font-bold leading-[26px] tracking-[0.86px] mb-2.5">{name}</h3>
    <p className="text-dark-brown custom-hagrid text-xs text-base font-bold leading-[19.2px] mb-[26px]">{description}</p>
    {/* <div className="flex justify-end">
      <button className="flex gap-[5px] items-center justify-center bg-yellowish w-[130px] h-[21px] rounded-full">
        <img src="/images/pets/badge.svg" alt={name} className="w-2.5 h-[14.5px] object-contain" />
        <span className="inline-block text-dark-brown custom-hagrid text-[13px] leading-[14.17px] tracking-[0.5px]">DOG OF THE DAY</span>
      </button>
    </div> */}
  </div>
);
