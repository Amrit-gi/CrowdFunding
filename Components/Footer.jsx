import React from "react";

const Footer = () => {
  const productList = ["Market", "Exchange", "Tokens", "Donations"];

  const contactList = [
    "Contact Us",
    "Support@amritrj.com",
    "Information",
  ];

  const usefullLink = [
    "Home",
    "About Us",
    "Company",
    "Contact Us",
  ];

  return (
    <footer className="text-center text-white backgroundMain lg:text-left">
      <div className="mx-6 py-10 text-center md:text-left">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">

          <div>
            <h6 className="mb-4 flex items-center justify-center font-semibold uppercase md:justify-start">
              Crowd Funding
            </h6>

            <p>
              Crowd Funding is a decentralized application built on the Ethereum
              blockchain that allows users to create and contribute to
              crowdfunding campaigns. It provides a secure and transparent
              platform for fundraising.
            </p>
          </div>

          <div>
            <h6 className="mb-4 flex justify-center font-semibold uppercase md:justify-start">
              Products
            </h6>

            {productList.map((el, i) => (
              <p key={i + 1} className="mb-4">
                <a href="#!">{el}</a>
              </p>
            ))}
          </div>

          <div>
            <h6 className="mb-4 flex justify-center font-semibold uppercase md:justify-start">
              Useful Links
            </h6>

            {usefullLink.map((el, i) => (
              <p key={i + 1} className="mb-4">
                <a href="#!">{el}</a>
              </p>
            ))}
          </div>

          <div>
            <h6 className="mb-4 flex justify-center font-semibold uppercase md:justify-start">
              Contact
            </h6>

            {contactList.map((el, i) => (
              <p key={i + 1} className="mb-4">
                <a href="#!">{el}</a>
              </p>
            ))}
          </div>

        </div>
      </div>

      <div className="backgroundMain p-6 text-center">
        <span>© 2023 Copyright: </span>

        <a
          className="font-semibold"
          href="https://tailwind-elements.com/"
        >
          Amrit Raj
        </a>
      </div>
    </footer>
  );
};

export default Footer;