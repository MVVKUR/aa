import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  Calendar, 
  Clock, 
  MapPin, 
  QrCode, 
  Edit, 
  Trash2, 
  Download,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Search,
  Filter,
  RefreshCw,
  Bell,
  Star,
  Share2,
  Phone,
  Navigation,
  Timer,
  Users,
  Activity,
  BookOpen,
  FileText,
  Smartphone,
  CreditCard,
  Info,
  ArrowRight,
  Eye,
  Copy,
  Calendar1,
  CalendarX,
  CalendarCheck,
  History
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { format } from "date-fns";

export default function MyBookings() {
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [showQrDialog, setShowQrDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [showModifyDialog, setShowModifyDialog] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("date_desc");
  const [isLoading, setIsLoading] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  
  const { bookings, cancelBooking, modifyBooking } = useQueue();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Enhanced bookings data with more statuses and information
  const enhancedBookings = [
    {
      id: 'BK-2024-001',
      bookingNumber: 'BK-2024-001',
      serviceName: 'Pembukaan Rekening',
      serviceCategory: 'customer_service',
      branchName: 'BANK KCU Sudirman',
      branchAddress: 'Jl. Sudirman No. 1, Jakarta',
      appointmentDate: new Date('2024-01-20'),
      timeSlot: '10:00 - 10:30',
      status: 'confirmed',
      queueNumber: 'A-015',
      estimatedWaitTime: 15,
      customerPhone: user?.phone || '08123456789',
      customerName: 'John Doe',
      createdAt: new Date('2024-01-15'),
      notes: 'Pembukaan rekening tabungan baru',
      requiredDocuments: ['KTP', 'NPWP'],
      bookingType: 'appointment',
      canModify: true,
      canCancel: true,
      reminderSent: false
    },
    {
      id: 'BK-2024-002',
      bookingNumber: 'BK-2024-002',
      serviceName: 'Konsultasi Investasi',
      serviceCategory: 'priority_banking',
      branchName: 'BANK KC Thamrin',
      branchAddress: 'Jl. Thamrin No. 5, Jakarta',
      appointmentDate: new Date('2024-01-18'),
      timeSlot: '14:00 - 14:30',
      status: 'checked_in',
      queueNumber: 'B-008',
      estimatedWaitTime: 5,
      customerPhone: user?.phone || '08123456789',
      customerName: 'John Doe',
      createdAt: new Date('2024-01-10'),
      notes: 'Konsultasi produk investasi',
      requiredDocuments: ['KTP', 'Buku Tabungan'],
      bookingType: 'appointment',
      canModify: false,
      canCancel: false,
      reminderSent: true
    },
    {
      id: 'QU-2024-003',
      bookingNumber: 'QU-2024-003',
      serviceName: 'Teller Service',
      serviceCategory: 'teller',
      branchName: 'BANK KC Kuningan',
      branchAddress: 'Jl. Kuningan No. 10, Jakarta',
      appointmentDate: new Date('2024-01-15'),
      timeSlot: '09:15',
      status: 'completed',
      queueNumber: 'C-025',
      estimatedWaitTime: 0,
      customerPhone: user?.phone || '08123456789',
      customerName: 'John Doe',
      createdAt: new Date('2024-01-15'),
      notes: 'Setor tunai',
      requiredDocuments: [],
      bookingType: 'queue',
      canModify: false,
      canCancel: false,
      reminderSent: false,
      completedAt: new Date('2024-01-15T10:30:00'),
      rating: 5,
      feedback: 'Pelayanan sangat cepat dan ramah'
    },
    {
      id: 'BK-2024-004',
      bookingNumber: 'BK-2024-004',
      serviceName: 'Pengajuan KPR',
      serviceCategory: 'corporate_banking',
      branchName: 'BANK KCU Sudirman',
      branchAddress: 'Jl. Sudirman No. 1, Jakarta',
      appointmentDate: new Date('2024-01-12'),
      timeSlot: '11:00 - 11:30',
      status: 'cancelled',
      queueNumber: '',
      estimatedWaitTime: 0,
      customerPhone: user?.phone || '08123456789',
      customerName: 'John Doe',
      createdAt: new Date('2024-01-08'),
      notes: 'Pengajuan KPR rumah pertama',
      requiredDocuments: ['KTP', 'Slip Gaji', 'Rekening Koran'],
      bookingType: 'appointment',
      canModify: false,
      canCancel: false,
      reminderSent: false,
      cancelledAt: new Date('2024-01-11T14:00:00'),
      cancelReason: 'Berhalangan hadir karena sakit'
    }
  ];

  // Filter bookings for current user
  const userBookings = enhancedBookings.filter(booking => booking.customerPhone === user?.phone);

  // Apply search and filters
  const filteredBookings = userBookings.filter(booking => {
    const matchesSearch = searchTerm === "" || 
      booking.bookingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.branchName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === "all" || booking.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // Sort bookings
  const sortedBookings = [...filteredBookings].sort((a, b) => {
    switch (sortBy) {
      case 'date_desc':
        return new Date(b.appointmentDate).getTime() - new Date(a.appointmentDate).getTime();
      case 'date_asc':
        return new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime();
      case 'created_desc':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'status':
        return a.status.localeCompare(b.status);
      default:
        return 0;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'checked_in': return 'bg-green-100 text-green-800 border-green-200';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      case 'no_show': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'expired': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <Calendar1 className="h-4 w-4" />;
      case 'checked_in': return <Activity className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'cancelled': return <CalendarX className="h-4 w-4" />;
      case 'no_show': return <AlertCircle className="h-4 w-4" />;
      case 'expired': return <Clock className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'confirmed': return 'Terkonfirmasi';
      case 'checked_in': return 'Sudah Check-in';
      case 'completed': return 'Selesai';
      case 'cancelled': return 'Dibatalkan';
      case 'no_show': return 'Tidak Hadir';
      case 'expired': return 'Kedaluwarsa';
      default: return status;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'teller': return 'bg-blue-100 text-blue-800';
      case 'customer_service': return 'bg-green-100 text-green-800';
      case 'priority_banking': return 'bg-purple-100 text-purple-800';
      case 'corporate_banking': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    if (!cancelReason.trim()) {
      toast.error("Mohon berikan alasan pembatalan");
      return;
    }

    setIsLoading(true);
    try {
      await cancelBooking(bookingId, cancelReason);
      toast.success("Booking berhasil dibatalkan");
      setShowCancelDialog(false);
      setCancelReason("");
    } catch (error) {
      toast.error("Gagal membatalkan booking");
    } finally {
      setIsLoading(false);
    }
  };

  const handleModifyBooking = async () => {
    setIsLoading(true);
    try {
      // Mock modify booking
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Booking berhasil dimodifikasi");
      setShowModifyDialog(false);
    } catch (error) {
      toast.error("Gagal memodifikasi booking");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyBookingNumber = (bookingNumber: string) => {
    navigator.clipboard.writeText(bookingNumber);
    toast.success("Nomor booking berhasil disalin");
  };

  const activeBookings = sortedBookings.filter(b => 
    ['confirmed', 'checked_in'].includes(b.status)
  );
  
  const historyBookings = sortedBookings.filter(b => 
    ['completed', 'cancelled', 'no_show', 'expired'].includes(b.status)
  );

  const upcomingBookings = activeBookings.filter(b => 
    new Date(b.appointmentDate) > new Date()
  );

  const todayBookings = activeBookings.filter(b => {
    const today = new Date();
    const bookingDate = new Date(b.appointmentDate);
    return bookingDate.toDateString() === today.toDateString();
  });

  // Enhanced Booking Card Component
  const BookingCard = ({ booking, showActions = true }: { booking: any, showActions?: boolean }) => {
    const isUpcoming = new Date(booking.appointmentDate) > new Date();
    const isToday = new Date(booking.appointmentDate).toDateString() === new Date().toDateString();
    
    return (
      <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-bank-blue">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <CardTitle className="text-lg">{booking.serviceName}</CardTitle>
                <Badge className={getCategoryColor(booking.serviceCategory)}>
                  {booking.serviceCategory.replace('_', ' ')}
                </Badge>
              </div>
              <CardDescription className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {booking.branchName}
              </CardDescription>
            </div>
            <div className="text-right">
              <Badge className={getStatusColor(booking.status)}>
                <span className="flex items-center gap-1">
                  {getStatusIcon(booking.status)}
                  {getStatusLabel(booking.status)}
                </span>
              </Badge>
              {isToday && booking.status === 'confirmed' && (
                <Badge variant="outline" className="mt-2 bg-yellow-50 text-yellow-700 border-yellow-200">
                  Hari ini
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-500" />
              <span>
                {format(new Date(booking.appointmentDate), 'dd MMM yyyy')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gray-500" />
              <span>{booking.timeSlot}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-gray-500" />
              <span>{booking.bookingType === 'appointment' ? 'Appointment' : 'Queue'}</span>
            </div>
            {booking.estimatedWaitTime > 0 && (
              <div className="flex items-center gap-2">
                <Timer className="h-4 w-4 text-gray-500" />
                <span>~{booking.estimatedWaitTime} menit</span>
              </div>
            )}
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-xs text-gray-600 mb-1">Nomor Booking</div>
                <div className="font-mono font-semibold">{booking.bookingNumber}</div>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleCopyBookingNumber(booking.bookingNumber)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {booking.queueNumber && (
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="text-xs text-blue-600 mb-1">Nomor Antrian</div>
              <div className="font-mono font-bold text-blue-800">{booking.queueNumber}</div>
            </div>
          )}

          {/* Booking specific info */}
          {booking.status === 'completed' && booking.rating && (
            <div className="border-t pt-3">
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="text-sm font-medium">Rating: {booking.rating}/5</span>
              </div>
              {booking.feedback && (
                <p className="text-sm text-gray-600 italic">"{booking.feedback}"</p>
              )}
            </div>
          )}

          {booking.status === 'cancelled' && booking.cancelReason && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-sm">
                <strong>Alasan dibatalkan:</strong> {booking.cancelReason}
              </AlertDescription>
            </Alert>
          )}

          {showActions && (
            <div className="flex flex-wrap gap-2 pt-2 border-t">
              {booking.status === 'confirmed' && (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedBooking(booking);
                      setShowQrDialog(true);
                    }}
                  >
                    <QrCode className="mr-2 h-4 w-4" />
                    QR Code
                  </Button>
                  
                  {booking.canModify && isUpcoming && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedBooking(booking);
                        setShowModifyDialog(true);
                      }}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Ubah
                    </Button>
                  )}
                </>
              )}
              
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setSelectedBooking(booking);
                  setShowDetailsDialog(true);
                }}
              >
                <Eye className="mr-2 h-4 w-4" />
                Detail
              </Button>
              
              {booking.canCancel && ['confirmed'].includes(booking.status) && (
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => {
                    setSelectedBooking(booking);
                    setShowCancelDialog(true);
                  }}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Batalkan
                </Button>
              )}
              
              <Button size="sm" variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Saya</h1>
          <p className="text-gray-600">
            Kelola semua booking antrian dan appointment Anda
          </p>
        </div>
        <Button onClick={() => navigate('/customer/book')} className="bg-bank-blue hover:bg-bank-blue-dark">
          <Plus className="mr-2 h-4 w-4" />
          Booking Baru
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <Calendar1 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Booking</p>
                <p className="text-2xl font-bold text-gray-900">{userBookings.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <Activity className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Aktif</p>
                <p className="text-2xl font-bold text-green-600">{activeBookings.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Hari Ini</p>
                <p className="text-2xl font-bold text-orange-600">{todayBookings.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <CheckCircle className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Selesai</p>
                <p className="text-2xl font-bold text-purple-600">
                  {historyBookings.filter(b => b.status === 'completed').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari booking berdasarkan nomor, layanan, atau cabang..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="confirmed">Terkonfirmasi</SelectItem>
                <SelectItem value="checked_in">Sudah Check-in</SelectItem>
                <SelectItem value="completed">Selesai</SelectItem>
                <SelectItem value="cancelled">Dibatalkan</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date_desc">Tanggal Terbaru</SelectItem>
                <SelectItem value="date_asc">Tanggal Terlama</SelectItem>
                <SelectItem value="created_desc">Dibuat Terbaru</SelectItem>
                <SelectItem value="status">Status</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="active" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">
            Aktif ({activeBookings.length})
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            Mendatang ({upcomingBookings.length})
          </TabsTrigger>
          <TabsTrigger value="history">
            Riwayat ({historyBookings.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {todayBookings.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Calendar1 className="h-5 w-5" />
                Booking Hari Ini
              </h3>
              <div className="grid gap-4">
                {todayBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            </div>
          )}

          {activeBookings.filter(b => !todayBookings.includes(b)).length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Booking Aktif Lainnya
              </h3>
              <div className="grid gap-4">
                {activeBookings.filter(b => !todayBookings.includes(b)).map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            </div>
          )}

          {activeBookings.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tidak ada booking aktif
                </h3>
                <p className="text-gray-600 mb-4">
                  Belum ada booking yang sedang aktif atau terkonfirmasi
                </p>
                <Button onClick={() => navigate('/customer/book')}>
                  <Plus className="mr-2 h-4 w-4" />
                  Buat Booking Baru
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingBookings.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tidak ada booking mendatang
                </h3>
                <p className="text-gray-600 mb-4">
                  Belum ada booking untuk tanggal mendatang
                </p>
                <Button onClick={() => navigate('/customer/book')}>
                  <Plus className="mr-2 h-4 w-4" />
                  Buat Booking Baru
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {upcomingBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          {historyBookings.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <History className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Belum ada riwayat
                </h3>
                <p className="text-gray-600">
                  Riwayat booking akan tampil di sini setelah booking selesai
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {historyBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} showActions={false} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Enhanced QR Code Dialog */}
      <Dialog open={showQrDialog} onOpenChange={setShowQrDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader className="text-center">
            <DialogTitle>QR Code Check-in</DialogTitle>
            <DialogDescription>
              Scan QR code ini di kiosk cabang untuk check-in otomatis
            </DialogDescription>
          </DialogHeader>
          
          {selectedBooking && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-bank-blue to-blue-600 text-white p-4 rounded-lg text-center">
                <div className="text-sm opacity-90 mb-1">Booking Number</div>
                <div className="font-mono font-bold text-lg">
                  {selectedBooking.bookingNumber}
                </div>
              </div>
              
              <div className="flex justify-center">
                <div className="w-48 h-48 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center shadow-sm">
                  <QrCode className="h-32 w-32 text-gray-400" />
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Layanan:</span>
                  <span className="font-medium">{selectedBooking.serviceName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cabang:</span>
                  <span className="font-medium">{selectedBooking.branchName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tanggal:</span>
                  <span className="font-medium">
                    {format(new Date(selectedBooking.appointmentDate), 'dd MMM yyyy')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Waktu:</span>
                  <span className="font-medium">{selectedBooking.timeSlot}</span>
                </div>
              </div>
              
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription className="text-sm">
                  Pastikan tiba 15 menit sebelum jadwal untuk proses check-in yang lancar.
                </AlertDescription>
              </Alert>
              
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" />
                  Bagikan
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Cancel Booking Dialog */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Batalkan Booking</DialogTitle>
            <DialogDescription>
              Yakin ingin membatalkan booking ini? Aksi ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          
          {selectedBooking && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Detail Booking:</h4>
                <div className="text-sm space-y-1">
                  <div>Layanan: {selectedBooking.serviceName}</div>
                  <div>Cabang: {selectedBooking.branchName}</div>
                  <div>Tanggal: {format(new Date(selectedBooking.appointmentDate), 'dd MMM yyyy')}</div>
                  <div>Waktu: {selectedBooking.timeSlot}</div>
                </div>
              </div>

              <div>
                <Label htmlFor="cancelReason">Alasan Pembatalan *</Label>
                <Select value={cancelReason} onValueChange={setCancelReason}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih alasan pembatalan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emergency">Keperluan mendadak</SelectItem>
                    <SelectItem value="sick">Sakit</SelectItem>
                    <SelectItem value="work">Keperluan kerja</SelectItem>
                    <SelectItem value="travel">Perjalanan</SelectItem>
                    <SelectItem value="schedule_conflict">Bentrok jadwal</SelectItem>
                    <SelectItem value="other">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Booking yang dibatalkan kurang dari 2 jam sebelum jadwal akan dikenakan biaya administrasi.
                </AlertDescription>
              </Alert>
            </div>
          )}

          <div className="flex gap-3">
            <Button 
              onClick={() => selectedBooking && handleCancelBooking(selectedBooking.id)} 
              variant="destructive" 
              className="flex-1"
              disabled={isLoading || !cancelReason}
            >
              {isLoading ? "Membatalkan..." : "Batalkan Booking"}
            </Button>
            <Button variant="outline" onClick={() => setShowCancelDialog(false)} className="flex-1">
              Kembali
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Booking Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detail Booking</DialogTitle>
            <DialogDescription>
              Informasi lengkap booking Anda
            </DialogDescription>
          </DialogHeader>
          
          {selectedBooking && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Informasi Booking</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Nomor Booking:</span>
                        <span className="font-mono font-medium">{selectedBooking.bookingNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tipe:</span>
                        <span className="font-medium">{selectedBooking.bookingType === 'appointment' ? 'Appointment' : 'Queue'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <Badge className={getStatusColor(selectedBooking.status)}>
                          {getStatusLabel(selectedBooking.status)}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Dibuat:</span>
                        <span className="font-medium">{format(selectedBooking.createdAt, 'dd MMM yyyy, HH:mm')}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Layanan</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Nama:</span>
                        <span className="font-medium">{selectedBooking.serviceName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Kategori:</span>
                        <Badge className={getCategoryColor(selectedBooking.serviceCategory)}>
                          {selectedBooking.serviceCategory.replace('_', ' ')}
                        </Badge>
                      </div>
                      {selectedBooking.estimatedWaitTime > 0 && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Est. Tunggu:</span>
                          <span className="font-medium">{selectedBooking.estimatedWaitTime} menit</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Jadwal & Lokasi</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tanggal:</span>
                        <span className="font-medium">{format(new Date(selectedBooking.appointmentDate), 'dd MMM yyyy')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Waktu:</span>
                        <span className="font-medium">{selectedBooking.timeSlot}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cabang:</span>
                        <span className="font-medium">{selectedBooking.branchName}</span>
                      </div>
                      <div className="text-gray-600">
                        <span className="block">{selectedBooking.branchAddress}</span>
                      </div>
                    </div>
                  </div>

                  {selectedBooking.queueNumber && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Nomor Antrian</h4>
                      <div className="bg-blue-50 p-3 rounded-lg text-center">
                        <div className="text-2xl font-bold text-blue-800">
                          {selectedBooking.queueNumber}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {selectedBooking.requiredDocuments.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Dokumen yang Diperlukan</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedBooking.requiredDocuments.map((doc: string, index: number) => (
                      <Badge key={index} variant="outline">
                        <FileText className="mr-1 h-3 w-3" />
                        {doc}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {selectedBooking.notes && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Catatan</h4>
                  <div className="bg-gray-50 p-3 rounded-lg text-sm">
                    {selectedBooking.notes}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button onClick={() => setShowDetailsDialog(false)} className="flex-1">
                  Tutup
                </Button>
                {selectedBooking.status === 'confirmed' && (
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => navigate('/customer/queue-status')}
                  >
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Cek Status Antrian
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
