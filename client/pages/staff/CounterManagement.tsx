import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Monitor, 
  Play, 
  Pause, 
  Square, 
  Coffee, 
  Clock, 
  Settings,
  User,
  UserCheck,
  AlertTriangle,
  CheckCircle,
  Timer,
  Activity,
  BarChart3,
  Calendar,
  LogOut,
  LogIn,
  RotateCw,
  Bell,
  Users,
  Target,
  TrendingUp,
  TrendingDown,
  Star,
  Award,
  Zap,
  Eye,
  Edit,
  Download,
  Upload,
  Smartphone,
  Phone,
  MapPin,
  Building,
  Wifi,
  Shield,
  Home,
  Heart,
  Brain,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  RefreshCw,
  Calendar1,
  History,
  FileText,
  Share2
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useQueue } from "@/contexts/QueueContext";
import { toast } from "sonner";

type CounterStatus = 'active' | 'break' | 'offline' | 'closed' | 'maintenance';
type BreakType = 'toilet' | 'prayer' | 'lunch' | 'rest' | 'meeting' | 'other';

interface CounterState {
  id: string;
  name: string;
  type: string;
  status: CounterStatus;
  staffId?: string;
  staffName?: string;
  breakType?: BreakType;
  breakStart?: Date;
  breakDuration?: number;
  breakReason?: string;
  shiftStart?: Date;
  shiftTarget?: number;
  totalServed: number;
  averageServiceTime: number;
  currentCustomer?: string;
  lastActivity?: Date;
  efficiency: number;
  customerSatisfaction: number;
  location: string;
}

interface BreakRecord {
  id: string;
  type: BreakType;
  reason: string;
  startTime: Date;
  endTime?: Date;
  duration: number;
  approved: boolean;
}

interface ShiftSummary {
  date: Date;
  shiftStart: Date;
  shiftEnd?: Date;
  totalDuration: number;
  customersServed: number;
  averageServiceTime: number;
  efficiency: number;
  breaks: BreakRecord[];
  rating: number;
}

export default function CounterManagement() {
  const [counterState, setCounterState] = useState<CounterState>({
    id: 'counter-1',
    name: 'Counter 1',
    type: 'Teller',
    status: 'offline',
    totalServed: 0,
    averageServiceTime: 0,
    efficiency: 0,
    customerSatisfaction: 0,
    location: 'Lantai 1, Zona A'
  });
  
  const [shiftTime, setShiftTime] = useState(0);
  const [breakTime, setBreakTime] = useState(0);
  const [isOnShift, setIsOnShift] = useState(false);
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [showBreakDialog, setShowBreakDialog] = useState(false);
  const [showShiftDialog, setShowShiftDialog] = useState(false);
  const [showPerformanceDialog, setShowPerformanceDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [selectedBreakType, setSelectedBreakType] = useState<BreakType>('toilet');
  const [breakReason, setBreakReason] = useState('');
  const [customBreakDuration, setCustomBreakDuration] = useState(15);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoBreakReminder, setAutoBreakReminder] = useState(true);
  const [selectedTab, setSelectedTab] = useState("overview");

  const { user } = useAuth();
  const { queue } = useQueue();

  // Mock break records
  const breakRecords: BreakRecord[] = [
    { id: '1', type: 'toilet', reason: 'Toilet break', startTime: new Date('2024-01-20T10:30:00'), endTime: new Date('2024-01-20T10:35:00'), duration: 5, approved: true },
    { id: '2', type: 'prayer', reason: 'Sholat Dzuhur', startTime: new Date('2024-01-20T12:15:00'), endTime: new Date('2024-01-20T12:30:00'), duration: 15, approved: true },
    { id: '3', type: 'lunch', reason: 'Istirahat makan siang', startTime: new Date('2024-01-20T13:00:00'), endTime: new Date('2024-01-20T13:30:00'), duration: 30, approved: true }
  ];

  // Mock shift summary
  const shiftSummary: ShiftSummary = {
    date: new Date(),
    shiftStart: new Date('2024-01-20T08:00:00'),
    shiftEnd: new Date('2024-01-20T17:00:00'),
    totalDuration: 540, // 9 hours
    customersServed: 42,
    averageServiceTime: 8.5,
    efficiency: 89,
    breaks: breakRecords,
    rating: 4.7
  };

  // Timer effects
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOnShift && !isOnBreak) {
      interval = setInterval(() => {
        setShiftTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOnShift, isOnBreak]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOnBreak) {
      interval = setInterval(() => {
        setBreakTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOnBreak]);

  // Auto break reminder
  useEffect(() => {
    if (autoBreakReminder && isOnShift && shiftTime > 0 && shiftTime % 7200 === 0) { // Every 2 hours
      toast.info("Waktunya istirahat! Anda sudah bekerja selama 2 jam.");
    }
  }, [shiftTime, autoBreakReminder, isOnShift]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const handleStartShift = () => {
    setCounterState(prev => ({
      ...prev,
      status: 'active',
      staffId: user?.employeeId,
      staffName: user?.name,
      shiftStart: new Date(),
      lastActivity: new Date(),
      shiftTarget: 50
    }));
    setIsOnShift(true);
    setShiftTime(0);
    toast.success("Shift dimulai - Semangat bekerja!");
    setShowShiftDialog(false);
  };

  const handleEndShift = () => {
    const totalHours = Math.floor(shiftTime / 3600);
    const totalMinutes = Math.floor((shiftTime % 3600) / 60);
    
    setCounterState(prev => ({
      ...prev,
      status: 'offline',
      staffId: undefined,
      staffName: undefined,
      shiftStart: undefined,
      currentCustomer: undefined
    }));
    setIsOnShift(false);
    setIsOnBreak(false);
    setShiftTime(0);
    setBreakTime(0);
    
    toast.success(`Shift selesai! Total waktu: ${totalHours}j ${totalMinutes}m. Terima kasih atas kerja keras Anda.`);
    setShowShiftDialog(false);
  };

  const handleStartBreak = (type: BreakType, duration: number, reason?: string) => {
    setCounterState(prev => ({
      ...prev,
      status: 'break',
      breakType: type,
      breakStart: new Date(),
      breakDuration: duration,
      breakReason: reason
    }));
    setIsOnBreak(true);
    setBreakTime(0);
    
    const breakLabels = {
      toilet: 'Toilet',
      prayer: 'Sholat',
      lunch: 'Makan Siang',
      rest: 'Istirahat',
      meeting: 'Meeting',
      other: 'Lainnya'
    };
    
    toast.success(`Break ${breakLabels[type]} dimulai (${duration} menit)`);
    setShowBreakDialog(false);
    
    // Auto end break after duration (optional - for toilet breaks)
    if (type === 'toilet') {
      setTimeout(() => {
        if (isOnBreak) {
          handleEndBreak();
        }
      }, duration * 60 * 1000);
    }
  };

  const handleEndBreak = () => {
    const breakMinutes = Math.floor(breakTime / 60);
    
    setCounterState(prev => ({
      ...prev,
      status: 'active',
      breakType: undefined,
      breakStart: undefined,
      breakDuration: undefined,
      breakReason: undefined,
      lastActivity: new Date()
    }));
    setIsOnBreak(false);
    setBreakTime(0);
    
    toast.success(`Break selesai. Durasi: ${breakMinutes} menit. Siap melayani nasabah!`);
  };

  const handleMaintenanceMode = () => {
    setCounterState(prev => ({
      ...prev,
      status: prev.status === 'maintenance' ? 'active' : 'maintenance'
    }));
    toast.info(`Counter ${counterState.status === 'maintenance' ? 'keluar dari' : 'masuk'} mode maintenance`);
  };

  const getStatusColor = (status: CounterStatus) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'break': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'offline': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'closed': return 'bg-red-100 text-red-800 border-red-200';
      case 'maintenance': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: CounterStatus) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'break': return <Coffee className="h-4 w-4" />;
      case 'offline': return <Square className="h-4 w-4" />;
      case 'closed': return <AlertTriangle className="h-4 w-4" />;
      case 'maintenance': return <Settings className="h-4 w-4" />;
      default: return <Square className="h-4 w-4" />;
    }
  };

  const getBreakIcon = (type: BreakType) => {
    switch (type) {
      case 'toilet': return <Home className="h-4 w-4" />;
      case 'prayer': return <Moon className="h-4 w-4" />;
      case 'lunch': return <Coffee className="h-4 w-4" />;
      case 'rest': return <Heart className="h-4 w-4" />;
      case 'meeting': return <Users className="h-4 w-4" />;
      case 'other': return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const myQueue = queue.filter(q => q.counterId === counterState.id || 
    (counterState.status === 'active' && q.status === 'waiting')).slice(0, 8);

  const todayStats = {
    target: counterState.shiftTarget || 50,
    served: counterState.totalServed || 28,
    efficiency: counterState.efficiency || 87,
    satisfaction: counterState.customerSatisfaction || 4.6,
    avgServiceTime: counterState.averageServiceTime || 8.5,
    breakTime: breakRecords.reduce((total, br) => total + br.duration, 0),
    workingTime: Math.floor(shiftTime / 60) - breakRecords.reduce((total, br) => total + br.duration, 0)
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Kontrol Counter</h1>
          <p className="text-gray-600">Kelola status counter, shift, dan performa layanan Anda</p>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {counterState.location}
            </div>
            <div className="flex items-center gap-1">
              <Building className="h-4 w-4" />
              {user?.branch || 'BANK KCU Sudirman'}
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowPerformanceDialog(true)}>
            <BarChart3 className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowSettingsDialog(true)}>
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Counter Status */}
      <Card className={`border-2 ${counterState.status === 'active' ? 'border-green-200 bg-green-50' : 
                                   counterState.status === 'break' ? 'border-yellow-200 bg-yellow-50' :
                                   counterState.status === 'maintenance' ? 'border-purple-200 bg-purple-50' :
                                   'border-gray-200 bg-gray-50'}`}>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-6 w-6" />
                {counterState.name} - {counterState.type}
              </CardTitle>
              <CardDescription>
                Staff: {counterState.staffName || 'Tidak ada'} 
                {counterState.staffId && (
                  <span className="ml-2 text-xs">({counterState.staffId})</span>
                )}
              </CardDescription>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge className={`${getStatusColor(counterState.status)} text-lg px-4 py-2`}>
                <span className="flex items-center gap-2">
                  {getStatusIcon(counterState.status)}
                  {counterState.status.toUpperCase()}
                </span>
              </Badge>
              {isOnShift && (
                <div className="text-right">
                  <div className="text-sm text-gray-600">Shift Duration</div>
                  <div className="font-mono text-lg font-bold">{formatTime(shiftTime)}</div>
                </div>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="schedule">Schedule</TabsTrigger>
              <TabsTrigger value="queue">My Queue</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Shift Timer */}
                <div className="text-center p-6 bg-white rounded-lg border">
                  <Label className="text-sm text-gray-600">Waktu Shift</Label>
                  <div className="text-4xl font-bold text-blue-600 my-2">
                    {formatTime(shiftTime)}
                  </div>
                  <div className="text-sm text-gray-500">
                    {isOnShift ? 'Sedang bertugas' : 'Belum dimulai'}
                  </div>
                  {isOnShift && counterState.shiftTarget && (
                    <div className="mt-4">
                      <Progress 
                        value={(todayStats.served / todayStats.target) * 100} 
                        className="h-2" 
                      />
                      <div className="text-xs text-gray-500 mt-1">
                        Target: {todayStats.served}/{todayStats.target}
                      </div>
                    </div>
                  )}
                </div>

                {/* Break Timer */}
                <div className="text-center p-6 bg-white rounded-lg border">
                  <Label className="text-sm text-gray-600">Waktu Break</Label>
                  <div className="text-4xl font-bold text-yellow-600 my-2">
                    {formatTime(breakTime)}
                  </div>
                  <div className="text-sm text-gray-500">
                    {isOnBreak ? `Break ${counterState.breakType}` : 'Tidak break'}
                  </div>
                  {isOnBreak && counterState.breakDuration && (
                    <div className="mt-4">
                      <Progress 
                        value={(breakTime / 60 / counterState.breakDuration) * 100} 
                        className="h-2" 
                      />
                      <div className="text-xs text-gray-500 mt-1">
                        {Math.floor(breakTime / 60)}/{counterState.breakDuration} menit
                      </div>
                    </div>
                  )}
                </div>

                {/* Performance */}
                <div className="text-center p-6 bg-white rounded-lg border">
                  <Label className="text-sm text-gray-600">Nasabah Dilayani</Label>
                  <div className="text-4xl font-bold text-green-600 my-2">
                    {todayStats.served}
                  </div>
                  <div className="text-sm text-gray-500">
                    Efisiensi: {todayStats.efficiency}%
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-center gap-1">
                      {Array.from({length: 5}, (_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < Math.floor(todayStats.satisfaction) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">{todayStats.satisfaction}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex gap-3 flex-wrap justify-center">
                {!isOnShift ? (
                  <Dialog open={showShiftDialog} onOpenChange={setShowShiftDialog}>
                    <DialogTrigger asChild>
                      <Button className="bg-green-600 hover:bg-green-700" size="lg">
                        <LogIn className="mr-2 h-5 w-5" />
                        Mulai Shift
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Mulai Shift</DialogTitle>
                        <DialogDescription>
                          Aktivasi counter untuk mulai melayani nasabah
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">Informasi Shift:</h4>
                          <div className="text-sm space-y-1">
                            <div>Counter: {counterState.name}</div>
                            <div>Staff: {user?.name}</div>
                            <div>Target hari ini: 50 nasabah</div>
                            <div>Jam mulai: {new Date().toLocaleTimeString()}</div>
                          </div>
                        </div>
                        
                        <Alert>
                          <CheckCircle className="h-4 w-4" />
                          <AlertDescription>
                            Pastikan Anda siap untuk melayani nasabah. Timer shift akan dimulai sekarang.
                          </AlertDescription>
                        </Alert>
                        
                        <div className="flex gap-2">
                          <Button onClick={handleStartShift} className="flex-1 bg-green-600 hover:bg-green-700">
                            <LogIn className="mr-2 h-4 w-4" />
                            Mulai Shift
                          </Button>
                          <Button variant="outline" onClick={() => setShowShiftDialog(false)} className="flex-1">
                            Batal
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                ) : (
                  <>
                    {!isOnBreak ? (
                      <>
                        <Dialog open={showBreakDialog} onOpenChange={setShowBreakDialog}>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="lg">
                              <Coffee className="mr-2 h-5 w-5" />
                              Request Break
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Request Break</DialogTitle>
                              <DialogDescription>
                                Pilih jenis dan durasi break yang diperlukan
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label>Jenis Break</Label>
                                <Select value={selectedBreakType} onValueChange={(value: BreakType) => setSelectedBreakType(value)}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="toilet">
                                      <div className="flex items-center gap-2">
                                        <Home className="h-4 w-4" />
                                        Toilet (5 menit)
                                      </div>
                                    </SelectItem>
                                    <SelectItem value="prayer">
                                      <div className="flex items-center gap-2">
                                        <Moon className="h-4 w-4" />
                                        Sholat (15 menit)
                                      </div>
                                    </SelectItem>
                                    <SelectItem value="lunch">
                                      <div className="flex items-center gap-2">
                                        <Coffee className="h-4 w-4" />
                                        Makan Siang (30 menit)
                                      </div>
                                    </SelectItem>
                                    <SelectItem value="rest">
                                      <div className="flex items-center gap-2">
                                        <Heart className="h-4 w-4" />
                                        Istirahat (15 menit)
                                      </div>
                                    </SelectItem>
                                    <SelectItem value="meeting">
                                      <div className="flex items-center gap-2">
                                        <Users className="h-4 w-4" />
                                        Meeting (Custom)
                                      </div>
                                    </SelectItem>
                                    <SelectItem value="other">
                                      <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4" />
                                        Lainnya (Custom)
                                      </div>
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>

                              {['meeting', 'other'].includes(selectedBreakType) && (
                                <>
                                  <div>
                                    <Label>Durasi (menit)</Label>
                                    <Input
                                      type="number"
                                      value={customBreakDuration}
                                      onChange={(e) => setCustomBreakDuration(Number(e.target.value))}
                                      min="1"
                                      max="60"
                                    />
                                  </div>
                                  <div>
                                    <Label>Alasan/Keterangan</Label>
                                    <Textarea
                                      value={breakReason}
                                      onChange={(e) => setBreakReason(e.target.value)}
                                      placeholder="Alasan atau keterangan break..."
                                      rows={3}
                                    />
                                  </div>
                                </>
                              )}

                              <div className="bg-yellow-50 p-4 rounded-lg">
                                <h4 className="font-medium mb-2">Informasi Break:</h4>
                                <div className="text-sm space-y-1">
                                  <div>Total break hari ini: {formatDuration(todayStats.breakTime)}</div>
                                  <div>Waktu kerja efektif: {formatDuration(todayStats.workingTime)}</div>
                                  <div>Break terakhir: {breakRecords[breakRecords.length - 1]?.endTime?.toLocaleTimeString() || 'Belum ada'}</div>
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <Button 
                                  onClick={() => {
                                    const duration = selectedBreakType === 'toilet' ? 5 :
                                                   selectedBreakType === 'prayer' ? 15 :
                                                   selectedBreakType === 'lunch' ? 30 : 
                                                   selectedBreakType === 'rest' ? 15 :
                                                   customBreakDuration;
                                    handleStartBreak(selectedBreakType, duration, breakReason);
                                  }}
                                  className="flex-1"
                                >
                                  <Coffee className="mr-2 h-4 w-4" />
                                  Mulai Break
                                </Button>
                                <Button variant="outline" onClick={() => setShowBreakDialog(false)} className="flex-1">
                                  Batal
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Button onClick={handleMaintenanceMode} variant="outline" size="lg">
                          <Settings className="mr-2 h-5 w-5" />
                          {counterState.status === 'maintenance' ? 'Exit Maintenance' : 'Maintenance'}
                        </Button>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="destructive" size="lg">
                              <LogOut className="mr-2 h-5 w-5" />
                              Akhiri Shift
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Akhiri Shift</DialogTitle>
                              <DialogDescription>
                                Yakin ingin mengakhiri shift? Pastikan tidak ada nasabah yang sedang menunggu.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="bg-gray-50 p-4 rounded-lg">
                                <h4 className="font-medium mb-2">Ringkasan Shift Hari Ini:</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span>Durasi total:</span>
                                    <span>{formatTime(shiftTime)}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Nasabah dilayani:</span>
                                    <span>{todayStats.served}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Target tercapai:</span>
                                    <span>{Math.round((todayStats.served / todayStats.target) * 100)}%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Rata-rata layanan:</span>
                                    <span>{todayStats.avgServiceTime} menit</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Efisiensi:</span>
                                    <span>{todayStats.efficiency}%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Total break:</span>
                                    <span>{formatDuration(todayStats.breakTime)}</span>
                                  </div>
                                </div>
                              </div>
                              
                              <Alert>
                                <CheckCircle className="h-4 w-4" />
                                <AlertDescription>
                                  Performa Anda hari ini sangat baik! Terima kasih atas dedikasi Anda.
                                </AlertDescription>
                              </Alert>
                              
                              <div className="flex gap-2">
                                <Button onClick={handleEndShift} variant="destructive" className="flex-1">
                                  <LogOut className="mr-2 h-4 w-4" />
                                  Akhiri Shift
                                </Button>
                                <Button variant="outline" className="flex-1">
                                  Batal
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </>
                    ) : (
                      <Button onClick={handleEndBreak} className="bg-yellow-600 hover:bg-yellow-700" size="lg">
                        <CheckCircle className="mr-2 h-5 w-5" />
                        Selesai Break ({Math.floor(breakTime / 60)}m)
                      </Button>
                    )}
                  </>
                )}
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Performa Hari Ini</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-600">Target Harian</span>
                          <span className="text-sm font-medium">{todayStats.served}/{todayStats.target}</span>
                        </div>
                        <Progress value={(todayStats.served / todayStats.target) * 100} className="h-2" />
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-600">Efisiensi</span>
                          <span className="text-sm font-medium">{todayStats.efficiency}%</span>
                        </div>
                        <Progress value={todayStats.efficiency} className="h-2" />
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-600">Kepuasan Customer</span>
                          <span className="text-sm font-medium">{todayStats.satisfaction}/5</span>
                        </div>
                        <Progress value={(todayStats.satisfaction / 5) * 100} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Statistik Waktu</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-lg font-bold text-blue-600">{formatDuration(todayStats.workingTime)}</div>
                          <div className="text-xs text-blue-600">Waktu Kerja</div>
                        </div>
                        <div className="text-center p-3 bg-yellow-50 rounded-lg">
                          <div className="text-lg font-bold text-yellow-600">{formatDuration(todayStats.breakTime)}</div>
                          <div className="text-xs text-yellow-600">Total Break</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-lg font-bold text-green-600">{todayStats.avgServiceTime}m</div>
                          <div className="text-xs text-green-600">Avg Service</div>
                        </div>
                        <div className="text-center p-3 bg-purple-50 rounded-lg">
                          <div className="text-lg font-bold text-purple-600">{breakRecords.length}</div>
                          <div className="text-xs text-purple-600">Total Breaks</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Riwayat Break Hari Ini</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Jenis</TableHead>
                        <TableHead>Waktu Mulai</TableHead>
                        <TableHead>Durasi</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Keterangan</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {breakRecords.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getBreakIcon(record.type)}
                              {record.type}
                            </div>
                          </TableCell>
                          <TableCell>{record.startTime.toLocaleTimeString()}</TableCell>
                          <TableCell>{record.duration} menit</TableCell>
                          <TableCell>
                            <Badge className={record.approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                              {record.approved ? 'Approved' : 'Pending'}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-gray-600">{record.reason}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="schedule" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Jadwal Shift Minggu Ini</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].map((day, index) => {
                        const isToday = index === new Date().getDay() - 1;
                        return (
                          <div key={day} className={`flex items-center justify-between p-3 rounded-lg ${isToday ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'}`}>
                            <div className="flex items-center gap-3">
                              <Calendar1 className="h-4 w-4 text-gray-500" />
                              <span className={`font-medium ${isToday ? 'text-blue-600' : ''}`}>{day}</span>
                              {isToday && <Badge variant="outline">Hari ini</Badge>}
                            </div>
                            <div className="text-sm text-gray-600">
                              {index < 5 ? '08:00 - 17:00' : index === 5 ? '08:00 - 12:00' : 'Libur'}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Shift Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Shift Hari Ini:</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Mulai:</span>
                            <span>{counterState.shiftStart?.toLocaleTimeString() || 'Belum mulai'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Target:</span>
                            <span>{counterState.shiftTarget || 50} nasabah</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Progress:</span>
                            <span>{todayStats.served} dilayani</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Weekly Performance</Label>
                        <div className="grid grid-cols-7 gap-1">
                          {[85, 92, 88, 90, 87, 0, 0].map((perf, index) => (
                            <div key={index} className="text-center">
                              <div className={`h-16 bg-blue-500 rounded-t mb-1 ${index >= 5 ? 'opacity-30' : ''}`} 
                                   style={{ height: `${perf * 0.6}px` }}>
                              </div>
                              <span className="text-xs text-gray-600">
                                {['S', 'S', 'R', 'K', 'J', 'S', 'M'][index]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="queue" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Antrian Counter Saya
                  </CardTitle>
                  <CardDescription>
                    Daftar nasabah yang akan dilayani di {counterState.name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {myQueue.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <Users className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                      <h3 className="text-lg font-semibold mb-2">Tidak ada antrian</h3>
                      <p>Tidak ada nasabah yang menunggu di counter ini</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {myQueue.map((item, index) => (
                        <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="text-center">
                              <div className="text-xs text-gray-500">#{index + 1}</div>
                              <Badge variant="outline" className="font-mono font-bold">
                                {item.queueNumber}
                              </Badge>
                            </div>
                            <div>
                              <div className="font-medium">{item.customerName || 'Customer'}</div>
                              <div className="text-sm text-gray-600">{item.serviceName}</div>
                              <div className="text-xs text-gray-500 flex items-center gap-2">
                                <Clock className="h-3 w-3" />
                                Tunggu: {Math.floor((new Date().getTime() - item.createdAt.getTime()) / 60000)} menit
                                <Phone className="h-3 w-3" />
                                {item.customerPhone}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className={getStatusColor(item.status as CounterStatus)}>
                              {item.status}
                            </Badge>
                            <div className="text-xs text-gray-500 mt-1">
                              Est: {item.estimatedTime} min
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Info Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="font-semibold capitalize">{counterState.status}</p>
              </div>
              <Activity className={`h-6 w-6 ${counterState.status === 'active' ? 'text-green-500' : 
                                                counterState.status === 'break' ? 'text-yellow-500' : 
                                                'text-gray-500'}`} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Shift Start</p>
                <p className="font-semibold">
                  {counterState.shiftStart ? counterState.shiftStart.toLocaleTimeString() : '-'}
                </p>
              </div>
              <Clock className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">My Queue</p>
                <p className="font-semibold">{myQueue.length}</p>
              </div>
              <Users className="h-6 w-6 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today Target</p>
                <p className="font-semibold">{Math.round((todayStats.served / todayStats.target) * 100)}%</p>
              </div>
              <Target className="h-6 w-6 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Dialog */}
      <Dialog open={showPerformanceDialog} onOpenChange={setShowPerformanceDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Performance Analytics</DialogTitle>
            <DialogDescription>
              Analisis detailperforma dan produktivitas Anda
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{todayStats.served}</div>
                <div className="text-sm text-blue-600">Nasabah Dilayani</div>
                <div className="text-xs text-gray-500">Target: {todayStats.target}</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{todayStats.efficiency}%</div>
                <div className="text-sm text-green-600">Efisiensi</div>
                <div className="text-xs text-gray-500">Target: 85%</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">{todayStats.satisfaction}</div>
                <div className="text-sm text-yellow-600">Rating</div>
                <div className="text-xs text-gray-500">Target: 4.5</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Weekly Trend</h4>
                <div className="grid grid-cols-7 gap-2">
                  {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day, index) => (
                    <div key={day} className="text-center">
                      <div className="h-20 bg-blue-500 rounded-t mb-1 flex items-end justify-center"
                           style={{ height: `${60 + Math.random() * 40}px` }}>
                        <span className="text-xs text-white mb-1">{Math.round(80 + Math.random() * 20)}</span>
                      </div>
                      <span className="text-xs text-gray-600">{day}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Service Time Distribution</h4>
                <div className="space-y-2">
                  {[
                    { range: '0-5 min', count: 12, color: 'bg-green-500' },
                    { range: '5-10 min', count: 18, color: 'bg-blue-500' },
                    { range: '10-15 min', count: 8, color: 'bg-yellow-500' },
                    { range: '15+ min', count: 3, color: 'bg-red-500' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="text-sm w-16">{item.range}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-4">
                        <div 
                          className={`${item.color} h-4 rounded-full`}
                          style={{ width: `${(item.count / 20) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm w-8">{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button onClick={() => setShowPerformanceDialog(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Pengaturan Counter</DialogTitle>
            <DialogDescription>
              Konfigurasi preferensi dan pengaturan counter Anda
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Notifikasi Suara</Label>
                <p className="text-sm text-gray-600">Suara saat ada antrian baru</p>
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
                <Label>Reminder Break Otomatis</Label>
                <p className="text-sm text-gray-600">Pengingat break setiap 2 jam</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAutoBreakReminder(!autoBreakReminder)}
              >
                {autoBreakReminder ? <Bell className="h-4 w-4" /> : <Bell className="h-4 w-4 opacity-50" />}
              </Button>
            </div>

            <div>
              <Label>Target Harian</Label>
              <Input 
                type="number" 
                value={counterState.shiftTarget || 50}
                onChange={(e) => setCounterState(prev => ({...prev, shiftTarget: Number(e.target.value)}))}
                min="1"
                max="100"
              />
            </div>

            <div>
              <Label>Catatan Counter</Label>
              <Textarea 
                placeholder="Catatan atau informasi khusus untuk counter ini..."
                rows={3}
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Button className="flex-1">
              <CheckCircle className="mr-2 h-4 w-4" />
              Simpan Pengaturan
            </Button>
            <Button variant="outline" onClick={() => setShowSettingsDialog(false)} className="flex-1">
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
