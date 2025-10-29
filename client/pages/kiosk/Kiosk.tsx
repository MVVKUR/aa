import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  User,
  CreditCard,
  Building,
  QrCode,
  Clock,
  ArrowLeft,
  CheckCircle,
  Printer,
  Languages,
  Volume2,
  VolumeX,
  Accessibility,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  HelpCircle,
  Calendar,
  Users,
  BarChart3,
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { toast } from "sonner";
import TellerServices from "./TellerServices";
import CustomerService from "./CustomerService";
import PriorityBanking from "./PriorityBanking";
import CorporateBanking from "./CorporateBanking";
import AppointmentBooking from "./AppointmentBooking";
import QueueStatus from "./QueueStatus";
import Analytics from "./Analytics";

const serviceCategories = [
  {
    id: "teller",
    title: "Layanan Teller",
    icon: CreditCard,
    color: "bg-blue-500",
    services: [
      { id: "teller-001", name: "Setor Tunai", estimatedTime: 5 },
      { id: "teller-002", name: "Tarik Tunai", estimatedTime: 3 },
      { id: "teller-003", name: "Transfer", estimatedTime: 4 },
      { id: "teller-004", name: "Pembayaran", estimatedTime: 5 },
    ],
  },
  {
    id: "customer_service",
    title: "Customer Service",
    icon: User,
    color: "bg-green-500",
    services: [
      { id: "cs-001", name: "Pembukaan Rekening", estimatedTime: 20 },
      { id: "cs-002", name: "Kartu Kredit", estimatedTime: 15 },
      { id: "cs-003", name: "Pengajuan KPR", estimatedTime: 25 },
      { id: "cs-004", name: "Pengaduan", estimatedTime: 10 },
      { id: "cs-005", name: "Penutupan Rekening", estimatedTime: 15 },
      { id: "cs-006", name: "Klaim Asuransi", estimatedTime: 30 },
    ],
  },
  {
    id: "priority_banking",
    title: "Priority Banking",
    icon: Building,
    color: "bg-purple-500",
    services: [
      { id: "priority-001", name: "Wealth Management", estimatedTime: 45 },
      { id: "priority-002", name: "Investment Advisory", estimatedTime: 30 },
      { id: "priority-003", name: "Private Banking", estimatedTime: 60 },
      { id: "priority-004", name: "Premium Banking", estimatedTime: 20 },
    ],
  },
  {
    id: "corporate_banking",
    title: "Corporate Banking",
    icon: Building,
    color: "bg-indigo-600",
    services: [
      { id: "corporate-001", name: "Lending & Credit", estimatedTime: 60 },
      { id: "corporate-002", name: "Cash Management", estimatedTime: 45 },
      { id: "corporate-003", name: "Treasury & FX", estimatedTime: 30 },
      { id: "corporate-004", name: "Transaction Banking", estimatedTime: 30 },
      { id: "corporate-005", name: "Supply Chain Finance", estimatedTime: 75 },
      { id: "corporate-006", name: "Corporate Investment", estimatedTime: 60 },
    ],
  },
];

export default function Kiosk() {
  const [step, setStep] = useState(1); // 1: Category, 2: Service, 3: Success
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [queueNumber, setQueueNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [language, setLanguage] = useState<"id" | "en">("id");
  const [fontSize, setFontSize] = useState<"normal" | "large" | "xlarge">(
    "normal",
  );
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [inactivityTimer, setInactivityTimer] = useState(0);
  const [showTellerServices, setShowTellerServices] = useState(false);
  const [showCustomerService, setShowCustomerService] = useState(false);
  const [showPriorityBanking, setShowPriorityBanking] = useState(false);
  const [showCorporateBanking, setShowCorporateBanking] = useState(false);
  const [showAppointmentBooking, setShowAppointmentBooking] = useState(false);
  const [showQueueStatus, setShowQueueStatus] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);

  const { takeNumber } = useQueue();

  // Language translations
  const translations = {
    id: {
      title: "Kiosk Antrian Digital BANK",
      subtitle: "Ambil nomor antrian dengan mudah",
      selectCategory: "Pilih Kategori Layanan",
      selectCategoryDesc: "Ketuk kategori layanan yang ingin Anda gunakan",
      selectService: "Pilih layanan yang ingin Anda gunakan",
      back: "Kembali",
      success: "Berhasil!",
      successDesc: "Nomor antrian Anda telah berhasil dikeluarkan",
      queueNumber: "Nomor Antrian Anda",
      estimatedTime: "Estimasi waktu",
      printTicket: "Cetak Tiket",
      takeAnother: "Ambil Nomor Lagi",
      processing: "Memproses...",
      processingDesc: "Mohon tunggu, nomor antrian sedang diproses",
      services: "layanan tersedia",
      minutes: "menit",
      hasBooking: "Punya Booking Online?",
      scanQR: "Scan QR Code",
      scanQRDesc: "Scan QR code dari booking online Anda",
      waitingRoom: "Silakan tunggu panggilan di area waiting room",
      monitorDisplay: "Pantau nomor antrian di layar display",
      helpContact: "Butuh bantuan? Hubungi petugas customer service",
      copyright: "© 2024 BANK Digital Services",
    },
    en: {
      title: "BANK Digital Queue Kiosk",
      subtitle: "Take your queue number easily",
      selectCategory: "Select Service Category",
      selectCategoryDesc: "Tap the service category you want to use",
      selectService: "Select the service you want to use",
      back: "Back",
      success: "Success!",
      successDesc: "Your queue number has been successfully issued",
      queueNumber: "Your Queue Number",
      estimatedTime: "Estimated time",
      printTicket: "Print Ticket",
      takeAnother: "Take Another Number",
      processing: "Processing...",
      processingDesc: "Please wait, queue number is being processed",
      services: "services available",
      minutes: "minutes",
      hasBooking: "Have Online Booking?",
      scanQR: "Scan QR Code",
      scanQRDesc: "Scan QR code from your online booking",
      waitingRoom: "Please wait for the announcement in the waiting room",
      monitorDisplay: "Monitor your queue number on the display screen",
      helpContact: "Need help? Contact customer service staff",
      copyright: "© 2024 BANK Digital Services",
    },
  };

  const t = translations[language];

  // Inactivity timer (reset to main screen after 2 minutes of inactivity)
  useEffect(() => {
    const timer = setInterval(() => {
      setInactivityTimer((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (inactivityTimer >= 120 && step !== 1) {
      // 2 minutes
      setStep(1);
      setSelectedCategory("");
      setSelectedService("");
      setQueueNumber("");
      setInactivityTimer(0);
      toast.info(
        language === "id"
          ? "Sesi telah direset karena tidak ada aktivitas"
          : "Session reset due to inactivity",
      );
    }
  }, [inactivityTimer, step, language]);

  // Reset inactivity timer on any interaction
  const resetInactivityTimer = () => {
    setInactivityTimer(0);
  };

  // Text-to-speech for accessibility
  const speak = (text: string) => {
    if (soundEnabled && "speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "id" ? "id-ID" : "en-US";
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const selectedCategoryData = serviceCategories.find(
    (c) => c.id === selectedCategory,
  );
  const selectedServiceData = selectedCategoryData?.services.find(
    (s) => s.id === selectedService,
  );

  const handleCategorySelect = (categoryId: string) => {
    resetInactivityTimer();
    setSelectedCategory(categoryId);

    // Show appropriate component based on category
    const category = serviceCategories.find((c) => c.id === categoryId);
    if (category) {
      speak(
        `${language === "id" ? "Anda memilih" : "You selected"} ${category.title}`,
      );
    }

    switch (categoryId) {
      case "teller":
        setShowTellerServices(true);
        break;
      case "customer_service":
        setShowCustomerService(true);
        break;
      case "priority_banking":
        setShowPriorityBanking(true);
        break;
      case "corporate_banking":
        setShowCorporateBanking(true);
        break;
      default:
        setStep(2);
        break;
    }
  };

  const handleServiceSelect = async (serviceId: string) => {
    setSelectedService(serviceId);
    setIsProcessing(true);

    try {
      // Mock taking number
      const result = await takeNumber(serviceId, "branch-001", {
        name: "Walk-in Customer",
        phone: "0812345678",
      });

      setQueueNumber(result.queueNumber);
      setStep(3);
      toast.success("Nomor antrian berhasil diambil!");
    } catch (error) {
      toast.error("Gagal mengambil nomor antrian");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedCategory("");
    setSelectedService("");
    setQueueNumber("");
    setShowTellerServices(false);
    setShowCustomerService(false);
    setShowPriorityBanking(false);
    setShowCorporateBanking(false);
    setShowAppointmentBooking(false);
    setShowQueueStatus(false);
    setShowAnalytics(false);
  };

  const handleBackFromTellerServices = () => {
    setShowTellerServices(false);
    setSelectedCategory("");
  };

  const handleBackFromCustomerService = () => {
    setShowCustomerService(false);
    setSelectedCategory("");
  };

  const handleBackFromPriorityBanking = () => {
    setShowPriorityBanking(false);
    setSelectedCategory("");
  };

  const handleBackFromCorporateBanking = () => {
    setShowCorporateBanking(false);
    setSelectedCategory("");
  };

  const handleBackFromAppointmentBooking = () => {
    setShowAppointmentBooking(false);
    setSelectedCategory("");
  };

  const handleBackFromQueueStatus = () => {
    setShowQueueStatus(false);
    setSelectedCategory("");
  };

  const handleBackFromAnalytics = () => {
    setShowAnalytics(false);
    setSelectedCategory("");
  };

  // Show appropriate service component based on selection
  if (showTellerServices) {
    return <TellerServices onBack={handleBackFromTellerServices} />;
  }

  if (showCustomerService) {
    return <CustomerService onBack={handleBackFromCustomerService} />;
  }

  if (showPriorityBanking) {
    return <PriorityBanking onBack={handleBackFromPriorityBanking} />;
  }

  if (showCorporateBanking) {
    return <CorporateBanking onBack={handleBackFromCorporateBanking} />;
  }

  if (showAppointmentBooking) {
    return <AppointmentBooking onBack={handleBackFromAppointmentBooking} />;
  }

  if (showQueueStatus) {
    return <QueueStatus onBack={handleBackFromQueueStatus} />;
  }

  if (showAnalytics) {
    return <Analytics onBack={handleBackFromAnalytics} />;
  }

  return (
    <div
      className={`min-h-screen ${highContrast ? "bg-black text-white" : "bg-gradient-to-br from-blue-50 to-gray-100"} p-4 ${
        fontSize === "large"
          ? "text-lg"
          : fontSize === "xlarge"
            ? "text-xl"
            : ""
      }`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Accessibility Controls */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-2">
            <Button
              variant={language === "id" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setLanguage("id");
                resetInactivityTimer();
                speak(
                  language === "en"
                    ? "Bahasa diubah ke Bahasa Indonesia"
                    : "Language changed to Indonesian",
                );
              }}
              className="flex items-center gap-2"
            >
              <Languages className="h-4 w-4" />
              ID
            </Button>
            <Button
              variant={language === "en" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setLanguage("en");
                resetInactivityTimer();
                speak(
                  language === "id"
                    ? "Language changed to English"
                    : "Bahasa diubah ke Bahasa Inggris",
                );
              }}
              className="flex items-center gap-2"
            >
              <Languages className="h-4 w-4" />
              EN
            </Button>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setFontSize(
                  fontSize === "normal"
                    ? "large"
                    : fontSize === "large"
                      ? "xlarge"
                      : "normal",
                );
                resetInactivityTimer();
              }}
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                resetInactivityTimer();
              }}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setHighContrast(!highContrast);
                resetInactivityTimer();
              }}
            >
              <Accessibility className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setStep(1);
                setSelectedCategory("");
                setSelectedService("");
                resetInactivityTimer();
              }}
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1
            className={`${fontSize === "xlarge" ? "text-6xl" : fontSize === "large" ? "text-5xl" : "text-4xl"} font-bold text-bank-blue mb-2`}
          >
            {t.title}
          </h1>
          <p
            className={`${fontSize === "xlarge" ? "text-2xl" : fontSize === "large" ? "text-xl" : "text-lg"} text-gray-600`}
          >
            {t.subtitle}
          </p>
        </div>

        {/* Step 1: Category Selection */}
        {step === 1 && (
          <div className="space-y-6">
            <Card className={highContrast ? "bg-gray-800 border-gray-600" : ""}>
              <CardHeader className="text-center">
                <CardTitle
                  className={`${fontSize === "xlarge" ? "text-3xl" : "text-2xl"}`}
                >
                  {t.selectCategory}
                </CardTitle>
                <CardDescription
                  className={`${fontSize === "xlarge" ? "text-xl" : "text-lg"}`}
                >
                  {t.selectCategoryDesc}
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {serviceCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <Card
                    key={category.id}
                    className="cursor-pointer hover:shadow-lg transition-all transform hover:scale-105"
                    onClick={() => handleCategorySelect(category.id)}
                  >
                    <CardContent className="p-8 text-center">
                      <div
                        className={`w-20 h-20 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                      >
                        <Icon className="h-10 w-10 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">
                        {category.title}
                      </h3>
                      <p className="text-gray-600">
                        {category.services.length} layanan tersedia
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Appointment Booking Option */}
            <Card className="border-2 border-dashed border-blue-300 bg-blue-50">
              <CardContent className="p-8 text-center">
                <Calendar className="h-16 w-16 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-blue-800">
                  Buat Appointment
                </h3>
                <p className="text-gray-600 mb-4">
                  Jadwalkan appointment untuk layanan yang memerlukan konsultasi
                </p>
                <Button
                  onClick={() => setShowAppointmentBooking(true)}
                  className="bg-blue-600 hover:bg-blue-700"
                  size="lg"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Buat Appointment
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions Row */}
            <div className="grid md:grid-cols-3 gap-4">
              {/* Queue Status */}
              <Card className="border-2 border-dashed border-green-300 bg-green-50">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-green-500 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2 text-green-800">
                    Status Antrian
                  </h3>
                  <p className="text-gray-600 mb-3 text-sm">
                    Lihat status antrian real-time
                  </p>
                  <Button
                    onClick={() => setShowQueueStatus(true)}
                    className="bg-green-600 hover:bg-green-700"
                    size="sm"
                  >
                    <Users className="mr-2 h-4 w-4" />
                    Lihat Status
                  </Button>
                </CardContent>
              </Card>

              {/* Analytics */}
              <Card className="border-2 border-dashed border-purple-300 bg-purple-50">
                <CardContent className="p-6 text-center">
                  <BarChart3 className="h-12 w-12 text-purple-500 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2 text-purple-800">
                    Analytics
                  </h3>
                  <p className="text-gray-600 mb-3 text-sm">
                    Laporan performa layanan
                  </p>
                  <Button
                    onClick={() => setShowAnalytics(true)}
                    className="bg-purple-600 hover:bg-purple-700"
                    size="sm"
                  >
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Lihat Analytics
                  </Button>
                </CardContent>
              </Card>

              {/* QR Code Option */}
              <Card className="border-2 border-dashed border-gray-300">
                <CardContent className="p-6 text-center">
                  <QrCode className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Scan QR Code</h3>
                  <p className="text-gray-600 mb-3 text-sm">
                    Booking online Anda
                  </p>
                  <Button variant="outline" size="sm">
                    <QrCode className="mr-2 h-4 w-4" />
                    Scan QR
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Step 2: Service Selection */}
        {step === 2 && selectedCategoryData && (
          <div className="space-y-6">
            <Card>
              <CardHeader className="text-center">
                <Button
                  variant="ghost"
                  className="absolute left-4 top-4"
                  onClick={() => setStep(1)}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Kembali
                </Button>
                <CardTitle className="text-2xl">
                  {selectedCategoryData.title}
                </CardTitle>
                <CardDescription className="text-lg">
                  Pilih layanan yang ingin Anda gunakan
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid md:grid-cols-2 gap-4">
              {selectedCategoryData.services.map((service) => (
                <Card
                  key={service.id}
                  className="cursor-pointer hover:shadow-lg transition-all transform hover:scale-105"
                  onClick={() => handleServiceSelect(service.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-semibold">{service.name}</h3>
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Clock className="h-3 w-3" />~{service.estimatedTime}{" "}
                        min
                      </Badge>
                    </div>
                    <p className="text-gray-600 text-sm">
                      Ketuk untuk mengambil nomor antrian
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {isProcessing && (
              <Card className="border-blue-200 bg-blue-50">
                <CardContent className="p-8 text-center">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-bank-blue mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold text-bank-blue mb-2">
                    Memproses...
                  </h3>
                  <p className="text-gray-600">
                    Mohon tunggu, nomor antrian sedang diproses
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div className="space-y-6">
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-green-700 mb-2">
                  Berhasil!
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Nomor antrian Anda telah berhasil dikeluarkan
                </p>

                <div className="bg-white p-8 rounded-lg shadow-sm border-2 border-green-200 mb-6">
                  <div className="text-sm text-gray-600 mb-2">
                    Nomor Antrian Anda
                  </div>
                  <div className="text-6xl font-bold text-bank-blue mb-4">
                    {queueNumber}
                  </div>
                  <div className="text-lg text-gray-700">
                    {selectedServiceData?.name}
                  </div>
                  <div className="text-sm text-gray-500 mt-2">
                    Estimasi waktu: ~{selectedServiceData?.estimatedTime} menit
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <Button variant="outline" className="h-12">
                    <Printer className="mr-2 h-5 w-5" />
                    Cetak Tiket
                  </Button>
                  <Button variant="outline" className="h-12">
                    <QrCode className="mr-2 h-5 w-5" />
                    QR Code
                  </Button>
                </div>

                <div className="text-sm text-gray-600 mb-4">
                  <p>Silakan tunggu panggilan di area waiting room</p>
                  <p>Pantau nomor antrian di layar display</p>
                </div>

                <Button
                  onClick={handleReset}
                  className="bg-bank-blue hover:bg-bank-blue-dark"
                  size="lg"
                >
                  Ambil Nomor Lagi
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm mt-8">
          <p>Butuh bantuan? Hubungi petugas customer service</p>
          <p>© 2024 BANK Digital Services</p>
        </div>
      </div>
    </div>
  );
}
