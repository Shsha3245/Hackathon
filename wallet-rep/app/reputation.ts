export function calculateReputation(data:any){
    let score =0;

    //cüzdan yaşı skor
    const ageMonths =data.walletAgeMonths;
    let ageScore = 0;
    if(ageMonths <3 )ageScore=10;
    else if(ageMonths<12)ageScore=20;
    else if(ageMonths<36)ageScore=30;
    else ageScore=40;

    //işlem skoru
    const tx = data.txCount;
    let txScore=0;
    if(tx<20)txScore=10;
    else if(tx<100)txScore=20;
    else if(tx<500)txScore=30;
    else txScore=40;

    //gas score 
    const gas = data.TotalGasSpent;
    let gasScore=0;
    if (gas<0.1)gasScore=5;
    else if(gas <1)gasScore=10;
    else if (gas<5)gasScore=15;
    else gasScore=20;

    //token çeşitliliği
    const diversity = data.tokenCount;
    let divScore=0;
    if(diversity<3)divScore=5;
    else if (diversity<10)divScore=10;
    else if (diversity<30)divScore=15;
    else divScore=20;

    //NFT score 

    const nftScore =data.nftCount >0 ? 10 :0;

    //DeFi score
    const defiScore = data.deFiInteractions >5 ? 10 :5;
    //stable coin ratio
    const stableRadio = data.stableCoinRatio;// 0/1
    const stableScore= stableRadio >0.5 ? 5:10;

    //final score
    score=
    ageScore * 0.25 +
    txScore *0.25 +
    gasScore *0.15+
    nftScore *0.10+
    defiScore*0.10+
    stableScore *0.05;

    return Math.round(score);

}