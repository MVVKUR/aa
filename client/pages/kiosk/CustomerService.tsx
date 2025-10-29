import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  ArrowLeft,
  ArrowRight,
  User,
  CreditCard,
  Home,
  Car,
  Clock,
  CheckCircle,
  AlertTriangle,
  FileText,
  Phone,
  Mail,
  Printer,
  QrCode,
  Eye,
  EyeOff,
  Calculator,
  Wallet,
  DollarSign,
  Shield,
  Building,
  Users,
  TrendingUp,
  Gift,
  Briefcase,
  MapPin,
  Calendar,
  Upload,
  Download,
  Info,
  HelpCircle,
  Star,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { useSupabaseBusiness } from "@/contexts/SupabaseBusinessContext";
import { toast } from "sonner";

// Types for customer service
interface CustomerServiceForm {
  serviceType: string;
  serviceSubtype: string;
  personalInfo: {
    fullName: string;
    identityType: string;
    identityNumber: string;
    birthDate: string;
    birthPlace: string;
    gender: string;
    maritalStatus: string;
    nationality: string;
    phone: string;
    email: string;
    address: {
      street: string;
      city: string;
      province: string;
      postalCode: string;
    };
  };
  employmentInfo: {
    occupation: string;
    employerName: string;
    employerAddress: string;
    monthlyIncome: string;
    sourceOfIncome: string;
    workingPeriod: string;
  };
  financialInfo: {
    existingBankAccount: boolean;
    otherBankAccounts: string[];
    monthlyExpenses: string;
    loanHistory: boolean;
    investmentExperience: string;
  };
  productSelection: {
    productType: string;
    initialDeposit: string;
    additionalFeatures: string[];
    preferredBranch: string;
  };
  documents: {
    identity: boolean;
    npwp: boolean;
    salarySlip: boolean;
    bankStatement: boolean;
    photos: boolean;
  };
  agreements: {
    termsAndConditions: boolean;
    dataProcessing: boolean;
    marketing: boolean;
    fatca: boolean;
  };
  appointmentPreference: {
    preferredDate: string;
    preferredTime: string;
    urgency: string;
    additionalNotes: string;
  };
}

const customerServices = [
  {
    id: "account_opening",
    title: "Pembukaan Rekening",
    description: "Buka rekening tabungan, giro, atau deposito baru",
    icon: User,
    color: "bg-green-500",
    estimatedTime: 20,
    requiresAppointment: true,
    subtypes: [
      {
        id: "savings",
        name: "Rekening Tabungan",
        duration: 15,
        products: ["Taplus", "Taplus Muda", "Taplus Bisnis"],
      },
      {
        id: "checking",
        name: "Rekening Giro",
        duration: 25,
        products: ["Giro Plus", "Giro Bisnis"],
      },
      {
        id: "deposit",
        name: "Deposito",
        duration: 20,
        products: ["Deposito Berjangka", "Deposito On Call"],
      },
    ],
  },
  {
    id: "credit_card",
    title: "Kartu Kredit",
    description: "Pengajuan kartu kredit dan layanan terkait",
    icon: CreditCard,
    color: "bg-blue-500",
    estimatedTime: 15,
    requiresAppointment: false,
    subtypes: [
      {
        id: "new_application",
        name: "Pengajuan Baru",
        duration: 20,
        products: ["Gold", "Platinum", "Infinite"],
      },
      {
        id: "limit_increase",
        name: "Peningkatan Limit",
        duration: 10,
        products: [],
      },
      {
        id: "replacement",
        name: "Penggantian Kartu",
        duration: 5,
        products: [],
      },
      { id: "closure", name: "Penutupan Kartu", duration: 10, products: [] },
    ],
  },
  {
    id: "loan_application",
    title: "Pengajuan Kredit",
    description: "KPR, KTA, dan berbagai jenis pinjaman",
    icon: Home,
    color: "bg-purple-500",
    estimatedTime: 25,
    requiresAppointment: true,
    subtypes: [
      {
        id: "mortgage",
        name: "KPR (Kredit Pemilikan Rumah)",
        duration: 30,
        products: ["KPR Fixed", "KPR Floating", "KPR Syariah"],
      },
      {
        id: "personal_loan",
        name: "KTA (Kredit Tanpa Agunan)",
        duration: 20,
        products: ["KTA Regular", "KTA Payroll"],
      },
      {
        id: "vehicle_loan",
        name: "Kredit Kendaraan",
        duration: 25,
        products: ["Kredit Mobil", "Kredit Motor"],
      },
      {
        id: "business_loan",
        name: "Kredit Usaha",
        duration: 35,
        products: ["KUR", "Kredit Modal Kerja", "Kredit Investasi"],
      },
    ],
  },
  {
    id: "investment",
    title: "Investasi & Asuransi",
    description: "Produk investasi dan asuransi",
    icon: TrendingUp,
    color: "bg-orange-500",
    estimatedTime: 30,
    requiresAppointment: true,
    subtypes: [
      {
        id: "mutual_funds",
        name: "Reksa Dana",
        duration: 25,
        products: [
          "Reksa Dana Saham",
          "Reksa Dana Campuran",
          "Reksa Dana Pendapatan Tetap",
        ],
      },
      {
        id: "insurance",
        name: "Asuransi",
        duration: 30,
        products: ["Asuransi Jiwa", "Asuransi Kesehatan", "Asuransi Kendaraan"],
      },
      {
        id: "bonds",
        name: "Obligasi",
        duration: 20,
        products: ["Obligasi Pemerintah", "Obligasi Korporasi"],
      },
      {
        id: "gold",
        name: "Emas",
        duration: 15,
        products: ["Tabungan Emas", "Investasi Emas"],
      },
    ],
  },
  {
    id: "complaints",
    title: "Pengaduan & Keluhan",
    description: "Sampaikan keluhan atau pengaduan Anda",
    icon: MessageSquare,
    color: "bg-red-500",
    estimatedTime: 10,
    requiresAppointment: false,
    subtypes: [
      {
        id: "transaction_issue",
        name: "Masalah Transaksi",
        duration: 15,
        products: [],
      },
      {
        id: "service_complaint",
        name: "Keluhan Layanan",
        duration: 10,
        products: [],
      },
      {
        id: "billing_dispute",
        name: "Sengketa Tagihan",
        duration: 20,
        products: [],
      },
      { id: "suggestion", name: "Saran & Masukan", duration: 5, products: [] },
    ],
  },
  {
    id: "account_services",
    title: "Layanan Rekening",
    description: "Perubahan data, blokir kartu, dan layanan rekening",
    icon: Shield,
    color: "bg-indigo-500",
    estimatedTime: 12,
    requiresAppointment: false,
    subtypes: [
      { id: "data_update", name: "Perubahan Data", duration: 10, products: [] },
      {
        id: "card_block",
        name: "Blokir/Buka Blokir Kartu",
        duration: 5,
        products: [],
      },
      { id: "pin_change", name: "Ganti PIN", duration: 5, products: [] },
      {
        id: "statement_request",
        name: "Cetak Mutasi",
        duration: 8,
        products: [],
      },
      {
        id: "account_closure",
        name: "Penutupan Rekening",
        duration: 15,
        products: [],
      },
    ],
  },
];

const provinces = [
  "DKI Jakarta",
  "Jawa Barat",
  "Jawa Tengah",
  "Jawa Timur",
  "Yogyakarta",
  "Banten",
  "Sumatera Utara",
  "Sumatera Barat",
  "Sumatera Selatan",
  "Riau",
  "Bali",
  "Kalimantan Barat",
  "Kalimantan Timur",
  "Sulawesi Selatan",
  "Papua",
];

const occupations = [
  "Pegawai Negeri",
  "Pegawai Swasta",
  "Wiraswasta",
  "Profesional",
  "Pensiunan",
  "Mahasiswa",
  "Ibu Rumah Tangga",
  "Petani",
  "Pedagang",
  "Lainnya",
];

interface CustomerServiceProps {
  onBack?: () => void;
}

export default function CustomerService({ onBack }: CustomerServiceProps) {
  const [step, setStep] = useState(1); // 1: Service Selection, 2: Form Input, 3: Document Upload, 4: Confirmation, 5: Success
  const [selectedService, setSelectedService] = useState("");
  const [selectedSubtype, setSelectedSubtype] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [queueNumber, setQueueNumber] = useState("");
  const [appointmentRequired, setAppointmentRequired] = useState(false);

  const [form, setForm] = useState<CustomerServiceForm>({
    serviceType: "",
    serviceSubtype: "",
    personalInfo: {
      fullName: "",
      identityType: "KTP",
      identityNumber: "",
      birthDate: "",
      birthPlace: "",
      gender: "",
      maritalStatus: "",
      nationality: "Indonesia",
      phone: "",
      email: "",
      address: {
        street: "",
        city: "",
        province: "",
        postalCode: "",
      },
    },
    employmentInfo: {
      occupation: "",
      employerName: "",
      employerAddress: "",
      monthlyIncome: "",
      sourceOfIncome: "",
      workingPeriod: "",
    },
    financialInfo: {
      existingBankAccount: false,
      otherBankAccounts: [],
      monthlyExpenses: "",
      loanHistory: false,
      investmentExperience: "",
    },
    productSelection: {
      productType: "",
      initialDeposit: "",
      additionalFeatures: [],
      preferredBranch: "",
    },
    documents: {
      identity: false,
      npwp: false,
      salarySlip: false,
      bankStatement: false,
      photos: false,
    },
    agreements: {
      termsAndConditions: false,
      dataProcessing: false,
      marketing: false,
      fatca: false,
    },
    appointmentPreference: {
      preferredDate: "",
      preferredTime: "",
      urgency: "normal",
      additionalNotes: "",
    },
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const { takeNumber } = useQueue();
  const { addToQueue } = useSupabaseBusiness();

  const selectedServiceData = customerServices.find(
    (s) => s.id === selectedService,
  );
  const selectedSubtypeData = selectedServiceData?.subtypes.find(
    (st) => st.id === selectedSubtype,
  );

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
    const service = customerServices.find((s) => s.id === serviceId);
    setAppointmentRequired(service?.requiresAppointment || false);
    setForm((prev) => ({ ...prev, serviceType: serviceId }));
    setStep(2);
  };

  const handleSubtypeSelect = (subtypeId: string) => {
    setSelectedSubtype(subtypeId);
    setForm((prev) => ({ ...prev, serviceSubtype: subtypeId }));
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    } else {
      if (onBack) {
        onBack();
      }
    }
  };

  const validateCurrentStep = () => {
    const newErrors: Record<string, string> = {};

    if (step === 2) {
      // Personal Info Validation
      if (!form.personalInfo.fullName.trim()) {
        newErrors.fullName = "Nama lengkap wajib diisi";
      }
      if (!form.personalInfo.identityNumber) {
        newErrors.identityNumber = "Nomor identitas wajib diisi";
      } else if (
        form.personalInfo.identityType === "KTP" &&
        form.personalInfo.identityNumber.length !== 16
      ) {
        newErrors.identityNumber = "NIK harus 16 digit";
      }
      if (!form.personalInfo.phone) {
        newErrors.phone = "Nomor HP wajib diisi";
      } else if (form.personalInfo.phone.length < 10) {
        newErrors.phone = "Nomor HP minimal 10 digit";
      }
      if (
        !form.personalInfo.email &&
        ["account_opening", "credit_card", "loan_application"].includes(
          selectedService,
        )
      ) {
        newErrors.email = "Email wajib diisi untuk layanan ini";
      }
      if (!form.personalInfo.address.street) {
        newErrors.street = "Alamat lengkap wajib diisi";
      }

      // Employment Info for certain services
      if (
        ["credit_card", "loan_application", "investment"].includes(
          selectedService,
        )
      ) {
        if (!form.employmentInfo.occupation) {
          newErrors.occupation = "Pekerjaan wajib diisi";
        }
        if (!form.employmentInfo.monthlyIncome) {
          newErrors.monthlyIncome = "Penghasilan bulanan wajib diisi";
        }
      }
    }

    if (step === 3) {
      // Document requirements based on service
      const requiredDocs = getRequiredDocuments();
      requiredDocs.forEach((doc) => {
        if (!form.documents[doc as keyof typeof form.documents]) {
          newErrors[doc] = `${getDocumentLabel(doc)} wajib dilengkapi`;
        }
      });
    }

    if (step === 4) {
      // Agreement validation
      if (!form.agreements.termsAndConditions) {
        newErrors.terms = "Anda harus menyetujui syarat dan ketentuan";
      }
      if (!form.agreements.dataProcessing) {
        newErrors.dataProcessing = "Persetujuan pemrosesan data diperlukan";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = async () => {
    if (!validateCurrentStep()) {
      return;
    }

    if (step < 4) {
      setStep(step + 1);
    } else {
      // Final submission
      setIsProcessing(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const selectedServiceInfo = customerServices.find(
          (s) => s.id === selectedService,
        );
        const selectedSubtypeInfo = selectedServiceInfo?.subtypes.find(
          (st) => st.id === selectedSubtype,
        );

        const queueData = {
          customerId: form.personalInfo.identityNumber,
          customerName: form.personalInfo.fullName,
          customerPhone: form.personalInfo.phone,
          customerType: "walk_in" as const,
          serviceId: `cs-${selectedService}`,
          serviceName: selectedServiceInfo?.title || "Customer Service",
          serviceCategory: "customer_service" as const,
          branchId: "main-branch",
          branchName: "Main Branch",
          priority: 2,
          estimatedWaitTime:
            selectedSubtypeInfo?.estimatedTime ||
            selectedServiceInfo?.estimatedTime ||
            20,
          status: "waiting" as const,
          notes: `${selectedSubtypeInfo?.name} - ${form.serviceDetails.specialRequests || ""}`,
          customerData: {
            fullName: form.personalInfo.fullName,
            phone: form.personalInfo.phone,
            email: form.personalInfo.email,
            serviceType: selectedService,
            serviceSubtype: selectedSubtype,
          },
        };

        const result = await addToQueue(queueData);
        setQueueNumber(result.queueNumber);
        setStep(5);
        toast.success("Permohonan berhasil diajukan!");
      } catch (error) {
        console.error("Error submitting customer service request:", error);
        toast.error("Gagal memproses permohonan");
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const getRequiredDocuments = () => {
    const baseRequirements = ["identity"];

    switch (selectedService) {
      case "account_opening":
        return [...baseRequirements, "npwp", "photos"];
      case "credit_card":
        return [...baseRequirements, "npwp", "salarySlip"];
      case "loan_application":
        return [...baseRequirements, "npwp", "salarySlip", "bankStatement"];
      case "investment":
        return [...baseRequirements, "npwp", "bankStatement"];
      default:
        return baseRequirements;
    }
  };

  const getDocumentLabel = (doc: string) => {
    const labels = {
      identity: "KTP/Identitas",
      npwp: "NPWP",
      salarySlip: "Slip Gaji",
      bankStatement: "Mutasi Rekening",
      photos: "Foto",
    };
    return labels[doc as keyof typeof labels] || doc;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleReset = () => {
    setStep(1);
    setSelectedService("");
    setSelectedSubtype("");
    setQueueNumber("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Button variant="ghost" onClick={handleBack} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali
          </Button>

          <div className="text-center">
            <h1 className="text-3xl font-bold text-bank-blue mb-2 flex items-center justify-center gap-3">
              <User className="h-8 w-8" />
              Customer Service
            </h1>
            <p className="text-gray-600">
              Layanan pembukaan rekening, kredit, investasi, dan pengaduan
            </p>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-2 md:space-x-4">
            {[
              { step: 1, label: "Pilih Layanan" },
              { step: 2, label: "Data Diri" },
              { step: 3, label: "Dokumen" },
              { step: 4, label: "Konfirmasi" },
              { step: 5, label: "Selesai" },
            ].map((item, index) => (
              <div key={item.step} className="flex items-center">
                <div
                  className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-medium ${
                    step >= item.step
                      ? "bg-bank-blue text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {step > item.step ? (
                    <CheckCircle className="h-3 w-3 md:h-4 md:w-4" />
                  ) : (
                    item.step
                  )}
                </div>
                <span
                  className={`ml-1 md:ml-2 text-xs md:text-sm ${step >= item.step ? "text-bank-blue font-medium" : "text-gray-500"}`}
                >
                  {item.label}
                </span>
                {index < 4 && (
                  <ArrowRight
                    className={`h-3 w-3 md:h-4 md:w-4 mx-1 md:mx-3 ${step > item.step ? "text-bank-blue" : "text-gray-300"}`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="space-y-6">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">
                  Pilih Jenis Layanan Customer Service
                </CardTitle>
                <CardDescription>
                  Pilih layanan yang sesuai dengan kebutuhan Anda
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {customerServices.map((service) => {
                const Icon = service.icon;
                return (
                  <Card
                    key={service.id}
                    className="cursor-pointer hover:shadow-xl transition-all transform hover:scale-105 border-2 hover:border-bank-blue group"
                    onClick={() => handleServiceSelect(service.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div
                          className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                        >
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-1 group-hover:text-bank-blue transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-2">
                            {service.description}
                          </p>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge
                              variant="secondary"
                              className="flex items-center gap-1"
                            >
                              <Clock className="h-3 w-3" />~
                              {service.estimatedTime} menit
                            </Badge>
                            {service.requiresAppointment && (
                              <Badge
                                variant="outline"
                                className="text-orange-600 border-orange-300"
                              >
                                <Calendar className="h-3 w-3 mr-1" />
                                Perlu Janji Temu
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>

                      <Separator className="my-4" />

                      <div>
                        <h4 className="font-medium text-sm mb-2">
                          Sub Layanan:
                        </h4>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {service.subtypes
                            .slice(0, 3)
                            .map((subtype, index) => (
                              <li
                                key={index}
                                className="flex items-center gap-2"
                              >
                                <CheckCircle className="h-3 w-3 text-green-500" />
                                {subtype.name}
                              </li>
                            ))}
                          {service.subtypes.length > 3 && (
                            <li className="text-bank-blue font-medium">
                              +{service.subtypes.length - 3} layanan lainnya
                            </li>
                          )}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Form Input */}
        {step === 2 && selectedServiceData && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <selectedServiceData.icon className="h-6 w-6" />
                  {selectedServiceData.title}
                </CardTitle>
                <CardDescription>
                  Lengkapi data diri Anda untuk melanjutkan proses
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3 space-y-6">
                {/* Service Subtype Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle>Pilih Jenis Layanan Spesifik</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {selectedServiceData.subtypes.map((subtype) => (
                        <Card
                          key={subtype.id}
                          className={`cursor-pointer transition-all border-2 ${
                            selectedSubtype === subtype.id
                              ? "border-bank-blue bg-blue-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                          onClick={() => handleSubtypeSelect(subtype.id)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium">{subtype.name}</h4>
                              <Badge variant="outline">
                                {subtype.duration} min
                              </Badge>
                            </div>
                            {subtype.products.length > 0 && (
                              <div className="text-sm text-gray-600">
                                Produk: {subtype.products.join(", ")}
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Informasi Pribadi
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="fullName">Nama Lengkap *</Label>
                        <Input
                          id="fullName"
                          value={form.personalInfo.fullName}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              personalInfo: {
                                ...prev.personalInfo,
                                fullName: e.target.value,
                              },
                            }))
                          }
                          placeholder="Nama sesuai identitas"
                          className={errors.fullName ? "border-red-500" : ""}
                        />
                        {errors.fullName && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="identityType">Jenis Identitas</Label>
                        <Select
                          value={form.personalInfo.identityType}
                          onValueChange={(value) =>
                            setForm((prev) => ({
                              ...prev,
                              personalInfo: {
                                ...prev.personalInfo,
                                identityType: value,
                              },
                            }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="KTP">KTP</SelectItem>
                            <SelectItem value="SIM">SIM</SelectItem>
                            <SelectItem value="PASSPORT">Passport</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="identityNumber">
                          Nomor Identitas *
                        </Label>
                        <Input
                          id="identityNumber"
                          value={form.personalInfo.identityNumber}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");
                            setForm((prev) => ({
                              ...prev,
                              personalInfo: {
                                ...prev.personalInfo,
                                identityNumber: value,
                              },
                            }));
                          }}
                          placeholder={
                            form.personalInfo.identityType === "KTP"
                              ? "16 digit NIK"
                              : "Nomor identitas"
                          }
                          className={
                            errors.identityNumber ? "border-red-500" : ""
                          }
                          maxLength={
                            form.personalInfo.identityType === "KTP" ? 16 : 20
                          }
                        />
                        {errors.identityNumber && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.identityNumber}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="phone">Nomor HP *</Label>
                        <Input
                          id="phone"
                          value={form.personalInfo.phone}
                          onChange={(e) => {
                            const value = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 13);
                            setForm((prev) => ({
                              ...prev,
                              personalInfo: {
                                ...prev.personalInfo,
                                phone: value,
                              },
                            }));
                          }}
                          placeholder="08xxxxxxxxxx"
                          className={errors.phone ? "border-red-500" : ""}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="email">
                          Email{" "}
                          {[
                            "account_opening",
                            "credit_card",
                            "loan_application",
                          ].includes(selectedService) && "*"}
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={form.personalInfo.email}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              personalInfo: {
                                ...prev.personalInfo,
                                email: e.target.value,
                              },
                            }))
                          }
                          placeholder="email@example.com"
                          className={errors.email ? "border-red-500" : ""}
                        />
                        {errors.email && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="gender">Jenis Kelamin</Label>
                        <Select
                          value={form.personalInfo.gender}
                          onValueChange={(value) =>
                            setForm((prev) => ({
                              ...prev,
                              personalInfo: {
                                ...prev.personalInfo,
                                gender: value,
                              },
                            }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih jenis kelamin" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="M">Laki-laki</SelectItem>
                            <SelectItem value="F">Perempuan</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="address">Alamat Lengkap *</Label>
                      <Textarea
                        id="address"
                        value={form.personalInfo.address.street}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            personalInfo: {
                              ...prev.personalInfo,
                              address: {
                                ...prev.personalInfo.address,
                                street: e.target.value,
                              },
                            },
                          }))
                        }
                        placeholder="Alamat lengkap sesuai identitas"
                        className={errors.street ? "border-red-500" : ""}
                        rows={3}
                      />
                      {errors.street && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.street}
                        </p>
                      )}
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city">Kota</Label>
                        <Input
                          id="city"
                          value={form.personalInfo.address.city}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              personalInfo: {
                                ...prev.personalInfo,
                                address: {
                                  ...prev.personalInfo.address,
                                  city: e.target.value,
                                },
                              },
                            }))
                          }
                          placeholder="Nama kota"
                        />
                      </div>

                      <div>
                        <Label htmlFor="province">Provinsi</Label>
                        <Select
                          value={form.personalInfo.address.province}
                          onValueChange={(value) =>
                            setForm((prev) => ({
                              ...prev,
                              personalInfo: {
                                ...prev.personalInfo,
                                address: {
                                  ...prev.personalInfo.address,
                                  province: value,
                                },
                              },
                            }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih provinsi" />
                          </SelectTrigger>
                          <SelectContent>
                            {provinces.map((province) => (
                              <SelectItem key={province} value={province}>
                                {province}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="postalCode">Kode Pos</Label>
                        <Input
                          id="postalCode"
                          value={form.personalInfo.address.postalCode}
                          onChange={(e) => {
                            const value = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 5);
                            setForm((prev) => ({
                              ...prev,
                              personalInfo: {
                                ...prev.personalInfo,
                                address: {
                                  ...prev.personalInfo.address,
                                  postalCode: value,
                                },
                              },
                            }));
                          }}
                          placeholder="12345"
                          maxLength={5}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Employment Information - for specific services */}
                {["credit_card", "loan_application", "investment"].includes(
                  selectedService,
                ) && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Briefcase className="h-5 w-5" />
                        Informasi Pekerjaan
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="occupation">Pekerjaan *</Label>
                          <Select
                            value={form.employmentInfo.occupation}
                            onValueChange={(value) =>
                              setForm((prev) => ({
                                ...prev,
                                employmentInfo: {
                                  ...prev.employmentInfo,
                                  occupation: value,
                                },
                              }))
                            }
                          >
                            <SelectTrigger
                              className={
                                errors.occupation ? "border-red-500" : ""
                              }
                            >
                              <SelectValue placeholder="Pilih pekerjaan" />
                            </SelectTrigger>
                            <SelectContent>
                              {occupations.map((job) => (
                                <SelectItem key={job} value={job}>
                                  {job}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {errors.occupation && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.occupation}
                            </p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="monthlyIncome">
                            Penghasilan Bulanan *
                          </Label>
                          <Select
                            value={form.employmentInfo.monthlyIncome}
                            onValueChange={(value) =>
                              setForm((prev) => ({
                                ...prev,
                                employmentInfo: {
                                  ...prev.employmentInfo,
                                  monthlyIncome: value,
                                },
                              }))
                            }
                          >
                            <SelectTrigger
                              className={
                                errors.monthlyIncome ? "border-red-500" : ""
                              }
                            >
                              <SelectValue placeholder="Pilih range penghasilan" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="below_5m">
                                &lt; Rp 5.000.000
                              </SelectItem>
                              <SelectItem value="5_to_10m">
                                Rp 5.000.000 - 10.000.000
                              </SelectItem>
                              <SelectItem value="10_to_25m">
                                Rp 10.000.000 - 25.000.000
                              </SelectItem>
                              <SelectItem value="25_to_50m">
                                Rp 25.000.000 - 50.000.000
                              </SelectItem>
                              <SelectItem value="above_50m">
                                &gt; Rp 50.000.000
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          {errors.monthlyIncome && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.monthlyIncome}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="employerName">Nama Perusahaan</Label>
                        <Input
                          id="employerName"
                          value={form.employmentInfo.employerName}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              employmentInfo: {
                                ...prev.employmentInfo,
                                employerName: e.target.value,
                              },
                            }))
                          }
                          placeholder="Nama tempat kerja"
                        />
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Summary Sidebar */}
              <div>
                <Card className="sticky top-4">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Ringkasan Permohonan
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="text-sm">
                        <span className="text-gray-600">Layanan:</span>
                        <span className="font-medium block">
                          {selectedServiceData.title}
                        </span>
                      </div>

                      {selectedSubtypeData && (
                        <div className="text-sm">
                          <span className="text-gray-600">Jenis:</span>
                          <span className="font-medium block">
                            {selectedSubtypeData.name}
                          </span>
                        </div>
                      )}

                      <div className="text-sm">
                        <span className="text-gray-600">Estimasi Waktu:</span>
                        <span className="font-medium block">
                          ~
                          {selectedSubtypeData?.duration ||
                            selectedServiceData.estimatedTime}{" "}
                          menit
                        </span>
                      </div>

                      {appointmentRequired && (
                        <div className="text-sm">
                          <span className="text-yellow-600 flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Memerlukan janji temu
                          </span>
                        </div>
                      )}
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">
                        Dokumen Diperlukan:
                      </h4>
                      <ul className="text-xs space-y-1">
                        {getRequiredDocuments().map((doc) => (
                          <li key={doc} className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            {getDocumentLabel(doc)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={handleContinue}
                className="bg-bank-blue hover:bg-bank-blue-dark px-8"
                disabled={!selectedSubtype}
              >
                Lanjutkan
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Document Upload */}
        {step === 3 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Kelengkapan Dokumen</CardTitle>
                <CardDescription>
                  Pastikan Anda telah menyiapkan dokumen yang diperlukan
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                {getRequiredDocuments().map((doc) => (
                  <Card key={doc} className="border-2">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold">
                            {getDocumentLabel(doc)}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {doc === "identity" &&
                              "KTP/SIM/Passport yang masih berlaku"}
                            {doc === "npwp" && "Nomor Pokok Wajib Pajak"}
                            {doc === "salarySlip" &&
                              "Slip gaji 3 bulan terakhir"}
                            {doc === "bankStatement" &&
                              "Mutasi rekening 3 bulan terakhir"}
                            {doc === "photos" && "Foto diri terbaru"}
                          </p>
                        </div>
                        <Badge
                          variant={
                            form.documents[doc as keyof typeof form.documents]
                              ? "default"
                              : "secondary"
                          }
                        >
                          {form.documents[doc as keyof typeof form.documents]
                            ? "Siap"
                            : "Belum"}
                        </Badge>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id={doc}
                          checked={
                            form.documents[doc as keyof typeof form.documents]
                          }
                          onCheckedChange={(checked) =>
                            setForm((prev) => ({
                              ...prev,
                              documents: { ...prev.documents, [doc]: checked },
                            }))
                          }
                        />
                        <label htmlFor={doc} className="text-sm">
                          Saya telah menyiapkan dokumen ini
                        </label>
                      </div>

                      {errors[doc] && (
                        <p className="text-red-500 text-sm mt-2">
                          {errors[doc]}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Info className="h-5 w-5" />
                      Informasi Penting
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        <div className="space-y-2">
                          <div className="font-medium">
                            Tips Persiapan Dokumen:
                          </div>
                          <ul className="text-sm space-y-1">
                            <li>
                              • Pastikan dokumen asli dan fotokopi tersedia
                            </li>
                            <li>• Dokumen dalam kondisi baik dan terbaca</li>
                            <li>• Foto diri sebaiknya background putih</li>
                            <li>• Slip gaji bermaterai perusahaan</li>
                          </ul>
                        </div>
                      </AlertDescription>
                    </Alert>

                    <div className="text-sm space-y-2">
                      <div className="font-medium">
                        Dokumen akan diverifikasi oleh:
                      </div>
                      <div className="pl-4 border-l-2 border-blue-200">
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-blue-600" />
                          <span>Staff Customer Service</span>
                        </div>
                        <div className="text-xs text-gray-600 mt-1">
                          Proses verifikasi 5-10 menit
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Kembali
              </Button>
              <Button
                onClick={handleContinue}
                className="bg-bank-blue hover:bg-bank-blue-dark px-8"
              >
                Lanjutkan
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Confirmation & Agreements */}
        {step === 4 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Konfirmasi & Persetujuan</CardTitle>
                <CardDescription>
                  Periksa kembali data Anda dan berikan persetujuan
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Ringkasan Data</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <span className="text-gray-600">Nama:</span>
                      <span className="font-medium">
                        {form.personalInfo.fullName}
                      </span>

                      <span className="text-gray-600">No. HP:</span>
                      <span className="font-medium">
                        {form.personalInfo.phone}
                      </span>

                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium">
                        {form.personalInfo.email || "-"}
                      </span>

                      <span className="text-gray-600">Layanan:</span>
                      <span className="font-medium">
                        {selectedServiceData?.title}
                      </span>

                      <span className="text-gray-600">Jenis:</span>
                      <span className="font-medium">
                        {selectedSubtypeData?.name}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Persetujuan Wajib</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="terms"
                          checked={form.agreements.termsAndConditions}
                          onCheckedChange={(checked) =>
                            setForm((prev) => ({
                              ...prev,
                              agreements: {
                                ...prev.agreements,
                                termsAndConditions: !!checked,
                              },
                            }))
                          }
                        />
                        <label
                          htmlFor="terms"
                          className="text-sm leading-relaxed"
                        >
                          Saya menyetujui{" "}
                          <span className="text-blue-600 underline cursor-pointer">
                            Syarat dan Ketentuan
                          </span>{" "}
                          yang berlaku
                        </label>
                      </div>
                      {errors.terms && (
                        <p className="text-red-500 text-sm">{errors.terms}</p>
                      )}

                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="dataProcessing"
                          checked={form.agreements.dataProcessing}
                          onCheckedChange={(checked) =>
                            setForm((prev) => ({
                              ...prev,
                              agreements: {
                                ...prev.agreements,
                                dataProcessing: !!checked,
                              },
                            }))
                          }
                        />
                        <label
                          htmlFor="dataProcessing"
                          className="text-sm leading-relaxed"
                        >
                          Saya menyetujui pemrosesan data pribadi sesuai{" "}
                          <span className="text-blue-600 underline cursor-pointer">
                            Kebijakan Privasi
                          </span>
                        </label>
                      </div>
                      {errors.dataProcessing && (
                        <p className="text-red-500 text-sm">
                          {errors.dataProcessing}
                        </p>
                      )}

                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="marketing"
                          checked={form.agreements.marketing}
                          onCheckedChange={(checked) =>
                            setForm((prev) => ({
                              ...prev,
                              agreements: {
                                ...prev.agreements,
                                marketing: !!checked,
                              },
                            }))
                          }
                        />
                        <label
                          htmlFor="marketing"
                          className="text-sm leading-relaxed"
                        >
                          Saya menyetujui untuk menerima informasi produk dan
                          promosi
                        </label>
                      </div>

                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="fatca"
                          checked={form.agreements.fatca}
                          onCheckedChange={(checked) =>
                            setForm((prev) => ({
                              ...prev,
                              agreements: {
                                ...prev.agreements,
                                fatca: !!checked,
                              },
                            }))
                          }
                        />
                        <label
                          htmlFor="fatca"
                          className="text-sm leading-relaxed"
                        >
                          Saya menyatakan bukan warga negara AS untuk keperluan
                          FATCA
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Langkah Selanjutnya</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                          <span className="text-xs font-medium text-blue-600">
                            1
                          </span>
                        </div>
                        <div className="text-sm">
                          <div className="font-medium">Ambil Nomor Antrian</div>
                          <div className="text-gray-600">
                            Sistem akan memberikan nomor antrian Anda
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                          <span className="text-xs font-medium text-blue-600">
                            2
                          </span>
                        </div>
                        <div className="text-sm">
                          <div className="font-medium">Tunggu Panggilan</div>
                          <div className="text-gray-600">
                            Pantau layar antrian dan tunggu giliran
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                          <span className="text-xs font-medium text-blue-600">
                            3
                          </span>
                        </div>
                        <div className="text-sm">
                          <div className="font-medium">Verifikasi Dokumen</div>
                          <div className="text-gray-600">
                            Staff akan memverifikasi dokumen Anda
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                          <span className="text-xs font-medium text-blue-600">
                            4
                          </span>
                        </div>
                        <div className="text-sm">
                          <div className="font-medium">Proses Permohonan</div>
                          <div className="text-gray-600">
                            Penyelesaian sesuai jenis layanan
                          </div>
                        </div>
                      </div>
                    </div>

                    <Alert>
                      <Clock className="h-4 w-4" />
                      <AlertDescription>
                        <div className="font-medium">Estimasi Total Waktu</div>
                        <div className="text-sm">
                          {selectedSubtypeData?.duration ||
                            selectedServiceData?.estimatedTime}{" "}
                          menit proses + waktu tunggu antrian
                        </div>
                      </AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
              </div>
            </div>

            {isProcessing ? (
              <Card className="border-blue-200 bg-blue-50">
                <CardContent className="p-8 text-center">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-bank-blue mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold text-bank-blue mb-2">
                    Memproses Permohonan...
                  </h3>
                  <p className="text-gray-600">
                    Mohon tunggu, sistem sedang memproses data dan menyiapkan
                    nomor antrian Anda
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="flex justify-between">
                <Button variant="outline" onClick={handleBack}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Kembali
                </Button>
                <Button
                  onClick={handleContinue}
                  className="bg-bank-blue hover:bg-bank-blue-dark px-8"
                  disabled={
                    !form.agreements.termsAndConditions ||
                    !form.agreements.dataProcessing
                  }
                >
                  Ajukan Permohonan
                  <CheckCircle className="h-4 w-4 ml-2" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Step 5: Success */}
        {step === 5 && (
          <div className="space-y-6">
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-green-700 mb-2">
                  Permohonan Berhasil Diajukan!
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
                  <div className="text-lg text-gray-700 mb-2">
                    {selectedServiceData?.title} - {selectedSubtypeData?.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    Estimasi waktu: ~
                    {selectedSubtypeData?.duration ||
                      selectedServiceData?.estimatedTime}{" "}
                    menit
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Button variant="outline" className="h-12">
                    <Printer className="mr-2 h-5 w-5" />
                    Cetak Tiket
                  </Button>
                  <Button variant="outline" className="h-12">
                    <QrCode className="mr-2 h-5 w-5" />
                    QR Code
                  </Button>
                  <Button variant="outline" className="h-12">
                    <Mail className="mr-2 h-5 w-5" />
                    Kirim Email
                  </Button>
                </div>

                <div className="text-sm text-gray-600 mb-6 space-y-1">
                  <p>✓ Silakan tunggu panggilan di area waiting room</p>
                  <p>✓ Pantau nomor antrian di layar display</p>
                  <p>✓ Siapkan dokumen yang diperlukan</p>
                  <p>✓ Datang ke counter saat dipanggil</p>
                </div>

                <div className="flex justify-center gap-4">
                  <Button
                    onClick={handleReset}
                    className="bg-bank-blue hover:bg-bank-blue-dark px-8"
                  >
                    Permohonan Baru
                  </Button>
                  <Button variant="outline" onClick={() => onBack && onBack()}>
                    Kembali ke Menu Utama
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
