import API from "../services/api";

export const useTransaction = () => {
  const listToken = async (tokenId, price) => {
    return await API.post("/transactions/list", { tokenId, price });
  };

  const buyToken = async (tokenId, price) => {
    return await API.post("/transactions/buy", { tokenId, price });
  };

  const getListed = async () => {
    return await API.get("/transactions/listed");
  };

  return { listToken, buyToken, getListed };
};
