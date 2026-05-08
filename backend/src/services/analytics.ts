import { CoinMarketData } from './coingecko';

export function calculateVolatility(prices: number[]): number {
  if (prices.length < 2) return 0;
  const mean = prices.reduce((sum, value) => sum + value, 0) / prices.length;
  const variance = prices.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / prices.length;
  return Math.sqrt(variance);
}

export function buildCorrelationMatrix(coins: CoinMarketData[]) {
  const ids = coins.map((coin) => coin.id);
  const matrix: Record<string, Record<string, number>> = {};
  const series = coins.map((coin) => coin.sparkline_in_7d?.price || []);
  const mean = series.map((values) => values.reduce((sum, n) => sum + n, 0) / Math.max(values.length, 1));
console.log(">>>>mean",mean);

  const covariance = (x: number[], y: number[]) => {
    if (!x.length || !y.length) return 0;
    const m = x.length;
    const avgX = x.reduce((sum, v) => sum + v, 0) / m;
    const avgY = y.reduce((sum, v) => sum + v, 0) / m;
    return x.reduce((sum, val, index) => sum + (val - avgX) * (y[index] - avgY), 0) / m;
  };

  const stddev = (values: number[]) => Math.sqrt(values.reduce((sum, v) => sum + Math.pow(v - (values.reduce((a, b) => a + b, 0) / Math.max(values.length, 1)), 2), 0) / Math.max(values.length, 1));

  ids.forEach((id, index) => {
    matrix[id] = {};
    ids.forEach((otherId, j) => {
      const x = series[index];
      const y = series[j];
      const cov = covariance(x, y);
      const denom = stddev(x) * stddev(y) || 1;
      matrix[id][otherId] = Number((cov / denom).toFixed(3));
    });
  });

  return matrix;
}
