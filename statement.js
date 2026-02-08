export function statement(invoice, plays) {
    const calculatedData = {
        totalAmount: totalAmount(invoice.performances, plays),
        totalVolumeCredits: totalVolumeCredits(invoice.performances, plays)
    };
    const statementData = {
        customer: invoice.customer,
        plays: plays,
        performances: invoice.performances,
        totalAmount: calculatedData.totalAmount,
        totalVolumeCredits: calculatedData.totalVolumeCredits
    };
    return renderPlainText(statementData);
}

export function statementHtml(invoice, plays) {
    const statementData = {
        customer: invoice.customer,
        plays: plays,
        performances: invoice.performances,
        totalAmount: totalAmount(invoice.performances, plays),
        totalVolumeCredits: totalVolumeCredits(invoice.performances, plays)
    };
    return renderHtmlText(statementData);
}

function renderPlainText(data) {
    let result = `Statement for ${data.customer}\n`;
    for (let aPerformance of data.performances) {
        result += ` ${playFor(aPerformance, data.plays).name}: ${usd(amountFor(aPerformance, data.plays))} (${aPerformance.audience} seats)\n`;
    }

    result += `Amount owed is ${usd(data.totalAmount)}\n`;
    result += `You earned ${data.totalVolumeCredits} credits\n`;
    return result
}

function renderHtmlText(data) {
    let result = `<h1>Statement for ${data.customer}</h1>\n`;
    result += "<table>\n";
    result += "<tr><th>play</th><th>seats</th><th>cost</th></tr>\n";
    for (let aPerformance of data.performances) {
        result += ` <tr><td>${playFor(aPerformance, data.plays).name}</td><td>${usd(amountFor(aPerformance, data.plays))}</td><td>(${aPerformance.audience} seats)</td></tr>\n`;
    }
    result += "</table>\n";

    result += `<p>Amount owed is <em>${usd(data.totalAmount)}</em></p>\n`;
    result += `<p>You earned <em>${data.totalVolumeCredits}</em> credits</p>\n`;
    return result
}

function amountFor(aPerformance, plays) {
    let result = 0;
    switch (playFor(aPerformance, plays).type) {
        case "tragedy":
            result = 40000;
            if (aPerformance.audience > 30) {
                result += 1000 * (aPerformance.audience - 30);
            }
            break;
        case "comedy":
            result = 30000;
            if (aPerformance.audience > 20) {
                result += 10000 + 500 * (aPerformance.audience - 20);
            }
            result += 300 * aPerformance.audience;
            break;
        default:
            throw new Error(`unknown type: ${play.type}`);
    }
    return result;
}

function playFor(aPerformance, plays) {
    return plays[aPerformance.playID];
} 

function volumeCreditsFor(aPerformance, plays) {
    let result = 0;
    result += Math.max(aPerformance.audience - 30, 0);
    if ("comedy" === playFor(aPerformance, plays).type) result += Math.floor(aPerformance.audience / 5);
    return result;
}

function usd(aNumber) {
    const result = new Intl.NumberFormat(
        "en-US",
        {
            style: "currency", currency: "USD", minimumFractionDigits: 2
        }
    ).format(aNumber/100);
    return result;
}

function totalVolumeCredits(performances, plays) {
    let result = 0;
    for (let aPerformance of performances) {
        result += volumeCreditsFor(aPerformance, plays);
    }
    return result;
}

function totalAmount(performances, plays) {
    let result = 0;
    for (let perf of performances) {
        result += amountFor(perf, plays);
    }
    return result;
}
