import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Users, 
  Bell, 
  Clock, 
  CheckCircle, 
  XCircle, 
  SkipForward,
  RefreshCw,
  Phone,
  MessageSquare,
  AlertTriangle,
  ArrowRight,
  Search,
  Filter,
  Play,
  Pause,
  Square,
  Timer,
  User,
  FileText,
  Star,
  MoreHorizontal,
  Volume2,
  VolumeX,
  Monitor,
  Activity,
  Target,
  Zap,
  BarChart3,
  TrendingUp,
  Calendar,
  Coffee,
  UserCheck,
  UserX,
  Edit,
  Trash2,
  Plus,
  Download,
  Upload,
  Eye,
  Share2,
  Smartphone,
  MapPin,
  Building,
  Settings
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

interface QueueItem {
  id: string;
  queueNumber: string;
  customerName: string;
  customerPhone: string;
  serviceName: string;
  serviceId: string;
  status: 'waiting' | 'called' | 'serving' | 'completed' | 'noshow' | 'cancelled';
  priority: number;
  estimatedTime: number;
  actualWaitTime: number;
  createdAt: Date;
  calledAt?: Date;
  servedAt?: Date;
  completedAt?: Date;
  counterId?: string;
  staffId?: string;
  notes?: string;
  rating?: number;
  feedback?: string;
}

interface Counter {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'break' | 'offline';
  staffName?: string;
  currentQueue?: string;
  totalServed: number;
}

export default function QueueManagement() {
  const [selectedCounter, setSelectedCounter] = useState("counter-1");
  const [selectedQueue, setSelectedQueue] = useState<QueueItem | null>(null);
  const [isServing, setIsServing] = useState(false);
  const [serviceNotes, setServiceNotes] = useState("");
  const [transferReason, setTransferReason] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterService, setFilterService] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [serviceTimer, setServiceTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [showCallDialog, setShowCallDialog] = useState(false);
  const [showTransferDialog, setShowTransferDialog] = useState(false);
  const [showCompleteDialog, setShowCompleteDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showStatsDialog, setShowStatsDialog] = useState(false);
  const [customerRating, setCustomerRating] = useState(0);
  const [customerFeedback, setCustomerFeedback] = useState("");

  const { queue, currentServing, callNext, skipCustomer, completeService, transferQueue, services, branches } = useQueue();
  const { user } = useAuth();

  // Mock counters data
  const counters: Counter[] = [
    { id: 'counter-1', name: 'Counter 1', type: 'Teller', status: 'active', staffName: 'Jane Smith', currentQueue: 'A-123', totalServed: 28 },
    { id: 'counter-2', name: 'Counter 2', type: 'Teller', status: 'active', staffName: 'John Doe', currentQueue: 'B-045', totalServed: 32 },
    { id: 'counter-3', name: 'Counter 3', type: 'Customer Service', status: 'break', staffName: 'Alice Johnson', totalServed: 24 },
    { id: 'counter-4', name: 'Counter 4', type: 'Customer Service', status: 'active', staffName: 'Bob Wilson', currentQueue: 'C-067', totalServed: 19 },
    { id: 'counter-5', name: 'Counter 5', type: 'Priority Banking', status: 'active', staffName: 'Carol Brown', totalServed: 15 }
  ];

  // Enhanced queue data
  const enhancedQueue: QueueItem[] = [
    {
      id: '1', queueNumber: 'A-123', customerName: 'John Doe', customerPhone: '08123456789',
      serviceName: 'Teller Service', serviceId: 'teller-1', status: 'serving', priority: 2,
      estimatedTime: 10, actualWaitTime: 15, createdAt: new Date('2024-01-20T09:30:00'),
      calledAt: new Date('2024-01-20T09:45:00'), servedAt: new Date('2024-01-20T09:50:00'),
      counterId: 'counter-1', staffId: 'staff-1'
    },
    {
      id: '2', queueNumber: 'A-124', customerName: 'Jane Smith', customerPhone: '08123456790',
      serviceName: 'Customer Service', serviceId: 'cs-1', status: 'called', priority: 1,
      estimatedTime: 15, actualWaitTime: 8, createdAt: new Date('2024-01-20T09:35:00'),
      calledAt: new Date('2024-01-20T09:55:00'), counterId: 'counter-3'
    },
    {
      id: '3', queueNumber: 'A-125', customerName: 'Bob Wilson', customerPhone: '08123456791',
      serviceName: 'Priority Banking', serviceId: 'priority-1', status: 'waiting', priority: 1,
      estimatedTime: 20, actualWaitTime: 5, createdAt: new Date('2024-01-20T09:40:00')
    },
    {
      id: '4', queueNumber: 'A-126', customerName: 'Alice Johnson', customerPhone: '08123456792',
      serviceName: 'Teller Service', serviceId: 'teller-1', status: 'waiting', priority: 3,
      estimatedTime: 10, actualWaitTime: 3, createdAt: new Date('2024-01-20T09:45:00')
    },
    {
      id: '5', queueNumber: 'A-127', customerName: 'Charlie Brown', customerPhone: '08123456793',
      serviceName: 'Customer Service', serviceId: 'cs-1', status: 'completed', priority: 2,
      estimatedTime: 15, actualWaitTime: 12, createdAt: new Date('2024-01-20T08:30:00'),
      completedAt: new Date('2024-01-20T08:55:00'), rating: 5, feedback: 'Pelayanan sangat baik'
    }
  ];

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerActive) {
      interval = setInterval(() => {
        setServiceTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  // Auto refresh effect
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        // Simulate real-time updates
        console.log('Refreshing queue data...');
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  // Filter and search queue
  const filteredQueue = enhancedQueue.filter(item => {
    const matchesSearch = item.queueNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.customerPhone.includes(searchTerm);
    const matchesServiceFilter = filterService === 'all' || item.serviceId.includes(filterService);
    const matchesStatusFilter = filterStatus === 'all' || item.status === filterStatus;
    const matchesPriorityFilter = filterPriority === 'all' || item.priority.toString() === filterPriority;
    return matchesSearch && matchesServiceFilter && matchesStatusFilter && matchesPriorityFilter;
  });

  const waitingQueue = filteredQueue.filter(item => item.status === 'waiting')
    .sort((a, b) => a.priority - b.priority || a.createdAt.getTime() - b.createdAt.getTime());
  
  const calledQueue = filteredQueue.filter(item => item.status === 'called');
  const servingQueue = filteredQueue.filter(item => item.status === 'serving');
  const completedQueue = filteredQueue.filter(item => item.status === 'completed');

  const currentCustomer = selectedQueue;
  const selectedCounterData = counters.find(c => c.id === selectedCounter);

  const handleCallNext = async () => {
    try {
      const nextCustomer = waitingQueue[0];
      if (nextCustomer) {
        setSelectedQueue(nextCustomer);
        setIsServing(false);
        setServiceTimer(0);
        setTimerActive(false);
        
        // Simulate calling customer
        nextCustomer.status = 'called';
        nextCustomer.calledAt = new Date();
        nextCustomer.counterId = selectedCounter;
        
        if (soundEnabled) {
          // Play notification sound
          console.log('🔊 Queue called notification');
        }
        
        toast.success(`Antrian ${nextCustomer.queueNumber} berhasil dipanggil`);
        setShowCallDialog(false);
      } else {
        toast.info("Tidak ada antrian yang menunggu");
      }
    } catch (error) {
      toast.error("Gagal memanggil antrian berikutnya");
    }
  };

  const handleStartService = () => {
    if (selectedQueue) {
      setIsServing(true);
      setTimerActive(true);
      setServiceTimer(0);
      selectedQueue.status = 'serving';
      selectedQueue.servedAt = new Date();
      selectedQueue.staffId = user?.employeeId;
      toast.success("Layanan dimulai");
    }
  };

  const handleSkipCustomer = async (reason: string) => {
    if (selectedQueue) {
      try {
        selectedQueue.status = 'noshow';
        selectedQueue.notes = reason;
        toast.success("Customer berhasil di-skip");
        setSelectedQueue(null);
        setIsServing(false);
        setTimerActive(false);
        setServiceTimer(0);
      } catch (error) {
        toast.error("Gagal skip customer");
      }
    }
  };

  const handleCompleteService = async () => {
    if (selectedQueue) {
      try {
        selectedQueue.status = 'completed';
        selectedQueue.completedAt = new Date();
        selectedQueue.notes = serviceNotes;
        selectedQueue.rating = customerRating;
        selectedQueue.feedback = customerFeedback;
        
        // Update counter stats
        if (selectedCounterData) {
          selectedCounterData.totalServed += 1;
        }
        
        toast.success("Layanan berhasil diselesaikan");
        setSelectedQueue(null);
        setIsServing(false);
        setTimerActive(false);
        setServiceTimer(0);
        setServiceNotes("");
        setCustomerRating(0);
        setCustomerFeedback("");
        setShowCompleteDialog(false);
      } catch (error) {
        toast.error("Gagal menyelesaikan layanan");
      }
    }
  };

  const handleTransferQueue = async (targetCounter: string) => {
    if (selectedQueue) {
      try {
        selectedQueue.counterId = targetCounter;
        selectedQueue.notes = `Transferred: ${transferReason}`;
        
        toast.success(`Antrian berhasil ditransfer ke ${targetCounter}`);
        setSelectedQueue(null);
        setIsServing(false);
        setTimerActive(false);
        setServiceTimer(0);
        setTransferReason("");
        setShowTransferDialog(false);
      } catch (error) {
        toast.error("Gagal transfer antrian");
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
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

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 1: return 'text-red-600 bg-red-100';
      case 2: return 'text-orange-600 bg-orange-100';
      case 3: return 'text-blue-600 bg-blue-100';
      case 4: return 'text-green-600 bg-green-100';
      case 5: return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityLabel = (priority: number) => {
    switch (priority) {
      case 1: return 'Sangat Tinggi';
      case 2: return 'Tinggi';
      case 3: return 'Normal';
      case 4: return 'Rendah';
      case 5: return 'Sangat Rendah';
      default: return 'Normal';
    }
  };

  const queueStats = {
    total: enhancedQueue.length,
    waiting: waitingQueue.length,
    called: calledQueue.length,
    serving: servingQueue.length,
    completed: completedQueue.length,
    averageWaitTime: 12,
    totalServedToday: 145,
    efficiency: 87
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Antrian</h1>
          <p className="text-gray-600">Kelola antrian nasabah secara real-time dengan kontrol penuh</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            {autoRefresh ? <Pause className="h-4 w-4 mr-1" /> : <Play className="h-4 w-4 mr-1" />}
            Auto-refresh
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </Button>
          <Select value={selectedCounter} onValueChange={setSelectedCounter}>
            <SelectTrigger className="w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {counters.map(counter => (
                <SelectItem key={counter.id} value={counter.id}>
                  {counter.name} - {counter.type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={() => setShowStatsDialog(true)} variant="outline" size="sm">
            <BarChart3 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Antrian</p>
                <p className="text-2xl font-bold text-gray-900">{queueStats.total}</p>
              </div>
              <Users className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Menunggu</p>
                <p className="text-2xl font-bold text-yellow-600">{queueStats.waiting}</p>
              </div>
              <Clock className="h-6 w-6 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Sedang Dilayani</p>
                <p className="text-2xl font-bold text-green-600">{queueStats.serving}</p>
              </div>
              <Activity className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Selesai Hari Ini</p>
                <p className="text-2xl font-bold text-purple-600">{queueStats.completed}</p>
              </div>
              <CheckCircle className="h-6 w-6 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Tunggu</p>
                <p className="text-2xl font-bold text-orange-600">{queueStats.averageWaitTime}m</p>
              </div>
              <Timer className="h-6 w-6 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current Service Panel */}
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Monitor className="h-5 w-5" />
              {selectedCounterData?.name} - Status Layanan
            </CardTitle>
            <div className="flex items-center gap-3">
              {timerActive && (
                <Badge className="bg-green-500 text-white animate-pulse">
                  Melayani: {formatTime(serviceTimer)}
                </Badge>
              )}
              <Badge className={`${selectedCounterData?.status === 'active' ? 'bg-green-100 text-green-800' : 
                                selectedCounterData?.status === 'break' ? 'bg-yellow-100 text-yellow-800' : 
                                'bg-gray-100 text-gray-800'}`}>
                {selectedCounterData?.status}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {selectedQueue ? (
            <div className="space-y-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <Label className="text-sm text-gray-600">Nomor Antrian</Label>
                  <div className="text-3xl font-bold text-blue-600">
                    {selectedQueue.queueNumber}
                  </div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Nama Customer</Label>
                  <div className="font-medium text-lg">{selectedQueue.customerName}</div>
                  <div className="text-sm text-gray-500">{selectedQueue.customerPhone}</div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Layanan</Label>
                  <div className="font-medium">{selectedQueue.serviceName}</div>
                  <div className="text-sm text-gray-500">Estimasi: {selectedQueue.estimatedTime} menit</div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Prioritas</Label>
                  <Badge className={getPriorityColor(selectedQueue.priority)}>
                    {getPriorityLabel(selectedQueue.priority)}
                  </Badge>
                  <div className="text-sm text-gray-500 mt-1">
                    Tunggu: {selectedQueue.actualWaitTime} menit
                  </div>
                </div>
              </div>

              <div className="flex gap-3 flex-wrap">
                {selectedQueue.status === 'called' && !isServing && (
                  <>
                    <Button onClick={handleStartService} className="bg-green-600 hover:bg-green-700">
                      <Play className="mr-2 h-4 w-4" />
                      Mulai Layanan
                    </Button>
                    <Button onClick={() => handleSkipCustomer("Customer tidak hadir")} variant="destructive">
                      <SkipForward className="mr-2 h-4 w-4" />
                      Skip Customer
                    </Button>
                    <Dialog open={showTransferDialog} onOpenChange={setShowTransferDialog}>
                      <DialogTrigger asChild>
                        <Button variant="outline">
                          <ArrowRight className="mr-2 h-4 w-4" />
                          Transfer
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Transfer Antrian</DialogTitle>
                          <DialogDescription>
                            Transfer antrian {selectedQueue.queueNumber} ke counter lain
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Pilih Counter Tujuan</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih counter" />
                              </SelectTrigger>
                              <SelectContent>
                                {counters.filter(c => c.id !== selectedCounter && c.status === 'active').map(counter => (
                                  <SelectItem key={counter.id} value={counter.id}>
                                    {counter.name} - {counter.staffName}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Alasan Transfer</Label>
                            <Textarea
                              value={transferReason}
                              onChange={(e) => setTransferReason(e.target.value)}
                              placeholder="Masukkan alasan transfer..."
                            />
                          </div>
                          <div className="flex gap-2">
                            <Button onClick={() => handleTransferQueue("counter-2")} className="flex-1">
                              Transfer
                            </Button>
                            <Button variant="outline" onClick={() => setShowTransferDialog(false)} className="flex-1">
                              Batal
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </>
                )}

                {isServing && (
                  <>
                    <Button onClick={() => setTimerActive(!timerActive)} variant="outline">
                      {timerActive ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                      {timerActive ? 'Pause Timer' : 'Resume Timer'}
                    </Button>
                    <Dialog open={showCompleteDialog} onOpenChange={setShowCompleteDialog}>
                      <DialogTrigger asChild>
                        <Button className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Selesaikan Layanan
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Selesaikan Layanan</DialogTitle>
                          <DialogDescription>
                            Selesaikan layanan untuk antrian {selectedQueue.queueNumber}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Catatan Layanan (Opsional)</Label>
                            <Textarea
                              value={serviceNotes}
                              onChange={(e) => setServiceNotes(e.target.value)}
                              placeholder="Catatan hasil layanan..."
                              rows={3}
                            />
                          </div>
                          
                          <div>
                            <Label>Rating Customer (1-5)</Label>
                            <div className="flex gap-2 mt-2">
                              {[1, 2, 3, 4, 5].map(rating => (
                                <Button
                                  key={rating}
                                  variant={customerRating === rating ? "default" : "outline"}
                                  size="sm"
                                  onClick={() => setCustomerRating(rating)}
                                >
                                  <Star className={`h-4 w-4 ${customerRating >= rating ? 'fill-current' : ''}`} />
                                </Button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <Label>Feedback Customer (Opsional)</Label>
                            <Textarea
                              value={customerFeedback}
                              onChange={(e) => setCustomerFeedback(e.target.value)}
                              placeholder="Feedback atau komentar customer..."
                              rows={2}
                            />
                          </div>

                          <div className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-medium mb-2">Ringkasan Layanan:</h4>
                            <div className="text-sm space-y-1">
                              <div>Durasi layanan: {formatTime(serviceTimer)}</div>
                              <div>Customer: {selectedQueue.customerName}</div>
                              <div>Layanan: {selectedQueue.serviceName}</div>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button onClick={handleCompleteService} className="flex-1">
                              Selesaikan Layanan
                            </Button>
                            <Button variant="outline" onClick={() => setShowCompleteDialog(false)} className="flex-1">
                              Batal
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </>
                )}
                
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedQueue(selectedQueue);
                    setShowDetailsDialog(true);
                  }}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  Detail Customer
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">
                Tidak ada customer yang sedang dilayani di {selectedCounterData?.name}
              </p>
              {waitingQueue.length > 0 ? (
                <Dialog open={showCallDialog} onOpenChange={setShowCallDialog}>
                  <DialogTrigger asChild>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Bell className="mr-2 h-4 w-4" />
                      Panggil Antrian Berikutnya
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Panggil Antrian Berikutnya</DialogTitle>
                      <DialogDescription>
                        Panggil antrian berikutnya untuk dilayani
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Antrian Berikutnya:</h4>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-bold text-lg">{waitingQueue[0]?.queueNumber}</div>
                            <div className="text-sm text-gray-600">{waitingQueue[0]?.customerName}</div>
                            <div className="text-sm text-gray-500">{waitingQueue[0]?.serviceName}</div>
                          </div>
                          <Badge className={getPriorityColor(waitingQueue[0]?.priority || 3)}>
                            {getPriorityLabel(waitingQueue[0]?.priority || 3)}
                          </Badge>
                        </div>
                      </div>

                      <Alert>
                        <Bell className="h-4 w-4" />
                        <AlertDescription>
                          Customer akan dipanggil ke {selectedCounterData?.name} dan akan mendapat notifikasi.
                        </AlertDescription>
                      </Alert>

                      <div className="flex gap-2">
                        <Button onClick={handleCallNext} className="flex-1 bg-blue-600 hover:bg-blue-700">
                          <Bell className="mr-2 h-4 w-4" />
                          Panggil Sekarang
                        </Button>
                        <Button variant="outline" onClick={() => setShowCallDialog(false)} className="flex-1">
                          Batal
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ) : (
                <p className="text-gray-500">Tidak ada antrian yang menunggu</p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Queue Management */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Queue Lists */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="waiting" className="space-y-6">
            <div className="flex justify-between items-center">
              <TabsList>
                <TabsTrigger value="waiting">
                  Menunggu ({waitingQueue.length})
                </TabsTrigger>
                <TabsTrigger value="called">
                  Dipanggil ({calledQueue.length})
                </TabsTrigger>
                <TabsTrigger value="serving">
                  Dilayani ({servingQueue.length})
                </TabsTrigger>
                <TabsTrigger value="completed">
                  Selesai ({completedQueue.length})
                </TabsTrigger>
              </TabsList>
              
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Cari nomor antrian atau nama..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua</SelectItem>
                    <SelectItem value="waiting">Menunggu</SelectItem>
                    <SelectItem value="called">Dipanggil</SelectItem>
                    <SelectItem value="serving">Dilayani</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterPriority} onValueChange={setFilterPriority}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Prioritas</SelectItem>
                    <SelectItem value="1">Sangat Tinggi</SelectItem>
                    <SelectItem value="2">Tinggi</SelectItem>
                    <SelectItem value="3">Normal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <TabsContent value="waiting">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Antrian Menunggu
                  </CardTitle>
                  <CardDescription>
                    {waitingQueue.length} nasabah sedang menunggu untuk dilayani
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {waitingQueue.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Clock className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Tidak ada antrian yang menunggu</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {waitingQueue.map((item, index) => (
                        <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="text-center">
                              <div className="text-xs text-gray-500">#{index + 1}</div>
                              <Badge variant="outline" className="font-mono font-bold">
                                {item.queueNumber}
                              </Badge>
                            </div>
                            <div>
                              <div className="font-medium">{item.customerName}</div>
                              <div className="text-sm text-gray-600">{item.serviceName}</div>
                              <div className="text-xs text-gray-500 flex items-center gap-2">
                                <Clock className="h-3 w-3" />
                                Tunggu: {item.actualWaitTime} menit
                                <Phone className="h-3 w-3" />
                                {item.customerPhone}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge className={getPriorityColor(item.priority)}>
                              Priority {item.priority}
                            </Badge>
                            <Badge className={getStatusColor(item.status)}>
                              <span className="flex items-center gap-1">
                                {getStatusIcon(item.status)}
                                Menunggu
                              </span>
                            </Badge>
                            <Button 
                              size="sm" 
                              onClick={() => {
                                setSelectedQueue(item);
                                setShowCallDialog(true);
                              }}
                              className="bg-blue-600 hover:bg-blue-700"
                            >
                              <Bell className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="called">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Antrian Dipanggil
                  </CardTitle>
                  <CardDescription>
                    {calledQueue.length} nasabah telah dipanggil
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {calledQueue.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Bell className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Tidak ada antrian yang dipanggil</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {calledQueue.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center gap-4">
                            <Badge variant="outline" className="font-mono font-bold text-blue-600">
                              {item.queueNumber}
                            </Badge>
                            <div>
                              <div className="font-medium">{item.customerName}</div>
                              <div className="text-sm text-gray-600">{item.serviceName}</div>
                              <div className="text-xs text-gray-500">
                                Dipanggil: {item.calledAt?.toLocaleTimeString()} | Counter: {item.counterId}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Badge className={getStatusColor(item.status)}>
                              <span className="flex items-center gap-1">
                                {getStatusIcon(item.status)}
                                Dipanggil
                              </span>
                            </Badge>
                            <Button size="sm" variant="outline" onClick={() => {
                              setSelectedQueue(item);
                              setShowDetailsDialog(true);
                            }}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="serving">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Sedang Dilayani
                  </CardTitle>
                  <CardDescription>
                    {servingQueue.length} nasabah sedang mendapat layanan
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {servingQueue.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Tidak ada yang sedang dilayani</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {servingQueue.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-center gap-4">
                            <Badge variant="outline" className="font-mono font-bold text-green-600">
                              {item.queueNumber}
                            </Badge>
                            <div>
                              <div className="font-medium">{item.customerName}</div>
                              <div className="text-sm text-gray-600">{item.serviceName}</div>
                              <div className="text-xs text-gray-500">
                                Mulai: {item.servedAt?.toLocaleTimeString()} | Counter: {item.counterId}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Badge className={getStatusColor(item.status)}>
                              <span className="flex items-center gap-1">
                                {getStatusIcon(item.status)}
                                Dilayani
                              </span>
                            </Badge>
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="completed">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Layanan Selesai
                  </CardTitle>
                  <CardDescription>
                    {completedQueue.length} nasabah telah selesai dilayani hari ini
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {completedQueue.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <CheckCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Belum ada yang selesai hari ini</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {completedQueue.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-4">
                            <Badge variant="outline" className="font-mono font-bold text-gray-600">
                              {item.queueNumber}
                            </Badge>
                            <div>
                              <div className="font-medium">{item.customerName}</div>
                              <div className="text-sm text-gray-600">{item.serviceName}</div>
                              <div className="text-xs text-gray-500">
                                Selesai: {item.completedAt?.toLocaleTimeString()}
                                {item.rating && (
                                  <span className="ml-2 flex items-center gap-1">
                                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                    {item.rating}/5
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Badge className={getStatusColor(item.status)}>
                              <span className="flex items-center gap-1">
                                {getStatusIcon(item.status)}
                                Selesai
                              </span>
                            </Badge>
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Counter Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Status Counter</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {counters.map(counter => (
                <div key={counter.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium text-sm">{counter.name}</div>
                    <div className="text-xs text-gray-500">{counter.staffName}</div>
                  </div>
                  <div className="text-right">
                    <Badge className={`${counter.status === 'active' ? 'bg-green-100 text-green-800' : 
                                      counter.status === 'break' ? 'bg-yellow-100 text-yellow-800' : 
                                      'bg-gray-100 text-gray-800'} text-xs`}>
                      {counter.status}
                    </Badge>
                    <div className="text-xs text-gray-500">{counter.totalServed} served</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Aksi Cepat</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button onClick={handleCallNext} className="w-full bg-blue-600 hover:bg-blue-700" disabled={waitingQueue.length === 0}>
                <Bell className="mr-2 h-4 w-4" />
                Panggil Berikutnya
              </Button>
              <Button variant="outline" className="w-full" onClick={() => window.location.reload()}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh Data
              </Button>
              <Button variant="outline" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Export Laporan
              </Button>
              <Button variant="outline" className="w-full">
                <Settings className="mr-2 h-4 w-4" />
                Pengaturan
              </Button>
            </CardContent>
          </Card>

          {/* Today's Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Performa Hari Ini</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Target Harian</span>
                  <span>{queueStats.completed}/50</span>
                </div>
                <Progress value={(queueStats.completed / 50) * 100} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Efisiensi</span>
                  <span>{queueStats.efficiency}%</span>
                </div>
                <Progress value={queueStats.efficiency} className="h-2" />
              </div>
              
              <div className="text-center pt-2">
                <div className="text-lg font-bold text-green-600">{queueStats.totalServedToday}</div>
                <div className="text-xs text-gray-500">Total dilayani hari ini</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Customer Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detail Customer</DialogTitle>
            <DialogDescription>
              Informasi lengkap customer dan riwayat layanan
            </DialogDescription>
          </DialogHeader>
          
          {selectedQueue && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Nomor Antrian</Label>
                  <div className="font-mono text-lg font-bold">{selectedQueue.queueNumber}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Status</Label>
                  <Badge className={getStatusColor(selectedQueue.status)}>
                    {selectedQueue.status}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Nama Customer</Label>
                  <div>{selectedQueue.customerName}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Nomor Telepon</Label>
                  <div>{selectedQueue.customerPhone}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Layanan</Label>
                  <div>{selectedQueue.serviceName}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Prioritas</Label>
                  <Badge className={getPriorityColor(selectedQueue.priority)}>
                    {getPriorityLabel(selectedQueue.priority)}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm font-medium">Waktu Ambil Nomor</Label>
                  <div className="text-sm">{selectedQueue.createdAt.toLocaleString()}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Waktu Dipanggil</Label>
                  <div className="text-sm">{selectedQueue.calledAt?.toLocaleString() || '-'}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Waktu Mulai Dilayani</Label>
                  <div className="text-sm">{selectedQueue.servedAt?.toLocaleString() || '-'}</div>
                </div>
              </div>

              {selectedQueue.notes && (
                <div>
                  <Label className="text-sm font-medium">Catatan</Label>
                  <div className="text-sm p-3 bg-gray-50 rounded-lg">{selectedQueue.notes}</div>
                </div>
              )}

              {selectedQueue.rating && (
                <div>
                  <Label className="text-sm font-medium">Rating & Feedback</Label>
                  <div className="flex items-center gap-2 mt-1">
                    {Array.from({length: 5}, (_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < selectedQueue.rating! ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                    ))}
                    <span className="text-sm">({selectedQueue.rating}/5)</span>
                  </div>
                  {selectedQueue.feedback && (
                    <div className="text-sm p-3 bg-gray-50 rounded-lg mt-2">{selectedQueue.feedback}</div>
                  )}
                </div>
              )}
            </div>
          )}

          <Button onClick={() => setShowDetailsDialog(false)}>
            Tutup
          </Button>
        </DialogContent>
      </Dialog>

      {/* Statistics Dialog */}
      <Dialog open={showStatsDialog} onOpenChange={setShowStatsDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Statistik Queue Management</DialogTitle>
            <DialogDescription>
              Analisis performa dan statistik antrian hari ini
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">{queueStats.total}</div>
              <div className="text-sm text-blue-600">Total Antrian</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">{queueStats.completed}</div>
              <div className="text-sm text-green-600">Selesai</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-3xl font-bold text-orange-600">{queueStats.averageWaitTime}m</div>
              <div className="text-sm text-orange-600">Rata-rata Tunggu</div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium">Performa Counter</h4>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Counter</TableHead>
                  <TableHead>Staff</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Dilayani</TableHead>
                  <TableHead>Efisiensi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {counters.map(counter => (
                  <TableRow key={counter.id}>
                    <TableCell>{counter.name}</TableCell>
                    <TableCell>{counter.staffName}</TableCell>
                    <TableCell>
                      <Badge className={`${counter.status === 'active' ? 'bg-green-100 text-green-800' : 
                                        counter.status === 'break' ? 'bg-yellow-100 text-yellow-800' : 
                                        'bg-gray-100 text-gray-800'}`}>
                        {counter.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{counter.totalServed}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={85 + Math.random() * 15} className="h-2 w-16" />
                        <span className="text-sm">{Math.round(85 + Math.random() * 15)}%</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Button onClick={() => setShowStatsDialog(false)}>
            Tutup
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
