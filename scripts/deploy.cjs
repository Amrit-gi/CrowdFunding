const hre = require("hardhat");

async function main() {
  const CrowdFunding = await hre.ethers.getContractFactory("CrowdFunding");
  const contract = await CrowdFunding.deploy();

  await contract.deployed();   // ✅ FIX

  console.log("Contract deployed to:", contract.address);  // ✅ FIX
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});