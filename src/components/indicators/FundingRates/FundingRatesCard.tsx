'use client';

import { useEffect, useReducer } from 'react';
import { fetchFundingRates, type FundingRate } from '@/src/lib/indicatorsApi';
import FundingRatesChart from './FundingRatesChart';

// Reducer for robust state management
type State = {
  fundingRates: FundingRate[];
  loading: boolean;
  error: string | null;
  selectedExchange: string;
  renderCount: number;
};

type Action =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: FundingRate[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SET_EXCHANGE'; payload: string };

const initialState: State = {
  fundingRates: [],
  loading: true,
  error: null,
  selectedExchange: 'all',
  renderCount: 0,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null, renderCount: state.renderCount + 1 };
    case 'FETCH_SUCCESS':
      console.log('[FundingRates] Reducer: FETCH_SUCCESS with', action.payload.length, 'rates');
      return {
        ...state,
        fundingRates: action.payload,
        loading: false,
        error: null,
        renderCount: state.renderCount + 1,
      };
    case 'FETCH_ERROR':
      console.log('[FundingRates] Reducer: FETCH_ERROR:', action.payload);
      return {
        ...state,
        fundingRates: [],
        loading: false,
        error: action.payload,
        renderCount: state.renderCount + 1,
      };
    case 'SET_EXCHANGE':
      return { ...state, selectedExchange: action.payload };
    default:
      return state;
  }
}

type Props = {
  initialData?: FundingRate[];
};

export default function FundingRatesCard({ initialData = [] }: Props) {
  const [state, dispatch] = useReducer(reducer, {
    ...initialState,
    fundingRates: initialData,
    loading: initialData.length === 0,
  });

  useEffect(() => {
    console.log('[FundingRates] useEffect triggered - initialData:', initialData.length, 'exchange:', state.selectedExchange);

    // If we have initial data and it's the first render, just use it
    if (initialData.length > 0 && state.fundingRates.length === 0) {
      console.log('[FundingRates] Using initial server data');
      dispatch({ type: 'FETCH_SUCCESS', payload: initialData });
      return;
    }

    // Otherwise fetch fresh data
    const loadData = async () => {
      try {
        dispatch({ type: 'FETCH_START' });
        console.log('[FundingRates] Fetching fresh data...');
        const data = await fetchFundingRates(
          state.selectedExchange === 'all' ? undefined : state.selectedExchange
        );
        console.log('[FundingRates] Received', data?.length, 'rates from API');
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      } catch (err) {
        console.error('[FundingRates] Fetch error:', err);
        dispatch({
          type: 'FETCH_ERROR',
          payload: err instanceof Error ? err.message : 'Failed to load funding rates',
        });
      }
    };

    // Only auto-refresh if we're changing exchanges or need to update
    if (initialData.length === 0 || state.selectedExchange !== 'all') {
      loadData();
    }

    const interval = setInterval(loadData, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, [state.selectedExchange, initialData]);

  const exchanges = ['all', 'drift', 'mango', 'zeta'];

  // Calculate average funding rate
  const avgRate =
    state.fundingRates.length > 0
      ? state.fundingRates.reduce((sum, fr) => sum + fr.rate, 0) / state.fundingRates.length
      : 0;

  const sentiment = avgRate > 0.002 ? 'Bullish' : avgRate < -0.001 ? 'Bearish' : 'Neutral';
  const sentimentClass =
    avgRate > 0.002 ? 'data-positive' : avgRate < -0.001 ? 'data-negative' : 'data-neutral';

  console.log(
    '[FundingRates] Rendering - loading:',
    state.loading,
    'rates:',
    state.fundingRates.length,
    'error:',
    state.error,
    'render#',
    state.renderCount
  );

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-semibold" style={{ color: 'var(--terminal-green)' }}>
            Funding Rates
          </h2>
          <p className="text-sm opacity-70">Solana Perpetual DEXs</p>
        </div>

        <select
          value={state.selectedExchange}
          onChange={(e) => dispatch({ type: 'SET_EXCHANGE', payload: e.target.value })}
          className="px-3 py-1 rounded border border-gray-700 bg-gray-900 text-sm"
          style={{ borderColor: 'var(--panel)' }}
        >
          {exchanges.map((ex) => (
            <option key={ex} value={ex}>
              {ex.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Visual DEBUG */}
      <div
        className="text-xs mb-2 px-2 py-1 rounded"
        style={{
          fontFamily: 'monospace',
          backgroundColor: 'rgba(255,0,0,0.1)',
          border: '1px solid rgba(255,0,0,0.3)',
          color: '#FF6B6B',
        }}
      >
        🔍 DEBUG: loading={String(state.loading)} error={String(!!state.error)} rates=
        {state.fundingRates.length} render#{state.renderCount}
      </div>

      {state.loading && (
        <div className="text-center py-8 opacity-70">Loading funding rates...</div>
      )}

      {state.error && (
        <div className="text-center py-8" style={{ color: 'var(--data-negative)' }}>
          {state.error}
        </div>
      )}

      {!state.loading && !state.error && state.fundingRates.length === 0 && (
        <div className="text-center py-8" style={{ color: '#FFD700' }}>
          ⚠️ No data: API returned successfully but funding rates array is empty
        </div>
      )}

      {!state.loading && !state.error && state.fundingRates.length > 0 && (
        <>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="kpi">
              <div className="kpi-label">Avg Rate</div>
              <div className={`kpi-value ${sentimentClass}`}>{(avgRate * 100).toFixed(4)}%</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Sentiment</div>
              <div className={`kpi-value ${sentimentClass}`}>{sentiment}</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Markets</div>
              <div className="kpi-value">{state.fundingRates.length}</div>
            </div>
          </div>

          <FundingRatesChart data={state.fundingRates} />

          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-3 opacity-70">Current Rates</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-2">Exchange</th>
                    <th className="text-left py-2">Symbol</th>
                    <th className="text-right py-2">Current Rate</th>
                    <th className="text-right py-2">Predicted</th>
                  </tr>
                </thead>
                <tbody>
                  {state.fundingRates.map((fr, idx) => (
                    <tr key={idx} className="border-b border-gray-900">
                      <td className="py-2">
                        <span className="uppercase font-semibold">{fr.exchange}</span>
                      </td>
                      <td className="py-2">{fr.symbol}</td>
                      <td
                        className={`text-right py-2 ${
                          fr.rate > 0 ? 'data-positive' : fr.rate < 0 ? 'data-negative' : ''
                        }`}
                      >
                        {(fr.rate * 100).toFixed(4)}%
                      </td>
                      <td className="text-right py-2 opacity-70">
                        {fr.predictedRate ? `${(fr.predictedRate * 100).toFixed(4)}%` : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
