"use client";
import React, { useEffect, useContext, useState } from "react";

// INTERNAL IMPORT
import { CrowdFundingContext } from "../../Context/CrowdFunding";
import Hero from "../../Components/Hero";
import Card from "../../Components/Card";
import PopUp from "../../Components/PopUp";

const Page = () => {
  const {
    titleData,
    getCampaigns,
    createCampaign,
    donate,
    getUserCampaigns,
    getDonations,
    currentAccount, // 
  } = useContext(CrowdFundingContext);

  const [allcampaign, setAllcampaign] = useState([]);
  const [usercampaign, setUsercampaign] = useState([]);

  // 🔥 FIXED useEffect
  useEffect(() => {
    const fetchData = async () => {
      try {
      const allData = await getCampaigns();

    console.log("allData:", allData);

    setAllcampaign(allData);

        if (currentAccount) {
          const userData = await getUserCampaigns();
          setUsercampaign(userData);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [currentAccount]); // it will run when the wallet is connected

  const [openModel, setOpenModel] = useState(false);
  const [donateCampaign, setDonateCampaign] = useState(null);
  console.log("allcampaign state:", allcampaign);

  return (
    <>
      {/* HERO SECTION */}
      <Hero titleData={titleData} createCampaign={createCampaign} />

      {/* ALL CAMPAIGNS */}
      <Card
        title="All Listed Campaign"
        allcampaign={allcampaign}
        setOpenModel={setOpenModel}
        setDonate={setDonateCampaign}
      />

      {/* USER CAMPAIGNS */}
      <Card
       // title="Your Created Campaign"
        allcampaign={usercampaign}
        setOpenModel={setOpenModel}
        setDonate={setDonateCampaign}
      />

      {/* POPUP */}
      {openModel && (
        <PopUp
          setOpenModel={setOpenModel}
          getDonations={getDonations}
          donate={donateCampaign}
          donateFunction={donate}
        />
      )}
    </>
  );
};

export default Page;