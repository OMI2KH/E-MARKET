import { createContext, useContext, useEffect, useState } from 'react';
import Web3 from 'web3';

const BlockchainContext = createContext();

export function BlockchainProvider({ children }) {
  const [web3, setWeb3] = useState(null);

  useEffect(() => {
    const provider = new Web3('http://localhost:8545'); // Or ENV RPC
    setWeb3(provider);
  }, []);

  return <BlockchainContext.Provider value={{ web3 }}>{children}</BlockchainContext.Provider>;
}

export const useBlockchain = () => useContext(BlockchainContext);
