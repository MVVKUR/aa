import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Smartphone, 
  CheckCircle, 
  ArrowRight,
  QrCode,
  Users,
  BarChart3
} from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Booking Online",
    description: "Pesan antrian dari rumah dengan memilih waktu yang sesuai",
    color: "text-red-600"
  },
  {
    icon: QrCode,
    title: "QR Code Check-in",
    description: "Scan QR code untuk check-in cepat di cabang",
    color: "text-green-600"
  },
  {
    icon: Clock,
    title: "Real-time Status",
    description: "Pantau status antrian dan estimasi waktu tunggu",
    color: "text-orange-600"
  },
  {
    icon: MapPin,
    title: "Pilihan Cabang",
    description: "Temukan cabang terdekat dengan kapasitas optimal",
    color: "text-red-600"
  }
];

const services = [
  { name: "Teller", items: ["Setor Tunai", "Tarik Tunai", "Transfer", "Pembayaran"] },
  { name: "Customer Service", items: ["Pembukaan Rekening", "Kartu Kredit", "Pengajuan KPR"] },
  { name: "Priority Banking", items: ["Konsultasi Investasi", "Wealth Management"] },
  { name: "Corporate", items: ["Cash Management", "Trade Finance", "Loan Services"] }
];

const stats = [
  { label: "Nasabah Terlayani", value: "50K+", icon: Users },
  { label: "Rata-rata Tunggu", value: "< 10 min", icon: Clock },
  { label: "Tingkat Kepuasan", value: "4.8/5", icon: BarChart3 },
];

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Antrian Digital <span className="text-red-600">BANK</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nikmati layanan perbankan tanpa antrian panjang. Book online, datang sesuai jadwal, 
            dan selesaikan urusan banking Anda dengan mudah.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/register">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Mulai Booking Antrian
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="outline">
              Masuk ke Akun
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <Icon className="h-8 w-8 mx-auto mb-3 text-red-600" />
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Features Section */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Fitur Unggulan
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Sistem antrian digital yang dirancang untuk memberikan pengalaman banking terbaik
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Icon className={`h-12 w-12 mx-auto mb-3 ${feature.color}`} />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Services Section */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Layanan Tersedia
          </h2>
          <p className="text-gray-600">
            Berbagai layanan perbankan dapat Anda akses dengan sistem antrian digital
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg text-red-600">
                  {service.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Cara Menggunakan
          </h2>
          <p className="text-gray-600">
            Tiga langkah mudah untuk menggunakan sistem antrian digital BANK
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
              1
            </div>
            <h3 className="text-xl font-semibold">Daftar & Login</h3>
            <p className="text-gray-600">
              Buat akun dengan nomor HP dan verifikasi OTP
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
              2
            </div>
            <h3 className="text-xl font-semibold">Pilih & Book</h3>
            <p className="text-gray-600">
              Pilih layanan, cabang, dan slot waktu yang diinginkan
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
              3
            </div>
            <h3 className="text-xl font-semibold">Datang & Layani</h3>
            <p className="text-gray-600">
              Scan QR code di cabang dan tunggu giliran Anda
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl p-12 space-y-6">
        <h2 className="text-3xl font-bold">
          Siap Menggunakan Layanan Digital BANK?
        </h2>
        <p className="text-lg opacity-90 max-w-2xl mx-auto">
          Bergabunglah dengan ribuan nasabah yang telah merasakan kemudahan layanan antrian digital BANK
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" variant="secondary" className="bg-white text-red-600 hover:bg-gray-100">
              Daftar Sekarang
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600">
              Login
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
