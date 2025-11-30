"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useChainId } from "wagmi";
import { useEffect, useState } from "react";
import { calculateReputation } from "./reputation";

const leagueIcons: any = {
  Bronze: "🟤",
  Silver: "⚪",
  Gold: "🟡",
  Platinum: "🔵",
  Diamond: "💎",
};

export default function Home() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();

  const [reputation, setReputation] = useState<number | null>(null);
  const [league, setLeague] = useState<string | null>(null);

  // Reputation + League hesaplama
  useEffect(() => {
    if (isConnected && address) {
      const mock = {
        walletAgeMonths: 18,
        txCount: 150,
        totalGasSpent: 2.4,
        tokenCount: 12,
        nftCount: 3,
        defiInteractions: 7,
        stablecoinRatio: 0.30,
      };

      const rep = calculateReputation(mock);
      setReputation(rep);

      if (rep < 50) setLeague("Bronze");
      else if (rep < 120) setLeague("Silver");
      else if (rep < 200) setLeague("Gold");
      else if (rep < 300) setLeague("Platinum");
      else setLeague("Diamond");
    }
  }, [isConnected, address]);

  return (
    <div className="min-h-screen bg-[#0b0f19] flex">
      
      {/* sol bar */}
      <div className="w-64 bg-[#111827] p-6 flex flex-col text-gray-300 border-r border-gray-800">
        <h1 className="text-2xl font-bold mb-6 text-white">Reputation</h1>

        <div className="space-y-4">
          <p className="text-gray-400">Dashboard</p>
          <p className="text-gray-400">Wallet Stats</p>
          <p className="text-gray-400">NFT Badges</p>
          <p className="text-gray-400">Settings</p>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-10 text-white">

        {/* TOP */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-semibold">Wallet Dashboard</h2>
          <ConnectButton />
        </div>

        {!isConnected ? (
          <div className="text-center text-gray-400 text-xl mt-20">
            Cüzdan bağlayarak reputation puanını görüntüleyebilirsin.
          </div>
        ) : (
          <>
            {/* bilgi */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

              {/* Adres */}
              <div className="p-6 bg-gray-900 rounded-xl border border-gray-700 shadow-lg">
                <p className="text-gray-400 text-sm">Connected Wallet</p>
                <p className="text-lg font-bold truncate">{address}</p>
              </div>

              {/* Chain ID */}
              <div className="p-6 bg-gray-900 rounded-xl border border-gray-700 shadow-lg">
                <p className="text-gray-400 text-sm">Chain ID</p>
                <p className="text-lg font-bold">{chainId}</p>
              </div>

              {/* Reputation */}
              <div className="p-6 bg-gray-900 rounded-xl border border-gray-700 shadow-lg">
                <p className="text-gray-400 text-sm">Reputation Score</p>
                <p className="text-3xl font-bold text-yellow-300">{reputation}</p>

                <div className="w-full bg-gray-800 h-3 rounded-full mt-3">
                  <div
                    className="h-3 bg-yellow-400 rounded-full"
                    style={{ width: `${(reputation ?? 0) / 3}%` }}
                  ></div>
                </div>
              </div>

              {/* League */}
              <div className="p-6 bg-gray-900 rounded-xl border border-gray-700 shadow-lg">
                <p className="text-gray-400 text-sm">Current League</p>
                <p className="text-2xl font-bold mt-1">
                  {leagueIcons[league || ""]} {league}
                </p>
              </div>
            </div>

            {/* BADGE */}
            <div className="bg-gray-900 rounded-xl p-8 border border-gray-700 shadow-lg mt-6">
              <h3 className="text-2xl mb-3 font-semibold">Next Badge</h3>
              <p className="text-gray-300">
                Reputation puanını artırmak için işlem hacmi, token çeşitliliği ve DeFi etkileşimlerini yükselt.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
