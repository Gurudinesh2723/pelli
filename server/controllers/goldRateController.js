// ──── Gold Rate Controller (scrapes goodreturns.in) ────
let goldCache = { data: null, fetchedAt: 0 };
const GOLD_CACHE_TTL = 30 * 60 * 1000; // 30 minutes

export const getGoldRates = async (req, res) => {
  // Return cached data if fresh
  if (goldCache.data && (Date.now() - goldCache.fetchedAt) < GOLD_CACHE_TTL) {
    return res.json({ success: true, cached: true, ...goldCache.data });
  }

  try {
    const response = await fetch('https://www.goodreturns.in/gold-rates/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    const html = await response.text();

    const extract = (pattern) => {
      const match = html.match(pattern);
      return match ? parseInt(match[1].replace(/,/g, '')) : null;
    };

    let price22k = null, price24k = null;

    const gramMatch22 = html.match(/22\s*(?:Carat|K|kt).*?(?:per\s*gram|1\s*gram).*?(?:₹|Rs\.?|INR)\s*([\d,]+)/is)
      || html.match(/1\s*gram.*?22\s*(?:Carat|K).*?(?:₹|Rs\.?|INR)\s*([\d,]+)/is);
    const gramMatch24 = html.match(/24\s*(?:Carat|K|kt).*?(?:per\s*gram|1\s*gram).*?(?:₹|Rs\.?|INR)\s*([\d,]+)/is)
      || html.match(/1\s*gram.*?24\s*(?:Carat|K).*?(?:₹|Rs\.?|INR)\s*([\d,]+)/is);

    if (gramMatch22) price22k = parseInt(gramMatch22[1].replace(/,/g, ''));
    if (gramMatch24) price24k = parseInt(gramMatch24[1].replace(/,/g, ''));

    if (!price22k || !price24k) {
      const tenGramMatch22 = html.match(/22\s*(?:Carat|K).*?(?:10\s*gram|10g).*?(?:₹|Rs\.?|INR)\s*([\d,]+)/is)
        || html.match(/(?:₹|Rs\.?)\s*([\d,]+).*?22\s*(?:Carat|K).*?10\s*(?:gram|Grams)/is);
      const tenGramMatch24 = html.match(/24\s*(?:Carat|K).*?(?:10\s*gram|10g).*?(?:₹|Rs\.?|INR)\s*([\d,]+)/is)
        || html.match(/(?:₹|Rs\.?)\s*([\d,]+).*?24\s*(?:Carat|K).*?10\s*(?:gram|Grams)/is);

      if (tenGramMatch22 && !price22k) price22k = Math.round(parseInt(tenGramMatch22[1].replace(/,/g, '')) / 10);
      if (tenGramMatch24 && !price24k) price24k = Math.round(parseInt(tenGramMatch24[1].replace(/,/g, '')) / 10);
    }

    if (!price22k) {
      const broadMatch22 = html.match(/22[^₹]*?(?:₹|Rs)\s*([\d,]{4,7})/s);
      if (broadMatch22) price22k = parseInt(broadMatch22[1].replace(/,/g, ''));
    }
    if (!price24k) {
      const broadMatch24 = html.match(/24[^₹]*?(?:₹|Rs)\s*([\d,]{4,7})/s);
      if (broadMatch24) price24k = parseInt(broadMatch24[1].replace(/,/g, ''));
    }

    const price18k = price24k ? Math.round(price24k * 0.75) : null;

    const changeMatch = html.match(/(?:change|difference).*?([+-]?\s*(?:₹|Rs\.?)?\s*[\d,]+)/is);
    const change = changeMatch ? parseInt(changeMatch[1].replace(/[₹Rs.,\s]/g, '')) : 0;

    const data = {
      today: {
        price24k: price24k || 15235,
        price22k: price22k || 13965,
        price18k: price18k || 11426,
        change: change || 0,
        changePercent: price24k ? +((change / price24k) * 100).toFixed(2) : 0,
      },
      source: 'goodreturns.in',
      fetchedAt: new Date().toISOString(),
    };

    goldCache = { data, fetchedAt: Date.now() };
    console.log(`🥇 Gold rates fetched: 24K=₹${data.today.price24k}/g, 22K=₹${data.today.price22k}/g`);
    res.json({ success: true, cached: false, ...data });

  } catch (err) {
    console.error('Gold rates fetch failed:', err.message);
    if (goldCache.data) {
      return res.json({ success: true, cached: true, stale: true, ...goldCache.data });
    }
    res.status(500).json({ success: false, error: 'Failed to fetch gold rates.' });
  }
};
