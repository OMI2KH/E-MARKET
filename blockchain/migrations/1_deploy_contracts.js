const LandToken = artifacts.require("LandToken");
const Registry = artifacts.require("Registry");
const Marketplace = artifacts.require("Marketplace");

module.exports = async function (deployer, network, accounts) {
  console.log(`\nDeploying contracts to network: ${network}\n`);

  // Deploy LandToken
  await deployer.deploy(LandToken, "LandToken", "LAND");
  const landToken = await LandToken.deployed();
  console.log(`✅ LandToken deployed at: ${landToken.address}`);

  // Deploy Registry
  await deployer.deploy(Registry);
  const registry = await Registry.deployed();
  console.log(`✅ Registry deployed at: ${registry.address}`);

  // Deploy Marketplace with LandToken address
  await deployer.deploy(Marketplace, landToken.address);
  const marketplace = await Marketplace.deployed();
  console.log(`✅ Marketplace deployed at: ${marketplace.address}\n`);

  console.log("All contracts deployed successfully!");
};
