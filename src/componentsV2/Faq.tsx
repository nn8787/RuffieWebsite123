import { useState } from "react";
import { ChevronDown, ChevronUp } from "../svgs";

const accordionData = [
  {
    title: "What is RuffieAI?",
    description:
      "<p>RuffieAI is an AI-powered platform that integrates pet care, adoption, and Web3 technology to revolutionize the pet adoption process and improve pet care.</p>",
  },
  {
    title: "How does RuffieAI work?",
    description:
      "<p>RuffieAI uses artificial intelligence to match pets with potential adopters based on their preferences and lifestyle. The platform also offers a range of services to help pet owners care for their pets, including health monitoring, training tips, and more.</p>",
  },
  {
    title: "What makes RuffieAI different?",
    description:
      "<p>RuffieAI is the first platform to combine AI technology with Web3 to create a decentralized ecosystem for pet care and adoption. This allows for greater transparency, security, and efficiency in the pet adoption process.</p>",
  },
  {
    title: "WHAT IS THE ROLE OF BLOCKCHAIN IN THIS PROJECT?",
    // I have number in answer it's like it's a list
    description: `
      <ol style="list-style-type: decimal; padding-left: 20px">
        <li style="margin-bottom:10px"><strong>Transparency: </strong> Using blockchain enables RuffieAI to maintain the entire AI analysis process in the ecosystem, ensuring the highest quality of transparency</li>
        <li style="margin-bottom:10px"><strong>Worldwide Participation: </strong>By allowing pet owners, adopters or anyone regardless of location, to participate in the innovation process and ease the numerous regulatory issues that arises from various countries.</li>
        <li style="margin-bottom:10px"><strong>Freedom from manipulation: </strong>It's no doubt that AI remains free from all forms of biases and narratives of any particular group or individual. Blockchain-integrated solution plays a very crucial role to ensure maximum transparency.</li>
        <li style="margin-bottom:10px"><strong>Tokenization: </strong>Blockhain integration enables RuffieAI to have a community token ($RUFFIE), which will be used for community rewards and incentives within its ecosystem and providing borderless transactions.</li>
      </ol>
    `,
  },
  {
    title: "WHEN IS THE $RUFFIE TOKEN LAUNCHING AND ITS LAUNCHPAD?",
    description: `<p>The RuffieAI token ($RUFFIE) will be deployed soon, our expert development team are working effortlessly to make everything gets on track. We will share token launch update and its launchpad dates on our social channel. Kindly follow RUFFIEAI on X and Telegram to get the latest updates.</p>`,
  },
];

type AccordionItemProps = {
  title: string;
  description: string;
  isOpen: boolean;
  onClick: () => void;
};

const AccordionItem = ({ title, description, isOpen, onClick }: AccordionItemProps) => {
  return (
    <div className="mb-6 custom-hagrid" id="faq">
      <div className="border-2 border-black rounded-3xl shadow-faq-shadow bg-[#FFFDF6]">
        <button className="w-full p-4 flex justify-between items-center transition-colors duration-700" onClick={onClick}>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-left custom-hagrid text-black">{title.toUpperCase()}</h2>
          <div className="inline-flex justify-center items-center border border-black rounded-full bg-primary w-7 h-7 md:w-9 md:h-9 flex-shrink-0">
            {isOpen ? <ChevronUp /> : <ChevronDown />}
          </div>
        </button>
        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            isOpen ? "opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {/* <p className="p-4 text-gray-700 text-xl md:text-2xl font-normal">{description}</p> */}
          <div dangerouslySetInnerHTML={{ __html: description }} className="p-5 custom-hagrid text-black text-lg font-normal" />
        </div>
      </div>
    </div>
  );
};

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const handleClick = (index: number) => {
    setOpenIndex(index === openIndex ? -1 : index);
  };
  return (
    <div className="relative custom-hagrid border-y-2 border-black py-20 md:py-[120px] custom-hagrid bg-white">
      <div className="w-full 2xl:max-w-[1420px] mx-auto px-5">
        <div className="absolute top-28 left-0 w-full h-[150px] sm:h-[200px] overflow-hidden">
          <div className="flex animate-[moveLeft_30s_linear_infinite] w-[300%] h-full">
            {[1, 2, 3, 4, 5, 6].map((cloud) => (
              <img key={cloud} src="/images-v2/faq/clouds.svg" alt="Clouds" className="w-1/3 sm:w-1/4 h-full" />
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <div className="flex justify-center">
            <h2 className="heading text-border w-full max-w-[880px] text-center">Frequently Asked Questions</h2>
          </div>
          <div className=" flex justify-center mt-9 mb-[60px]">
            <p className="text-xl leading-10  md:text-xl text-black text-center custom-hagrid w-full sm:max-w-[675px]">
              Have a question? Find answers to the most commonly asked questions about RuffieAI here
            </p>
          </div>
          <div>
            <div className="flex items-end">
              {/* <img src="/images-v2/faq/character-left.svg" width={285} height={329} className="hidden xl:block" /> */}
              <div className="w-full max-w-3xl mx-auto">
                {accordionData.map((item, index) => (
                  <AccordionItem
                    key={index}
                    title={item.title}
                    description={item.description}
                    isOpen={index === openIndex}
                    onClick={() => handleClick(index)}
                  />
                ))}
              </div>
              {/* <img src="/images-v2/faq/character-right.svg" width={285} height={329} className="hidden xl:block" /> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
