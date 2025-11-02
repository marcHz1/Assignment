const { PrismaClient } = require("@prisma/client");
const { getAmbitoQuote, getDolarHoyQuote, getCronistaQuote } = require("../helper/scrapers");

const prisma = new PrismaClient();


exports.getQuotes = async (req, res) => {
  try {
    const [ambito, dolarhoy, cronista] = await Promise.all([
      getAmbitoQuote(),
      getDolarHoyQuote(),
      getCronistaQuote()
    ]);

    const quotes = [ambito, dolarhoy, cronista].filter(q => q.buy_price && q.sell_price);

    res.json(quotes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getAverage = async (req, res) => {
  try {
    const quotes = await fetchAllQuotes();
    const n = quotes.length;

    const average_buy_price = quotes.reduce((sum, q) => sum + q.buy_price, 0) / n;
    const average_sell_price = quotes.reduce((sum, q) => sum + q.sell_price, 0) / n;

    res.json({ average_buy_price, average_sell_price });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getSlippage = async (req, res) => {
  try {
    const quotes = await fetchAllQuotes();
    const n = quotes.length;

    const avg_buy = quotes.reduce((sum, q) => sum + q.buy_price, 0) / n;
    const avg_sell = quotes.reduce((sum, q) => sum + q.sell_price, 0) / n;

    const slippage = quotes.map(q => ({
      source: q.source,
      buy_price_slippage: ((q.buy_price - avg_buy) / avg_buy).toFixed(4),
      sell_price_slippage: ((q.sell_price - avg_sell) / avg_sell).toFixed(4)
    }));

    res.json(slippage);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

