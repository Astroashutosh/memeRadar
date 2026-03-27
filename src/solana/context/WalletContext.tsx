import { createContext, useContext, useEffect, useState } from "react";
import { connectWallet,  disconnectWallet, getPhantomProvider } from "../phantom";
import { PublicKey } from "@solana/web3.js";

interface WalletContextType {
  wallet: string | null;
  connect: () => Promise<string | null>;
  disconnect: () => Promise<void>;
  walletReady: boolean;
}

const WalletContext = createContext<WalletContextType | null>(null);

// export const WalletProvider = ({ children }: any) => {

//   const [wallet, setWallet] = useState<string | null>(null);
//   const [walletReady, setWalletReady] = useState(false);

//   const connect = async () => {
//     const w = await connectWallet();
//     // if (w) setWallet(w);
//     if (w) {
//       setWallet(w);
//       localStorage.setItem("wallet_login", "true");
//     }
//     return w;
//   };

//   const disconnect = async () => {
//     await disconnectWallet();
//     setWallet(null);
//   };

//   // useEffect(() => {
//   //   const autoConnect = async () => {
//   //     const w = await getConnectedWallet();
//   //     if (w) setWallet(w);
//   //     setWalletReady(true);
//   //   };

//   //   autoConnect();
//   useEffect(() => {
//     const autoConnect = async () => {

//       // ❌ agar logout hua hai to auto connect mat karo
//       if (localStorage.getItem("wallet_login") !== "true") {
//         setWalletReady(true);
//         return;
//       }

//       const w = await getConnectedWallet();
//       if (w) setWallet(w);

//       setWalletReady(true);
//     };

//     autoConnect();
//     const provider = getPhantomProvider();
//     provider.on("accountChanged", (publicKey: PublicKey | null) => {
//       if (publicKey) {
//         setWallet(publicKey.toString());
//       } else {
//         setWallet(null);
//       }
//     });
//   }, []);




//   return (
//     <WalletContext.Provider value={{ wallet, connect, disconnect, walletReady }}>
//       {children}
//     </WalletContext.Provider>
//   );
// };

export const WalletProvider = ({ children }: any) => {

  const [wallet, setWallet] = useState<string | null>(null);
  const [walletReady, setWalletReady] = useState(false);

  const connect = async () => {
    const w = await connectWallet();
    if (w) {
      setWallet(w);
      localStorage.setItem("wallet_login", "true");
    }
    return w;
  };

  const disconnect = async () => {
    await disconnectWallet();
    setWallet(null);
  };

  useEffect(() => {
    setWalletReady(true);

    const provider = getPhantomProvider();

    if (!provider) return;

    provider.on("accountChanged", (publicKey: PublicKey | null) => {
      if (publicKey) {
        setWallet(publicKey.toString());
      } else {
        setWallet(null);
      }
    });

  }, []);

  return (
    <WalletContext.Provider value={{ wallet, connect, disconnect, walletReady }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("WalletContext missing");
  return ctx;
};




