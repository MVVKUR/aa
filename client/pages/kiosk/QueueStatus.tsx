import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Clock,
  Users,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Play,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { useQueue } from "../../contexts/QueueContext";
import { useBusiness } from "../../contexts/BusinessContext";

interface QueueStatusProps {
  onBack: () => void;
}

interface LiveQueueData {
  category: string;
  currentNumber: string;
  waitingCount: number;
  averageWaitTime: number;
  lastUpdated: Date;
  status: "active" | "paused" | "closed";
}

const QueueStatus: React.FC<QueueStatusProps> = ({ onBack }) => {
  const [liveData, setLiveData] = useState<LiveQueueData[]>([
    {
      category: "teller",
      currentNumber: "A-087",
      waitingCount: 12,
      averageWaitTime: 8,
      lastUpdated: new Date(),
      status: "active",
    },
    {
      category: "customer_service",
      currentNumber: "C-034",
      waitingCount: 7,
      averageWaitTime: 15,
      lastUpdated: new Date(),
      status: "active",
    },
    {
      category: "priority_banking",
      currentNumber: "P-012",
      waitingCount: 3,
      averageWaitTime: 25,
      lastUpdated: new Date(),
      status: "active",
    },
    {
      category: "corporate_banking",
      currentNumber: "CB-008",
      waitingCount: 2,
      averageWaitTime: 45,
      lastUpdated: new Date(),
      status: "active",
    },
  ]);

  const [currentTime, setCurrentTime] = useState(new Date());
  const { getBranchOperations } = useBusiness();

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData((prev) =>
        prev.map((item) => ({
          ...item,
          currentNumber: getNextNumber(item.currentNumber),
          waitingCount: Math.max(
            0,
            item.waitingCount + Math.floor(Math.random() * 3) - 1,
          ),
          averageWaitTime: Math.max(
            5,
            item.averageWaitTime + Math.floor(Math.random() * 6) - 3,
          ),
          lastUpdated: new Date(),
        })),
      );
    }, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, []);

  const getNextNumber = (currentNumber: string): string => {
    const [prefix, num] = currentNumber.split("-");
    const nextNum = String(
      parseInt(num) + Math.floor(Math.random() * 2),
    ).padStart(3, "0");
    return `${prefix}-${nextNum}`;
  };

  const getCategoryInfo = (category: string) => {
    const categoryMap = {
      teller: { name: "Layanan Teller", color: "bg-blue-500", icon: "🏧" },
      customer_service: {
        name: "Customer Service",
        color: "bg-green-500",
        icon: "👤",
      },
      priority_banking: {
        name: "Priority Banking",
        color: "bg-purple-500",
        icon: "💎",
      },
      corporate_banking: {
        name: "Corporate Banking",
        color: "bg-indigo-600",
        icon: "🏢",
      },
    };
    return (
      categoryMap[category as keyof typeof categoryMap] || {
        name: category,
        color: "bg-gray-500",
        icon: "📋",
      }
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-600";
      case "paused":
        return "text-yellow-600";
      case "closed":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getWaitTimeColor = (waitTime: number) => {
    if (waitTime <= 10) return "text-green-600";
    if (waitTime <= 20) return "text-yellow-600";
    return "text-red-600";
  };

  const getBusyLevel = (waitingCount: number) => {
    if (waitingCount <= 5)
      return { level: "Rendah", color: "bg-green-500", progress: 30 };
    if (waitingCount <= 15)
      return { level: "Sedang", color: "bg-yellow-500", progress: 60 };
    return { level: "Tinggi", color: "bg-red-500", progress: 90 };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali
          </Button>

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-blue-800">
              Status Antrian Real-Time
            </h1>
            <p className="text-gray-600">
              Terakhir diperbarui: {currentTime.toLocaleTimeString("id-ID")}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-700 font-medium">LIVE</span>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Antrian</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {liveData.reduce((sum, item) => sum + item.waitingCount, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Clock className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Rata-rata Tunggu</p>
                  <p className="text-2xl font-bold text-green-600">
                    {Math.round(
                      liveData.reduce(
                        (sum, item) => sum + item.averageWaitTime,
                        0,
                      ) / liveData.length,
                    )}{" "}
                    min
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Counter Aktif</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {liveData.filter((item) => item.status === "active").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Efficiency Rate</p>
                  <p className="text-2xl font-bold text-purple-600">94%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Queue Status */}
        <div className="grid md:grid-cols-2 gap-6">
          {liveData.map((queue) => {
            const categoryInfo = getCategoryInfo(queue.category);
            const busyLevel = getBusyLevel(queue.waitingCount);

            return (
              <Card key={queue.category} className="relative overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 ${categoryInfo.color} rounded-full flex items-center justify-center text-white text-xl`}
                      >
                        {categoryInfo.icon}
                      </div>
                      <div>
                        <CardTitle className="text-lg">
                          {categoryInfo.name}
                        </CardTitle>
                        <CardDescription>
                          <span className={getStatusColor(queue.status)}>
                            ● {queue.status.toUpperCase()}
                          </span>
                        </CardDescription>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={`${busyLevel.color} text-white border-none`}
                    >
                      {busyLevel.level}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Current Serving */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">
                        Sedang Dilayani
                      </span>
                      <div className="flex items-center gap-1">
                        <Play className="h-3 w-3 text-green-500" />
                        <span className="text-xs text-green-600">ACTIVE</span>
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-blue-600">
                      {queue.currentNumber}
                    </div>
                  </div>

                  {/* Queue Statistics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Menunggu</p>
                      <p className="text-xl font-semibold">
                        {queue.waitingCount} orang
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Estimasi Tunggu</p>
                      <p
                        className={`text-xl font-semibold ${getWaitTimeColor(queue.averageWaitTime)}`}
                      >
                        {queue.averageWaitTime} menit
                      </p>
                    </div>
                  </div>

                  {/* Busy Level Progress */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">
                        Tingkat Kesibukan
                      </span>
                      <span className="text-sm font-medium">
                        {busyLevel.level}
                      </span>
                    </div>
                    <Progress value={busyLevel.progress} className="h-2" />
                  </div>

                  {/* Next Numbers Preview */}
                  <div>
                    <p className="text-sm text-gray-600 mb-2">
                      Nomor Berikutnya
                    </p>
                    <div className="flex gap-2">
                      {Array.from({ length: 3 }, (_, i) => {
                        const [prefix, num] = queue.currentNumber.split("-");
                        const nextNum = String(parseInt(num) + i + 1).padStart(
                          3,
                          "0",
                        );
                        return (
                          <Badge key={i} variant="outline" className="text-xs">
                            {prefix}-{nextNum}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>

                {/* Animated border for active status */}
                {queue.status === "active" && (
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-green-500 animate-pulse"></div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Service Announcement */}
        <Card className="mt-8 border-blue-200 bg-blue-50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="h-6 w-6 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-800 mb-2">
                  Informasi Layanan
                </h3>
                <div className="text-sm text-blue-700 space-y-1">
                  <p>
                    • Jam operasional: Senin - Jumat 08:00 - 15:00, Sabtu 08:00
                    - 12:00
                  </p>
                  <p>
                    • Untuk layanan priority dan corporate banking, disarankan
                    membuat appointment terlebih dahulu
                  </p>
                  <p>
                    • Estimasi waktu tunggu dapat berubah sewaktu-waktu
                    tergantung kondisi
                  </p>
                  <p>
                    • Pastikan dokumen lengkap sebelum mengambil nomor antrian
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Auto-refresh Notice */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>
            Halaman ini akan otomatis refresh setiap 15 detik untuk menampilkan
            data terkini
          </p>
        </div>
      </div>
    </div>
  );
};

export default QueueStatus;
