"use client";

import React, { useState, useEffect, useContext } from "react";

// INTERNAL IMPORT
import { CrowdFundingContext } from "../Context/CrowdFunding";
import Logo from "./Logo";
import Menu from "./Menu";

const NavBar = () => {
  const { currentAccount, connectWallet } = useContext(CrowdFundingContext);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuList = ["White Paper", "Project", "Donation", "Members"];

  return (
    <div className="backgroundMain">
      <div className="px py-5 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xlmd:px-24 lg:px-8">
        <div className="relative flex items-center justify-between">

          <a
            href="/"
            aria-label="Company"
            className="inline-flex items-center mr-8"
          >
            <Logo color="text-white" />
            <span className="ml-2 text-xl font-bold tracking-wide text-gray-100 uppercase">
              Company
            </span>
          </a>

          <ul className="flexitems-center hidden space-x-8 lg:flex">
            {menuList.map((el, i) => (
              <li key={i + 1}>
                <a
                  href="/"
                  className="font-medium tracking-wide text-gray-100 transition-colors duration-200 hover:text-deep-teal-accent-400"
                >
                  {el}
                </a>
              </li>
            ))}
          </ul>

          <ul className="flex items-center hidden space-x-8 lg:flex">
            <li>
              {currentAccount ? (
                <div className="flex items-center space-x-4">
                  <a
                    href="/dashboard"
                    className="inline-flex items-center justify-center h-10 px-5 font-medium tracking-wide text-white transition duration-200 rounded shadow-md bg-green-500 hover:bg-green-600 focus:shadow-outline focus:outline-none"
                  >
                    Dashboard
                  </a>
                  <p className="text-white font-semibold cursor-default bg-gray-800 px-4 py-2 rounded">
                    {currentAccount.slice(0, 6)}...
                    {currentAccount.slice(currentAccount.length - 4)}
                  </p>
                </div>
              ) : (
                <button
                  onClick={() => connectWallet()}
                  className="inline-flex items-center justify-center h-12 px-6 font-medium tracking-wide text-white transition duration-200 rounded shadow-md bg-deep-purple-accent-400 hover:bg-deep-purple-accent-700 focus:shadow-outline focus:outline-none background"
                >
                  Connect Wallet
                </button>
              )}
            </li>
          </ul>

          <div className="lg:hidden z-40">
            <button
              className="p-2 -mr-1 transition duration-200 rounded focus:outline-none focus:shadow-outline"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu />
            </button>

            {isMenuOpen && (
              <div className="absolute top-0 left-0 w-full">
                <div className="p-5 bg-white border rounded shadow-sm">

                  <div className="flex items-center justify-between mb-4">

                    <a
                      href="/"
                      className="inline-flex items-center"
                    >
                      <Logo color="text-black" />
                      <span className="ml-2 text-xl font-bold tracking-wide text-gray-800 uppercase">
                        Company
                      </span>
                    </a>

                    <button
                      className="p-2 -mt-2 -mr-2 transition duration-200 rounded hover:bg-gray-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      ✕
                    </button>
                  </div>

                  <nav>
                    <ul className="space-y-4">
                      {menuList.map((el, i) => (
                        <li key={i + 1}>
                          <a
                            href="/"
                            className="font-medium tracking-wide text-gray-700"
                          >
                            {el}
                          </a>
                        </li>
                      ))}

                      <li>
                        {currentAccount ? (
                          <div className="flex flex-col space-y-4">
                            <a
                              href="/dashboard"
                              className="inline-flex items-center justify-center w-full h-12 px-6 font-medium tracking-wide text-white transition duration-200 rounded shadow-md bg-green-500 hover:bg-green-600"
                            >
                              Dashboard
                            </a>
                            <p className="text-white text-center font-semibold bg-gray-800 px-4 py-2 rounded">
                              {currentAccount.slice(0, 6)}...
                              {currentAccount.slice(currentAccount.length - 4)}
                            </p>
                          </div>
                        ) : (
                          <button
                            onClick={() => connectWallet()}
                            className="inline-flex items-center background justify-center w-full h-12 px-6 font-medium tracking-wide text-white transition duration-200 rounded shadow-md"
                          >
                            Connect Wallet
                          </button>
                        )}
                      </li>

                    </ul>
                  </nav>

                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default NavBar;