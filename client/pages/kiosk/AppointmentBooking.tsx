import React, { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Clock,
  CheckCircle,
  User,
  Building2,
  Phone,
  Mail,
  Star,
  AlertCircle,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { Badge } from "../../components/ui/badge";
import { useQueue } from "../../contexts/QueueContext";
import { Appointment } from "../../types/database";

interface AppointmentSlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
  staffName?: string;
  duration: number;
}

interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  requiresAppointment: boolean;
  availableSlots: number;
  estimatedDuration: number;
  staffRequired: "relationship_manager" | "advisor" | "specialist" | "general";
}

interface FormData {
  serviceCategory: string;
  customerType: string;
  fullName: string;
  phone: string;
  email: string;
  accountNumber?: string;
  companyName?: string;
  appointmentDate: string;
  appointmentTime: string;
  staffPreference?: string;
  purpose: string;
  notes?: string;
  priority: "normal" | "high" | "urgent";
}

const AppointmentBooking: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] =
    useState<ServiceCategory | null>(null);
  const [formData, setFormData] = useState<FormData>({
    serviceCategory: "",
    customerType: "",
    fullName: "",
    phone: "",
    email: "",
    accountNumber: "",
    companyName: "",
    appointmentDate: "",
    appointmentTime: "",
    staffPreference: "",
    purpose: "",
    notes: "",
    priority: "normal",
  });
  const [availableSlots, setAvailableSlots] = useState<AppointmentSlot[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [appointmentId, setAppointmentId] = useState<string>("");
  const { addToQueue } = useQueue();

  const serviceCategories: ServiceCategory[] = [
    {
      id: "wealth_management",
      title: "Wealth Management Consultation",
      description:
        "Konsultasi pengelolaan kekayaan dengan relationship manager",
      icon: Star,
      color: "bg-purple-600",
      requiresAppointment: true,
      availableSlots: 8,
      estimatedDuration: 60,
      staffRequired: "relationship_manager",
    },
    {
      id: "investment_advisory",
      title: "Investment Advisory",
      description: "Konsultasi investasi dengan certified financial advisor",
      icon: Building2,
      color: "bg-blue-600",
      requiresAppointment: true,
      availableSlots: 12,
      estimatedDuration: 45,
      staffRequired: "advisor",
    },
    {
      id: "corporate_lending",
      title: "Corporate Lending Discussion",
      description: "Diskusi fasilitas kredit korporat dengan credit specialist",
      icon: Building2,
      color: "bg-green-600",
      requiresAppointment: true,
      availableSlots: 6,
      estimatedDuration: 90,
      staffRequired: "specialist",
    },
    {
      id: "account_opening",
      title: "New Account Opening",
      description: "Pembukaan rekening baru dengan customer service",
      icon: User,
      color: "bg-orange-600",
      requiresAppointment: true,
      availableSlots: 15,
      estimatedDuration: 30,
      staffRequired: "general",
    },
    {
      id: "loan_application",
      title: "Loan Application Review",
      description: "Review aplikasi kredit dengan loan specialist",
      icon: Building2,
      color: "bg-red-600",
      requiresAppointment: true,
      availableSlots: 10,
      estimatedDuration: 75,
      staffRequired: "specialist",
    },
    {
      id: "financial_planning",
      title: "Financial Planning Session",
      description: "Sesi perencanaan keuangan komprehensif",
      icon: Star,
      color: "bg-teal-600",
      requiresAppointment: true,
      availableSlots: 8,
      estimatedDuration: 120,
      staffRequired: "advisor",
    },
  ];

  // Generate mock available slots for the next 14 days
  const generateAvailableSlots = (serviceId: string): AppointmentSlot[] => {
    const slots: AppointmentSlot[] = [];
    const today = new Date();

    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      // Skip weekends
      if (date.getDay() === 0 || date.getDay() === 6) continue;

      const dateStr = date.toISOString().split("T")[0];

      // Generate time slots from 9 AM to 4 PM
      const timeSlots = [
        "09:00",
        "10:00",
        "11:00",
        "13:00",
        "14:00",
        "15:00",
        "16:00",
      ];

      timeSlots.forEach((time, index) => {
        // Randomly make some slots unavailable
        const available = Math.random() > 0.3;

        slots.push({
          id: `${dateStr}-${time}`,
          date: dateStr,
          time,
          available,
          staffName: available ? getStaffName(serviceId, index) : undefined,
          duration: selectedService?.estimatedDuration || 60,
        });
      });
    }

    return slots;
  };

  const getStaffName = (serviceId: string, index: number): string => {
    const staffByService: Record<string, string[]> = {
      wealth_management: [
        "Amanda Sari, CFP",
        "Budi Hartono, CFA",
        "Citra Dewi, CFP",
      ],
      investment_advisory: [
        "David Lim, CFA",
        "Elena Putri, CFP",
        "Faisal Ahmad, CFA",
      ],
      corporate_lending: [
        "Grace Tan, CRM",
        "Hendra Wijaya, CRM",
        "Indira Sari, CRM",
      ],
      account_opening: [
        "Joko Susilo",
        "Kartika Sari",
        "Lina Putri",
        "Made Sutrisno",
      ],
      loan_application: [
        "Nina Permata, CRM",
        "Oscar Pratama, CRM",
        "Putu Agung, CRM",
      ],
      financial_planning: [
        "Qonita Rahma, CFP",
        "Rizky Pratama, CFA",
        "Sari Indah, CFP",
      ],
    };

    const staff = staffByService[serviceId] || ["Staff Available"];
    return staff[index % staff.length];
  };

  const handleServiceSelect = (service: ServiceCategory) => {
    setSelectedService(service);
    setFormData((prev) => ({ ...prev, serviceCategory: service.id }));
    const slots = generateAvailableSlots(service.id);
    setAvailableSlots(slots);
    setCurrentStep(2);
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerType)
      newErrors.customerType = "Jenis nasabah harus dipilih";
    if (!formData.fullName) newErrors.fullName = "Nama lengkap harus diisi";
    if (!formData.phone) newErrors.phone = "Nomor telepon harus diisi";
    if (!formData.email) newErrors.email = "Email harus diisi";
    if (!formData.appointmentDate)
      newErrors.appointmentDate = "Tanggal appointment harus dipilih";
    if (!formData.appointmentTime)
      newErrors.appointmentTime = "Waktu appointment harus dipilih";
    if (!formData.purpose) newErrors.purpose = "Tujuan appointment harus diisi";

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (formData.phone && !/^[0-9+\-\s()]+$/.test(formData.phone)) {
      newErrors.phone = "Format nomor telepon tidak valid";
    }

    // Check if selected slot is available
    const selectedSlot = availableSlots.find(
      (slot) =>
        slot.date === formData.appointmentDate &&
        slot.time === formData.appointmentTime,
    );

    if (selectedSlot && !selectedSlot.available) {
      newErrors.appointmentTime = "Slot waktu yang dipilih tidak tersedia";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 2 && !validateForm()) {
      return;
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handleSubmit = async () => {
    if (!selectedService) return;

    const selectedSlot = availableSlots.find(
      (slot) =>
        slot.date === formData.appointmentDate &&
        slot.time === formData.appointmentTime,
    );

    const newAppointmentId = `APP-${Date.now()}`;

    const appointment: Omit<Appointment, "id" | "createdAt" | "updatedAt"> = {
      appointmentId: newAppointmentId,
      customerId: formData.accountNumber || `TEMP-${Date.now()}`,
      serviceType: formData.serviceCategory,
      appointmentDate: formData.appointmentDate,
      appointmentTime: formData.appointmentTime,
      duration: selectedService.estimatedDuration,
      status: "confirmed",
      staffAssigned:
        selectedSlot?.staffName?.split(",")[0] || "Available Staff",
      priority: formData.priority,
      notes: formData.notes || "",
      customerData: {
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        customerType: formData.customerType,
        companyName: formData.companyName,
        purpose: formData.purpose,
      },
      branchId: "main-branch",
      reminderSent: false,
      meetingLink: null,
    };

    try {
      // In a real app, this would call an API to create the appointment
      console.log("Creating appointment:", appointment);
      setAppointmentId(newAppointmentId);
      setCurrentStep(4);
    } catch (error) {
      console.error("Error creating appointment:", error);
    }
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getAvailableSlotsForDate = (date: string) => {
    return availableSlots.filter(
      (slot) => slot.date === date && slot.available,
    );
  };

  const renderServiceSelection = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-blue-800 mb-2">
          Book Your Appointment
        </h2>
        <p className="text-lg text-gray-600">
          Pilih layanan yang memerlukan appointment
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {serviceCategories.map((service) => (
          <Card
            key={service.id}
            className="cursor-pointer hover:shadow-lg transition-all transform hover:scale-105 border-2 border-gray-200 hover:border-blue-300"
            onClick={() => handleServiceSelect(service)}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div
                  className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center flex-shrink-0`}
                >
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-3">{service.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="outline" className="text-xs">
                      <Clock className="h-3 w-3 mr-1" />
                      {service.estimatedDuration} menit
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-xs bg-green-50 text-green-700"
                    >
                      <Calendar className="h-3 w-3 mr-1" />
                      {service.availableSlots} slot tersedia
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-500">
                    <strong>Staff:</strong>{" "}
                    {service.staffRequired.replace("_", " ").toUpperCase()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderForm = () => {
    if (!selectedService) return null;

    const next7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() + i + 1);
      return date.toISOString().split("T")[0];
    }).filter((date) => {
      const day = new Date(date).getDay();
      return day !== 0 && day !== 6; // Exclude weekends
    });

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-blue-800 mb-2">
            {selectedService.title}
          </h2>
          <p className="text-gray-600">{selectedService.description}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Personal</CardTitle>
            <CardDescription>
              Lengkapi data diri untuk appointment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="customerType">Jenis Nasabah *</Label>
                <Select
                  onValueChange={(value) =>
                    handleInputChange("customerType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih jenis nasabah" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="existing">Nasabah Existing</SelectItem>
                    <SelectItem value="priority">Priority Banking</SelectItem>
                    <SelectItem value="private">Private Banking</SelectItem>
                    <SelectItem value="corporate">Corporate</SelectItem>
                    <SelectItem value="prospective">Calon Nasabah</SelectItem>
                  </SelectContent>
                </Select>
                {errors.customerType && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.customerType}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="priority">Prioritas</Label>
                <Select
                  onValueChange={(value) =>
                    handleInputChange("priority", value)
                  }
                  defaultValue="normal"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih prioritas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">Nama Lengkap *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) =>
                    handleInputChange("fullName", e.target.value)
                  }
                  placeholder="Masukkan nama lengkap"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone">Nomor Telepon *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="Masukkan nomor telepon"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Masukkan alamat email"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <Label htmlFor="accountNumber">Nomor Rekening (Opsional)</Label>
                <Input
                  id="accountNumber"
                  value={formData.accountNumber}
                  onChange={(e) =>
                    handleInputChange("accountNumber", e.target.value)
                  }
                  placeholder="Masukkan nomor rekening"
                />
              </div>
            </div>

            {formData.customerType === "corporate" && (
              <div>
                <Label htmlFor="companyName">Nama Perusahaan</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) =>
                    handleInputChange("companyName", e.target.value)
                  }
                  placeholder="Masukkan nama perusahaan"
                />
              </div>
            )}

            <div>
              <Label htmlFor="purpose">Tujuan Appointment *</Label>
              <Textarea
                id="purpose"
                value={formData.purpose}
                onChange={(e) => handleInputChange("purpose", e.target.value)}
                placeholder="Jelaskan tujuan atau keperluan appointment"
                rows={3}
              />
              {errors.purpose && (
                <p className="text-red-500 text-sm mt-1">{errors.purpose}</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pilih Jadwal</CardTitle>
            <CardDescription>
              Pilih tanggal dan waktu yang tersedia
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="appointmentDate">Tanggal *</Label>
              <Select
                onValueChange={(value) =>
                  handleInputChange("appointmentDate", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih tanggal" />
                </SelectTrigger>
                <SelectContent>
                  {next7Days.map((date) => (
                    <SelectItem key={date} value={date}>
                      {formatDate(date)} -{" "}
                      {getAvailableSlotsForDate(date).length} slot tersedia
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.appointmentDate && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.appointmentDate}
                </p>
              )}
            </div>

            {formData.appointmentDate && (
              <div>
                <Label htmlFor="appointmentTime">Waktu *</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                  {getAvailableSlotsForDate(formData.appointmentDate).map(
                    (slot) => (
                      <Button
                        key={slot.id}
                        variant={
                          formData.appointmentTime === slot.time
                            ? "default"
                            : "outline"
                        }
                        className="flex flex-col p-3 h-auto"
                        onClick={() =>
                          handleInputChange("appointmentTime", slot.time)
                        }
                      >
                        <span className="font-semibold">{slot.time}</span>
                        <span className="text-xs">{slot.staffName}</span>
                      </Button>
                    ),
                  )}
                </div>
                {errors.appointmentTime && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.appointmentTime}
                  </p>
                )}
              </div>
            )}

            <div>
              <Label htmlFor="notes">Catatan Tambahan (Opsional)</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                placeholder="Catatan atau permintaan khusus"
                rows={2}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderConfirmation = () => {
    if (!selectedService) return null;

    const selectedSlot = availableSlots.find(
      (slot) =>
        slot.date === formData.appointmentDate &&
        slot.time === formData.appointmentTime,
    );

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-blue-800 mb-2">
            Konfirmasi Appointment
          </h2>
          <p className="text-gray-600">
            Periksa kembali detail appointment Anda
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Detail Appointment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Layanan</Label>
                <p className="font-semibold">{selectedService.title}</p>
              </div>
              <div>
                <Label>Durasi</Label>
                <p className="font-semibold">
                  {selectedService.estimatedDuration} menit
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Tanggal</Label>
                <p className="font-semibold">
                  {formatDate(formData.appointmentDate)}
                </p>
              </div>
              <div>
                <Label>Waktu</Label>
                <p className="font-semibold">{formData.appointmentTime}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Staff</Label>
                <p className="font-semibold">
                  {selectedSlot?.staffName || "Available Staff"}
                </p>
              </div>
              <div>
                <Label>Prioritas</Label>
                <p className="font-semibold capitalize">{formData.priority}</p>
              </div>
            </div>

            <div>
              <Label>Tujuan</Label>
              <p className="font-semibold">{formData.purpose}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Nasabah</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Nama</Label>
                <p className="font-semibold">{formData.fullName}</p>
              </div>
              <div>
                <Label>Jenis Nasabah</Label>
                <p className="font-semibold capitalize">
                  {formData.customerType}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Telefon</Label>
                <p className="font-semibold">{formData.phone}</p>
              </div>
              <div>
                <Label>Email</Label>
                <p className="font-semibold">{formData.email}</p>
              </div>
            </div>

            {formData.accountNumber && (
              <div>
                <Label>Nomor Rekening</Label>
                <p className="font-semibold">{formData.accountNumber}</p>
              </div>
            )}

            {formData.companyName && (
              <div>
                <Label>Perusahaan</Label>
                <p className="font-semibold">{formData.companyName}</p>
              </div>
            )}

            {formData.notes && (
              <div>
                <Label>Catatan</Label>
                <p className="font-semibold">{formData.notes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-blue-800">
                Appointment Notice
              </h4>
              <p className="text-sm text-blue-700 mt-1">
                Konfirmasi appointment akan dikirim via email dan SMS. Harap
                datang 15 menit sebelum jadwal appointment. Pembatalan atau
                reschedule dapat dilakukan minimal H-1 sebelum jadwal.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSuccess = () => (
    <div className="text-center space-y-6">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="h-10 w-10 text-green-600" />
      </div>

      <div>
        <h2 className="text-2xl font-bold text-green-800 mb-2">
          Appointment Berhasil Dibuat!
        </h2>
        <p className="text-gray-600">Appointment Anda telah terkonfirmasi</p>
      </div>

      <Card className="max-w-md mx-auto">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div>
              <p className="text-sm text-gray-600">Appointment ID</p>
              <p className="text-2xl font-bold text-blue-600">
                {appointmentId}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Tanggal</p>
                <p className="font-semibold">
                  {formatDate(formData.appointmentDate)}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Waktu</p>
                <p className="font-semibold">{formData.appointmentTime}</p>
              </div>
            </div>

            <div className="text-sm">
              <p className="text-gray-600">Layanan</p>
              <p className="font-semibold">{selectedService?.title}</p>
            </div>

            <div className="bg-green-50 p-3 rounded-lg">
              <p className="text-sm font-semibold text-green-800">
                Konfirmasi Terkirim
              </p>
              <p className="text-sm text-green-700">
                Email dan SMS konfirmasi telah dikirim
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <Button
          onClick={() => {
            setCurrentStep(1);
            setSelectedService(null);
            setFormData({
              serviceCategory: "",
              customerType: "",
              fullName: "",
              phone: "",
              email: "",
              accountNumber: "",
              companyName: "",
              appointmentDate: "",
              appointmentTime: "",
              staffPreference: "",
              purpose: "",
              notes: "",
              priority: "normal",
            });
            setAppointmentId("");
          }}
          className="w-full"
        >
          Buat Appointment Lain
        </Button>

        <Button variant="outline" onClick={onBack} className="w-full">
          Kembali ke Menu Utama
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali
          </Button>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((step) => (
                <React.Fragment key={step}>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= currentStep
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {step}
                  </div>
                  {step < 4 && (
                    <div
                      className={`h-1 w-8 ${
                        step < currentStep ? "bg-blue-600" : "bg-gray-200"
                      }`}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          {currentStep === 1 && renderServiceSelection()}
          {currentStep === 2 && renderForm()}
          {currentStep === 3 && renderConfirmation()}
          {currentStep === 4 && renderSuccess()}

          {currentStep < 4 && currentStep > 1 && (
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={() => setCurrentStep((prev) => prev - 1)}
              >
                Kembali
              </Button>

              <Button
                onClick={currentStep === 3 ? handleSubmit : handleNext}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {currentStep === 3 ? "Konfirmasi Appointment" : "Lanjut"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentBooking;
