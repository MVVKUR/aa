import React, { useState } from "react";
import {
  ArrowLeft,
  Crown,
  TrendingUp,
  Shield,
  Users,
  FileText,
  Upload,
  CheckCircle,
  Clock,
  Star,
  Building2,
  CreditCard,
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
import { useSupabaseBusiness } from "../../contexts/SupabaseBusinessContext";
import { QueueItem, Document, Customer } from "../../types/database";

interface PriorityService {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  estimatedTime: number;
  requiresAppointment: boolean;
  minimumBalance?: number;
  eligibility: string[];
  subtypes: {
    id: string;
    name: string;
    description: string;
    requirements: string[];
    estimatedTime: number;
  }[];
}

interface FormData {
  customerType: string;
  accountNumber: string;
  fullName: string;
  phone: string;
  email: string;
  serviceSubtype: string;
  investmentAmount?: string;
  riskProfile?: string;
  appointmentDate?: string;
  appointmentTime?: string;
  specialRequests?: string;
  relationshipManager?: string;
}

const PriorityBanking: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] =
    useState<PriorityService | null>(null);
  const [formData, setFormData] = useState<FormData>({
    customerType: "",
    accountNumber: "",
    fullName: "",
    phone: "",
    email: "",
    serviceSubtype: "",
    investmentAmount: "",
    riskProfile: "",
    appointmentDate: "",
    appointmentTime: "",
    specialRequests: "",
    relationshipManager: "",
  });
  const [uploadedDocs, setUploadedDocs] = useState<Document[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { addToQueue } = useQueue();
  const { addToQueue: addToSupabaseQueue } = useSupabaseBusiness();

  const priorityServices: PriorityService[] = [
    {
      id: "wealth_management",
      title: "Wealth Management",
      description:
        "Layanan pengelolaan kekayaan komprehensif untuk nasabah prioritas",
      icon: TrendingUp,
      color: "bg-purple-500",
      estimatedTime: 45,
      requiresAppointment: true,
      minimumBalance: 500000000,
      eligibility: [
        "Priority Customer",
        "Private Banking Customer",
        "Wealth Customer",
      ],
      subtypes: [
        {
          id: "portfolio_review",
          name: "Portfolio Review & Rebalancing",
          description: "Analisis dan penyesuaian portofolio investasi",
          requirements: [
            "Dokumen portofolio existing",
            "Laporan keuangan",
            "Profil risiko",
          ],
          estimatedTime: 60,
        },
        {
          id: "investment_planning",
          name: "Investment Planning",
          description: "Perencanaan investasi jangka panjang",
          requirements: [
            "Data keuangan lengkap",
            "Tujuan investasi",
            "Time horizon",
          ],
          estimatedTime: 90,
        },
        {
          id: "tax_planning",
          name: "Tax Planning",
          description: "Optimasi pajak untuk portofolio investasi",
          requirements: [
            "SPT tahun sebelumnya",
            "Laporan investasi",
            "Dokumen aset",
          ],
          estimatedTime: 75,
        },
        {
          id: "estate_planning",
          name: "Estate Planning",
          description: "Perencanaan warisan dan suksesi",
          requirements: [
            "Dokumen aset",
            "Akta keluarga",
            "Surat wasiat (jika ada)",
          ],
          estimatedTime: 120,
        },
      ],
    },
    {
      id: "private_banking",
      title: "Private Banking",
      description:
        "Layanan perbankan eksklusif dengan relationship manager dedicated",
      icon: Crown,
      color: "bg-gold-500",
      estimatedTime: 60,
      requiresAppointment: true,
      minimumBalance: 1000000000,
      eligibility: ["Private Banking Customer", "UHNW Customer"],
      subtypes: [
        {
          id: "family_office",
          name: "Family Office Services",
          description: "Layanan family office untuk keluarga kaya",
          requirements: [
            "Family tree",
            "Asset declaration",
            "Investment mandate",
          ],
          estimatedTime: 180,
        },
        {
          id: "succession_planning",
          name: "Succession Planning",
          description: "Perencanaan suksesi untuk business owner",
          requirements: [
            "Business valuation",
            "Family structure",
            "Legal documents",
          ],
          estimatedTime: 150,
        },
        {
          id: "philanthropy",
          name: "Philanthropy Advisory",
          description: "Konsultasi untuk kegiatan filantropi",
          requirements: [
            "Charitable goals",
            "Tax planning needs",
            "Foundation structure",
          ],
          estimatedTime: 90,
        },
        {
          id: "concierge",
          name: "Concierge Services",
          description: "Layanan lifestyle dan concierge eksklusif",
          requirements: [
            "Service preferences",
            "Lifestyle profile",
            "Special requests",
          ],
          estimatedTime: 30,
        },
      ],
    },
    {
      id: "investment_advisory",
      title: "Investment Advisory",
      description: "Konsultasi investasi dengan advisor bersertifikat",
      icon: Shield,
      color: "bg-blue-600",
      estimatedTime: 30,
      requiresAppointment: true,
      minimumBalance: 100000000,
      eligibility: ["Priority Customer", "Preferred Customer", "Mass Affluent"],
      subtypes: [
        {
          id: "structured_product",
          name: "Structured Products",
          description: "Konsultasi produk investasi terstruktur",
          requirements: [
            "Risk assessment",
            "Financial goals",
            "Investment experience",
          ],
          estimatedTime: 45,
        },
        {
          id: "alternative_investment",
          name: "Alternative Investments",
          description: "Investasi alternatif (hedge fund, private equity, dll)",
          requirements: [
            "Qualified investor status",
            "Risk profile",
            "Liquidity needs",
          ],
          estimatedTime: 60,
        },
        {
          id: "retirement_planning",
          name: "Retirement Planning",
          description: "Perencanaan dana pensiun komprehensif",
          requirements: ["Current savings", "Retirement goals", "Time horizon"],
          estimatedTime: 75,
        },
        {
          id: "education_funding",
          name: "Education Funding",
          description: "Perencanaan dana pendidikan anak",
          requirements: [
            "Education timeline",
            "Cost estimation",
            "Current savings",
          ],
          estimatedTime: 45,
        },
      ],
    },
    {
      id: "premium_banking",
      title: "Premium Banking",
      description: "Layanan perbankan premium dengan akses prioritas",
      icon: Star,
      color: "bg-amber-500",
      estimatedTime: 20,
      requiresAppointment: false,
      minimumBalance: 50000000,
      eligibility: ["Premium Customer", "Priority Customer"],
      subtypes: [
        {
          id: "priority_counter",
          name: "Priority Counter Service",
          description: "Layanan counter dengan antrian prioritas",
          requirements: ["Valid ID", "Account verification"],
          estimatedTime: 15,
        },
        {
          id: "premium_products",
          name: "Premium Product Consultation",
          description: "Konsultasi produk perbankan premium",
          requirements: [
            "Financial profile",
            "Product interest",
            "Risk assessment",
          ],
          estimatedTime: 30,
        },
        {
          id: "forex_advisory",
          name: "Foreign Exchange Advisory",
          description: "Konsultasi foreign exchange dan hedging",
          requirements: [
            "FX needs assessment",
            "Risk tolerance",
            "Transaction history",
          ],
          estimatedTime: 45,
        },
        {
          id: "credit_facilities",
          name: "Premium Credit Facilities",
          description: "Fasilitas kredit premium dengan proses cepat",
          requirements: [
            "Financial statements",
            "Collateral documents",
            "Credit history",
          ],
          estimatedTime: 60,
        },
      ],
    },
  ];

  const handleServiceSelect = (service: PriorityService) => {
    setSelectedService(service);
    setCurrentStep(2);
    setFormData((prev) => ({ ...prev, serviceSubtype: "" }));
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
    if (!formData.accountNumber)
      newErrors.accountNumber = "Nomor rekening harus diisi";
    if (!formData.fullName) newErrors.fullName = "Nama lengkap harus diisi";
    if (!formData.phone) newErrors.phone = "Nomor telepon harus diisi";
    if (!formData.email) newErrors.email = "Email harus diisi";
    if (!formData.serviceSubtype)
      newErrors.serviceSubtype = "Jenis layanan harus dipilih";

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (formData.phone && !/^[0-9+\-\s()]+$/.test(formData.phone)) {
      newErrors.phone = "Format nomor telepon tidak valid";
    }

    if (selectedService?.requiresAppointment) {
      if (!formData.appointmentDate)
        newErrors.appointmentDate = "Tanggal appointment harus dipilih";
      if (!formData.appointmentTime)
        newErrors.appointmentTime = "Waktu appointment harus dipilih";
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

    const selectedSubtype = selectedService.subtypes.find(
      (s) => s.id === formData.serviceSubtype,
    );

    const queueData = {
      customerId: formData.accountNumber,
      customerName: formData.fullName,
      customerPhone: formData.phone,
      customerType: "priority" as const,
      serviceId: `pb-${selectedService.id}`,
      serviceName: selectedService.title,
      serviceCategory: "priority_banking" as const,
      branchId: "main-branch",
      branchName: "Main Branch",
      priority: 1,
      estimatedWaitTime:
        selectedSubtype?.estimatedTime || selectedService.estimatedTime,
      status: "waiting" as const,
      notes: formData.specialRequests || "",
      customerData: {
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        customerType: formData.customerType,
        relationshipManager: formData.relationshipManager,
        serviceSubtype: formData.serviceSubtype,
      },
    };

    try {
      await addToSupabaseQueue(queueData);
      setCurrentStep(4);
    } catch (error) {
      console.error("Error adding to queue:", error);
    }
  };

  const renderServiceSelection = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-purple-800 mb-2">
          Priority Banking Services
        </h2>
        <p className="text-lg text-gray-600">
          Layanan perbankan eksklusif untuk nasabah prioritas
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {priorityServices.map((service) => (
          <Card
            key={service.id}
            className="cursor-pointer hover:shadow-lg transition-all transform hover:scale-105 border-2 border-gray-200 hover:border-purple-300"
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
                      {service.estimatedTime} menit
                    </Badge>
                    {service.minimumBalance && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-gold-50 text-gold-700"
                      >
                        <CreditCard className="h-3 w-3 mr-1" />
                        Min. Rp {(service.minimumBalance / 1000000).toFixed(0)}M
                      </Badge>
                    )}
                    {service.requiresAppointment && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-purple-50 text-purple-700"
                      >
                        Perlu Appointment
                      </Badge>
                    )}
                  </div>
                  <div className="text-sm text-gray-500">
                    <strong>Subtypes:</strong> {service.subtypes.length} layanan
                    tersedia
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

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-purple-800 mb-2">
            {selectedService.title}
          </h2>
          <p className="text-gray-600">{selectedService.description}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Nasabah</CardTitle>
            <CardDescription>
              Lengkapi data berikut untuk melanjutkan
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
                    <SelectItem value="private_banking">
                      Private Banking
                    </SelectItem>
                    <SelectItem value="priority">Priority</SelectItem>
                    <SelectItem value="preferred">Preferred</SelectItem>
                    <SelectItem value="wealth">Wealth</SelectItem>
                    <SelectItem value="mass_affluent">Mass Affluent</SelectItem>
                  </SelectContent>
                </Select>
                {errors.customerType && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.customerType}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="accountNumber">Nomor Rekening *</Label>
                <Input
                  id="accountNumber"
                  value={formData.accountNumber}
                  onChange={(e) =>
                    handleInputChange("accountNumber", e.target.value)
                  }
                  placeholder="Masukkan nomor rekening"
                />
                {errors.accountNumber && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.accountNumber}
                  </p>
                )}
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
              <Label htmlFor="serviceSubtype">Jenis Layanan *</Label>
              <Select
                onValueChange={(value) =>
                  handleInputChange("serviceSubtype", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih jenis layanan" />
                </SelectTrigger>
                <SelectContent>
                  {selectedService.subtypes.map((subtype) => (
                    <SelectItem key={subtype.id} value={subtype.id}>
                      {subtype.name} ({subtype.estimatedTime} menit)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.serviceSubtype && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.serviceSubtype}
                </p>
              )}
            </div>

            {formData.serviceSubtype && (
              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Detail Layanan</h4>
                {(() => {
                  const subtype = selectedService.subtypes.find(
                    (s) => s.id === formData.serviceSubtype,
                  );
                  return (
                    subtype && (
                      <div>
                        <p className="text-sm text-gray-600 mb-2">
                          {subtype.description}
                        </p>
                        <div className="text-sm">
                          <strong>Persyaratan:</strong>
                          <ul className="list-disc list-inside mt-1">
                            {subtype.requirements.map((req, idx) => (
                              <li key={idx}>{req}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )
                  );
                })()}
              </div>
            )}

            {selectedService.requiresAppointment && (
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="appointmentDate">Tanggal Appointment *</Label>
                  <Input
                    id="appointmentDate"
                    type="date"
                    value={formData.appointmentDate}
                    onChange={(e) =>
                      handleInputChange("appointmentDate", e.target.value)
                    }
                    min={new Date().toISOString().split("T")[0]}
                  />
                  {errors.appointmentDate && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.appointmentDate}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="appointmentTime">Waktu Appointment *</Label>
                  <Select
                    onValueChange={(value) =>
                      handleInputChange("appointmentTime", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih waktu" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="09:00">09:00</SelectItem>
                      <SelectItem value="10:00">10:00</SelectItem>
                      <SelectItem value="11:00">11:00</SelectItem>
                      <SelectItem value="13:00">13:00</SelectItem>
                      <SelectItem value="14:00">14:00</SelectItem>
                      <SelectItem value="15:00">15:00</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.appointmentTime && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.appointmentTime}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div>
              <Label htmlFor="relationshipManager">
                Relationship Manager (Opsional)
              </Label>
              <Input
                id="relationshipManager"
                value={formData.relationshipManager}
                onChange={(e) =>
                  handleInputChange("relationshipManager", e.target.value)
                }
                placeholder="Nama relationship manager yang biasa menangani"
              />
            </div>

            <div>
              <Label htmlFor="specialRequests">
                Permintaan Khusus (Opsional)
              </Label>
              <Textarea
                id="specialRequests"
                value={formData.specialRequests}
                onChange={(e) =>
                  handleInputChange("specialRequests", e.target.value)
                }
                placeholder="Jelaskan permintaan atau informasi tambahan"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderConfirmation = () => {
    if (!selectedService) return null;

    const selectedSubtype = selectedService.subtypes.find(
      (s) => s.id === formData.serviceSubtype,
    );

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-purple-800 mb-2">
            Konfirmasi Priority Banking
          </h2>
          <p className="text-gray-600">
            Periksa kembali informasi Anda sebelum melanjutkan
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Detail Layanan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Kategori Layanan</Label>
                <p className="font-semibold">{selectedService.title}</p>
              </div>
              <div>
                <Label>Jenis Layanan</Label>
                <p className="font-semibold">{selectedSubtype?.name}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Estimasi Waktu</Label>
                <p className="font-semibold">
                  {selectedSubtype?.estimatedTime ||
                    selectedService.estimatedTime}{" "}
                  menit
                </p>
              </div>
              <div>
                <Label>Jenis Nasabah</Label>
                <p className="font-semibold">
                  {formData.customerType?.toUpperCase()}
                </p>
              </div>
            </div>

            {selectedService.requiresAppointment && (
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Tanggal Appointment</Label>
                  <p className="font-semibold">{formData.appointmentDate}</p>
                </div>
                <div>
                  <Label>Waktu Appointment</Label>
                  <p className="font-semibold">{formData.appointmentTime}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Nasabah</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Nama Lengkap</Label>
                <p className="font-semibold">{formData.fullName}</p>
              </div>
              <div>
                <Label>Nomor Rekening</Label>
                <p className="font-semibold">{formData.accountNumber}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Nomor Telepon</Label>
                <p className="font-semibold">{formData.phone}</p>
              </div>
              <div>
                <Label>Email</Label>
                <p className="font-semibold">{formData.email}</p>
              </div>
            </div>

            {formData.relationshipManager && (
              <div>
                <Label>Relationship Manager</Label>
                <p className="font-semibold">{formData.relationshipManager}</p>
              </div>
            )}

            {formData.specialRequests && (
              <div>
                <Label>Permintaan Khusus</Label>
                <p className="font-semibold">{formData.specialRequests}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Crown className="h-5 w-5 text-amber-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-amber-800">
                Priority Banking Notice
              </h4>
              <p className="text-sm text-amber-700 mt-1">
                Sebagai nasabah prioritas, Anda akan mendapatkan layanan dengan
                antrian khusus dan relationship manager dedicated. Pastikan
                membawa dokumen yang diperlukan sesuai dengan jenis layanan yang
                dipilih.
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
          Priority Banking Berhasil Didaftarkan!
        </h2>
        <p className="text-gray-600">
          Nomor antrian priority Anda telah berhasil dibuat
        </p>
      </div>

      <Card className="max-w-md mx-auto">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div>
              <p className="text-sm text-gray-600">Nomor Antrian Priority</p>
              <p className="text-3xl font-bold text-purple-600">
                P{String(Date.now()).slice(-4)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Layanan</p>
                <p className="font-semibold">{selectedService?.title}</p>
              </div>
              <div>
                <p className="text-gray-600">Estimasi</p>
                <p className="font-semibold">
                  {selectedService?.estimatedTime} menit
                </p>
              </div>
            </div>

            {selectedService?.requiresAppointment && (
              <div className="bg-purple-50 p-3 rounded-lg">
                <p className="text-sm font-semibold text-purple-800">
                  Appointment Terjadwal
                </p>
                <p className="text-sm text-purple-700">
                  {formData.appointmentDate} pada {formData.appointmentTime}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <Button
          onClick={() => {
            setCurrentStep(1);
            setSelectedService(null);
            setFormData({
              customerType: "",
              accountNumber: "",
              fullName: "",
              phone: "",
              email: "",
              serviceSubtype: "",
              investmentAmount: "",
              riskProfile: "",
              appointmentDate: "",
              appointmentTime: "",
              specialRequests: "",
              relationshipManager: "",
            });
          }}
          className="w-full"
        >
          Ambil Antrian Lain
        </Button>

        <Button variant="outline" onClick={onBack} className="w-full">
          Kembali ke Menu Utama
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-gray-100 p-4">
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
                        ? "bg-purple-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {step}
                  </div>
                  {step < 4 && (
                    <div
                      className={`h-1 w-8 ${
                        step < currentStep ? "bg-purple-600" : "bg-gray-200"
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
                className="bg-purple-600 hover:bg-purple-700"
              >
                {currentStep === 3 ? "Konfirmasi & Ambil Antrian" : "Lanjut"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PriorityBanking;
