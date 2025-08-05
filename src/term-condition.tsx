import Footer from "./components/Footer";
import Navbar from "./componentsV2/Navbar";

const TermCondition = () => {
  return (
    <>
      <Navbar />
      <div className="bg-white custom-hagrid text-black w-full max-w-[1100px] mx-auto px-5 py-10 min-h-[100vh] mt-16">
        <h1 className="text-black custom-hagrid text-xl md:text-4xl font-bold mb-6">Term and Conditions</h1>
        <div className="mb-6">
          <p className="font-medium mb-4 text-2xl">1.Introduction</p>
          <p>
            Welcome to RuffieAI, an AI-powered tokenized ecosystem blending AI technology and web3 to transform pet adoption and care. By
            accessing or using the RuffieAI platform and all its products, you agree to comply with and be bound by these Terms. If you do
            not agree to these Terms, you should not use our platform and any of our products.
          </p>
        </div>
        <div className="mb-6">
          <p className="font-medium mb-4 text-2xl">2.Service Description</p>
          <p>
            Our platform provides a wide range of solution for pet care and adoption using AI-powered technology and certification programs
            for pet owners, such as AI healthcare assistant, AI health analysis, AI chatbot and lots more.
          </p>
        </div>
        <div className="mb-6">
          <p className="font-medium mb-4 text-2xl">3.Compliance with local laws</p>
          <p>
            You fully responsible for your use of our platform and for ensuring that your use complies with all applicable laws and
            regulations of your country's jurisdictions. You are also responsible for maintaining the confidentiality of personal
            information such as; username and password.
          </p>
        </div>
        <div className="mb-6">
          <p className="font-medium mb-4 text-2xl">4.Blockchain Compliance and Regulations</p>
          <p>
            You are responsible for ensuring that your use of blockchain technologies and its relations complies with the laws of your
            country of residence, including regulations concerning cryptocurrencies transactions, trading and decentralized technologies.
            RuffieAI will not be held responsible for any legal issue arising from the use of blockchain technologies in jurisdictions where
            such activities may be disallowed.
          </p>
        </div>
        <div className="mb-6">
          <p className="font-medium mb-4 text-2xl">5.User Responsibilities</p>
          <p>By RuffieAI and all its service and products, you agree that you:</p>
          <p>
            *Are entirely responsible for any transactions conducted through our platform, including trading, AI applications usage, and NFT
            marketplace.
          </p>
          <p>
            *Clearly understand the risk attached with blockchain technologies, including but not limited to fluctuations in cryptocurrency
            value, transaction delays, understands that the use of $RUFFIE token is not a financial advice and not a replace fiat money
          </p>
          <p>*Will comply with all applicable laws and regulations regarding your use of our Services.</p>
        </div>
        <div className="mb-6">
          <p className="font-medium mb-4 text-2xl">6.Update of Agreement</p>
          <p>
            RuffieAI may modify this Agreement from time to time if needs arise, and any changes will be updated on our platform. Your
            continued use of our platform after any changes have been updated initiate your acceptance of the altered Agreement.
          </p>
        </div>
        <div className="mb-6">
          <p className="font-medium mb-4 text-2xl">7. Termination of Service</p>
          <p>
            RuffieAI reserve the right to terminate or suspend your access to the Services at any time, with or without cause, including but
            not limited to violations of these Terms of service. Upon termination, you will no longer have the right to use our platform and
            any of its products.
          </p>
        </div>
        <div className="mb-6">
          <p className="font-medium mb-4 text-2xl">8.Conclusion</p>
          <p>
            In conclusion, this Agreement layout the terms and conditions of your use of our platform. By accessing or using our platform
            and all its products, you agree to be bound and comply by these terms and to use our platform responsibly.
          </p>
        </div>
        <div className="mb-6">
          <p className="text-2xl font-medium mb-4">Contact Us</p>
          <p>For questions and concern about this agreement, kindly contact us at:</p>
          <p>EMAIL: Info@ruffie.ai</p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TermCondition;
