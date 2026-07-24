"use client";
import React, { useState } from "react";

const Hero = ({ titleData, createCampaign }) => {
  const [campaign, setCampaign] = useState({
    title: "",
    description: "",
    amount: "",
    deadline: "",
  });

  const createNewCampaign = async (e) => {
    e.preventDefault();
    console.log("Button clicked");
    try {
      await createCampaign(campaign);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="relative">
      <span className="coverLine"></span>

      <img
        src="https://images.pexels.com/photos/3228766/pexels-photo-3228766.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260"
        className="absolute inset-0 object-cover w-full h-full"
        alt=""
      />

      <div className="relative bg-opacity-75 backgroundMain">
        <svg
          className="absolute inset-x-0 bottom-0 text-white"
          viewBox="0 0 1160 163"
        >
          <path
            fill="currentColor"
            d="M-164 13L-104 39.7C-44 66 76 120 196 141C316 162 436 152 556 119.7C676 88 796 34 916 13C1036 -8 1156 2 1216 7.7L1276 13V162.5H1216C1156 162.5 1036 162.5 916 162.5C796 162.5 676 162.5 556 162.5C436 162.5 316 162.5 196 162.5C76 162.5 -44 162.5 -104 162.5H-164V13Z"
          />
        </svg>

        <div className="relative px-4 py-16 mx-auto overflow-hidden sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
          <div className="flex flex-col items-center justify-between xl:flex-row">

            <div className="w-full max-w-xl mb-12 xl:mb-0 xl:pr-16 xl:w-7/12">

              <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-none">
                CryptoCurrency<br className="hidden md:block" />
                CrowdFunding
              </h2>

              <p className="max-w-xl mb-4 text-base text-gray-200 md:text-lg">
                Empowering Dreams, One Crypto at a Time: Join the Future of Fundraising with CryptoCurrency CrowdFunding.
              </p>

              <a
                href="/"
                className="inline-flex items-center font-semibold tracking-wider text-gray-200"
              >
                Learn More
              </a>

            </div>

            <div className="w-full max-w-xl xl:pl-16 xl:w-5/12">
              <div className="bg-white rounded shadow-2xl p-7 sm:p-10">

                <h3 className="mb-4 text-xl font-semibold sm:text-center sm:mb-6 sm:text-2xl">
                  Campaign
                </h3>

                {/* ✅ FIXED: ONLY ONE FORM */}
                <form onSubmit={createNewCampaign}>

                  <div className="mb-1 sm:mb-2">
                    <label className="inline-block mb-1 font-medium">
                      Title
                    </label>
                    <input
                      onChange={(e) =>
                        setCampaign({
                          ...campaign,
                          title: e.target.value,
                        })
                      }
                      placeholder="title"
                      required
                      type="text"
                      className="w-full h-12 px-4 mb-2 border rounded"
                    />
                  </div>

                  <div className="mb-1 sm:mb-2">
                    <label className="inline-block mb-1 font-medium">
                      Description
                    </label>
                    <input
                      onChange={(e) =>
                        setCampaign({
                          ...campaign,
                          description: e.target.value,
                        })
                      }
                      placeholder="description"
                      required
                      type="text"
                      className="w-full h-12 px-4 mb-2 border rounded"
                    />
                  </div>

                  <div className="mb-1 sm:mb-2">
                    <label className="inline-block mb-1 font-medium">
                      Amount (ETH)
                    </label>
                    <input
                      onChange={(e) =>
                        setCampaign({
                          ...campaign,
                          amount: e.target.value,
                        })
                      }
                      placeholder="amount"
                      required
                      type="text"
                      className="w-full h-12 px-4 mb-2 border rounded"
                    />
                  </div>

                  <div className="mb-1 sm:mb-2">
                    <label className="inline-block mb-1 font-medium">
                      Target Amount
                    </label>
                    <input
                      onChange={(e) =>
                        setCampaign({
                          ...campaign,
                          deadline: e.target.value,
                        })
                      }
                      required
                      type="datetime-local"
                      className="w-full h-12 px-4 mb-2 border rounded"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 text-white bg-purple-600 rounded"
                  >
                    Create Campaign
                  </button>

                </form>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;