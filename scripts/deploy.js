import { network } from "hardhat";

async function main() {
    const { viem } = await network.connect({
        network: "hardhat",
    });

    const publicClient = await viem.getPublicClient();
    const [wallet] = await viem.getWalletClients();

    const contractFactory = await viem.getContractFactory({
        abi: [], // you must provide ABI here
        bytecode: "0x...", // provide bytecode here
    });

    console.log("This is Viem deployment logic");
}

main();
