import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Bell,
  Activity,
  Timer,
  Star,
  Target,
  Zap,
  Coffee,
  Play,
  Pause,
  RefreshCw,
  Phone,
  MessageSquare,
  User,
  Calendar,
  Award,
  Eye,
  ArrowRight,
  Shield,
  Smartphone,
  MonitorSpeaker,
  Volume2,
  Settings,
  FileText,
  Download,
  Share2,
  Filter,
  Search,
  MoreHorizontal,
  Home,
  Building,
  Headphones,
  Wifi,
  WifiOff
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

interface StaffMetrics {
  customersServedToday: number;
  totalCustomersServed: number;
  averageServiceTime: number;
  customerSatisfactionRating: number;
  efficiency: number;
  shiftDuration: number;
  breaksTaken: number;
  currentStreak: number;
  todayTarget: number;
  weeklyPerformance: number[];
}

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: any;
  action: () => void;
  color: string;
  disabled?: boolean;
}

export default function StaffDashboard() {
  const [isOnline, setIsOnline] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState("today");
  const [showNotifications, setShowNotifications] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [currentShiftTime, setCurrentShiftTime] = useState(0);
  
  const { queue, currentServing, branches } = useQueue();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Mock enhanced staff metrics
  const staffMetrics: StaffMetrics = {
    customersServedToday: 38,
    totalCustomersServed: 1247,
    averageServiceTime: 8.5,
    customerSatisfactionRating: 4.7,
    efficiency: 92,
    shiftDuration: 285, // minutes
    breaksTaken: 2,
    currentStreak: 12,
    todayTarget: 45,
    weeklyPerformance: [85, 88, 92, 89, 94, 91, 87]
  };

  // Enhanced queue statistics
  const queueStats = {
    total: queue.length,
    waiting: queue.filter(q => q.status === 'waiting').length,
    called: queue.filter(q => q.status === 'called').length,
    serving: queue.filter(q => q.status === 'serving').length,
    completed: queue.filter(q => q.status === 'completed').length,
    myQueue: queue.filter(q => q.assignedStaff === user?.employeeId || q.counterId === user?.counterId).length,
    priority: queue.filter(q => q.priority === 1).length,
    averageWaitTime: 12
  };

  // Real-time updates
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setLastRefresh(new Date());
        // Simulate real-time data updates
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  // Shift timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentShiftTime(prev => prev + 1);
    }, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const waitingQueue = queue.filter(q => q.status === 'waiting').slice(0, 8);
  const myActiveQueue = queue.filter(q => 
    (q.assignedStaff === user?.employeeId || q.counterId === user?.counterId) && 
    ['waiting', 'called', 'serving'].includes(q.status)
  );

  const quickActions: QuickAction[] = [
    {
      id: 'call-next',
      title: 'Panggil Antrian Berikutnya',
      description: 'Panggil nasabah berikutnya dalam antrian',
      icon: Bell,
      action: () => navigate('/staff/queue-management'),
      color: 'bg-blue-500 hover:bg-blue-600',
      disabled: queueStats.waiting === 0
    },
    {
      id: 'manage-queue',
      title: 'Kelola Antrian',
      description: 'Lihat dan kelola semua antrian',
      icon: Users,
      action: () => navigate('/staff/queue-management'),
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      id: 'counter-control',
      title: 'Kontrol Counter',
      description: 'Kelola status dan pengaturan counter',
      icon: Settings,
      action: () => navigate('/staff/counter-management'),
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      id: 'break-request',
      title: 'Request Break',
      description: 'Ajukan permintaan istirahat',
      icon: Coffee,
      action: () => navigate('/staff/counter-management'),
      color: 'bg-orange-500 hover:bg-orange-600'
    },
    {
      id: 'help-customer',
      title: 'Bantuan Nasabah',
      description: 'Hubungi customer support atau supervisor',
      icon: Headphones,
      action: () => toast.info("Menghubungi supervisor..."),
      color: 'bg-yellow-500 hover:bg-yellow-600'
    },
    {
      id: 'emergency',
      title: 'Emergency Alert',
      description: 'Kirim alert darurat ke supervisor',
      icon: AlertTriangle,
      action: () => toast.error("Alert darurat dikirim!"),
      color: 'bg-red-500 hover:bg-red-600'
    }
  ];

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getPerformanceColor = (value: number, target: number) => {
    if (value >= target) return 'text-green-600';
    if (value >= target * 0.8) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'called': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'serving': return 'bg-green-100 text-green-800 border-green-200';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const notifications = [
    { id: 1, type: 'info', message: 'Antrian A-123 telah menunggu lebih dari 15 menit', time: '2 menit lalu' },
    { id: 2, type: 'warning', message: 'Target harian 90% tercapai', time: '5 menit lalu' },
    { id: 3, type: 'success', message: 'Rating kepuasan customer meningkat', time: '10 menit lalu' }
  ];

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Staff</h1>
          <p className="text-gray-600">
            Selamat datang, <span className="font-medium">{user?.name}</span> - {user?.branch || 'BANK KCU Sudirman'}
          </p>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              {isOnline ? <Wifi className="h-4 w-4 text-green-500" /> : <WifiOff className="h-4 w-4 text-red-500" />}
              {isOnline ? 'Online' : 'Offline'}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Shift: {formatTime(currentShiftTime)}
            </div>
            <div className="flex items-center gap-1">
              <RefreshCw className="h-4 w-4" />
              Updated: {lastRefresh.toLocaleTimeString()}
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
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
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Status Alert */}
      {queueStats.priority > 0 && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>Perhatian!</strong> Ada {queueStats.priority} antrian prioritas yang perlu segera ditangani.
            <Button variant="link" className="p-0 ml-2 text-red-600" onClick={() => navigate('/staff/queue-management')}>
              Lihat Antrian
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Main KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Nasabah Dilayani</p>
                <p className="text-3xl font-bold text-gray-900">{staffMetrics.customersServedToday}</p>
                <div className="flex items-center mt-1">
                  <Progress 
                    value={(staffMetrics.customersServedToday / staffMetrics.todayTarget) * 100} 
                    className="h-2 w-16 mr-2" 
                  />
                  <span className="text-xs text-gray-500">
                    {Math.round((staffMetrics.customersServedToday / staffMetrics.todayTarget) * 100)}%
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rata-rata Waktu</p>
                <p className="text-3xl font-bold text-gray-900">{staffMetrics.averageServiceTime}m</p>
                <div className="flex items-center mt-1">
                  <TrendingDown className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-xs text-green-600">-2m dari kemarin</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Timer className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rating Kepuasan</p>
                <p className="text-3xl font-bold text-gray-900">{staffMetrics.customerSatisfactionRating}</p>
                <div className="flex items-center mt-1">
                  {Array.from({length: 5}, (_, i) => (
                    <Star key={i} className={`h-3 w-3 ${i < Math.floor(staffMetrics.customerSatisfactionRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                  ))}
                </div>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Award className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Efisiensi</p>
                <p className="text-3xl font-bold text-gray-900">{staffMetrics.efficiency}%</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-xs text-green-600">+5% minggu ini</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Aksi Cepat
              </CardTitle>
              <CardDescription>
                Akses cepat ke fungsi yang sering digunakan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Button
                      key={action.id}
                      variant="outline"
                      className={`h-auto p-4 flex flex-col items-center space-y-2 ${action.color} text-white border-0`}
                      onClick={action.action}
                      disabled={action.disabled}
                    >
                      <Icon className="h-6 w-6" />
                      <div className="text-center">
                        <div className="font-medium text-sm">{action.title}</div>
                        <div className="text-xs opacity-90">{action.description}</div>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Queue Overview */}
          <Tabs defaultValue="waiting" className="space-y-4">
            <div className="flex justify-between items-center">
              <TabsList>
                <TabsTrigger value="waiting">
                  Menunggu ({queueStats.waiting})
                </TabsTrigger>
                <TabsTrigger value="my-queue">
                  Antrian Saya ({myActiveQueue.length})
                </TabsTrigger>
                <TabsTrigger value="completed">
                  Selesai Hari Ini ({queueStats.completed})
                </TabsTrigger>
              </TabsList>
              <Button variant="outline" size="sm" onClick={() => navigate('/staff/queue-management')}>
                <Eye className="h-4 w-4 mr-2" />
                Lihat Semua
              </Button>
            </div>

            <TabsContent value="waiting">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Antrian Menunggu
                  </CardTitle>
                  <CardDescription>
                    Nasabah yang sedang menunggu untuk dilayani
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {waitingQueue.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Clock className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Tidak ada antrian saat ini</p>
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
                              <div className="font-medium">{item.customerName || 'Customer'}</div>
                              <div className="text-sm text-gray-600">{item.serviceName}</div>
                              <div className="text-xs text-gray-500 flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                Tunggu: {Math.floor((new Date().getTime() - item.createdAt.getTime()) / 60000)} menit
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            {item.priority === 1 && (
                              <Badge className="bg-red-100 text-red-800 border-red-200">
                                Prioritas
                              </Badge>
                            )}
                            <Badge className={getStatusColor(item.status)}>
                              {item.status === 'waiting' ? 'Menunggu' : item.status}
                            </Badge>
                            <Button 
                              size="sm" 
                              onClick={() => navigate('/staff/queue-management')}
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

            <TabsContent value="my-queue">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Antrian Saya
                  </CardTitle>
                  <CardDescription>
                    Antrian yang ditugaskan kepada Anda
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {myActiveQueue.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <User className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Tidak ada antrian yang ditugaskan</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {myActiveQueue.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center gap-4">
                            <Badge variant="outline" className="font-mono font-bold text-blue-600">
                              {item.queueNumber}
                            </Badge>
                            <div>
                              <div className="font-medium">{item.customerName || 'Customer'}</div>
                              <div className="text-sm text-gray-600">{item.serviceName}</div>
                              <div className="text-xs text-gray-500">
                                {item.status === 'serving' ? 'Sedang dilayani' : 
                                 item.status === 'called' ? 'Sudah dipanggil' : 'Menunggu dipanggil'}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Badge className={getStatusColor(item.status)}>
                              {item.status === 'serving' ? 'Dilayani' : 
                               item.status === 'called' ? 'Dipanggil' : 'Menunggu'}
                            </Badge>
                            <Button size="sm" variant="outline" onClick={() => navigate('/staff/queue-management')}>
                              <ArrowRight className="h-4 w-4" />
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
                    Selesai Hari Ini
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                    <p className="text-2xl font-bold text-green-600 mb-2">{staffMetrics.customersServedToday}</p>
                    <p className="text-gray-600">Nasabah berhasil dilayani hari ini</p>
                    <Button variant="outline" className="mt-4" onClick={() => navigate('/staff/queue-management')}>
                      Lihat Detail
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Performance Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Performa Hari Ini
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Target Harian</span>
                  <span className="font-semibold">{staffMetrics.customersServedToday} / {staffMetrics.todayTarget}</span>
                </div>
                <Progress value={(staffMetrics.customersServedToday / staffMetrics.todayTarget) * 100} className="h-2" />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Waktu Layanan</span>
                  <span className={`font-semibold ${getPerformanceColor(10, staffMetrics.averageServiceTime)}`}>
                    {staffMetrics.averageServiceTime} min
                  </span>
                </div>
                <Progress value={Math.max(0, 100 - (staffMetrics.averageServiceTime - 5) * 10)} className="h-2" />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Efisiensi</span>
                  <span className={`font-semibold ${getPerformanceColor(staffMetrics.efficiency, 85)}`}>
                    {staffMetrics.efficiency}%
                  </span>
                </div>
                <Progress value={staffMetrics.efficiency} className="h-2" />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Rating Kepuasan</span>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold">{staffMetrics.customerSatisfactionRating}</span>
                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                  </div>
                </div>
                <Progress value={(staffMetrics.customerSatisfactionRating / 5) * 100} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          {showNotifications && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notifikasi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-start gap-2">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notif.type === 'info' ? 'bg-blue-500' :
                          notif.type === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}></div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">{notif.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Branch Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Status Cabang
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">{queueStats.total}</div>
                  <div className="text-xs text-blue-600">Total Antrian</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">{queueStats.serving}</div>
                  <div className="text-xs text-green-600">Sedang Dilayani</div>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="text-lg font-bold text-yellow-600">{queueStats.waiting}</div>
                  <div className="text-xs text-yellow-600">Menunggu</div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="text-lg font-bold text-purple-600">{queueStats.averageWaitTime}m</div>
                  <div className="text-xs text-purple-600">Avg. Tunggu</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card>
            <CardHeader>
              <CardTitle>Link Cepat</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/staff/queue-management')}>
                <Users className="mr-2 h-4 w-4" />
                Kelola Antrian
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/staff/counter-management')}>
                <Settings className="mr-2 h-4 w-4" />
                Kontrol Counter
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Laporan Harian
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="mr-2 h-4 w-4" />
                Bantuan
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
