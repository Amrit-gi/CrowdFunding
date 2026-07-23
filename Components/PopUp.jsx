"use client";
import React, { useState, useEffect } from "react";

const PopUp = ({ setOpenModel, donate, donateFunction, getDonations }) => {
  const [amount, setAmount] = useState("");
  const [allDonationData, setAllDonationData] = useState([]);

  const createDonation = async () => {
    try {
      const data = await donateFunction(donate.pId, amount);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const donationData = await getDonations(donate.pId);
        setAllDonationData(donationData);
      } catch (error) {
        console.log(error);
      }
    };

    fetchDonations();
  }, [donate]);

  return (
    <>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative w-full max-w-md mx-auto my-6">
          {/* content */}
          <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
            
            {/* header */}
            <div className="flex items-start justify-between p-5 border-b border-slate-200 rounded-t">
              <h3 className="text-2xl font-semibold">{donate.title}</h3>

              <button
                className="ml-auto text-black text-2xl"
                onClick={() => setOpenModel(false)}
              >
                ×
              </button>
            </div>

            {/* body */}
            <div className="relative p-6 flex-auto">
              <p className="my-4 text-gray-600">
                {donate.description}
              </p>

              <input
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount (ETH)"
                required
                type="text"
                className="w-full h-12 px-4 mb-4 border border-gray-300 rounded focus:outline-none"
              />

              {allDonationData?.map((item, i) => (
                <p key={i} className="text-sm text-gray-500">
                  {i + 1}: {item.donation} ETH —{" "}
                  {item.donator.slice(0, 6)}...{item.donator.slice(-4)}
                </p>
              ))}
            </div>

            {/* footer */}
            <div className="flex justify-end p-6 border-t border-slate-200">
              <button
                className="px-4 py-2 mr-2 text-red-500"
                onClick={() => setOpenModel(false)}
              >
                Close
              </button>

              <button
                className="px-4 py-2 bg-purple-600 text-white rounded"
                onClick={createDonation}
              >
                Donate
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* overlay */}
      <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default PopUp;