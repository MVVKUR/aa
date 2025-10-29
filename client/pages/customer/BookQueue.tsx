import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  CheckCircle, 
  ArrowRight,
  ArrowLeft,
  QrCode,
  Download,
  Share2,
  Info,
  Star,
  Phone,
  Navigation,
  Wifi,
  Car,
  Accessibility,
  Coffee,
  AlertTriangle,
  CreditCard,
  FileText,
  User,
  Mail,
  Smartphone,
  Building,
  Timer,
  Target,
  Activity,
  Zap
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

interface CustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  identityNumber: string;
  purpose: string;
  notes: string;
}

export default function BookQueue() {
  const [step, setStep] = useState(1); // 1: Service, 2: Branch, 3: Time, 4: Details, 5: Success
  const [selectedService, setSelectedService] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [bookingType, setBookingType] = useState<'appointment' | 'queue'>('appointment');
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    fullName: '',
    phone: '',
    email: '',
    identityNumber: '',
    purpose: '',
    notes: ''
  });
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([]);
  const [priorityService, setPriorityService] = useState(false);
  
  const { services, branches, createBooking, getWaitTime } = useQueue();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Enhanced time slots with capacity
  const timeSlots = [
    { time: "08:00 - 08:30", available: 5, total: 8 },
    { time: "08:30 - 09:00", available: 3, total: 8 },
    { time: "09:00 - 09:30", available: 8, total: 8 },
    { time: "09:30 - 10:00", available: 2, total: 8 },
    { time: "10:00 - 10:30", available: 6, total: 8 },
    { time: "10:30 - 11:00", available: 0, total: 8 },
    { time: "11:00 - 11:30", available: 4, total: 8 },
    { time: "11:30 - 12:00", available: 7, total: 8 },
    { time: "13:00 - 13:30", available: 5, total: 8 },
    { time: "13:30 - 14:00", available: 3, total: 8 },
    { time: "14:00 - 14:30", available: 1, total: 8 },
    { time: "14:30 - 15:00", available: 6, total: 8 }
  ];

  // Generate next 14 days
  const getNextFourteenDays = () => {
    const days = [];
    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      
      // Skip weekends for demo
      if (date.getDay() === 0 || date.getDay() === 6) continue;
      
      const isHoliday = [1, 17].includes(date.getDate()); // Mock holidays
      
      days.push({
        value: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('id-ID', { 
          weekday: 'long', 
          day: 'numeric', 
          month: 'long' 
        }),
        shortLabel: date.toLocaleDateString('id-ID', { 
          weekday: 'short', 
          day: 'numeric', 
          month: 'short' 
        }),
        isToday: i === 0,
        isTomorrow: i === 1,
        isHoliday,
        isAvailable: !isHoliday && i > 0 // Today is not available for demo
      });
    }
    return days;
  };

  const selectedServiceData = services.find(s => s.id === selectedService);
  const selectedBranchData = branches.find(b => b.id === selectedBranch);

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      handleSubmitBooking();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmitBooking = async () => {
    if (!selectedService || !selectedBranch) {
      toast.error("Mohon lengkapi semua data booking");
      return;
    }

    // Validate booking type requirements
    if (bookingType === 'appointment' && (!selectedDate || !selectedTimeSlot)) {
      toast.error("Mohon pilih tanggal dan waktu untuk appointment");
      return;
    }

    if (!customerInfo.fullName || !customerInfo.phone) {
      toast.error("Mohon lengkapi informasi customer");
      return;
    }

    setIsLoading(true);

    try {
      const booking = await createBooking({
        serviceId: selectedService,
        branchId: selectedBranch,
        bookingType,
        appointmentDate: selectedDate ? new Date(selectedDate) : new Date(),
        timeSlot: selectedTimeSlot,
        customerData: {
          name: customerInfo.fullName,
          phone: customerInfo.phone,
          email: customerInfo.email,
          identityNumber: customerInfo.identityNumber,
          purpose: customerInfo.purpose,
          notes: customerInfo.notes
        },
        requiredDocuments: selectedDocuments,
        priorityService
      });

      setCreatedBooking(booking);
      setShowSuccessDialog(true);
      toast.success("Booking berhasil dibuat!");
    } catch (error) {
      toast.error("Gagal membuat booking");
    } finally {
      setIsLoading(false);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return selectedService !== "";
      case 2: return selectedBranch !== "";
      case 3: 
        if (bookingType === 'queue') return true;
        return selectedDate !== "" && selectedTimeSlot !== "";
      case 4: return customerInfo.fullName !== "" && customerInfo.phone !== "";
      default: return false;
    }
  };

  const getProgressPercentage = () => {
    return (step / 4) * 100;
  };

  const getFacilityIcon = (facility: string) => {
    switch (facility.toLowerCase()) {
      case 'wifi': return <Wifi className="h-4 w-4" />;
      case 'parking': return <Car className="h-4 w-4" />;
      case 'wheelchair access': return <Accessibility className="h-4 w-4" />;
      case 'prayer room': return <Building className="h-4 w-4" />;
      case 'coffee': return <Coffee className="h-4 w-4" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  const getServiceCategoryColor = (category: string) => {
    switch (category) {
      case 'teller': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'customer_service': return 'bg-green-100 text-green-800 border-green-200';
      case 'priority_banking': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'corporate_banking': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTimeSlotStatus = (slot: any) => {
    if (slot.available === 0) return { color: 'bg-red-100 text-red-800', label: 'Penuh' };
    if (slot.available <= 2) return { color: 'bg-orange-100 text-orange-800', label: 'Terbatas' };
    return { color: 'bg-green-100 text-green-800', label: 'Tersedia' };
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Enhanced Progress Indicator */}
      <Card className="border-t-4 border-t-bank-blue">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Book Antrian</h1>
              <p className="text-gray-600">Proses booking antrian dalam {4 - step + 1} langkah lagi</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Progress</div>
              <div className="text-2xl font-bold text-bank-blue">{step}/4</div>
            </div>
          </div>
          
          <div className="space-y-3">
            <Progress value={getProgressPercentage()} className="h-2" />
            
            <div className="flex justify-between text-xs">
              {[
                { num: 1, label: 'Pilih Layanan' },
                { num: 2, label: 'Pilih Cabang' },
                { num: 3, label: 'Pilih Waktu' },
                { num: 4, label: 'Konfirmasi' }
              ].map((stepInfo) => (
                <div key={stepInfo.num} className={`flex items-center ${
                  step >= stepInfo.num ? 'text-bank-blue font-medium' : 'text-gray-400'
                }`}>
                  <div className={`
                    w-6 h-6 rounded-full flex items-center justify-center text-xs mr-2
                    ${step >= stepInfo.num 
                      ? 'bg-bank-blue text-white' 
                      : 'bg-gray-200 text-gray-500'
                    }
                  `}>
                    {stepInfo.num}
                  </div>
                  <span className="hidden sm:inline">{stepInfo.label}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step 1: Enhanced Service Selection */}
      {step === 1 && (
        <div className="space-y-6">
          {/* Booking Type Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Tipe Booking
              </CardTitle>
              <CardDescription>
                Pilih jenis booking yang sesuai kebutuhan Anda
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <Card 
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    bookingType === 'appointment' 
                      ? 'ring-2 ring-bank-blue bg-blue-50' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setBookingType('appointment')}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Calendar className="h-6 w-6 text-blue-600" />
                      <div>
                        <h3 className="font-semibold">Appointment</h3>
                        <p className="text-sm text-gray-600">Jadwal fixed dengan waktu tertentu</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Waktu pasti
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Tidak perlu menunggu lama
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Booking H-1
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    bookingType === 'queue' 
                      ? 'ring-2 ring-bank-blue bg-blue-50' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setBookingType('queue')}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Users className="h-6 w-6 text-green-600" />
                      <div>
                        <h3 className="font-semibold">Queue Booking</h3>
                        <p className="text-sm text-gray-600">Ambil nomor antrian untuk hari ini</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Langsung dilayani hari ini
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Estimasi waktu tunggu
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Fleksibel
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Service Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Pilih Layanan
              </CardTitle>
              <CardDescription>
                Pilih jenis layanan yang ingin Anda gunakan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <Card 
                    key={service.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedService === service.id 
                        ? 'ring-2 ring-bank-blue bg-blue-50' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedService(service.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-lg">{service.name}</h3>
                        <Badge className={getServiceCategoryColor(service.category)}>
                          {service.category.replace('_', ' ')}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{service.description}</p>
                      
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="flex items-center gap-2 text-xs">
                          <Clock className="h-3 w-3 text-blue-500" />
                          <span>~{service.estimatedDuration} menit</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <Timer className="h-3 w-3 text-orange-500" />
                          <span>Max {service.maxDuration} menit</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <Star className="h-3 w-3 text-yellow-500" />
                          <span>Priority {service.priorityLevel}/5</span>
                        </div>
                        {service.requiresAppointment && (
                          <div className="flex items-center gap-2 text-xs">
                            <Info className="h-3 w-3 text-purple-500" />
                            <span>Perlu booking</span>
                          </div>
                        )}
                      </div>

                      {service.requiredDocuments && service.requiredDocuments.length > 0 && (
                        <div className="border-t pt-3">
                          <div className="text-xs text-gray-600 mb-2">Dokumen yang diperlukan:</div>
                          <div className="flex flex-wrap gap-1">
                            {service.requiredDocuments.slice(0, 2).map((doc, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {doc}
                              </Badge>
                            ))}
                            {service.requiredDocuments.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{service.requiredDocuments.length - 2} lagi
                              </Badge>
                            )}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Step 2: Enhanced Branch Selection */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Pilih Cabang BANK
            </CardTitle>
            <CardDescription>
              Pilih cabang BANK yang paling mudah untuk Anda kunjungi
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              {branches.map((branch) => {
                const waitTime = selectedService ? getWaitTime(branch.id, selectedService) : 0;
                const capacityPercentage = (branch.currentQueue / 100) * 100;
                
                return (
                  <Card 
                    key={branch.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedBranch === branch.id 
                        ? 'ring-2 ring-bank-blue bg-blue-50' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedBranch(branch.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg">{branch.name}</h3>
                            <Badge variant={branch.isOpen ? 'default' : 'destructive'}>
                              {branch.isOpen ? 'Buka' : 'Tutup'}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{branch.address}</p>
                          <p className="text-xs text-gray-500">{branch.city}</p>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-2xl font-bold text-bank-blue">{branch.currentQueue}</div>
                          <div className="text-xs text-gray-500">orang mengantri</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Clock className="h-4 w-4 text-orange-500" />
                          </div>
                          <div className="text-sm font-medium">{branch.averageWaitTime} min</div>
                          <div className="text-xs text-gray-500">Rata-rata tunggu</div>
                        </div>
                        
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Users className="h-4 w-4 text-blue-500" />
                          </div>
                          <div className="text-sm font-medium">{Math.round(capacityPercentage)}%</div>
                          <div className="text-xs text-gray-500">Kapasitas</div>
                        </div>
                        
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Phone className="h-4 w-4 text-green-500" />
                          </div>
                          <div className="text-sm font-medium">{branch.phone}</div>
                          <div className="text-xs text-gray-500">Telepon</div>
                        </div>
                        
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Clock className="h-4 w-4 text-purple-500" />
                          </div>
                          <div className="text-sm font-medium">
                            {branch.operationalHours.open} - {branch.operationalHours.close}
                          </div>
                          <div className="text-xs text-gray-500">Jam buka</div>
                        </div>
                      </div>

                      {/* Branch facilities */}
                      {branch.facilities && branch.facilities.length > 0 && (
                        <div className="border-t pt-4">
                          <div className="text-sm font-medium mb-2">Fasilitas:</div>
                          <div className="flex flex-wrap gap-2">
                            {branch.facilities.map((facility, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                <div className="flex items-center gap-1">
                                  {getFacilityIcon(facility)}
                                  {facility}
                                </div>
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Capacity indicator */}
                      <div className="mt-4">
                        <div className="flex justify-between text-xs mb-1">
                          <span>Kapasitas saat ini</span>
                          <span>{branch.currentQueue}/100</span>
                        </div>
                        <Progress value={capacityPercentage} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Enhanced Date & Time Selection */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              {bookingType === 'appointment' ? 'Pilih Tanggal & Waktu' : 'Konfirmasi Queue Booking'}
            </CardTitle>
            <CardDescription>
              {bookingType === 'appointment' 
                ? 'Pilih jadwal kunjungan yang sesuai dengan waktu Anda'
                : 'Anda akan mengambil nomor antrian untuk hari ini'
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {bookingType === 'appointment' ? (
              <>
                {/* Date Selection */}
                <div className="space-y-4">
                  <Label className="text-base font-medium">Tanggal Kunjungan</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    {getNextFourteenDays().map((day) => (
                      <Button
                        key={day.value}
                        variant={selectedDate === day.value ? "default" : "outline"}
                        className={`h-auto p-3 text-left ${
                          !day.isAvailable ? 'opacity-50 cursor-not-allowed' : ''
                        } ${day.isHoliday ? 'border-red-200 bg-red-50' : ''}`}
                        onClick={() => day.isAvailable && setSelectedDate(day.value)}
                        disabled={!day.isAvailable}
                      >
                        <div className="w-full">
                          <div className="font-medium text-sm">{day.shortLabel.split(',')[0]}</div>
                          <div className="text-xs opacity-70">{day.shortLabel.split(',')[1]}</div>
                          {day.isToday && (
                            <Badge variant="secondary" className="text-xs mt-1 w-full">Hari ini</Badge>
                          )}
                          {day.isTomorrow && (
                            <Badge variant="outline" className="text-xs mt-1 w-full">Besok</Badge>
                          )}
                          {day.isHoliday && (
                            <Badge variant="destructive" className="text-xs mt-1 w-full">Libur</Badge>
                          )}
                        </div>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Time Slot Selection */}
                {selectedDate && (
                  <div className="space-y-4">
                    <Label className="text-base font-medium">Slot Waktu Tersedia</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      {timeSlots.map((slot) => {
                        const status = getTimeSlotStatus(slot);
                        const isAvailable = slot.available > 0;
                        
                        return (
                          <Button
                            key={slot.time}
                            variant={selectedTimeSlot === slot.time ? "default" : "outline"}
                            disabled={!isAvailable}
                            className={`h-auto p-4 ${!isAvailable ? 'opacity-50 cursor-not-allowed' : ''}`}
                            onClick={() => isAvailable && setSelectedTimeSlot(slot.time)}
                          >
                            <div className="text-center w-full">
                              <div className="font-medium">{slot.time}</div>
                              <div className="text-xs mt-1">
                                <Badge className={`${status.color} text-xs`}>
                                  {status.label}
                                </Badge>
                              </div>
                              <div className="text-xs opacity-70 mt-1">
                                {slot.available}/{slot.total} slot
                              </div>
                            </div>
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            ) : (
              // Queue booking info
              <div className="space-y-6">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Queue Booking untuk hari ini</strong><br />
                    Anda akan mendapatkan nomor antrian dan estimasi waktu tunggu berdasarkan kondisi antrian saat ini.
                  </AlertDescription>
                </Alert>

                {selectedBranchData && (
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="p-4 text-center">
                        <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-blue-600">{selectedBranchData.currentQueue}</div>
                        <div className="text-sm text-gray-600">Orang mengantri</div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-4 text-center">
                        <Clock className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-orange-600">{selectedBranchData.averageWaitTime}</div>
                        <div className="text-sm text-gray-600">Menit tunggu</div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="p-4 text-center">
                        <Zap className="h-8 w-8 text-green-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-green-600">
                          {selectedServiceData?.queuePrefix || 'A'}-{String(selectedBranchData.currentQueue + 1).padStart(3, '0')}
                        </div>
                        <div className="text-sm text-gray-600">Nomor antrian Anda</div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 4: Enhanced Customer Details & Confirmation */}
      {step === 4 && (
        <div className="space-y-6">
          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Informasi Customer
              </CardTitle>
              <CardDescription>
                Lengkapi data diri untuk konfirmasi booking
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">Nama Lengkap *</Label>
                  <Input
                    id="fullName"
                    placeholder="Nama sesuai identitas"
                    value={customerInfo.fullName}
                    onChange={(e) => setCustomerInfo(prev => ({...prev, fullName: e.target.value}))}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Nomor Telepon *</Label>
                  <Input
                    id="phone"
                    placeholder="08xxxxxxxxxx"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo(prev => ({...prev, phone: e.target.value}))}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@domain.com"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo(prev => ({...prev, email: e.target.value}))}
                  />
                </div>
                <div>
                  <Label htmlFor="identityNumber">Nomor Identitas (KTP/SIM)</Label>
                  <Input
                    id="identityNumber"
                    placeholder="16 digit nomor KTP"
                    value={customerInfo.identityNumber}
                    onChange={(e) => setCustomerInfo(prev => ({...prev, identityNumber: e.target.value}))}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="purpose">Tujuan Kunjungan</Label>
                <Select value={customerInfo.purpose} onValueChange={(value) => setCustomerInfo(prev => ({...prev, purpose: value}))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tujuan kunjungan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new_account">Pembukaan Rekening Baru</SelectItem>
                    <SelectItem value="loan_application">Pengajuan Kredit</SelectItem>
                    <SelectItem value="investment">Konsultasi Investasi</SelectItem>
                    <SelectItem value="complaint">Keluhan/Komplain</SelectItem>
                    <SelectItem value="general_inquiry">Informasi Umum</SelectItem>
                    <SelectItem value="card_services">Layanan Kartu</SelectItem>
                    <SelectItem value="other">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="notes">Catatan Tambahan</Label>
                <Textarea
                  id="notes"
                  placeholder="Informasi tambahan yang perlu disampaikan..."
                  value={customerInfo.notes}
                  onChange={(e) => setCustomerInfo(prev => ({...prev, notes: e.target.value}))}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Booking Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Ringkasan Booking</CardTitle>
              <CardDescription>
                Periksa kembali detail booking Anda sebelum konfirmasi
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm font-medium text-gray-600">Jenis Booking</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={bookingType === 'appointment' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                          {bookingType === 'appointment' ? 'Appointment' : 'Queue Booking'}
                        </Badge>
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm font-medium text-gray-600">Layanan</div>
                      <div className="font-semibold text-lg">{selectedServiceData?.name}</div>
                      <div className="text-sm text-gray-600">~{selectedServiceData?.estimatedDuration} menit</div>
                    </div>
                    
                    <div>
                      <div className="text-sm font-medium text-gray-600">Cabang</div>
                      <div className="font-semibold">{selectedBranchData?.name}</div>
                      <div className="text-sm text-gray-600">{selectedBranchData?.address}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {bookingType === 'appointment' ? (
                      <>
                        <div>
                          <div className="text-sm font-medium text-gray-600">Tanggal & Waktu</div>
                          <div className="font-semibold">
                            {selectedDate && new Date(selectedDate).toLocaleDateString('id-ID', { 
                              weekday: 'long', 
                              day: 'numeric', 
                              month: 'long', 
                              year: 'numeric' 
                            })}
                          </div>
                          <div className="text-sm text-gray-600">{selectedTimeSlot}</div>
                        </div>
                      </>
                    ) : (
                      <div>
                        <div className="text-sm font-medium text-gray-600">Tanggal</div>
                        <div className="font-semibold">Hari ini</div>
                        <div className="text-sm text-gray-600">{new Date().toLocaleDateString('id-ID')}</div>
                      </div>
                    )}
                    
                    <div>
                      <div className="text-sm font-medium text-gray-600">Estimasi Tunggu</div>
                      <div className="font-semibold">{selectedBranchData?.averageWaitTime || 0} menit</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Required Documents Checklist */}
              {selectedServiceData?.requiredDocuments && selectedServiceData.requiredDocuments.length > 0 && (
                <Alert>
                  <FileText className="h-4 w-4" />
                  <AlertDescription>
                    <div className="space-y-3">
                      <div><strong>Pastikan membawa dokumen berikut:</strong></div>
                      <div className="space-y-2">
                        {selectedServiceData.requiredDocuments.map((doc, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id={`doc-${index}`}
                              checked={selectedDocuments.includes(doc)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedDocuments(prev => [...prev, doc]);
                                } else {
                                  setSelectedDocuments(prev => prev.filter(d => d !== doc));
                                }
                              }}
                              className="rounded border-gray-300"
                            />
                            <label htmlFor={`doc-${index}`} className="text-sm">{doc}</label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={handleBack}
          disabled={step === 1}
          size="lg"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Button>
        
        <Button 
          onClick={handleNext}
          disabled={!canProceed() || isLoading}
          className="bg-bank-blue hover:bg-bank-blue-dark"
          size="lg"
        >
          {step === 4 ? (
            isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Memproses...
              </>
            ) : (
              <>
                <CheckCircle className="mr-2 h-4 w-4" />
                Konfirmasi Booking
              </>
            )
          ) : (
            <>
              Lanjutkan
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>

      {/* Enhanced Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-10 w-10 text-green-500" />
              </div>
            </div>
            <DialogTitle className="text-2xl">Booking Berhasil!</DialogTitle>
            <DialogDescription>
              {bookingType === 'appointment' 
                ? 'Appointment Anda telah berhasil dibuat dan dikonfirmasi'
                : 'Nomor antrian Anda telah berhasil dibuat'
              }
            </DialogDescription>
          </DialogHeader>
          
          {createdBooking && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-bank-blue to-blue-600 text-white p-6 rounded-lg text-center">
                <div className="text-sm opacity-90 mb-1">
                  {bookingType === 'appointment' ? 'Nomor Booking' : 'Nomor Antrian'}
                </div>
                <div className="text-2xl font-bold mb-2">
                  {createdBooking.bookingNumber}
                </div>
                <div className="text-sm opacity-90">
                  {selectedBranchData?.name}
                </div>
              </div>
              
              <div className="flex justify-center">
                <div className="w-40 h-40 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center shadow-sm">
                  <QrCode className="h-24 w-24 text-gray-400" />
                </div>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Layanan:</span>
                  <span className="font-medium">{selectedServiceData?.name}</span>
                </div>
                {bookingType === 'appointment' && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tanggal:</span>
                      <span className="font-medium">
                        {selectedDate && new Date(selectedDate).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Waktu:</span>
                      <span className="font-medium">{selectedTimeSlot}</span>
                    </div>
                  </>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimasi Tunggu:</span>
                  <span className="font-medium">~{selectedBranchData?.averageWaitTime} menit</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" />
                  Bagikan
                </Button>
              </div>
              
              <div className="space-y-2">
                <Button 
                  className="w-full bg-bank-blue hover:bg-bank-blue-dark"
                  onClick={() => navigate('/customer/bookings')}
                >
                  Lihat Semua Booking
                </Button>
                <Button 
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate('/customer/queue-status')}
                >
                  Cek Status Antrian
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
