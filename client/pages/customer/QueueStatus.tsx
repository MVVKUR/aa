import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Search, 
  QrCode, 
  Clock, 
  Users, 
  MapPin,
  Bell,
  RefreshCw,
  Camera,
  Volume2,
  VolumeX,
  Smartphone,
  Navigation,
  Activity,
  TrendingUp,
  TrendingDown,
  Calendar,
  Timer,
  Target,
  Zap,
  Info,
  CheckCircle,
  AlertTriangle,
  XCircle,
  History,
  BarChart3,
  Phone,
  MessageSquare,
  Download,
  Share2,
  Star,
  Eye,
  PlayCircle,
  PauseCircle,
  RotateCw
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { toast } from "sonner";

interface QueueData {
  id: string;
  queueNumber: string;
  bookingNumber?: string;
  serviceName: string;
  serviceCategory: string;
  branchId: string;
  branchName: string;
  branchAddress: string;
  status: 'waiting' | 'called' | 'serving' | 'completed' | 'noshow' | 'cancelled';
  position: number;
  estimatedTime: number;
  actualWaitTime: number;
  createdAt: Date;
  calledAt?: Date;
  servedAt?: Date;
  completedAt?: Date;
  customerPhone: string;
  counterNumber?: string;
  priority: number;
  hasNotifications: boolean;
  isUrgent: boolean;
}

export default function QueueStatus() {
  const [searchInput, setSearchInput] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [queueData, setQueueData] = useState<QueueData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showQrScanner, setShowQrScanner] = useState(false);
  const [showNotificationDialog, setShowNotificationDialog] = useState(false);
  const [realtimeData, setRealtimeData] = useState<any>(null);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  
  const { branches, getQueueStatus, queue } = useQueue();
  const navigate = useNavigate();

  // Mock enhanced queue data
  const enhancedQueueData: QueueData = {
    id: 'queue-001',
    queueNumber: 'A-123',
    bookingNumber: 'BK-2024-001234',
    serviceName: 'Pembukaan Rekening',
    serviceCategory: 'customer_service',
    branchId: 'branch-001',
    branchName: 'BANK KCU Sudirman',
    branchAddress: 'Jl. Sudirman No. 1, Jakarta Pusat',
    status: 'waiting',
    position: 5,
    estimatedTime: 25,
    actualWaitTime: 15,
    createdAt: new Date('2024-01-20T09:30:00'),
    customerPhone: '08123456789',
    priority: 2,
    hasNotifications: true,
    isUrgent: false
  };

  // Mock real-time branch data
  const mockRealtimeData = {
    branchId: 'branch-001',
    currentServing: 'A-118',
    nextQueue: ['A-119', 'A-120', 'A-121'],
    totalWaiting: 12,
    averageWaitTime: 18,
    counters: [
      { id: 'C1', number: '1', status: 'active', currentQueue: 'A-118', serviceType: 'Teller', staffName: 'Jane Smith' },
      { id: 'C2', number: '2', status: 'active', currentQueue: 'A-117', serviceType: 'Customer Service', staffName: 'John Doe' },
      { id: 'C3', number: '3', status: 'break', currentQueue: null, serviceType: 'Priority Banking', staffName: 'Alice Johnson' },
      { id: 'C4', number: '4', status: 'active', currentQueue: 'A-116', serviceType: 'Corporate Banking', staffName: 'Bob Wilson' }
    ],
    recentActivity: [
      { time: '10:45', action: 'called', queue: 'A-118', counter: '1' },
      { time: '10:43', action: 'completed', queue: 'A-115', counter: '2' },
      { time: '10:40', action: 'called', queue: 'A-117', counter: '2' },
      { time: '10:38', action: 'completed', queue: 'A-114', counter: '4' }
    ],
    performance: {
      todayServed: 45,
      avgServiceTime: 12,
      customerSatisfaction: 4.2,
      efficiency: 85
    }
  };

  // Auto refresh functionality
  useEffect(() => {
    if (!autoRefresh || !queueData) return;

    const interval = setInterval(() => {
      handleRefresh();
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [autoRefresh, queueData]);

  // Sound notification system
  useEffect(() => {
    if (queueData && soundEnabled) {
      // Mock sound notifications
      if (queueData.status === 'called') {
        // Play notification sound
        console.log('🔊 Queue called notification');
      }
    }
  }, [queueData?.status, soundEnabled]);

  const handleSearch = async () => {
    if (!searchInput.trim()) {
      toast.error("Masukkan nomor booking atau antrian");
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock search logic
      if (searchInput.toUpperCase().includes('A-123') || 
          searchInput.toUpperCase().includes('BK-2024-001234')) {
        setQueueData(enhancedQueueData);
        setSelectedBranch(enhancedQueueData.branchId);
        setRealtimeData(mockRealtimeData);
        
        // Add to search history
        if (!searchHistory.includes(searchInput)) {
          setSearchHistory(prev => [searchInput, ...prev.slice(0, 4)]);
        }
        
        toast.success("Data antrian ditemukan!");
      } else {
        toast.error("Data antrian tidak ditemukan");
        setQueueData(null);
        setRealtimeData(null);
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat mencari data");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    if (!queueData) return;
    
    setIsLoading(true);
    try {
      // Simulate data refresh
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock updated data
      const updatedQueue = {
        ...queueData,
        position: Math.max(1, queueData.position - 1),
        estimatedTime: Math.max(5, queueData.estimatedTime - 3),
        actualWaitTime: queueData.actualWaitTime + 1
      };
      
      setQueueData(updatedQueue);
      setLastUpdated(new Date());
      toast.success("Data berhasil diperbarui");
    } catch (error) {
      toast.error("Gagal memperbarui data");
    } finally {
      setIsLoading(false);
    }
  };

  const handleQrScan = () => {
    // Mock QR scan functionality
    const mockQueueNumber = "A-123";
    setSearchInput(mockQueueNumber);
    setShowQrScanner(false);
    toast.success("QR Code berhasil dipindai!");
    handleSearch();
  };

  const handleNotificationSetup = () => {
    setShowNotificationDialog(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'called': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'serving': return 'bg-green-100 text-green-800 border-green-200';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'noshow': return 'bg-red-100 text-red-800 border-red-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'waiting': return <Clock className="h-4 w-4" />;
      case 'called': return <Bell className="h-4 w-4" />;
      case 'serving': return <Activity className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'noshow': return <XCircle className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'waiting': return 'Menunggu';
      case 'called': return 'Dipanggil';
      case 'serving': return 'Sedang Dilayani';
      case 'completed': return 'Selesai';
      case 'noshow': return 'Tidak Hadir';
      case 'cancelled': return 'Dibatalkan';
      default: return status;
    }
  };

  const getCounterStatus = (status: string) => {
    switch (status) {
      case 'active': return { color: 'bg-green-100 text-green-800', label: 'Aktif' };
      case 'break': return { color: 'bg-yellow-100 text-yellow-800', label: 'Istirahat' };
      case 'offline': return { color: 'bg-red-100 text-red-800', label: 'Offline' };
      default: return { color: 'bg-gray-100 text-gray-800', label: status };
    }
  };

  const branchData = branches.find(b => b.id === selectedBranch);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Status Antrian Real-time</h1>
          <p className="text-gray-600">
            Monitor status antrian Anda secara real-time dengan notifikasi otomatis
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            {autoRefresh ? <PauseCircle className="h-4 w-4 mr-2" /> : <PlayCircle className="h-4 w-4 mr-2" />}
            {autoRefresh ? 'Pause' : 'Resume'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Enhanced Search Section */}
      <Card className="border-l-4 border-l-bank-blue">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Cari Status Antrian
          </CardTitle>
          <CardDescription>
            Masukkan nomor booking atau nomor antrian untuk melihat status real-time
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <div className="flex-1">
              <Label htmlFor="search">Nomor Booking / Antrian</Label>
              <Input
                id="search"
                placeholder="Contoh: BK-2024-001234 atau A-123"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              {searchHistory.length > 0 && (
                <div className="mt-2">
                  <div className="text-xs text-gray-500 mb-1">Pencarian terakhir:</div>
                  <div className="flex flex-wrap gap-1">
                    {searchHistory.map((term, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="text-xs h-6"
                        onClick={() => setSearchInput(term)}
                      >
                        {term}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button 
              onClick={handleSearch}
              disabled={isLoading || !searchInput.trim()}
              className="bg-bank-blue hover:bg-bank-blue-dark"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Mencari...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Cari Status
                </>
              )}
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => setShowQrScanner(true)}
            >
              <QrCode className="mr-2 h-4 w-4" />
              Scan QR
            </Button>

            <Button 
              variant="outline"
              onClick={() => navigate('/customer/bookings')}
            >
              <Calendar className="mr-2 h-4 w-4" />
              My Bookings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Queue Status Display */}
      {queueData && (
        <div className="space-y-6">
          {/* Main Status Card */}
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Status Antrian Anda
                </CardTitle>
                <CardDescription>
                  Terakhir diperbarui: {lastUpdated.toLocaleTimeString('id-ID')}
                  {autoRefresh && <Badge variant="outline" className="ml-2">Auto-refresh</Badge>}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isLoading}>
                  <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                </Button>
                <Button variant="outline" size="sm" onClick={handleNotificationSetup}>
                  <Bell className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Main Status Display */}
              <div className="text-center space-y-4">
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-bank-blue">
                    {queueData.queueNumber}
                  </div>
                  {queueData.bookingNumber && (
                    <div className="text-lg text-gray-600 font-mono">
                      {queueData.bookingNumber}
                    </div>
                  )}
                  <Badge className={`text-lg px-6 py-3 ${getStatusColor(queueData.status)}`}>
                    <span className="flex items-center gap-2">
                      {getStatusIcon(queueData.status)}
                      {getStatusLabel(queueData.status)}
                    </span>
                  </Badge>
                </div>
                
                {queueData.status === 'waiting' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-3xl font-bold text-blue-600">{queueData.position}</div>
                        <div className="text-sm text-blue-600">Posisi dalam antrian</div>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="text-3xl font-bold text-orange-600">{queueData.estimatedTime}</div>
                        <div className="text-sm text-orange-600">Estimasi tunggu (menit)</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-3xl font-bold text-green-600">{queueData.actualWaitTime}</div>
                        <div className="text-sm text-green-600">Sudah tunggu (menit)</div>
                      </div>
                    </div>
                    
                    <div className="max-w-md mx-auto">
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{Math.max(0, 100 - (queueData.position * 10))}%</span>
                      </div>
                      <Progress 
                        value={Math.max(0, 100 - (queueData.position * 10))} 
                        className="h-3"
                      />
                    </div>
                  </div>
                )}
                
                {queueData.status === 'called' && (
                  <Alert className="max-w-md mx-auto animate-pulse border-blue-200 bg-blue-50">
                    <Bell className="h-5 w-5 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      <div className="font-bold text-lg mb-2">🔔 ANDA SEDANG DIPANGGIL!</div>
                      <div>Silakan menuju ke counter <span className="font-bold">{queueData.counterNumber || '1'}</span></div>
                      <div className="text-sm mt-1">Jangan sampai terlewat!</div>
                    </AlertDescription>
                  </Alert>
                )}

                {queueData.status === 'serving' && (
                  <Alert className="max-w-md mx-auto border-green-200 bg-green-50">
                    <Activity className="h-5 w-5 text-green-600" />
                    <AlertDescription className="text-green-800">
                      <div className="font-bold text-lg mb-2">✅ Sedang Dilayani</div>
                      <div>Anda sedang dilayani di counter <span className="font-bold">{queueData.counterNumber || '1'}</span></div>
                    </AlertDescription>
                  </Alert>
                )}
              </div>

              {/* Queue Details */}
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Info className="h-5 w-5" />
                    Detail Layanan
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Layanan:</span>
                      <span className="font-medium">{queueData.serviceName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Kategori:</span>
                      <Badge variant="outline">{queueData.serviceCategory.replace('_', ' ')}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Waktu ambil nomor:</span>
                      <span className="font-medium">
                        {queueData.createdAt.toLocaleTimeString('id-ID')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Prioritas:</span>
                      <div className="flex">
                        {Array.from({length: 5}, (_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < queueData.priority ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Informasi Cabang
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <Building className="h-4 w-4 text-gray-500 mt-0.5" />
                      <div>
                        <div className="font-medium">{queueData.branchName}</div>
                        <div className="text-gray-600">{queueData.branchAddress}</div>
                      </div>
                    </div>
                    {branchData && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Jam operasional:</span>
                        <span className="font-medium">
                          {branchData.operationalHours.open} - {branchData.operationalHours.close}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Telepon:</span>
                      <Button variant="link" size="sm" className="p-0 h-auto">
                        <Phone className="h-3 w-3 mr-1" />
                        {branchData?.phone || '021-2300046'}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Real-time Branch Information */}
          {realtimeData && (
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="counters">Counter Status</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Antrian Real-time - {queueData.branchName}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                        <div className="text-sm text-green-600 mb-1">Sedang Dilayani</div>
                        <div className="text-2xl font-bold text-green-600">
                          {realtimeData.currentServing}
                        </div>
                      </div>
                      
                      <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="text-sm text-blue-600 mb-1">Selanjutnya</div>
                        <div className="text-lg font-bold text-blue-600">
                          {realtimeData.nextQueue[0] || '-'}
                        </div>
                      </div>
                      
                      <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                        <div className="text-sm text-yellow-600 mb-1">Total Menunggu</div>
                        <div className="text-2xl font-bold text-yellow-600">
                          {realtimeData.totalWaiting}
                        </div>
                      </div>
                      
                      <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="text-sm text-purple-600 mb-1">Rata-rata Tunggu</div>
                        <div className="text-2xl font-bold text-purple-600">
                          {realtimeData.averageWaitTime}m
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <h4 className="font-medium mb-3">Antrian Selanjutnya:</h4>
                      <div className="flex gap-2">
                        {realtimeData.nextQueue.slice(0, 6).map((queue: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-lg py-2 px-3">
                            {queue}
                          </Badge>
                        ))}
                        {realtimeData.nextQueue.length > 6 && (
                          <Badge variant="outline" className="py-2 px-3">
                            +{realtimeData.nextQueue.length - 6} lagi
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="counters" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Status Counter Real-time</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {realtimeData.counters.map((counter: any) => {
                        const status = getCounterStatus(counter.status);
                        return (
                          <Card key={counter.id} className="border border-gray-200">
                            <CardContent className="p-4">
                              <div className="flex justify-between items-start mb-3">
                                <div>
                                  <div className="font-bold text-lg">Counter {counter.number}</div>
                                  <div className="text-sm text-gray-600">{counter.serviceType}</div>
                                </div>
                                <Badge className={status.color}>
                                  {status.label}
                                </Badge>
                              </div>
                              
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Staff:</span>
                                  <span className="font-medium">{counter.staffName}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Melayani:</span>
                                  <span className="font-medium">
                                    {counter.currentQueue || 'Tidak ada'}
                                  </span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activity" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <History className="h-5 w-5" />
                      Aktivitas Terkini
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {realtimeData.recentActivity.map((activity: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <div>
                              <div className="font-medium">
                                {activity.action === 'called' && '🔔 Dipanggil'}
                                {activity.action === 'completed' && '✅ Selesai'}
                                {activity.action === 'serving' && '⏳ Mulai dilayani'}
                              </div>
                              <div className="text-sm text-gray-600">
                                {activity.queue} - Counter {activity.counter}
                              </div>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500">
                            {activity.time}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="performance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Performance Hari Ini
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {realtimeData.performance.todayServed}
                        </div>
                        <div className="text-sm text-blue-600">Customer Dilayani</div>
                      </div>
                      
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {realtimeData.performance.avgServiceTime}m
                        </div>
                        <div className="text-sm text-green-600">Rata-rata Layanan</div>
                      </div>
                      
                      <div className="text-center p-4 bg-yellow-50 rounded-lg">
                        <div className="text-2xl font-bold text-yellow-600">
                          {realtimeData.performance.customerSatisfaction}/5
                        </div>
                        <div className="text-sm text-yellow-600">Kepuasan Customer</div>
                      </div>
                      
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">
                          {realtimeData.performance.efficiency}%
                        </div>
                        <div className="text-sm text-purple-600">Efisiensi</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </div>
      )}

      {/* Help & Tips Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            Bantuan & Tips
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="how-to" className="space-y-4">
            <TabsList>
              <TabsTrigger value="how-to">Cara Cek Status</TabsTrigger>
              <TabsTrigger value="status-info">Info Status</TabsTrigger>
              <TabsTrigger value="notifications">Notifikasi</TabsTrigger>
            </TabsList>

            <TabsContent value="how-to" className="space-y-3 text-sm">
              <div>
                <strong>Cara cek status antrian:</strong>
                <ul className="list-disc list-inside ml-4 text-gray-600 space-y-1">
                  <li>Masukkan nomor booking (contoh: BK-2024-001234)</li>
                  <li>Atau nomor antrian (contoh: A-123)</li>
                  <li>Gunakan fitur scan QR code untuk input otomatis</li>
                  <li>Aktifkan auto-refresh untuk pembaruan otomatis</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="status-info" className="space-y-3 text-sm">
              <div>
                <strong>Arti status antrian:</strong>
                <div className="space-y-2 ml-4">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-yellow-100 text-yellow-800">Menunggu</Badge>
                    <span className="text-gray-600">Anda masih dalam antrian</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-100 text-blue-800">Dipanggil</Badge>
                    <span className="text-gray-600">Silakan ke counter yang ditunjuk</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800">Dilayani</Badge>
                    <span className="text-gray-600">Sedang mendapat layanan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-gray-100 text-gray-800">Selesai</Badge>
                    <span className="text-gray-600">Layanan telah selesai</span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-3 text-sm">
              <div>
                <strong>Sistem notifikasi:</strong>
                <ul className="list-disc list-inside ml-4 text-gray-600 space-y-1">
                  <li>Notifikasi suara saat nomor Anda dipanggil</li>
                  <li>Update otomatis setiap 30 detik</li>
                  <li>Notifikasi push di browser (jika diizinkan)</li>
                  <li>Reminder 5 menit sebelum giliran Anda</li>
                </ul>
                <Button variant="outline" size="sm" className="mt-2" onClick={handleNotificationSetup}>
                  <Bell className="mr-2 h-4 w-4" />
                  Setup Notifikasi
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* QR Scanner Dialog */}
      <Dialog open={showQrScanner} onOpenChange={setShowQrScanner}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Scan QR Code</DialogTitle>
            <DialogDescription>
              Arahkan kamera ke QR code pada tiket antrian Anda
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
              <Camera className="h-16 w-16 text-gray-400" />
            </div>
            
            <div className="text-center text-sm text-gray-600">
              <p>Izinkan akses kamera untuk memindai QR code</p>
              <p>atau gunakan fitur pencarian manual</p>
            </div>
            
            <div className="flex gap-3">
              <Button onClick={handleQrScan} className="flex-1">
                <QrCode className="mr-2 h-4 w-4" />
                Simulasi Scan
              </Button>
              <Button variant="outline" onClick={() => setShowQrScanner(false)} className="flex-1">
                Batal
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Notification Setup Dialog */}
      <Dialog open={showNotificationDialog} onOpenChange={setShowNotificationDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Setup Notifikasi</DialogTitle>
            <DialogDescription>
              Atur preferensi notifikasi untuk mendapatkan update status antrian
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Notifikasi Suara</div>
                  <div className="text-sm text-gray-600">Suara saat nomor dipanggil</div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSoundEnabled(!soundEnabled)}
                >
                  {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Auto-refresh</div>
                  <div className="text-sm text-gray-600">Update otomatis setiap 30 detik</div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAutoRefresh(!autoRefresh)}
                >
                  {autoRefresh ? <PlayCircle className="h-4 w-4" /> : <PauseCircle className="h-4 w-4" />}
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Push Notification</div>
                  <div className="text-sm text-gray-600">Notifikasi browser</div>
                </div>
                <Button variant="outline" size="sm">
                  <Bell className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <Alert>
              <Smartphone className="h-4 w-4" />
              <AlertDescription>
                Untuk mendapatkan notifikasi optimal, pastikan browser memiliki izin untuk menampilkan notifikasi.
              </AlertDescription>
            </Alert>
          </div>

          <Button onClick={() => setShowNotificationDialog(false)} className="w-full">
            Simpan Pengaturan
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
