import { Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building2, Phone, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 className="h-8 w-8 text-bank-blue" />
            <div>
              <h1 className="text-xl font-bold text-bank-blue">BANK</h1>
              <p className="text-xs text-gray-600">Digital Queue System</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-4">
            <Link to="/kiosk">
              <Button variant="outline" size="sm">
                Kiosk Mode
              </Button>
            </Link>
            <Link to="/display">
              <Button variant="outline" size="sm">
                Queue Display
              </Button>
            </Link>
            <Link to="/login">
              <Button size="sm" className="bg-bank-blue hover:bg-bank-blue-dark">
                Login
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-bank-blue text-white py-8 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold mb-3">Kontak Kami</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>1500123 (BANK Call)</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Seluruh Indonesia</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Jam Operasional</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Senin - Jumat: 08:00 - 15:00</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Sabtu: 08:00 - 12:00</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Digital Banking</h3>
              <p className="text-sm">
                Nikmati kemudahan layanan perbankan digital BANK dengan sistem antrian online
              </p>
            </div>
          </div>
          
          <div className="border-t border-blue-700 pt-4 mt-6 text-center text-sm">
            © 2024 BANK Digital Services. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
