import Footer from "./components/Footer";
import Navbar from "./componentsV2/Navbar";

const PrivacyPolicy = () => {
  return (
    <>
      <Navbar />

      <div className="bg-white custom-hagrid text-black w-full max-w-[1100px] mx-auto px-5 py-1 mt-28">
        <h1 className=" text-black custom-hagrid text-xl md:text-4xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-black text-base md:text-lg font-normal custom-hagrid mb-6">
          RUFFIEAI is committed to protecting your privacy. This Privacy Policy outlines the information we collect, This Privacy Policy
          explains how RUFFIEAI, use, disclose, and safeguard your information when you visit our website https://ruffie.ai, use our
          services, or interact with us.
        </p>
        <div className="mb-6">
          <p className="text-black text-xl custom-hagrid font-semibold mb-4">Information We Collect</p>
          <p className="text-black mb-4">
            RUFFIEAI collect information from you when you sign up, use our platform, or communicate with us. This information may include
            your name, email address and phone number.
          </p>
          <p className="text-black my-4">
            <span className="font-medium">Use of Information:</span>
            We use the information we collect to provide you with our quality service, to pass information, to improve the platform, and to
            comply with legal requirements.
          </p>
          <p className="text-black">
            <span className="font-medium text-lg">Sharing of Information: </span>
            RUFFIEAI will not share your personal information with third parties, except as required by law
          </p>
          <p className="text-black">
            <span className="font-medium text-lg mb-3">Security of Information: </span>
            Information security is very paramount to us and we have implemented appropriate measures to protect it. However, no method of
            transmission over the internet, or method of electronic storage.
          </p>
        </div>
        <div className="mb-6">
          <p className="text-black text-xl custom-hagrid font-semibold mb-4">Your Rights:</p>
          <p>
            You have the right to access, correct, or delete your personal information. And you can choose to deactivate your account
            anytime.
          </p>
        </div>
        <div className="mb-6">
          <p className="text-black text-xl custom-hagrid font-semibold mb-4">Changes to This Privacy Policy:</p>
          <p>
            RuffieAI may update this Privacy Policy from time to time according depending on the situation, and any changes will be posted
            on our platform. Your continued use of our platform after any modification is done signifies your acceptance of the modified
            Privacy Policy.
          </p>
          <p className="text-black mt-2">
            <span className="font-medium">Conclusion: </span>
            In conclusion, this Privacy Policy outlines our commitment to protecting the personal information and data of our users. We take
            the security of your information earnestly and will do all it takes to protect it.
          </p>
        </div>
        <div className="mb-6">
          <p className="text-black text-xl custom-hagrid font-semibold">Contact Us</p>
          <p>If you have any questions about this Privacy Policy, please don't hesitate to contact us at:</p>
          <p className="font-medium">Email: Info@ruffie.ai</p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
