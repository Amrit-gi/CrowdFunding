"use client";
import React from "react";

const Card = ({ allcampaign, setOpenModel, setDonate, title }) => {
  console.log(allcampaign);

  const dayLeft = (deadline) => {
  const today = new Date();
  const endDate = new Date(deadline * 1000);

  // Ignore hours, minutes and seconds
  today.setHours(0, 0, 0, 0);
  endDate.setHours(0, 0, 0, 0);

  const difference = endDate.getTime() - today.getTime();

  return Math.max(0, Math.ceil(difference / (1000 * 60 * 60 * 24)));
};

  return (
    <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
      <div className="py-16 text-2xl font-bold leading-5">
        {title}
      </div>

      <div className="grid gap-10 lg:grid-cols-3 sm:max-w-sm sm:mx-auto lg:max-w-full">
        {allcampaign?.map((campaign, i) => (
          <div
            onClick={() => {
              setDonate(campaign);
              setOpenModel(true);
            }}
            key={i + 1}
            className="cursor-pointer border overflow-hidden transition-shadow duration-300 bg-white rounded"
          >
            <img
              src="https://images.pexels.com/photos/932638/pexels-photo-932638.jpeg"
              className="object-cover w-full h-64 rounded"
              alt=""
            />

            <div className="p-5 border-t">
              <p className="mb-2 text-xs font-semibold text-gray-600 uppercase">
                Days Left: {dayLeft(campaign.deadline)}
              </p>

              <p className="text-2xl font-bold leading-5 mb-3">
                {campaign.title}
              </p>

              <p className="mb-4 text-gray-700">
                {campaign.description}
              </p>

              <div className="flex space-x-4">
                <p className="font-semibold">
                  Target: {campaign.target} ETH
                </p>

                <p className="font-semibold">
                  Raised: {campaign.amountCollected} ETH
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;