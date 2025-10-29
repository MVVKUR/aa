import React, { useState } from "react";
import {
  ArrowLeft,
  Building2,
  TrendingUp,
  CreditCard,
  Shield,
  Users,
  FileText,
  Upload,
  CheckCircle,
  Clock,
  DollarSign,
  Globe,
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
import { QueueItem, Document, Customer } from "../../types/database";

interface CorporateService {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  estimatedTime: number;
  requiresAppointment: boolean;
  minimumTurnover?: number;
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
  companyType: string;
  companyName: string;
  npwp: string;
  accountNumber: string;
  contactPerson: string;
  position: string;
  phone: string;
  email: string;
  serviceSubtype: string;
  loanAmount?: string;
  collateralType?: string;
  businessSector: string;
  appointmentDate?: string;
  appointmentTime?: string;
  specialRequests?: string;
  relationshipManager?: string;
}

const CorporateBanking: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] =
    useState<CorporateService | null>(null);
  const [formData, setFormData] = useState<FormData>({
    companyType: "",
    companyName: "",
    npwp: "",
    accountNumber: "",
    contactPerson: "",
    position: "",
    phone: "",
    email: "",
    serviceSubtype: "",
    loanAmount: "",
    collateralType: "",
    businessSector: "",
    appointmentDate: "",
    appointmentTime: "",
    specialRequests: "",
    relationshipManager: "",
  });
  const [uploadedDocs, setUploadedDocs] = useState<Document[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { addToQueue } = useQueue();

  const corporateServices: CorporateService[] = [
    {
      id: "lending_facilities",
      title: "Lending & Credit Facilities",
      description: "Fasilitas kredit dan pembiayaan untuk kebutuhan korporat",
      icon: DollarSign,
      color: "bg-blue-600",
      estimatedTime: 60,
      requiresAppointment: true,
      minimumTurnover: 10000000000,
      eligibility: ["PT", "CV", "Koperasi", "BUMN", "Yayasan"],
      subtypes: [
        {
          id: "working_capital",
          name: "Working Capital Loan",
          description: "Kredit modal kerja untuk operasional perusahaan",
          requirements: [
            "Laporan keuangan 2 tahun terakhir",
            "Rekening koran 6 bulan",
            "Legalitas lengkap",
            "Business plan",
          ],
          estimatedTime: 90,
        },
        {
          id: "investment_loan",
          name: "Investment Loan",
          description: "Kredit investasi untuk ekspansi bisnis",
          requirements: [
            "Feasibility study",
            "Proyeksi keuangan",
            "Legalitas",
            "Dokumen jaminan",
          ],
          estimatedTime: 120,
        },
        {
          id: "revolving_credit",
          name: "Revolving Credit Facility",
          description:
            "Fasilitas kredit berputar untuk fleksibilitas cash flow",
          requirements: [
            "Track record 2 tahun",
            "Laporan keuangan audit",
            "Proyeksi cash flow",
          ],
          estimatedTime: 75,
        },
        {
          id: "trade_finance",
          name: "Trade Finance",
          description: "Pembiayaan perdagangan ekspor impor",
          requirements: [
            "Kontrak dagang",
            "LC documents",
            "Export/import license",
            "Track record",
          ],
          estimatedTime: 60,
        },
      ],
    },
    {
      id: "cash_management",
      title: "Cash Management",
      description:
        "Solusi manajemen kas dan likuiditas untuk efisiensi operasional",
      icon: TrendingUp,
      color: "bg-green-600",
      estimatedTime: 45,
      requiresAppointment: true,
      minimumTurnover: 5000000000,
      eligibility: ["PT", "CV", "BUMN", "Koperasi"],
      subtypes: [
        {
          id: "collection_services",
          name: "Collection Services",
          description: "Layanan collection dan pembayaran otomatis",
          requirements: [
            "Profil bisnis",
            "Volume transaksi",
            "System requirements",
          ],
          estimatedTime: 45,
        },
        {
          id: "payment_services",
          name: "Payment Services",
          description: "Layanan pembayaran massal dan payroll",
          requirements: [
            "Daftar beneficiary",
            "Authorization matrix",
            "System integration specs",
          ],
          estimatedTime: 60,
        },
        {
          id: "liquidity_management",
          name: "Liquidity Management",
          description: "Optimasi likuiditas dan investasi jangka pendek",
          requirements: [
            "Cash flow pattern",
            "Investment policy",
            "Risk tolerance",
          ],
          estimatedTime: 75,
        },
        {
          id: "pooling_services",
          name: "Cash Pooling",
          description: "Konsolidasi kas untuk grup perusahaan",
          requirements: [
            "Group structure",
            "Account details",
            "Pooling agreement",
          ],
          estimatedTime: 90,
        },
      ],
    },
    {
      id: "treasury_fx",
      title: "Treasury & Foreign Exchange",
      description:
        "Layanan treasury dan foreign exchange untuk manajemen risiko",
      icon: Globe,
      color: "bg-purple-600",
      estimatedTime: 30,
      requiresAppointment: true,
      minimumTurnover: 25000000000,
      eligibility: ["PT", "BUMN", "Eksportir", "Importir"],
      subtypes: [
        {
          id: "fx_hedging",
          name: "FX Hedging",
          description: "Lindung nilai risiko mata uang asing",
          requirements: [
            "Exposure analysis",
            "Risk policy",
            "Board resolution",
            "Financial statements",
          ],
          estimatedTime: 60,
        },
        {
          id: "fx_spot_forward",
          name: "FX Spot & Forward",
          description: "Transaksi spot dan forward mata uang",
          requirements: [
            "Trading authorization",
            "Underlying transaction",
            "Risk assessment",
          ],
          estimatedTime: 30,
        },
        {
          id: "interest_rate_hedge",
          name: "Interest Rate Hedging",
          description: "Lindung nilai risiko suku bunga",
          requirements: [
            "Interest exposure",
            "Hedging strategy",
            "Credit facility",
            "Risk management",
          ],
          estimatedTime: 75,
        },
        {
          id: "structured_products",
          name: "Structured Products",
          description: "Produk terstruktur untuk optimasi return",
          requirements: [
            "Investment mandate",
            "Risk tolerance",
            "Regulatory compliance",
          ],
          estimatedTime: 90,
        },
      ],
    },
    {
      id: "transaction_banking",
      title: "Transaction Banking",
      description: "Layanan perbankan transaksi untuk kebutuhan operasional",
      icon: CreditCard,
      color: "bg-indigo-600",
      estimatedTime: 30,
      requiresAppointment: false,
      minimumTurnover: 1000000000,
      eligibility: ["PT", "CV", "Koperasi", "UMKM"],
      subtypes: [
        {
          id: "account_services",
          name: "Corporate Account Services",
          description: "Pembukaan dan manajemen rekening korporat",
          requirements: [
            "Legalitas perusahaan",
            "NPWP",
            "Specimen signature",
            "Board resolution",
          ],
          estimatedTime: 45,
        },
        {
          id: "digital_banking",
          name: "Digital Banking Solutions",
          description: "Solusi perbankan digital untuk korporat",
          requirements: [
            "System requirements",
            "User access matrix",
            "Security setup",
          ],
          estimatedTime: 60,
        },
        {
          id: "merchant_services",
          name: "Merchant Services",
          description: "Layanan merchant dan payment gateway",
          requirements: [
            "Business license",
            "Payment flow",
            "Technical specifications",
          ],
          estimatedTime: 75,
        },
        {
          id: "escrow_services",
          name: "Escrow Services",
          description: "Layanan escrow untuk transaksi besar",
          requirements: [
            "Transaction agreement",
            "Escrow terms",
            "Parties identification",
          ],
          estimatedTime: 90,
        },
      ],
    },
    {
      id: "supply_chain_finance",
      title: "Supply Chain Finance",
      description: "Solusi pembiayaan supply chain dan vendor financing",
      icon: Users,
      color: "bg-orange-600",
      estimatedTime: 75,
      requiresAppointment: true,
      minimumTurnover: 15000000000,
      eligibility: ["PT Manufacturer", "PT Distributor", "Large Enterprise"],
      subtypes: [
        {
          id: "vendor_financing",
          name: "Vendor Financing",
          description: "Pembiayaan untuk vendor dan supplier",
          requirements: [
            "Vendor agreements",
            "Purchase orders",
            "Performance history",
          ],
          estimatedTime: 90,
        },
        {
          id: "distributor_financing",
          name: "Distributor Financing",
          description: "Pembiayaan untuk jaringan distribusi",
          requirements: [
            "Distribution agreement",
            "Sales track record",
            "Inventory management",
          ],
          estimatedTime: 75,
        },
        {
          id: "invoice_financing",
          name: "Invoice Financing",
          description: "Pembiayaan berdasarkan invoice dan receivables",
          requirements: [
            "Invoice portfolio",
            "Debtor analysis",
            "Collection history",
          ],
          estimatedTime: 60,
        },
        {
          id: "reverse_factoring",
          name: "Reverse Factoring",
          description: "Program reverse factoring untuk supply chain",
          requirements: [
            "Supplier database",
            "Payment terms",
            "Platform integration",
          ],
          estimatedTime: 120,
        },
      ],
    },
    {
      id: "investment_services",
      title: "Corporate Investment",
      description: "Layanan investasi dan wealth management untuk korporat",
      icon: Shield,
      color: "bg-teal-600",
      estimatedTime: 60,
      requiresAppointment: true,
      minimumTurnover: 50000000000,
      eligibility: ["Large Corporate", "BUMN", "Listed Company"],
      subtypes: [
        {
          id: "pension_fund",
          name: "Pension Fund Management",
          description: "Pengelolaan dana pensiun karyawan",
          requirements: [
            "Pension policy",
            "Employee data",
            "Investment guidelines",
          ],
          estimatedTime: 120,
        },
        {
          id: "corporate_bonds",
          name: "Corporate Bond Investment",
          description: "Investasi obligasi korporasi dan government",
          requirements: [
            "Investment mandate",
            "Risk profile",
            "Liquidity needs",
          ],
          estimatedTime: 75,
        },
        {
          id: "money_market",
          name: "Money Market Investment",
          description: "Investasi pasar uang dan deposito terstruktur",
          requirements: [
            "Investment policy",
            "Tenor preferences",
            "Risk appetite",
          ],
          estimatedTime: 45,
        },
        {
          id: "custody_services",
          name: "Custody Services",
          description: "Layanan kustodi untuk portofolio investasi",
          requirements: [
            "Portfolio details",
            "Custody agreement",
            "Reporting requirements",
          ],
          estimatedTime: 90,
        },
      ],
    },
  ];

  const handleServiceSelect = (service: CorporateService) => {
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

    if (!formData.companyType)
      newErrors.companyType = "Jenis perusahaan harus dipilih";
    if (!formData.companyName)
      newErrors.companyName = "Nama perusahaan harus diisi";
    if (!formData.npwp) newErrors.npwp = "NPWP harus diisi";
    if (!formData.accountNumber)
      newErrors.accountNumber = "Nomor rekening harus diisi";
    if (!formData.contactPerson)
      newErrors.contactPerson = "Contact person harus diisi";
    if (!formData.position) newErrors.position = "Jabatan harus diisi";
    if (!formData.phone) newErrors.phone = "Nomor telepon harus diisi";
    if (!formData.email) newErrors.email = "Email harus diisi";
    if (!formData.serviceSubtype)
      newErrors.serviceSubtype = "Jenis layanan harus dipilih";
    if (!formData.businessSector)
      newErrors.businessSector = "Sektor bisnis harus dipilih";

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (formData.phone && !/^[0-9+\-\s()]+$/.test(formData.phone)) {
      newErrors.phone = "Format nomor telepon tidak valid";
    }

    if (
      formData.npwp &&
      !/^\d{2}\.\d{3}\.\d{3}\.\d{1}-\d{3}\.\d{3}$/.test(formData.npwp)
    ) {
      newErrors.npwp = "Format NPWP tidak valid (XX.XXX.XXX.X-XXX.XXX)";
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

    const queueItem: Omit<QueueItem, "id" | "createdAt" | "updatedAt"> = {
      queueNumber: `C${String(Date.now()).slice(-4)}`,
      customerId: formData.accountNumber,
      serviceType: "corporate_banking",
      serviceCategory: selectedService.id,
      serviceSubtype: formData.serviceSubtype,
      priority: 2,
      status: "waiting",
      estimatedWaitTime:
        selectedSubtype?.estimatedTime || selectedService.estimatedTime,
      counterAssigned: null,
      staffAssigned: null,
      notes: formData.specialRequests || "",
      customerData: {
        companyName: formData.companyName,
        npwp: formData.npwp,
        contactPerson: formData.contactPerson,
        position: formData.position,
        phone: formData.phone,
        email: formData.email,
        companyType: formData.companyType,
        businessSector: formData.businessSector,
        relationshipManager: formData.relationshipManager,
      },
      appointmentId: selectedService.requiresAppointment
        ? `APP-${Date.now()}`
        : null,
      branchId: "main-branch",
    };

    try {
      await addToQueue(queueItem);
      setCurrentStep(4);
    } catch (error) {
      console.error("Error adding to queue:", error);
    }
  };

  const renderServiceSelection = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-blue-800 mb-2">
          Corporate Banking Services
        </h2>
        <p className="text-lg text-gray-600">
          Solusi perbankan komprehensif untuk kebutuhan korporat
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {corporateServices.map((service) => (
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
                      {service.estimatedTime} menit
                    </Badge>
                    {service.minimumTurnover && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-blue-50 text-blue-700"
                      >
                        <Building2 className="h-3 w-3 mr-1" />
                        Min. TO: Rp{" "}
                        {(service.minimumTurnover / 1000000000).toFixed(0)}M
                      </Badge>
                    )}
                    {service.requiresAppointment && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-orange-50 text-orange-700"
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
          <h2 className="text-2xl font-bold text-blue-800 mb-2">
            {selectedService.title}
          </h2>
          <p className="text-gray-600">{selectedService.description}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Perusahaan</CardTitle>
            <CardDescription>
              Lengkapi data perusahaan untuk melanjutkan
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="companyType">Jenis Perusahaan *</Label>
                <Select
                  onValueChange={(value) =>
                    handleInputChange("companyType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih jenis perusahaan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pt">PT (Perseroan Terbatas)</SelectItem>
                    <SelectItem value="cv">
                      CV (Commanditaire Vennootschap)
                    </SelectItem>
                    <SelectItem value="koperasi">Koperasi</SelectItem>
                    <SelectItem value="bumn">BUMN</SelectItem>
                    <SelectItem value="yayasan">Yayasan</SelectItem>
                    <SelectItem value="foundation">Foundation</SelectItem>
                    <SelectItem value="other">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
                {errors.companyType && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.companyType}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="businessSector">Sektor Bisnis *</Label>
                <Select
                  onValueChange={(value) =>
                    handleInputChange("businessSector", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih sektor bisnis" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="trading">Trading</SelectItem>
                    <SelectItem value="services">Services</SelectItem>
                    <SelectItem value="construction">Construction</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="agriculture">Agriculture</SelectItem>
                    <SelectItem value="mining">Mining</SelectItem>
                    <SelectItem value="transportation">
                      Transportation
                    </SelectItem>
                    <SelectItem value="hospitality">Hospitality</SelectItem>
                    <SelectItem value="retail">Retail</SelectItem>
                  </SelectContent>
                </Select>
                {errors.businessSector && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.businessSector}
                  </p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="companyName">Nama Perusahaan *</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) =>
                    handleInputChange("companyName", e.target.value)
                  }
                  placeholder="Masukkan nama perusahaan"
                />
                {errors.companyName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.companyName}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="npwp">NPWP Perusahaan *</Label>
                <Input
                  id="npwp"
                  value={formData.npwp}
                  onChange={(e) => handleInputChange("npwp", e.target.value)}
                  placeholder="XX.XXX.XXX.X-XXX.XXX"
                />
                {errors.npwp && (
                  <p className="text-red-500 text-sm mt-1">{errors.npwp}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="accountNumber">Nomor Rekening Perusahaan *</Label>
              <Input
                id="accountNumber"
                value={formData.accountNumber}
                onChange={(e) =>
                  handleInputChange("accountNumber", e.target.value)
                }
                placeholder="Masukkan nomor rekening perusahaan"
              />
              {errors.accountNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.accountNumber}
                </p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contactPerson">Contact Person *</Label>
                <Input
                  id="contactPerson"
                  value={formData.contactPerson}
                  onChange={(e) =>
                    handleInputChange("contactPerson", e.target.value)
                  }
                  placeholder="Nama contact person"
                />
                {errors.contactPerson && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.contactPerson}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="position">Jabatan *</Label>
                <Input
                  id="position"
                  value={formData.position}
                  onChange={(e) =>
                    handleInputChange("position", e.target.value)
                  }
                  placeholder="Jabatan contact person"
                />
                {errors.position && (
                  <p className="text-red-500 text-sm mt-1">{errors.position}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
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
              <div className="bg-blue-50 p-4 rounded-lg">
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
                      <SelectItem value="16:00">16:00</SelectItem>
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
                Informasi Tambahan (Opsional)
              </Label>
              <Textarea
                id="specialRequests"
                value={formData.specialRequests}
                onChange={(e) =>
                  handleInputChange("specialRequests", e.target.value)
                }
                placeholder="Jelaskan detail kebutuhan atau informasi tambahan"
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
          <h2 className="text-2xl font-bold text-blue-800 mb-2">
            Konfirmasi Corporate Banking
          </h2>
          <p className="text-gray-600">
            Periksa kembali informasi perusahaan sebelum melanjutkan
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
                <Label>Sektor Bisnis</Label>
                <p className="font-semibold">
                  {formData.businessSector?.toUpperCase()}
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
            <CardTitle>Informasi Perusahaan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Nama Perusahaan</Label>
                <p className="font-semibold">{formData.companyName}</p>
              </div>
              <div>
                <Label>Jenis Perusahaan</Label>
                <p className="font-semibold">
                  {formData.companyType?.toUpperCase()}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>NPWP</Label>
                <p className="font-semibold">{formData.npwp}</p>
              </div>
              <div>
                <Label>Nomor Rekening</Label>
                <p className="font-semibold">{formData.accountNumber}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Contact Person</Label>
                <p className="font-semibold">{formData.contactPerson}</p>
              </div>
              <div>
                <Label>Jabatan</Label>
                <p className="font-semibold">{formData.position}</p>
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
                <Label>Informasi Tambahan</Label>
                <p className="font-semibold">{formData.specialRequests}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Building2 className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-blue-800">
                Corporate Banking Notice
              </h4>
              <p className="text-sm text-blue-700 mt-1">
                Layanan corporate banking memerlukan verifikasi dokumen
                perusahaan. Pastikan membawa semua dokumen yang diperlukan
                sesuai dengan jenis layanan yang dipilih. Tim corporate banking
                kami akan membantu proses verifikasi dan setup layanan.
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
          Corporate Banking Berhasil Didaftarkan!
        </h2>
        <p className="text-gray-600">
          Nomor antrian corporate banking Anda telah berhasil dibuat
        </p>
      </div>

      <Card className="max-w-md mx-auto">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div>
              <p className="text-sm text-gray-600">Nomor Antrian Corporate</p>
              <p className="text-3xl font-bold text-blue-600">
                C{String(Date.now()).slice(-4)}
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

            <div className="text-sm">
              <p className="text-gray-600">Perusahaan</p>
              <p className="font-semibold">{formData.companyName}</p>
            </div>

            {selectedService?.requiresAppointment && (
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm font-semibold text-blue-800">
                  Appointment Terjadwal
                </p>
                <p className="text-sm text-blue-700">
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
              companyType: "",
              companyName: "",
              npwp: "",
              accountNumber: "",
              contactPerson: "",
              position: "",
              phone: "",
              email: "",
              serviceSubtype: "",
              loanAmount: "",
              collateralType: "",
              businessSector: "",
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
                {currentStep === 3 ? "Konfirmasi & Ambil Antrian" : "Lanjut"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CorporateBanking;
