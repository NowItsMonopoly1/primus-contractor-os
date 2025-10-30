'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type SolPriceData = {
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  lastUpdated: string;
  error?: string;
};

export default function LiveSolPrice() {
  const [priceData, setPriceData] = useState<SolPriceData>({
    price: 185.20,
    change24h: 2.1,
    marketCap: 87000000000,
    volume24h: 3200000000,
    lastUpdated: new Date().toISOString(),
  });
  const [loading, setLoading] = useState(true);
  const [prevPrice, setPrevPrice] = useState<number | null>(null);
  const [priceDirection, setPriceDirection] = useState<'up' | 'down' | 'neutral'>('neutral');

  useEffect(() => {
    console.log('[LiveSolPrice] Component mounted, fetching initial price...');

    const fetchPrice = async () => {
      try {
        console.log('[LiveSolPrice] Fetching from /api/indicators/sol-price');
        const response = await fetch('/api/indicators/sol-price', {
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error(`API returned ${response.status}`);
        }

        const data: SolPriceData = await response.json();
        console.log('[LiveSolPrice] Received price data:', data);

        // Detect price change direction
        if (prevPrice !== null) {
          if (data.price > prevPrice) {
            setPriceDirection('up');
          } else if (data.price < prevPrice) {
            setPriceDirection('down');
          }
        }

        setPrevPrice(data.price);
        setPriceData(data);
        setLoading(false);
      } catch (error) {
        console.error('[LiveSolPrice] Error fetching price:', error);
        setLoading(false);
      }
    };

    // Initial fetch
    fetchPrice();

    // Poll every 60 seconds for updates
    const interval = setInterval(fetchPrice, 60000);

    return () => clearInterval(interval);
  }, [prevPrice]);

  const formatPrice = (price: number) => {
    return price.toFixed(2);
  };

  const formatMarketCap = (cap: number) => {
    return `$${(cap / 1000000000).toFixed(2)}B`;
  };

  const formatVolume = (vol: number) => {
    return `$${(vol / 1000000).toFixed(0)}M`;
  };

  const isPositive = priceData.change24h > 0;
  const changeColor = isPositive ? '#14F195' : '#FF4D4F';
  const changeSymbol = isPositive ? '▲' : '▼';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '24px',
        marginBottom: '24px',
      }}
    >
      {/* Main Price Card */}
      <motion.div
        style={{
          background: 'rgba(0,0,0,0.3)',
          padding: '12px 24px',
          borderRadius: 'var(--radius)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.1)',
          minWidth: '200px',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px', textAlign: 'center' }}>
          Live SOL Price
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={priceData.price}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{
              fontSize: '32px',
              fontWeight: 700,
              fontFamily: 'Rajdhani, sans-serif',
              textAlign: 'center',
            }}
          >
            ${formatPrice(priceData.price)}
            <motion.span
              style={{
                fontSize: '18px',
                marginLeft: '12px',
                color: changeColor,
              }}
              animate={{
                scale: priceDirection !== 'neutral' ? [1, 1.2, 1] : 1,
              }}
              transition={{ duration: 0.5 }}
            >
              {changeSymbol} {Math.abs(priceData.change24h).toFixed(2)}%
            </motion.span>
          </motion.div>
        </AnimatePresence>

        {priceData.error && (
          <div
            style={{
              fontSize: '10px',
              opacity: 0.6,
              marginTop: '4px',
              textAlign: 'center',
              color: '#FFD700',
            }}
          >
            ⚠️ Using fallback data
          </div>
        )}
      </motion.div>

      {/* Market Stats */}
      <div
        style={{
          display: 'flex',
          gap: '16px',
          fontSize: '14px',
        }}
      >
        <div
          style={{
            background: 'rgba(0,0,0,0.2)',
            padding: '8px 16px',
            borderRadius: 'var(--radius)',
          }}
        >
          <div style={{ opacity: 0.7, fontSize: '12px' }}>Market Cap</div>
          <div style={{ fontWeight: 600 }}>{formatMarketCap(priceData.marketCap)}</div>
        </div>

        <div
          style={{
            background: 'rgba(0,0,0,0.2)',
            padding: '8px 16px',
            borderRadius: 'var(--radius)',
          }}
        >
          <div style={{ opacity: 0.7, fontSize: '12px' }}>24h Volume</div>
          <div style={{ fontWeight: 600 }}>{formatVolume(priceData.volume24h)}</div>
        </div>
      </div>

      {/* Live Indicator */}
      <motion.div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '12px',
          opacity: 0.8,
        }}
        animate={{
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#14F195',
            boxShadow: '0 0 10px #14F195',
          }}
        />
        <span>LIVE</span>
      </motion.div>
    </div>
  );
}
