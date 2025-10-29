import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  BarChart3, 
  Users, 
  Building, 
  Clock, 
  TrendingUp, 
  TrendingDown,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Calendar,
  MapPin,
  Settings,
  RefreshCw,
  Download,
  Filter,
  Eye,
  Phone,
  Star,
  Zap,
  Target,
  Award,
  PieChart,
  LineChart,
  Bell,
  Shield,
  Wifi,
  WifiOff,
  Timer,
  UserCheck,
  UserX,
  Coffee,
  Pause,
  Play
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { toast } from "sonner";

interface DashboardStats {
  totalBranches: number;
  activeBranches: number;
  totalStaff: number;
  activeStaff: number;
  totalCustomers: number;
  servedCustomers: number;
  waitingCustomers: number;
  avgWaitTime: number;
  totalCounters: number;
  activeCounters: number;
  totalServices: number;
  activeServices: number;
  dailyTransactions: number;
  dailyRevenue: number;
  customerSatisfaction: number;
  systemUptime: number;
}

interface RealtimeData {
  currentQueue: number;
  averageServiceTime: number;
  peakHours: string;
  busyBranches: Array<{
    id: string;
    name: string;
    queueLength: number;
    waitTime: number;
    status: 'normal' | 'busy' | 'critical';
  }>;
  staffPerformance: Array<{
    id: string;
    name: string;
    customersServed: number;
    avgServiceTime: number;
    rating: number;
    status: 'active' | 'break' | 'offline';
  }>;
  serviceMetrics: Array<{
    service: string;
    count: number;
    avgTime: number;
    satisfaction: number;
  }>;
}

export default function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("today");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [realTimeEnabled, setRealTimeEnabled] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const { branches, services, queues } = useQueue();

  // Mock dashboard stats
  const dashboardStats: DashboardStats = {
    totalBranches: branches.length,
    activeBranches: branches.filter(b => b.isOpen).length,
    totalStaff: 45,
    activeStaff: 38,
    totalCustomers: 1250,
    servedCustomers: 987,
    waitingCustomers: 263,
    avgWaitTime: 12,
    totalCounters: 24,
    activeCounters: 18,
    totalServices: services.length,
    activeServices: services.filter(s => s.isActive).length,
    dailyTransactions: 1432,
    dailyRevenue: 2875000,
    customerSatisfaction: 4.3,
    systemUptime: 99.8
  };

  // Mock real-time data
  const realTimeData: RealtimeData = {
    currentQueue: 142,
    averageServiceTime: 8.5,
    peakHours: "10:00 - 12:00",
    busyBranches: [
      {
        id: 'branch-001',
        name: 'BANK KCU Sudirman',
        queueLength: 45,
        waitTime: 18,
        status: 'critical'
      },
      {
        id: 'branch-002',
        name: 'BANK KC Thamrin',
        queueLength: 32,
        waitTime: 12,
        status: 'busy'
      },
      {
        id: 'branch-003',
        name: 'BANK KC Kuningan',
        queueLength: 25,
        waitTime: 8,
        status: 'normal'
      }
    ],
    staffPerformance: [
      {
        id: 'staff-001',
        name: 'Jane Smith',
        customersServed: 28,
        avgServiceTime: 7.2,
        rating: 4.8,
        status: 'active'
      },
      {
        id: 'staff-002',
        name: 'John Doe',
        customersServed: 32,
        avgServiceTime: 9.1,
        rating: 4.5,
        status: 'active'
      },
      {
        id: 'staff-003',
        name: 'Alice Johnson',
        customersServed: 24,
        avgServiceTime: 6.8,
        rating: 4.9,
        status: 'break'
      }
    ],
    serviceMetrics: [
      { service: 'Teller Services', count: 450, avgTime: 6.2, satisfaction: 4.4 },
      { service: 'Customer Service', count: 280, avgTime: 12.5, satisfaction: 4.2 },
      { service: 'Priority Banking', count: 120, avgTime: 18.3, satisfaction: 4.7 },
      { service: 'Corporate Banking', count: 85, avgTime: 25.1, satisfaction: 4.6 }
    ]
  };

  // Auto-refresh function
  useEffect(() => {
    if (!realTimeEnabled) return;

    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [realTimeEnabled]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastUpdate(new Date());
    setIsRefreshing(false);
    toast.success("Dashboard data refreshed");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'busy': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'normal': return 'bg-green-100 text-green-800 border-green-200';
      case 'active': return 'bg-green-100 text-green-800';
      case 'break': return 'bg-yellow-100 text-yellow-800';
      case 'offline': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPerformanceIcon = (value: number, threshold: number) => {
    if (value > threshold) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (value < threshold * 0.8) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Activity className="h-4 w-4 text-blue-500" />;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Kelola sistem antrian digital BANK secara terpusat</p>
          <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
            <Activity className="h-4 w-4" />
            Last updated: {lastUpdate.toLocaleTimeString()}
            {realTimeEnabled && <Badge variant="outline" className="ml-2">Real-time</Badge>}
          </div>
        </div>
        
        <div className="flex gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Hari Ini</SelectItem>
              <SelectItem value="week">Minggu Ini</SelectItem>
              <SelectItem value="month">Bulan Ini</SelectItem>
              <SelectItem value="year">Tahun Ini</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => setRealTimeEnabled(!realTimeEnabled)}>
            {realTimeEnabled ? <Wifi className="mr-2 h-4 w-4" /> : <WifiOff className="mr-2 h-4 w-4" />}
            {realTimeEnabled ? 'Real-time ON' : 'Real-time OFF'}
          </Button>
          <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Cabang</p>
                <p className="text-3xl font-bold text-gray-900">{dashboardStats.totalBranches}</p>
                <p className="text-sm text-gray-500">
                  {dashboardStats.activeBranches} aktif
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Building className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <Progress value={(dashboardStats.activeBranches / dashboardStats.totalBranches) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Staff</p>
                <p className="text-3xl font-bold text-gray-900">{dashboardStats.totalStaff}</p>
                <p className="text-sm text-gray-500">
                  {dashboardStats.activeStaff} online
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4">
              <Progress value={(dashboardStats.activeStaff / dashboardStats.totalStaff) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Antrian Aktif</p>
                <p className="text-3xl font-bold text-gray-900">{realTimeData.currentQueue}</p>
                <p className="text-sm text-gray-500">
                  {formatTime(dashboardStats.avgWaitTime)} rata-rata tunggu
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              {getPerformanceIcon(dashboardStats.avgWaitTime, 15)}
              <span className="text-sm text-gray-500">Target: &lt; 15 menit</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Transaksi Hari Ini</p>
                <p className="text-3xl font-bold text-gray-900">{dashboardStats.dailyTransactions.toLocaleString()}</p>
                <p className="text-sm text-gray-500">
                  {formatCurrency(dashboardStats.dailyRevenue)}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span className="text-sm text-gray-500">+12% dari kemarin</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-2xl font-bold text-gray-900">{dashboardStats.customerSatisfaction}</p>
                  <div className="flex">
                    {Array.from({length: 5}, (_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(dashboardStats.customerSatisfaction) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </div>
              </div>
              <Award className="h-6 w-6 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">System Uptime</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardStats.systemUptime}%</p>
                <p className="text-sm text-green-600">System normal</p>
              </div>
              <Shield className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Counters</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardStats.activeCounters}/{dashboardStats.totalCounters}</p>
                <p className="text-sm text-gray-500">Counter operasional</p>
              </div>
              <Target className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics Tabs */}
      <Tabs defaultValue="branches" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="branches">Cabang</TabsTrigger>
          <TabsTrigger value="staff">Staff Performance</TabsTrigger>
          <TabsTrigger value="services">Layanan</TabsTrigger>
          <TabsTrigger value="realtime">Real-time Monitor</TabsTrigger>
        </TabsList>

        <TabsContent value="branches" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Status Cabang Real-time</CardTitle>
              <CardDescription>
                Monitor kondisi antrian dan performa cabang secara real-time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {realTimeData.busyBranches.map((branch) => (
                  <div key={branch.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Building className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{branch.name}</h3>
                        <p className="text-sm text-gray-500">{branch.queueLength} orang dalam antrian</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{formatTime(branch.waitTime)}</p>
                        <p className="text-xs text-gray-500">Estimasi tunggu</p>
                      </div>
                      <Badge className={getStatusColor(branch.status)}>
                        {branch.status === 'critical' ? 'Sangat Sibuk' : 
                         branch.status === 'busy' ? 'Sibuk' : 'Normal'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="staff" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Staff</CardTitle>
              <CardDescription>
                Performa staff terbaik berdasarkan rating dan efisiensi pelayanan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {realTimeData.staffPerformance.map((staff, index) => (
                  <div key={staff.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-blue-600">#{index + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{staff.name}</h3>
                        <p className="text-sm text-gray-500">{staff.customersServed} nasabah dilayani</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{formatTime(staff.avgServiceTime)}</p>
                        <p className="text-xs text-gray-500">Rata-rata layanan</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({length: 5}, (_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < Math.floor(staff.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        ))}
                        <span className="text-sm text-gray-600 ml-1">{staff.rating}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {staff.status === 'active' && <div className="w-2 h-2 bg-green-500 rounded-full"></div>}
                        {staff.status === 'break' && <Coffee className="h-4 w-4 text-yellow-500" />}
                        {staff.status === 'offline' && <div className="w-2 h-2 bg-gray-500 rounded-full"></div>}
                        <Badge className={getStatusColor(staff.status)}>
                          {staff.status === 'active' ? 'Aktif' : 
                           staff.status === 'break' ? 'Istirahat' : 'Offline'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Service Metrics</CardTitle>
              <CardDescription>
                Performa dan statistik untuk setiap jenis layanan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {realTimeData.serviceMetrics.map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-medium text-gray-900">{service.service}</h3>
                      <p className="text-sm text-gray-500">{service.count} transaksi hari ini</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-lg font-bold text-gray-900">{formatTime(service.avgTime)}</p>
                        <p className="text-xs text-gray-500">Avg Time</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center gap-1">
                          {Array.from({length: 5}, (_, i) => (
                            <Star key={i} className={`h-3 w-3 ${i < Math.floor(service.satisfaction) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <p className="text-xs text-gray-500">Satisfaction</p>
                      </div>
                      <div className="w-24">
                        <Progress value={service.satisfaction * 20} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="realtime" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Live Queue Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Current Queue</span>
                    <span className="text-2xl font-bold text-blue-600">{realTimeData.currentQueue}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Avg Service Time</span>
                    <span className="text-lg font-semibold text-gray-900">{realTimeData.averageServiceTime}m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Peak Hours</span>
                    <span className="text-lg font-semibold text-gray-900">{realTimeData.peakHours}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  System Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <div>
                      <p className="text-sm font-medium text-red-800">High Queue Alert</p>
                      <p className="text-xs text-red-600">BANK KCU Sudirman: 45 customers waiting</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <div>
                      <p className="text-sm font-medium text-yellow-800">Wait Time Warning</p>
                      <p className="text-xs text-yellow-600">Average wait time exceeds 15 minutes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <div>
                      <p className="text-sm font-medium text-green-800">All Systems Normal</p>
                      <p className="text-xs text-green-600">All counters operational</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Real-time Operations</CardTitle>
              <CardDescription>Monitor active operations across all branches</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Active Customers</h3>
                  <p className="text-3xl font-bold text-blue-600 mt-1">{dashboardStats.waitingCustomers}</p>
                  <p className="text-sm text-gray-500">Currently being served</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <UserCheck className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Completed Today</h3>
                  <p className="text-3xl font-bold text-green-600 mt-1">{dashboardStats.servedCustomers}</p>
                  <p className="text-sm text-gray-500">Successfully served</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Target className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Efficiency Rate</h3>
                  <p className="text-3xl font-bold text-purple-600 mt-1">94%</p>
                  <p className="text-sm text-gray-500">Service efficiency</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
