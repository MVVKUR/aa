import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowLeft, 
  ArrowRight, 
  CreditCard, 
  Banknote, 
  Send, 
  Receipt, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  User,
  Building,
  Phone,
  Mail,
  Printer,
  QrCode,
  Eye,
  EyeOff,
  Calculator,
  Wallet,
  DollarSign,
  FileText,
  Shield
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { toast } from "sonner";

// Types for teller services
interface AccountInfo {
  accountNumber: string;
  accountName: string;
  accountType: string;
  balance: number;
  isValid: boolean;
}

interface TransactionForm {
  sourceAccount: string;
  targetAccount: string;
  amount: string;
  description: string;
  pin: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
}

interface BillPayment {
  billerType: string;
  customerNumber: string;
  amount: string;
  description: string;
  billDetails: any;
}

// Mock account validation
const mockAccounts: Record<string, AccountInfo> = {
  "1234567890": {
    accountNumber: "1234567890",
    accountName: "John Doe",
    accountType: "Tabungan",
    balance: 5000000,
    isValid: true
  },
  "0987654321": {
    accountNumber: "0987654321", 
    accountName: "Jane Smith",
    accountType: "Giro",
    balance: 10000000,
    isValid: true
  }
};

const tellerServices = [
  {
    id: 'deposit',
    title: 'Setor Tunai',
    description: 'Setor uang tunai ke rekening Anda atau rekening lain',
    icon: Banknote,
    color: 'bg-green-500',
    estimatedTime: 5,
    features: ['Setor ke rekening sendiri', 'Setor ke rekening lain', 'Konfirmasi real-time', 'Cetak struk']
  },
  {
    id: 'withdrawal', 
    title: 'Tarik Tunai',
    description: 'Tarik uang tunai dari rekening Anda',
    icon: CreditCard,
    color: 'bg-blue-500', 
    estimatedTime: 3,
    features: ['Cek saldo', 'Tarik tunai', 'Pilih denominasi', 'Cetak struk']
  },
  {
    id: 'transfer',
    title: 'Transfer',
    description: 'Transfer uang antar rekening dalam atau luar bank',
    icon: Send,
    color: 'bg-purple-500',
    estimatedTime: 4,
    features: ['Transfer antar bank', 'Transfer real-time', 'Biaya admin transparan', 'Konfirmasi SMS']
  },
  {
    id: 'payment',
    title: 'Pembayaran',
    description: 'Bayar tagihan listrik, air, telepon, dan lainnya',
    icon: Receipt,
    color: 'bg-orange-500',
    estimatedTime: 5,
    features: ['Bayar listrik PLN', 'Bayar air PDAM', 'Bayar telepon/internet', 'Bayar cicilan']
  }
];

const billerTypes = [
  { id: 'pln', name: 'PLN (Listrik)', icon: '⚡', fee: 2500 },
  { id: 'pdam', name: 'PDAM (Air)', icon: '💧', fee: 2000 },
  { id: 'telkom', name: 'Telkom/IndiHome', icon: '📞', fee: 3000 },
  { id: 'mobile', name: 'Pulsa/Paket Data', icon: '📱', fee: 1500 },
  { id: 'tv', name: 'TV Berlangganan', icon: '📺', fee: 2500 },
  { id: 'insurance', name: 'Asuransi', icon: '🛡️', fee: 5000 }
];

interface TellerServicesProps {
  onBack?: () => void;
}

export default function TellerServices({ onBack }: TellerServicesProps) {
  const [step, setStep] = useState(1); // 1: Service Selection, 2: Form Input, 3: Confirmation, 4: Success
  const [selectedService, setSelectedService] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [accountInfo, setAccountInfo] = useState<AccountInfo | null>(null);
  const [showPin, setShowPin] = useState(false);
  const [queueNumber, setQueueNumber] = useState('');
  
  // Form states
  const [transactionForm, setTransactionForm] = useState<TransactionForm>({
    sourceAccount: '',
    targetAccount: '',
    amount: '',
    description: '',
    pin: '',
    customerName: '',
    customerPhone: '',
    customerEmail: ''
  });

  const [billPayment, setBillPayment] = useState<BillPayment>({
    billerType: '',
    customerNumber: '',
    amount: '',
    description: '',
    billDetails: null
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isValidatingAccount, setIsValidatingAccount] = useState(false);
  const [isValidatingBill, setIsValidatingBill] = useState(false);
  const { takeNumber } = useQueue();

  // Auto-reset after inactivity
  useEffect(() => {
    const timer = setTimeout(() => {
      if (step > 1) {
        handleBack();
        toast.info("Sesi telah direset karena tidak ada aktivitas");
      }
    }, 300000); // 5 minutes

    return () => clearTimeout(timer);
  }, [step]);

  const selectedServiceData = tellerServices.find(s => s.id === selectedService);

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
    setStep(2);
    setErrors({});
    // Reset forms
    setTransactionForm({
      sourceAccount: '',
      targetAccount: '',
      amount: '',
      description: '',
      pin: '',
      customerName: '',
      customerPhone: '',
      customerEmail: ''
    });
    setBillPayment({
      billerType: '',
      customerNumber: '',
      amount: '',
      description: '',
      billDetails: null
    });
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    } else {
      // Return to main kiosk
      if (onBack) {
        onBack();
      } else {
        window.history.back();
      }
    }
  };

  const validateAccount = async (accountNumber: string) => {
    if (accountNumber.length >= 10) {
      setIsValidatingAccount(true);
      try {
        // Mock API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        const account = mockAccounts[accountNumber];
        if (account) {
          setAccountInfo(account);
          setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors.sourceAccount;
            return newErrors;
          });
          return true;
        } else {
          setAccountInfo(null);
          setErrors(prev => ({ ...prev, sourceAccount: 'Nomor rekening tidak ditemukan' }));
          return false;
        }
      } finally {
        setIsValidatingAccount(false);
      }
    }
    return false;
  };

  const validateBiller = async (billerType: string, customerNumber: string) => {
    if (billerType && customerNumber.length >= 8) {
      setIsValidatingBill(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Mock bill details
        const mockBill = {
          customerNumber,
          customerName: 'John Doe',
          period: 'Januari 2024',
          dueDate: '2024-01-31',
          amount: Math.floor(Math.random() * 500000) + 50000,
          adminFee: billerTypes.find(b => b.id === billerType)?.fee || 2500
        };

        setBillPayment(prev => ({ ...prev, billDetails: mockBill, amount: mockBill.amount.toString() }));
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors.customerNumber;
          return newErrors;
        });
        return true;
      } catch (error) {
        setErrors(prev => ({ ...prev, customerNumber: 'Gagal memvalidasi tagihan' }));
        return false;
      } finally {
        setIsValidatingBill(false);
      }
    }
    return false;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (selectedService === 'deposit' || selectedService === 'withdrawal') {
      if (!transactionForm.sourceAccount) {
        newErrors.sourceAccount = 'Nomor rekening wajib diisi';
      } else if (transactionForm.sourceAccount.length < 10) {
        newErrors.sourceAccount = 'Nomor rekening minimal 10 digit';
      } else if (!accountInfo) {
        newErrors.sourceAccount = 'Nomor rekening tidak valid';
      }

      if (!transactionForm.amount || Number(transactionForm.amount) <= 0) {
        newErrors.amount = 'Jumlah harus lebih dari 0';
      } else if (selectedService === 'deposit') {
        if (Number(transactionForm.amount) < 10000) {
          newErrors.amount = 'Minimal setoran Rp 10.000';
        } else if (Number(transactionForm.amount) > 100000000) {
          newErrors.amount = 'Maksimal setoran Rp 100.000.000';
        }
      } else if (selectedService === 'withdrawal') {
        if (Number(transactionForm.amount) < 50000) {
          newErrors.amount = 'Minimal penarikan Rp 50.000';
        } else if (Number(transactionForm.amount) > 20000000) {
          newErrors.amount = 'Maksimal penarikan Rp 20.000.000';
        } else if (accountInfo && Number(transactionForm.amount) > accountInfo.balance) {
          newErrors.amount = 'Saldo tidak mencukupi';
        }
      }
    }

    if (selectedService === 'transfer') {
      if (!transactionForm.sourceAccount) {
        newErrors.sourceAccount = 'Rekening sumber wajib diisi';
      } else if (!accountInfo) {
        newErrors.sourceAccount = 'Nomor rekening sumber tidak valid';
      }

      if (!transactionForm.targetAccount) {
        newErrors.targetAccount = 'Rekening tujuan wajib diisi';
      } else if (transactionForm.targetAccount.length < 10) {
        newErrors.targetAccount = 'Nomor rekening tujuan minimal 10 digit';
      } else if (transactionForm.sourceAccount === transactionForm.targetAccount) {
        newErrors.targetAccount = 'Rekening tujuan tidak boleh sama dengan rekening sumber';
      }

      if (!transactionForm.amount || Number(transactionForm.amount) <= 0) {
        newErrors.amount = 'Jumlah transfer harus lebih dari 0';
      } else if (Number(transactionForm.amount) < 10000) {
        newErrors.amount = 'Minimal transfer Rp 10.000';
      } else if (accountInfo && Number(transactionForm.amount) > accountInfo.balance) {
        newErrors.amount = 'Saldo tidak mencukupi';
      }
    }

    if (selectedService === 'payment') {
      if (!billPayment.billerType) {
        newErrors.billerType = 'Pilih jenis tagihan';
      }
      if (!billPayment.customerNumber) {
        newErrors.customerNumber = 'Nomor pelanggan wajib diisi';
      } else if (billPayment.customerNumber.length < 8) {
        newErrors.customerNumber = 'Nomor pelanggan minimal 8 digit';
      }
      if (!billPayment.billDetails) {
        newErrors.customerNumber = 'Validasi tagihan belum berhasil';
      }
    }

    // Customer information validation
    if (!transactionForm.customerName.trim()) {
      newErrors.customerName = 'Nama lengkap wajib diisi';
    } else if (transactionForm.customerName.trim().length < 3) {
      newErrors.customerName = 'Nama minimal 3 karakter';
    }

    if (!transactionForm.customerPhone) {
      newErrors.customerPhone = 'Nomor HP wajib diisi';
    } else if (transactionForm.customerPhone.length < 10) {
      newErrors.customerPhone = 'Nomor HP minimal 10 digit';
    } else if (!transactionForm.customerPhone.startsWith('0')) {
      newErrors.customerPhone = 'Nomor HP harus dimulai dengan 0';
    }

    if (transactionForm.customerEmail && transactionForm.customerEmail.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(transactionForm.customerEmail)) {
        newErrors.customerEmail = 'Format email tidak valid';
      }
    }

    if (!transactionForm.pin) {
      newErrors.pin = 'PIN wajib diisi';
    } else if (transactionForm.pin.length !== 6) {
      newErrors.pin = 'PIN harus 6 digit';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = async () => {
    if (step === 2) {
      if (validateForm()) {
        setStep(3);
      }
    } else if (step === 3) {
      setIsProcessing(true);
      try {
        // Mock transaction processing
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        const result = await takeNumber(`teller-${selectedService}`, 'branch-001', {
          name: transactionForm.customerName,
          phone: transactionForm.customerPhone
        });
        
        setQueueNumber(result.queueNumber);
        setStep(4);
        toast.success("Transaksi berhasil diproses!");
      } catch (error) {
        toast.error("Gagal memproses transaksi");
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedService('');
    setAccountInfo(null);
    setQueueNumber('');
    setErrors({});
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={handleBack}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali
          </Button>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold text-bank-blue mb-2 flex items-center justify-center gap-3">
              <CreditCard className="h-8 w-8" />
              Layanan Teller
            </h1>
            <p className="text-gray-600">Layanan transaksi perbankan dengan bantuan teller</p>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[
              { step: 1, label: 'Pilih Layanan' },
              { step: 2, label: 'Input Data' },
              { step: 3, label: 'Konfirmasi' },
              { step: 4, label: 'Selesai' }
            ].map((item, index) => (
              <div key={item.step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= item.step 
                    ? 'bg-bank-blue text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > item.step ? <CheckCircle className="h-4 w-4" /> : item.step}
                </div>
                <span className={`ml-2 text-sm ${step >= item.step ? 'text-bank-blue font-medium' : 'text-gray-500'}`}>
                  {item.label}
                </span>
                {index < 3 && (
                  <ArrowRight className={`h-4 w-4 mx-3 ${step > item.step ? 'text-bank-blue' : 'text-gray-300'}`} />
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
                <CardTitle className="text-2xl">Pilih Jenis Layanan Teller</CardTitle>
                <CardDescription>
                  Pilih layanan teller yang ingin Anda gunakan
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {tellerServices.map((service) => {
                const Icon = service.icon;
                return (
                  <Card 
                    key={service.id}
                    className="cursor-pointer hover:shadow-xl transition-all transform hover:scale-105 border-2 hover:border-bank-blue"
                    onClick={() => handleServiceSelect(service.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center shrink-0`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-1">{service.title}</h3>
                          <p className="text-gray-600 text-sm mb-2">{service.description}</p>
                          <Badge variant="secondary" className="flex items-center gap-1 w-fit">
                            <Clock className="h-3 w-3" />
                            ~{service.estimatedTime} menit
                          </Badge>
                        </div>
                      </div>
                      
                      <Separator className="my-4" />
                      
                      <div>
                        <h4 className="font-medium text-sm mb-2">Fitur Layanan:</h4>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {service.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <CheckCircle className="h-3 w-3 text-green-500" />
                              {feature}
                            </li>
                          ))}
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
              <CardHeader className="text-center">
                <CardTitle className="text-xl flex items-center justify-center gap-2">
                  <selectedServiceData.icon className="h-6 w-6" />
                  {selectedServiceData.title}
                </CardTitle>
                <CardDescription>{selectedServiceData.description}</CardDescription>
              </CardHeader>
            </Card>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Form Input */}
              <div className="lg:col-span-2 space-y-6">
                {/* Account Information */}
                {(selectedService === 'deposit' || selectedService === 'withdrawal' || selectedService === 'transfer') && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Wallet className="h-5 w-5" />
                        Informasi Rekening
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="sourceAccount">
                          {selectedService === 'transfer' ? 'Rekening Sumber' : 'Nomor Rekening'}
                        </Label>
                        <Input
                          id="sourceAccount"
                          value={transactionForm.sourceAccount}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '').slice(0, 16); // Only numbers, max 16 digits
                            setTransactionForm(prev => ({ ...prev, sourceAccount: value }));
                            if (value.length >= 10) {
                              validateAccount(value);
                            } else {
                              setAccountInfo(null);
                            }
                          }}
                          placeholder="Masukkan nomor rekening (10-16 digit)"
                          className={errors.sourceAccount ? 'border-red-500' : ''}
                          maxLength={16}
                        />
                        {errors.sourceAccount && (
                          <p className="text-red-500 text-sm mt-1">{errors.sourceAccount}</p>
                        )}
                      </div>

                      {isValidatingAccount && (
                        <Alert>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-bank-blue"></div>
                          <AlertDescription>
                            <div className="font-medium">Memvalidasi nomor rekening...</div>
                            <div className="text-sm text-gray-600">Mohon tunggu sebentar</div>
                          </AlertDescription>
                        </Alert>
                      )}

                      {accountInfo && !isValidatingAccount && (
                        <Alert>
                          <CheckCircle className="h-4 w-4" />
                          <AlertDescription>
                            <div className="font-medium">{accountInfo.accountName}</div>
                            <div className="text-sm text-gray-600">
                              {accountInfo.accountType} • Saldo: {formatCurrency(accountInfo.balance)}
                            </div>
                          </AlertDescription>
                        </Alert>
                      )}

                      {selectedService === 'transfer' && (
                        <div>
                          <Label htmlFor="targetAccount">Rekening Tujuan</Label>
                          <Input
                            id="targetAccount"
                            value={transactionForm.targetAccount}
                            onChange={(e) => setTransactionForm(prev => ({ ...prev, targetAccount: e.target.value }))}
                            placeholder="Masukkan nomor rekening tujuan"
                            className={errors.targetAccount ? 'border-red-500' : ''}
                          />
                          {errors.targetAccount && (
                            <p className="text-red-500 text-sm mt-1">{errors.targetAccount}</p>
                          )}
                        </div>
                      )}

                      <div>
                        <Label htmlFor="amount">
                          Jumlah {selectedService === 'deposit' ? 'Setoran' : selectedService === 'withdrawal' ? 'Tarikan' : 'Transfer'}
                        </Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">Rp</span>
                          <Input
                            id="amount"
                            type="text"
                            value={transactionForm.amount ? Number(transactionForm.amount).toLocaleString('id-ID') : ''}
                            onChange={(e) => {
                              const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
                              setTransactionForm(prev => ({ ...prev, amount: value }));
                            }}
                            placeholder="0"
                            className={`pl-10 ${errors.amount ? 'border-red-500' : ''}`}
                          />
                        </div>
                        {errors.amount && (
                          <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
                        )}
                        {transactionForm.amount && Number(transactionForm.amount) > 0 && (
                          <p className="text-xs text-gray-500 mt-1">
                            {formatCurrency(Number(transactionForm.amount))}
                          </p>
                        )}
                        {selectedService === 'deposit' && (
                          <p className="text-xs text-blue-600 mt-1">
                            Minimal setoran: Rp 10.000 • Maksimal: Rp 100.000.000
                          </p>
                        )}
                        {selectedService === 'withdrawal' && (
                          <p className="text-xs text-blue-600 mt-1">
                            Minimal penarikan: Rp 50.000 • Maksimal: Rp 20.000.000/hari
                          </p>
                        )}

                        {/* Quick Amount Buttons */}
                        {(selectedService === 'deposit' || selectedService === 'withdrawal') && (
                          <div className="mt-3">
                            <Label className="text-sm text-gray-600">Jumlah Cepat:</Label>
                            <div className="grid grid-cols-4 gap-2 mt-2">
                              {[100000, 200000, 500000, 1000000].map((amount) => (
                                <Button
                                  key={amount}
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => setTransactionForm(prev => ({ ...prev, amount: amount.toString() }))}
                                  className="text-xs h-8"
                                >
                                  {amount >= 1000000 ? `${amount/1000000}jt` : `${amount/1000}rb`}
                                </Button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="description">Keterangan (Opsional)</Label>
                        <Textarea
                          id="description"
                          value={transactionForm.description}
                          onChange={(e) => setTransactionForm(prev => ({ ...prev, description: e.target.value }))}
                          placeholder="Keterangan transaksi"
                          rows={2}
                        />
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Payment Information */}
                {selectedService === 'payment' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Receipt className="h-5 w-5" />
                        Informasi Pembayaran
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="billerType">Jenis Tagihan</Label>
                        <Select
                          value={billPayment.billerType}
                          onValueChange={(value) => setBillPayment(prev => ({ ...prev, billerType: value }))}
                        >
                          <SelectTrigger className={errors.billerType ? 'border-red-500' : ''}>
                            <SelectValue placeholder="Pilih jenis tagihan" />
                          </SelectTrigger>
                          <SelectContent>
                            {billerTypes.map((biller) => (
                              <SelectItem key={biller.id} value={biller.id}>
                                <div className="flex items-center gap-2">
                                  <span>{biller.icon}</span>
                                  <span>{biller.name}</span>
                                  <Badge variant="outline" className="ml-2">
                                    Rp {biller.fee.toLocaleString()}
                                  </Badge>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.billerType && (
                          <p className="text-red-500 text-sm mt-1">{errors.billerType}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="customerNumber">Nomor Pelanggan</Label>
                        <Input
                          id="customerNumber"
                          value={billPayment.customerNumber}
                          onChange={(e) => {
                            setBillPayment(prev => ({ ...prev, customerNumber: e.target.value }));
                            if (billPayment.billerType && e.target.value.length >= 8) {
                              validateBiller(billPayment.billerType, e.target.value);
                            }
                          }}
                          placeholder="Masukkan nomor pelanggan"
                          className={errors.customerNumber ? 'border-red-500' : ''}
                        />
                        {errors.customerNumber && (
                          <p className="text-red-500 text-sm mt-1">{errors.customerNumber}</p>
                        )}
                      </div>

                      {isValidatingBill && (
                        <Alert>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-bank-blue"></div>
                          <AlertDescription>
                            <div className="font-medium">Memvalidasi tagihan...</div>
                            <div className="text-sm text-gray-600">Mengambil informasi tagihan dari server</div>
                          </AlertDescription>
                        </Alert>
                      )}

                      {billPayment.billDetails && !isValidatingBill && (
                        <Alert>
                          <FileText className="h-4 w-4" />
                          <AlertDescription>
                            <div className="space-y-2">
                              <div className="font-medium">{billPayment.billDetails.customerName}</div>
                              <div className="text-sm text-gray-600">
                                Periode: {billPayment.billDetails.period}
                              </div>
                              <div className="text-sm text-gray-600">
                                Jatuh Tempo: {billPayment.billDetails.dueDate}
                              </div>
                              <div className="font-medium text-lg">
                                Total: {formatCurrency(billPayment.billDetails.amount + billPayment.billDetails.adminFee)}
                              </div>
                              <div className="text-xs text-gray-500">
                                (Tagihan: {formatCurrency(billPayment.billDetails.amount)} + Admin: {formatCurrency(billPayment.billDetails.adminFee)})
                              </div>
                            </div>
                          </AlertDescription>
                        </Alert>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Customer Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Informasi Nasabah
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="customerName">Nama Lengkap</Label>
                      <Input
                        id="customerName"
                        value={transactionForm.customerName}
                        onChange={(e) => setTransactionForm(prev => ({ ...prev, customerName: e.target.value }))}
                        placeholder="Masukkan nama lengkap"
                        className={errors.customerName ? 'border-red-500' : ''}
                      />
                      {errors.customerName && (
                        <p className="text-red-500 text-sm mt-1">{errors.customerName}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="customerPhone">Nomor HP</Label>
                      <Input
                        id="customerPhone"
                        value={transactionForm.customerPhone}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '').slice(0, 13); // Only numbers, max 13 digits
                          setTransactionForm(prev => ({ ...prev, customerPhone: value }));
                        }}
                        placeholder="08xxxxxxxxxx"
                        className={errors.customerPhone ? 'border-red-500' : ''}
                        maxLength={13}
                      />
                      {errors.customerPhone && (
                        <p className="text-red-500 text-sm mt-1">{errors.customerPhone}</p>
                      )}
                      {transactionForm.customerPhone && transactionForm.customerPhone.length < 10 && (
                        <p className="text-yellow-600 text-xs mt-1">Nomor HP minimal 10 digit</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="customerEmail">Email (Opsional)</Label>
                      <Input
                        id="customerEmail"
                        type="email"
                        value={transactionForm.customerEmail}
                        onChange={(e) => setTransactionForm(prev => ({ ...prev, customerEmail: e.target.value }))}
                        placeholder="email@example.com"
                        className={errors.customerEmail ? 'border-red-500' : ''}
                      />
                      {errors.customerEmail && (
                        <p className="text-red-500 text-sm mt-1">{errors.customerEmail}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="pin">PIN Transaksi</Label>
                      <div className="relative">
                        <Input
                          id="pin"
                          type={showPin ? "text" : "password"}
                          value={transactionForm.pin}
                          onChange={(e) => setTransactionForm(prev => ({ ...prev, pin: e.target.value.replace(/\D/g, '').slice(0, 6) }))}
                          placeholder="Masukkan PIN 6 digit"
                          className={`pr-10 ${errors.pin ? 'border-red-500' : ''}`}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowPin(!showPin)}
                        >
                          {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                      {errors.pin && (
                        <p className="text-red-500 text-sm mt-1">{errors.pin}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Transaction Summary */}
              <div>
                <Card className="sticky top-4">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="h-5 w-5" />
                      Ringkasan Transaksi
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Layanan:</span>
                      <span className="font-medium">{selectedServiceData.title}</span>
                    </div>
                    
                    {transactionForm.amount && (
                      <div className="flex justify-between text-sm">
                        <span>Jumlah:</span>
                        <span className="font-medium">{formatCurrency(Number(transactionForm.amount))}</span>
                      </div>
                    )}
                    
                    {billPayment.billDetails && (
                      <>
                        <div className="flex justify-between text-sm">
                          <span>Tagihan:</span>
                          <span className="font-medium">{formatCurrency(billPayment.billDetails.amount)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Biaya Admin:</span>
                          <span className="font-medium">{formatCurrency(billPayment.billDetails.adminFee)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-medium">
                          <span>Total:</span>
                          <span>{formatCurrency(billPayment.billDetails.amount + billPayment.billDetails.adminFee)}</span>
                        </div>
                      </>
                    )}
                    
                    <div className="flex justify-between text-sm">
                      <span>Estimasi Waktu:</span>
                      <span className="font-medium">~{selectedServiceData.estimatedTime} menit</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="flex justify-end">
              <Button 
                onClick={handleContinue}
                className="bg-bank-blue hover:bg-bank-blue-dark px-8"
                disabled={Object.keys(errors).length > 0}
              >
                Lanjutkan
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && selectedServiceData && (
          <div className="space-y-6">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-xl">Konfirmasi Transaksi</CardTitle>
                <CardDescription>Periksa kembali detail transaksi Anda</CardDescription>
              </CardHeader>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Detail Transaksi
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Jenis Layanan:</span>
                      <span className="font-medium">{selectedServiceData.title}</span>
                    </div>
                    
                    {transactionForm.sourceAccount && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">
                          {selectedService === 'transfer' ? 'Rekening Sumber:' : 'Nomor Rekening:'}
                        </span>
                        <span className="font-medium">{transactionForm.sourceAccount}</span>
                      </div>
                    )}
                    
                    {transactionForm.targetAccount && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Rekening Tujuan:</span>
                        <span className="font-medium">{transactionForm.targetAccount}</span>
                      </div>
                    )}
                    
                    {billPayment.billerType && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Jenis Tagihan:</span>
                          <span className="font-medium">
                            {billerTypes.find(b => b.id === billPayment.billerType)?.name}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Nomor Pelanggan:</span>
                          <span className="font-medium">{billPayment.customerNumber}</span>
                        </div>
                      </>
                    )}
                    
                    {(transactionForm.amount || billPayment.billDetails) && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Jumlah:</span>
                        <span className="font-medium text-lg">
                          {billPayment.billDetails 
                            ? formatCurrency(billPayment.billDetails.amount + billPayment.billDetails.adminFee)
                            : formatCurrency(Number(transactionForm.amount))
                          }
                        </span>
                      </div>
                    )}
                    
                    {transactionForm.description && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Keterangan:</span>
                        <span className="font-medium">{transactionForm.description}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Informasi Nasabah
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Nama:</span>
                      <span className="font-medium">{transactionForm.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">No. HP:</span>
                      <span className="font-medium">{transactionForm.customerPhone}</span>
                    </div>
                    {transactionForm.customerEmail && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Email:</span>
                        <span className="font-medium">{transactionForm.customerEmail}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">Estimasi Waktu:</span>
                      <span className="font-medium">~{selectedServiceData.estimatedTime} menit</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Alert>
              <Shield className="h-4 w-4" />
              <AlertDescription>
                <div className="font-medium mb-1">Informasi Penting:</div>
                <ul className="text-sm space-y-1">
                  <li>• Pastikan semua data yang Anda masukkan sudah benar</li>
                  <li>• Transaksi yang sudah diproses tidak dapat dibatalkan</li>
                  <li>• Simpan struk sebagai bukti transaksi</li>
                  <li>• Untuk keamanan, jangan memberikan PIN kepada siapapun</li>
                </ul>
              </AlertDescription>
            </Alert>

            {isProcessing ? (
              <Card className="border-blue-200 bg-blue-50">
                <CardContent className="p-8 text-center">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-bank-blue mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold text-bank-blue mb-2">
                    Memproses Transaksi...
                  </h3>
                  <p className="text-gray-600">
                    Mohon tunggu, transaksi sedang diproses dan nomor antrian sedang disiapkan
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
                >
                  Proses Transaksi
                  <CheckCircle className="h-4 w-4 ml-2" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <div className="space-y-6">
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-green-700 mb-2">
                  Transaksi Berhasil!
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Nomor antrian Anda telah berhasil dikeluarkan
                </p>

                <div className="bg-white p-8 rounded-lg shadow-sm border-2 border-green-200 mb-6">
                  <div className="text-sm text-gray-600 mb-2">Nomor Antrian Anda</div>
                  <div className="text-6xl font-bold text-bank-blue mb-4">
                    {queueNumber}
                  </div>
                  <div className="text-lg text-gray-700 mb-2">
                    {selectedServiceData?.title}
                  </div>
                  <div className="text-sm text-gray-500">
                    Estimasi waktu: ~{selectedServiceData?.estimatedTime} menit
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
                  <p>✓ Bawa bukti transaksi ini ke teller</p>
                </div>

                <div className="flex justify-center gap-4">
                  <Button 
                    onClick={handleReset}
                    className="bg-bank-blue hover:bg-bank-blue-dark px-8"
                  >
                    Transaksi Baru
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onBack ? onBack() : window.history.back()}
                  >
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
