import { useState, useRef, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, Maximize2, RotateCcw, Clock } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { createChart } from 'lightweight-charts@4.2.0';
import svgPaths from '../imports/svg-k63amx7z1f';

interface ChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  symbol: string;
  entryPrice: number;
  tp1?: number;
  stopLoss: number;
}

type TimeFrame = '1H' | '4H' | '1D' | '1W';

export function ChartModal({ isOpen, onClose, symbol, entryPrice, tp1, stopLoss }: ChartModalProps) {
  const { t } = useTranslation();
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<any>(null);
  const candleSeriesRef = useRef<any>(null);
  const [timeframe, setTimeframe] = useState<TimeFrame>('1H');
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [allData] = useState(() => generateCandleData(60, entryPrice));

  // Apply zoom to data
  const dataCount = Math.max(20, Math.floor(60 / zoom));
  const chartData = allData.slice(-dataCount);

  const handleZoomIn = () => setZoom(Math.min(zoom * 1.5, 4));
  const handleZoomOut = () => setZoom(Math.max(zoom / 1.5, 0.5));
  const handleReset = () => {
    setZoom(1);
    setTimeframe('1H');
  };
  const handleFullscreen = () => setIsFullscreen(!isFullscreen);

  const chartHeight = isFullscreen ? 700 : 500;

  // Create and update chart
  useEffect(() => {
    if (!isOpen || !chartContainerRef.current) return;

    // Get theme colors
    const styles = getComputedStyle(document.documentElement);
    const bgColor = styles.getPropertyValue('--bg-secondary').trim();
    const textColor = styles.getPropertyValue('--text-tertiary').trim();
    const gridColor = styles.getPropertyValue('--border-default').trim();

    // Create chart
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: chartHeight,
      layout: {
        background: { color: bgColor },
        textColor: textColor,
      },
      grid: {
        vertLines: { color: gridColor },
        horzLines: { color: gridColor },
      },
      crosshair: {
        mode: 1,
      },
      rightPriceScale: {
        borderColor: gridColor,
      },
      timeScale: {
        borderColor: gridColor,
        timeVisible: true,
        secondsVisible: false,
      },
    });

    chartRef.current = chart;

    // Create candlestick series
    const candleSeries = chart.addCandlestickSeries({
      upColor: '#22c55e',
      downColor: '#ef4444',
      borderUpColor: '#22c55e',
      borderDownColor: '#ef4444',
      wickUpColor: '#22c55e',
      wickDownColor: '#ef4444',
    });

    candleSeriesRef.current = candleSeries;

    // Set data
    candleSeries.setData(chartData);

    // Add price lines
    candleSeries.createPriceLine({
      price: entryPrice,
      color: '#366bea',
      lineWidth: 2,
      lineStyle: 2, // Dashed
      axisLabelVisible: true,
      title: 'Entry',
    });

    if (tp1) {
      candleSeries.createPriceLine({
        price: tp1,
        color: '#22c55e',
        lineWidth: 2,
        lineStyle: 2, // Dashed
        axisLabelVisible: true,
        title: 'TP1',
      });
    }

    candleSeries.createPriceLine({
      price: stopLoss,
      color: '#ef4444',
      lineWidth: 2,
      lineStyle: 2, // Dashed
      axisLabelVisible: true,
      title: 'SL',
    });

    // Fit content
    chart.timeScale().fitContent();

    // Add watermark
    addWatermark(chartContainerRef.current);

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }
    };
  }, [isOpen, chartData, entryPrice, tp1, stopLoss, chartHeight]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--bg-overlay)] backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className={`bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl w-full overflow-hidden shadow-2xl transition-all duration-200 ${
          isFullscreen ? 'max-w-[95vw] h-[95vh]' : 'max-w-6xl max-h-[90vh]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 lg:p-6 border-b border-[var(--border-divider)]">
          <div className="flex items-center gap-4">
            <div>
              <h3 className="text-[var(--text-primary)] transition-colors duration-200">
                {symbol}
              </h3>
              <p className="text-[var(--text-secondary)] text-sm transition-colors duration-200">
                {t.dashboard.signalDetail.chartModal.title}
              </p>
            </div>

            {/* Timeframe Selector */}
            <div className="hidden sm:flex items-center gap-1 bg-[var(--bg-tertiary)] rounded-lg p-1 transition-colors duration-200">
              {(['1H', '4H', '1D', '1W'] as TimeFrame[]).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded text-sm transition-all duration-200 ${
                    timeframe === tf
                      ? 'bg-[var(--primary-default)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Chart Controls */}
            <div className="flex items-center gap-1 bg-[var(--bg-tertiary)] rounded-lg p-1 transition-colors duration-200">
              <button
                onClick={handleZoomIn}
                className="p-2 rounded hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all duration-200"
                title="Zoom In"
              >
                <ZoomIn size={18} />
              </button>
              <button
                onClick={handleZoomOut}
                className="p-2 rounded hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all duration-200"
                title="Zoom Out"
              >
                <ZoomOut size={18} />
              </button>
              <button
                onClick={handleReset}
                className="p-2 rounded hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all duration-200"
                title="Reset"
              >
                <RotateCcw size={18} />
              </button>
              <button
                onClick={handleFullscreen}
                className="p-2 rounded hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all duration-200"
                title="Fullscreen"
              >
                <Maximize2 size={18} />
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all duration-200"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Chart */}
        <div className="p-4 lg:p-6 overflow-auto">
          <div className="bg-[var(--bg-secondary)] rounded-lg p-4 transition-colors duration-200">
            <div ref={chartContainerRef} />

            {/* Chart Info Footer */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-[#22c55e]"></div>
                  <span className="text-[var(--text-secondary)]">Bullish</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-[#ef4444]"></div>
                  <span className="text-[var(--text-secondary)]">Bearish</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-tertiary)]">
                <Clock size={14} />
                <span>{timeframe} • {chartData.length} candles • Zoom: {zoom.toFixed(1)}x</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Generate realistic candlestick data
function generateCandleData(count: number, basePrice: number) {
  const data: any[] = [];
  const now = Date.now();
  
  let currentPrice = basePrice * 0.995;

  for (let i = 0; i < count; i++) {
    const timestamp = Math.floor((now - (count - i) * 60 * 60 * 1000) / 1000);
    const volatility = basePrice * 0.003;
    
    const open = currentPrice;
    const priceChange = (Math.random() - 0.45) * volatility * 2;
    const close = open + priceChange;
    
    const wickHigh = Math.random() * volatility * 0.8;
    const wickLow = Math.random() * volatility * 0.8;
    
    const high = Math.max(open, close) + wickHigh;
    const low = Math.min(open, close) - wickLow;
    
    data.push({
      time: timestamp,
      open: open,
      high: high,
      low: low,
      close: close,
    });
    
    currentPrice = close;
  }

  return data;
}

// Add watermark to chart
function addWatermark(container: HTMLElement) {
  const watermark = document.createElement('div');
  watermark.style.position = 'absolute';
  watermark.style.top = '20px';
  watermark.style.left = '20px';
  watermark.style.opacity = '0.15';
  watermark.style.pointerEvents = 'none';
  watermark.style.zIndex = '1000';
  watermark.style.display = 'flex';
  watermark.style.alignItems = 'center';
  watermark.style.gap = '8px';

  // Create SVG logo
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '60');
  svg.setAttribute('height', '32');
  svg.setAttribute('viewBox', '0 0 39 22');
  svg.setAttribute('fill', 'none');

  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('clip-path', 'url(#clip0_watermark)');

  const path1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path1.setAttribute('d', svgPaths.p3e70eb80);
  path1.setAttribute('fill', '#2262FF');

  const path2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path2.setAttribute('d', svgPaths.p3abb0900);
  path2.setAttribute('fill', '#2262FF');

  g.appendChild(path1);
  g.appendChild(path2);

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const clipPath = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
  clipPath.setAttribute('id', 'clip0_watermark');
  const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  rect.setAttribute('fill', 'white');
  rect.setAttribute('height', '21.1714');
  rect.setAttribute('width', '39');
  clipPath.appendChild(rect);
  defs.appendChild(clipPath);

  svg.appendChild(g);
  svg.appendChild(defs);

  // Create text
  const text = document.createElement('span');
  text.textContent = 'Capirow';
  text.style.fontSize = '24px';
  text.style.fontWeight = 'bold';
  text.style.color = '#2262FF';
  text.style.fontFamily = 'sans-serif';

  watermark.appendChild(svg);
  watermark.appendChild(text);

  // Position relative to chart
  container.style.position = 'relative';
  container.appendChild(watermark);
}
