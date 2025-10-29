import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2, Eye, EyeOff, Loader2, CheckCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function Register() {
  const [step, setStep] = useState(1); // 1: Form, 2: OTP, 3: Success
  const [formData, setFormData] = useState({
    phone: "",
    name: "",
    email: "",
    cif: "",
    customerType: "individual",
    password: "",
    confirmPassword: ""
  });
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  const { register, sendOTP, verifyOTP } = useAuth();
  const navigate = useNavigate();

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Validate form
    if (formData.password !== formData.confirmPassword) {
      setError("Password tidak cocok");
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password minimal 6 karakter");
      setIsLoading(false);
      return;
    }

    try {
      // Send OTP
      const result = await sendOTP(formData.phone);
      
      if (result.success) {
        setStep(2);
        toast.success("Kode OTP telah dikirim ke nomor HP Anda");
      } else {
        setError(result.error || "Gagal mengirim OTP");
      }
    } catch (error) {
      setError("Terjadi kesalahan sistem");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Verify OTP
      const otpResult = await verifyOTP(formData.phone, otp);
      
      if (otpResult.success) {
        // Register user
        const registerResult = await register({
          phone: formData.phone,
          name: formData.name,
          email: formData.email,
          cif: formData.cif,
          customerType: formData.customerType as "individual" | "corporate",
          password: formData.password
        });

        if (registerResult.success) {
          setStep(3);
          toast.success("Registrasi berhasil!");
        } else {
          setError(registerResult.error || "Registrasi gagal");
        }
      } else {
        setError(otpResult.error || "Kode OTP salah");
      }
    } catch (error) {
      setError("Terjadi kesalahan sistem");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-orange-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Building2 className="h-10 w-10 text-bank-blue" />
            <div className="text-center">
              <h1 className="text-2xl font-bold text-bank-blue">BANK</h1>
              <p className="text-sm text-gray-600">Digital Queue System</p>
            </div>
          </div>
          
          <div className="text-center">
            <CardTitle className="text-xl">
              {step === 1 && "Daftar Akun Baru"}
              {step === 2 && "Verifikasi OTP"}
              {step === 3 && "Registrasi Berhasil"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Lengkapi data diri untuk membuat akun"}
              {step === 2 && "Masukkan kode OTP yang dikirim ke nomor HP"}
              {step === 3 && "Akun Anda telah berhasil dibuat"}
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent>
          {step === 1 && (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="phone">Nomor Handphone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="08123456789"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap *</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Nama sesuai identitas"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  disabled={isLoading}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="customerType">Tipe Nasabah *</Label>
                <Select 
                  value={formData.customerType} 
                  onValueChange={(value) => handleInputChange("customerType", value)}
                  disabled={isLoading}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">Perorangan</SelectItem>
                    <SelectItem value="corporate">Perusahaan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="cif">Nomor CIF (Opsional)</Label>
                <Input
                  id="cif"
                  type="text"
                  placeholder="Jika sudah menjadi nasabah BANK"
                  value={formData.cif}
                  onChange={(e) => handleInputChange("cif", e.target.value)}
                  disabled={isLoading}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimal 8 karakter"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    required
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Konfirmasi Password *</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Ulangi password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-bank-blue hover:bg-bank-blue-dark"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Mengirim OTP...
                  </>
                ) : (
                  "Daftar"
                )}
              </Button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleOTPSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  Kode OTP telah dikirim ke:
                </p>
                <p className="font-semibold text-bank-blue">{formData.phone}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Kode berlaku selama 5 menit
                </p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="otp">Kode OTP</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="text-center text-lg tracking-widest"
                  required
                  disabled={isLoading}
                />
                <p className="text-xs text-gray-500 text-center">
                  Demo OTP: 123456
                </p>
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-bank-blue hover:bg-bank-blue-dark"
                disabled={isLoading || otp.length !== 6}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifikasi...
                  </>
                ) : (
                  "Verifikasi OTP"
                )}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => setStep(1)}
                disabled={isLoading}
              >
                Kembali
              </Button>
            </form>
          )}

          {step === 3 && (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <CheckCircle className="h-16 w-16 text-green-500" />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Selamat!
                </h3>
                <p className="text-gray-600">
                  Akun Anda telah berhasil dibuat dan dapat digunakan.
                </p>
              </div>
              
              <Button 
                className="w-full bg-bank-blue hover:bg-bank-blue-dark"
                onClick={() => navigate('/customer/dashboard')}
              >
                Mulai Booking Antrian
              </Button>
            </div>
          )}
          
          {step !== 3 && (
            <div className="mt-6 text-center">
              <div className="text-sm text-gray-600">
                Sudah punya akun?{" "}
                <Link 
                  to="/login" 
                  className="text-bank-blue hover:underline font-medium"
                >
                  Masuk Sekarang
                </Link>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
