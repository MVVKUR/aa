import { useEffect, useRef } from 'react';

interface QRCodeProps {
  value: string;
  size?: number;
  level?: 'L' | 'M' | 'Q' | 'H';
  className?: string;
}

// Simple QR Code generator using canvas
export function QRCode({ value, size = 128, level = 'M', className = '' }: QRCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = size;
    canvas.height = size;

    // Clear canvas
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // Simple QR-like pattern for demo purposes
    // In a real implementation, you would use a proper QR code library
    const moduleSize = size / 25;
    const data = generateQRPattern(value);

    ctx.fillStyle = '#000000';
    for (let row = 0; row < 25; row++) {
      for (let col = 0; col < 25; col++) {
        if (data[row][col]) {
          ctx.fillRect(col * moduleSize, row * moduleSize, moduleSize, moduleSize);
        }
      }
    }

    // Add finder patterns (corner squares)
    drawFinderPattern(ctx, 0, 0, moduleSize);
    drawFinderPattern(ctx, 18 * moduleSize, 0, moduleSize);
    drawFinderPattern(ctx, 0, 18 * moduleSize, moduleSize);

  }, [value, size, level]);

  return (
    <canvas 
      ref={canvasRef} 
      className={`border border-gray-200 ${className}`}
      style={{ imageRendering: 'pixelated' }}
    />
  );
}

// Generate a simple pattern based on the input value
function generateQRPattern(value: string): boolean[][] {
  const size = 25;
  const pattern: boolean[][] = Array(size).fill(null).map(() => Array(size).fill(false));
  
  // Simple hash-based pattern generation
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = ((hash << 5) - hash + value.charCodeAt(i)) & 0xffffffff;
  }
  
  // Fill pattern based on hash
  for (let row = 3; row < size - 3; row++) {
    for (let col = 3; col < size - 3; col++) {
      // Skip finder patterns and timing patterns
      if ((row < 9 && col < 9) || 
          (row < 9 && col > size - 10) || 
          (row > size - 10 && col < 9)) {
        continue;
      }
      
      const position = row * size + col;
      pattern[row][col] = ((hash + position) % 3) === 0;
    }
  }
  
  return pattern;
}

// Draw QR finder pattern
function drawFinderPattern(ctx: CanvasRenderingContext2D, x: number, y: number, moduleSize: number) {
  // Outer black square (7x7)
  ctx.fillStyle = '#000000';
  ctx.fillRect(x, y, 7 * moduleSize, 7 * moduleSize);
  
  // Inner white square (5x5)
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x + moduleSize, y + moduleSize, 5 * moduleSize, 5 * moduleSize);
  
  // Center black square (3x3)
  ctx.fillStyle = '#000000';
  ctx.fillRect(x + 2 * moduleSize, y + 2 * moduleSize, 3 * moduleSize, 3 * moduleSize);
}

// QR Code Scanner Component (mock implementation)
interface QRScannerProps {
  onScan: (result: string) => void;
  onError?: (error: string) => void;
  className?: string;
}

export function QRScanner({ onScan, onError, className = '' }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { 
            facingMode: 'environment',
            width: { ideal: 640 },
            height: { ideal: 480 }
          } 
        });
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        onError?.('Failed to access camera');
      }
    };

    startCamera();

    // Mock QR detection every 2 seconds
    const interval = setInterval(() => {
      // In a real implementation, you would analyze the video frame
      // For demo purposes, we'll simulate finding a QR code
      const mockQRCodes = [
        'BK-2024-001234',
        'A-123',
        'C-456',
        'P-789'
      ];
      
      const randomCode = mockQRCodes[Math.floor(Math.random() * mockQRCodes.length)];
      onScan(randomCode);
    }, 5000);

    return () => {
      clearInterval(interval);
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [onScan, onError]);

  return (
    <div className={`relative ${className}`}>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-64 bg-black rounded-lg object-cover"
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ display: 'none' }}
      />
      
      {/* Scanning overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-48 h-48 border-2 border-blue-500 rounded-lg relative">
          <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-blue-500"></div>
          <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-blue-500"></div>
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-blue-500"></div>
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-blue-500"></div>
          
          {/* Scanning line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 animate-pulse"></div>
        </div>
      </div>
      
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/75 text-white px-4 py-2 rounded-lg text-sm">
        Position QR code within the frame
      </div>
    </div>
  );
}
