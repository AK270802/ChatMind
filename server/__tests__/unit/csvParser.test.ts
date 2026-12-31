import { detectBrokerFormat, generateCSVTemplate, parseCSVTrades, validateCSVStructure } from '../../services/csvParser';

const HEADER = 'Symbol,Type,Quantity,Price,Date';

beforeAll(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe('parseCSVTrades', () => {
  it('parses an open long trade', () => {
    const [trade] = parseCSVTrades(`${HEADER}\ninfy,Buy,10,150.5,2024-01-02`, 'u1', 'Generic');
    expect(trade).toMatchObject({ userId: 'u1', symbol: 'INFY', type: 'long', quantity: 10, entryPrice: '150.5', status: 'open' });
  });

  it('marks a trade with an exit price as closed', () => {
    const csv = 'Symbol,Type,Quantity,Entry Price,Entry Date,Exit Price,PnL\nTCS,Sell,5,200,2024-01-02,190,50';
    const [trade] = parseCSVTrades(csv, 'u1', 'Generic');
    expect(trade).toMatchObject({ type: 'short', exitPrice: '190', pnl: '50', status: 'closed' });
  });

  it('keeps commas inside quoted values', () => {
    const [trade] = parseCSVTrades(`${HEADER},Notes\nINFY,Buy,1,10,2024-01-02,"late, but valid"`, 'u1', 'Generic');
    expect(trade.notes).toBe('late, but valid');
  });

  it('skips invalid rows and keeps valid ones', () => {
    const trades = parseCSVTrades(`${HEADER}\nBAD,Buy,0,10,2024-01-02\nOK,Buy,1,10,2024-01-02`, 'u1', 'Generic');
    expect(trades.map(t => t.symbol)).toEqual(['OK']);
  });

  it('rejects a file without the required columns', () => {
    expect(() => parseCSVTrades('Symbol,Quantity\nINFY,1', 'u1', 'Generic')).toThrow('Missing required columns');
  });

  it('rejects a header with no rows', () => {
    expect(() => parseCSVTrades(HEADER, 'u1')).toThrow('at least one data row');
  });

  it('reads its own template', () => {
    expect(parseCSVTrades(generateCSVTemplate(), 'u1', 'Generic')).toHaveLength(3);
  });
});

describe('format checks', () => {
  it('detects Zerodha headers', () => {
    expect(detectBrokerFormat(['tradingsymbol', 'transaction type', 'quantity', 'average price', 'order execution time']).name).toBe('Zerodha');
  });

  it('reports a column count mismatch', () => {
    expect(validateCSVStructure(`${HEADER}\nINFY,Buy,1`).errors).toContain('Row 2: Column count mismatch');
  });
});
