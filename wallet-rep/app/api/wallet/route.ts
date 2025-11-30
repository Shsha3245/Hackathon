import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { address, chainId } = await req.json();

  if (!address) {
    return NextResponse.json({ error: "Wallet address missing" }, { status: 400 });
  }

  const apiKey = process.env.COVALENT_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Missing Covalent API Key" }, { status: 500 });
  }

  try {
    const url = `https://api.covalenthq.com/v1/${chainId}/address/${address}/balances_v2/?key=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data || !data.data) {
      return NextResponse.json({
        error: "Invalid Covalent response",
        raw: data
      });
    }

    // Basit reputation hesaplama
    let score = 0;
    let totalUsd = 0;

    data.data.items.forEach((token: any) => {
      totalUsd += token.quote || 0;
    });

    // Wallet value → reputation
    if (totalUsd > 100) score += 10;
    if (totalUsd > 1000) score += 20;
    if (totalUsd > 5000) score += 30;

    return NextResponse.json({
      chainId,
      address,
      totalUsd,
      score,
      tokens: data.data.items,
    });
  } catch (err: any) {
    return NextResponse.json({
      error: "Request Failed",
      details: err.message,
    });
  }
  function getLeaague(score:number){
       if(score >= 80) return "Diamond";
       if(score >=60) return "Platinum";
       if(score >=40) return "Gold";
       if(score >=20) return "Silver";
       return "Bronze";

       
  }
}
