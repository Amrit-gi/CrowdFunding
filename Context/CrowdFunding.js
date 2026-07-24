"use client";

import React, { useState, useEffect } from "react";
import Web3Modal from "web3modal";
import { ethers } from "ethers";

// INTERNAL IMPORT
import { CrowdFundingABI, CrowdFundingAddress } from "./contants";

// FETCHING SMART CONTRACT
const fetchContract = (signerOrProvider) =>
  new ethers.Contract(CrowdFundingAddress, CrowdFundingABI, signerOrProvider);

export const CrowdFundingContext = React.createContext();

export const CrowdFundingProvider = ({ children }) => {
  const titleData = "Crowd Funding Contract";

  const [currentAccount, setCurrentAccount] = useState("");

  // CREATE CAMPAIGN
  const createCampaign = async (campaign) => {
  console.log("1. createCampaign called");

  try {
    const { title, description, amount, deadline } = campaign;

    console.log("2. Campaign Data:", campaign);

    const web3Modal = new Web3Modal();

    console.log("3. Opening wallet...");

    const connection = await web3Modal.connect();

    console.log("4. Wallet Connected");

    const provider = new ethers.providers.Web3Provider(connection);

    console.log("5. Provider Created");

    const signer = provider.getSigner();

    console.log("6. Signer Created");

    const contract = fetchContract(signer);

    console.log("7. Contract Loaded");

    const address = await signer.getAddress();

    console.log("Signer Address:", address);
    console.log("Current Account:", currentAccount);

    const transaction = await contract.createCampaign(
      address,
      title,
      description,
      ethers.utils.parseUnits(amount, 18),
      Math.floor(new Date(deadline).getTime() / 1000)
    );

    console.log("8. Transaction Sent");

    await transaction.wait();

    console.log("9. Campaign Created");
  } catch (error) {
    console.error("ERROR:", error);
  }
};

  // GET ALL CAMPAIGNS
  const getCampaigns = async () => {
    const provider = new ethers.providers.JsonRpcProvider(
      "http://127.0.0.1:8545"
    );

    const contract = fetchContract(provider);

    const campaigns = await contract.getCampaigns();

    console.log("Campaigns from contract:", campaigns);

    const parsedCampaigns = campaigns.map((campaign, i) => ({
      owner: campaign.owner,
      title: campaign.title,
      description: campaign.description,
      target: ethers.utils.formatEther(campaign.target.toString()),
      deadline: campaign.deadline.toNumber(),
      amountCollected: ethers.utils.formatEther(
        campaign.amountCollected.toString()
      ),
      pId: i,
    }));

    return parsedCampaigns;
  };

  // GET USER CAMPAIGNS
  const getUserCampaigns = async () => {
    const provider = new ethers.providers.JsonRpcProvider(
      "http://127.0.0.1:8545"
    );

    const contract = fetchContract(provider);

    const allCampaigns = await contract.getCampaigns();

    const accounts = await window.ethereum.request({
      method: "eth_accounts",
    });

    const currentUser = accounts[0];

    const filteredCampaigns = allCampaigns.filter(
      (campaign) => campaign.owner === currentUser
    );

    const userData = filteredCampaigns.map((campaign, i) => ({
      owner: campaign.owner,
      title: campaign.title,
      description: campaign.description,
      target: ethers.utils.formatEther(campaign.target.toString()),
      deadline: campaign.deadline.toNumber(),
      amountCollected: ethers.utils.formatEther(
        campaign.amountCollected.toString()
      ),
      pId: i,
    }));

    return userData;
  };

  // DONATE
  const donate = async (pId, amount) => {
    const web3Modal = new Web3Modal();

    const connection = await web3Modal.connect();

    const provider = new ethers.providers.Web3Provider(connection);

    const signer = provider.getSigner();

    const contract = fetchContract(signer);

    const campaignData = await contract.donateToCampaign(pId, {
      value: ethers.utils.parseEther(amount),
    });

    await campaignData.wait();

    location.reload();

    return campaignData;
  };

  // GET DONATIONS
  const getDonations = async (pId) => {
    const provider = new ethers.providers.JsonRpcProvider(
      "http://127.0.0.1:8545"
    );

    const contract = fetchContract(provider);

    const donations = await contract.getDonators(pId);

    const numberOfDonations = donations[0].length;

    const parsedDonations = [];

    for (let i = 0; i < numberOfDonations; i++) {
      parsedDonations.push({
        donator: donations[0][i],
        donation: ethers.utils.formatEther(donations[1][i].toString()),
      });
    }

    return parsedDonations;
  };

  // CONNECT WALLET
  // CONNECT WALLET
const connectWallet = async () => {
  try {
    if (!window.ethereum) return false;

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    if (accounts.length > 0) {
      setCurrentAccount(accounts[0]);
      return true;
    }

    return false;
  } catch (error) {
    console.error(error);
    return false;
  }
};

  return (
    <CrowdFundingContext.Provider
      value={{
        titleData,
        currentAccount,
        createCampaign,
        getCampaigns, // ✅ FIXED
        getUserCampaigns,
        donate,
        getDonations,
        connectWallet,
      }}
    >
      {children}
    </CrowdFundingContext.Provider>
  );
};
export default CrowdFundingProvider;