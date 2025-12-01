import talib
import numpy as np
import requests
import sys
import json

def analyze_token(address):
    try:
        # 1. Fetch OHLCV Data from Birdeye (Public API - no key needed for basic)
        url = f"https://public-api.birdeye.so/defi/ohlcv?address={address}&type=15m&limit=100"
        response = requests.get(url).json()
        
        if 'data' not in response or 'items' not in response['data']:
            return {"error": "No data available"}
        
        items = response['data']['items']
        if len(items) < 14:  # Need at least 14 for RSI
            return {"error": "Insufficient data"}
        
        # Convert to Numpy Arrays for TA-Lib
        closes = np.array([float(item['c']) for item in items])
        volumes = np.array([float(item['v']) for item in items])
        
        # 2. CALCULATE INDICATORS
        
        # A. RSI (Relative Strength Index)
        # Logic: If RSI < 30, it's Oversold (Buy Dip). If > 70, Overbought.
        rsi = talib.RSI(closes, timeperiod=14)
        current_rsi = rsi[-1] if not np.isnan(rsi[-1]) else None
        
        # B. MACD (Trend Following)
        # Logic: If MACD Line crosses above Signal Line, Momentum is shifting UP.
        macd, macdsignal, macdhist = talib.MACD(closes, fastperiod=12, slowperiod=26, signalperiod=9)
        is_bullish_cross = (macd[-1] > macdsignal[-1] and macd[-2] <= macdsignal[-2]) if not np.isnan(macd[-1]) and not np.isnan(macdsignal[-1]) else False
        
        # C. Bollinger Band Squeeze
        # Logic: When bands tighten, a massive move is coming.
        upper, middle, lower = talib.BBANDS(closes, timeperiod=20)
        bandwidth = (upper[-1] - lower[-1]) / middle[-1] if not np.isnan(upper[-1]) and not np.isnan(middle[-1]) else 1
        is_squeeze = bandwidth < 0.10 # Very tight
        
        return {
            "rsi": current_rsi,
            "bullish_cross": is_bullish_cross,
            "squeeze": is_squeeze,
            "error": None
        }
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No address provided"}))
        sys.exit(1)
    
    address = sys.argv[1]
    result = analyze_token(address)
    print(json.dumps(result))