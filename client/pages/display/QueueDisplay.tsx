import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Clock,
  Users,
  Volume2,
  Wifi,
  VolumeX,
  Settings,
  Activity,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";

export default function QueueDisplay() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [announcedQueue, setAnnouncedQueue] = useState<string>('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [lastAnnouncementTime, setLastAnnouncementTime] = useState<Date | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'online' | 'offline' | 'connecting'>('online');
  const [showSettings, setShowSettings] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  const { queue } = useQueue();

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Initialize audio context
  useEffect(() => {
    if (soundEnabled && !audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }, [soundEnabled]);

  // Simulate connection status
  useEffect(() => {
    const interval = setInterval(() => {
      const random = Math.random();
      if (random < 0.1) {
        setConnectionStatus('connecting');
        setTimeout(() => setConnectionStatus('online'), 2000);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Play announcement sound
  const playAnnouncementSound = () => {
    if (!soundEnabled || !audioContextRef.current) return;

    // Create a simple beep sound
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0, audioContextRef.current.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, audioContextRef.current.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + 0.5);

    oscillator.start(audioContextRef.current.currentTime);
    oscillator.stop(audioContextRef.current.currentTime + 0.5);
  };

  // Enhanced announcement system
  useEffect(() => {
    const calledQueue = queue.find(q => q.status === 'called');
    if (calledQueue && calledQueue.queueNumber !== announcedQueue) {
      setAnnouncedQueue(calledQueue.queueNumber);
      setLastAnnouncementTime(new Date());

      // Play sound notification
      if (soundEnabled) {
        playAnnouncementSound();

        // Text-to-speech announcement (if supported)
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(
            `Antrian nomor ${calledQueue.queueNumber}, silakan menuju ke counter yang ditunjuk`
          );
          utterance.lang = 'id-ID';
          utterance.rate = 0.8;
          speechSynthesis.speak(utterance);
        }
      }

      // Clear announcement after 10 seconds
      setTimeout(() => setAnnouncedQueue(''), 10000);
    }
  }, [queue, announcedQueue, soundEnabled]);

  const currentlyServing = queue.filter(q => q.status === 'serving').slice(0, 6);
  const waitingQueue = queue.filter(q => q.status === 'waiting').slice(0, 8);
  const recentlyCalled = queue.filter(q => q.status === 'called').slice(0, 3);

  const getServiceIcon = (category: string) => {
    switch (category) {
      case 'teller': return '💰';
      case 'customer_service': return '👤';
      case 'priority_banking': return '⭐';
      case 'corporate_banking': return '🏢';
      default: return '📄';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-700 text-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <Building2 className="h-12 w-12 text-white" />
          <div>
            <h1 className="text-3xl font-bold">BANK KCU Sudirman</h1>
            <p className="text-blue-200">Digital Queue Management System</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* Status Indicators */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {connectionStatus === 'online' && <Wifi className="h-4 w-4 text-green-400" />}
              {connectionStatus === 'connecting' && <Activity className="h-4 w-4 text-yellow-400 animate-pulse" />}
              {connectionStatus === 'offline' && <AlertTriangle className="h-4 w-4 text-red-400" />}
              <span className={`text-sm ${
                connectionStatus === 'online' ? 'text-green-400' :
                connectionStatus === 'connecting' ? 'text-yellow-400' : 'text-red-400'
              }`}>
                {connectionStatus === 'online' ? 'Online' :
                 connectionStatus === 'connecting' ? 'Connecting...' : 'Offline'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="text-white hover:bg-white/10"
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSettings(!showSettings)}
                className="text-white hover:bg-white/10"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="text-right">
            <div className="text-3xl font-bold">
              {currentTime.toLocaleTimeString('id-ID')}
            </div>
            <div className="text-blue-200">
              {currentTime.toLocaleDateString('id-ID', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </div>
            {lastAnnouncementTime && (
              <div className="text-xs text-blue-300 mt-1">
                Last announcement: {lastAnnouncementTime.toLocaleTimeString()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Current Announcement */}
      {announcedQueue && (
        <Card className="mb-6 bg-gradient-to-r from-red-500 to-red-600 border-red-400 animate-pulse shadow-2xl">
          <CardContent className="p-8 text-center text-white">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Volume2 className="h-10 w-10 animate-bounce" />
              <CheckCircle className="h-8 w-8 text-green-300" />
            </div>
            <div className="text-3xl font-bold mb-3 tracking-wide">PANGGILAN ANTRIAN</div>
            <div className="text-6xl font-bold mb-4 tracking-wider bg-white/20 rounded-lg py-4 px-8 inline-block">
              {announcedQueue}
            </div>
            <div className="text-xl mb-2">Silakan menuju ke counter yang ditunjuk</div>
            <div className="text-lg opacity-90">Please proceed to the designated counter</div>
            {soundEnabled && (
              <div className="flex items-center justify-center gap-2 mt-4 text-sm opacity-80">
                <Volume2 className="h-4 w-4" />
                Audio announcement enabled
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Currently Serving */}
        <div className="lg:col-span-2">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Users className="h-6 w-6 text-green-400" />
                <h2 className="text-2xl font-bold">Sedang Dilayani</h2>
              </div>
              
              {currentlyServing.length === 0 ? (
                <div className="text-center py-8 text-white/60">
                  <div className="text-lg">Tidak ada antrian yang sedang dilayani</div>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {currentlyServing.map((item) => (
                    <div key={item.id} className="bg-green-500/20 p-4 rounded-lg text-center">
                      <div className="text-2xl mb-2">
                        {getServiceIcon('teller')}
                      </div>
                      <div className="text-2xl font-bold mb-1">
                        {item.queueNumber}
                      </div>
                      <div className="text-sm text-white/80">
                        Counter {Math.floor(Math.random() * 5) + 1}
                      </div>
                      <Badge className="mt-2 bg-green-500 text-white">
                        Dilayani
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recently Called */}
          {recentlyCalled.length > 0 && (
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 mt-6">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Volume2 className="h-5 w-5 text-blue-400" />
                  <h3 className="text-xl font-bold">Baru Dipanggil</h3>
                </div>
                
                <div className="flex gap-4">
                  {recentlyCalled.map((item) => (
                    <div key={item.id} className="bg-blue-500/20 p-3 rounded-lg text-center flex-1">
                      <div className="text-xl font-bold mb-1">
                        {item.queueNumber}
                      </div>
                      <Badge className="bg-blue-500 text-white">
                        Dipanggil
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Waiting Queue */}
        <div>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="h-6 w-6 text-yellow-400" />
                <h2 className="text-xl font-bold">Antrian Menunggu</h2>
              </div>
              
              {waitingQueue.length === 0 ? (
                <div className="text-center py-8 text-white/60">
                  <div>Tidak ada antrian</div>
                </div>
              ) : (
                <div className="space-y-3">
                  {waitingQueue.map((item, index) => (
                    <div key={item.id} className="flex items-center justify-between bg-white/10 p-3 rounded">
                      <div className="flex items-center gap-3">
                        <div className="text-sm text-white/60">
                          #{index + 1}
                        </div>
                        <div className="font-bold">
                          {item.queueNumber}
                        </div>
                      </div>
                      <div className="text-sm text-white/80">
                        {item.serviceName.length > 15 
                          ? item.serviceName.substring(0, 15) + '...'
                          : item.serviceName
                        }
                      </div>
                    </div>
                  ))}
                  
                  {waitingQueue.length > 8 && (
                    <div className="text-center text-white/60 text-sm">
                      +{waitingQueue.length - 8} antrian lainnya
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Branch Info */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 mt-6">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold mb-4">Informasi Cabang</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/80">Jam Operasional</span>
                  <span className="font-semibold">08:00 - 15:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">Total Antrian Hari Ini</span>
                  <span className="font-semibold">{queue.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">Rata-rata Tunggu</span>
                  <span className="font-semibold">~8 menit</span>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-blue-500/20 rounded">
                <div className="text-xs text-white/80 mb-1">Layanan Tersedia:</div>
                <div className="text-sm">
                  💰 Teller • 👤 Customer Service • ⭐ Priority Banking
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-white/60 text-sm mt-8">
        <p>Untuk mengambil nomor antrian, gunakan kiosk atau booking online melalui aplikasi BANK</p>
        <p className="mt-1">© 2024 BANK Digital Services - Sistem Antrian Digital</p>
      </div>
    </div>
  );
}
