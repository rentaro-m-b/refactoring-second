export function statement(invocie, plays) {
    let totalAmount = 0;
    let volumeCredits = 0;
    let result = `Statement for ${invocie.customer}\n`;
    const format = new Intl.NumberFormat(
        "en-US",
        {
            style: "currency", currency: "USD", minimumFractionDigits: 2
        }
    ).format;

    for (let perf of invocie.performances) {
        const play = plays[perf.playID];

        // ボリューム特典のポイント加算
        volumeCredits += Math.max(perf.audience - 30, 0);
        // 喜劇の時は10人につき、さらにポイント加算
        if ("comedy" === play.type) volumeCredits += Math.floor(perf.audience / 5);
        // 注文の内訳を出力
        let thisAmount = amountFor(perf, play);
        result += ` ${play.name}: ${format(thisAmount/100)} (${perf.audience} seats)\n`;
        totalAmount += thisAmount;
    }

    result += `Amount owed is ${format(totalAmount/100)}\n`;
    result += `You earned ${volumeCredits} credits\n`;
    return result
}

function amountFor(aPerformance, play) {
    let thisAmount = 0;
    switch (play.type) {
            case "tragedy":
                thisAmount = 40000;
                if (aPerformance.audience > 30) {
                    thisAmount += 1000 * (aPerformance.audience - 30);
                }
                break;
            case "comedy":
                thisAmount = 30000;
                if (aPerformance.audience > 20) {
                    thisAmount += 10000 + 500 * (aPerformance.audience - 20);
                }
                thisAmount += 300 * aPerformance.audience;
                break;
            default:
                throw new Error(`unknown type: ${play.type}`);
        }
    return thisAmount;
}
