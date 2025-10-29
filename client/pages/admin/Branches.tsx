import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin, 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter,
  Clock,
  Users,
  CheckCircle,
  XCircle,
  Copy,
  Download,
  Upload,
  Settings,
  Phone,
  Building,
  Calendar,
  Wifi,
  Car,
  Accessibility,
  Coffee,
  Shield,
  AlertTriangle,
  Activity,
  BarChart3
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { toast } from "sonner";

interface BranchFormData {
  id?: string;
  code: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  operationalHours: {
    open: string;
    close: string;
    days: string[];
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  facilities: string[];
  maxCapacity: number;
  currentQueue: number;
  averageWaitTime: number;
  isOpen: boolean;
  hasATM: boolean;
  hasParking: boolean;
  hasWheelchairAccess: boolean;
  hasPrayerRoom: boolean;
  hasWifi: boolean;
  region: string;
  branchType: 'KCU' | 'KC' | 'KCP' | 'KK';
}

export default function AdminBranches() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRegion, setFilterRegion] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [showBranchDialog, setShowBranchDialog] = useState(false);
  const [editingBranch, setEditingBranch] = useState<BranchFormData | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [branchToDelete, setBranchToDelete] = useState<string>("");
  const [selectedBranches, setSelectedBranches] = useState<string[]>([]);
  const [showAnalyticsDialog, setShowAnalyticsDialog] = useState(false);
  const [selectedBranchForAnalytics, setSelectedBranchForAnalytics] = useState<any>(null);
  const [showMapDialog, setShowMapDialog] = useState(false);
  const [formData, setFormData] = useState<BranchFormData>({
    code: '',
    name: '',
    address: '',
    city: '',
    phone: '',
    operationalHours: {
      open: '08:00',
      close: '15:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    },
    coordinates: {
      lat: -6.2088,
      lng: 106.8456
    },
    facilities: [],
    maxCapacity: 100,
    currentQueue: 0,
    averageWaitTime: 0,
    isOpen: true,
    hasATM: true,
    hasParking: false,
    hasWheelchairAccess: false,
    hasPrayerRoom: false,
    hasWifi: false,
    region: 'Jakarta',
    branchType: 'KC'
  });

  const { branches } = useQueue();

  // Mock extended branch data
  const extendedBranches = branches.map(branch => ({
    ...branch,
    region: 'Jakarta',
    branchType: 'KC' as const,
    maxCapacity: 100,
    hasATM: true,
    hasParking: branch.facilities.includes('Parking'),
    hasWheelchairAccess: branch.facilities.includes('Wheelchair Access'),
    hasPrayerRoom: branch.facilities.includes('Prayer Room'),
    hasWifi: false
  }));

  // Filter branches
  const filteredBranches = extendedBranches.filter(branch => {
    const matchesSearch = branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          branch.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          branch.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = filterRegion === 'all' || branch.region === filterRegion;
    const matchesType = filterType === 'all' || branch.branchType === filterType;
    return matchesSearch && matchesRegion && matchesType;
  });

  const handleCreateBranch = () => {
    setEditingBranch(null);
    setFormData({
      code: '',
      name: '',
      address: '',
      city: '',
      phone: '',
      operationalHours: {
        open: '08:00',
        close: '15:00',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
      },
      coordinates: {
        lat: -6.2088,
        lng: 106.8456
      },
      facilities: [],
      maxCapacity: 100,
      currentQueue: 0,
      averageWaitTime: 0,
      isOpen: true,
      hasATM: true,
      hasParking: false,
      hasWheelchairAccess: false,
      hasPrayerRoom: false,
      hasWifi: false,
      region: 'Jakarta',
      branchType: 'KC'
    });
    setShowBranchDialog(true);
  };

  const handleEditBranch = (branch: any) => {
    setEditingBranch(branch);
    setFormData({
      id: branch.id,
      code: branch.code,
      name: branch.name,
      address: branch.address,
      city: branch.city,
      phone: branch.phone,
      operationalHours: branch.operationalHours,
      coordinates: branch.coordinates,
      facilities: branch.facilities || [],
      maxCapacity: branch.maxCapacity || 100,
      currentQueue: branch.currentQueue,
      averageWaitTime: branch.averageWaitTime,
      isOpen: branch.isOpen,
      hasATM: branch.hasATM || true,
      hasParking: branch.hasParking || false,
      hasWheelchairAccess: branch.hasWheelchairAccess || false,
      hasPrayerRoom: branch.hasPrayerRoom || false,
      hasWifi: branch.hasWifi || false,
      region: branch.region || 'Jakarta',
      branchType: branch.branchType || 'KC'
    });
    setShowBranchDialog(true);
  };

  const handleDeleteBranch = (branchId: string) => {
    setBranchToDelete(branchId);
    setShowDeleteDialog(true);
  };

  const handleSaveBranch = () => {
    // Validation
    if (!formData.code || !formData.name || !formData.address || !formData.phone) {
      toast.error("Mohon lengkapi semua field yang wajib");
      return;
    }

    // Update facilities based on switches
    const facilities = [];
    if (formData.hasATM) facilities.push('ATM');
    if (formData.hasParking) facilities.push('Parking');
    if (formData.hasWheelchairAccess) facilities.push('Wheelchair Access');
    if (formData.hasPrayerRoom) facilities.push('Prayer Room');
    if (formData.hasWifi) facilities.push('Wifi');

    setFormData(prev => ({...prev, facilities}));

    // Simulate save
    if (editingBranch) {
      toast.success(`Cabang ${formData.name} berhasil diupdate`);
    } else {
      toast.success(`Cabang ${formData.name} berhasil dibuat`);
    }
    
    setShowBranchDialog(false);
    setEditingBranch(null);
  };

  const confirmDeleteBranch = () => {
    const branch = extendedBranches.find(b => b.id === branchToDelete);
    toast.success(`Cabang ${branch?.name} berhasil dihapus`);
    setShowDeleteDialog(false);
    setBranchToDelete("");
  };

  const handleSelectBranch = (branchId: string) => {
    setSelectedBranches(prev =>
      prev.includes(branchId)
        ? prev.filter(id => id !== branchId)
        : [...prev, branchId]
    );
  };

  const handleSelectAll = () => {
    if (selectedBranches.length === filteredBranches.length) {
      setSelectedBranches([]);
    } else {
      setSelectedBranches(filteredBranches.map(b => b.id));
    }
  };

  const handleBulkStatusUpdate = (isOpen: boolean) => {
    toast.success(`${selectedBranches.length} cabang berhasil ${isOpen ? 'dibuka' : 'ditutup'}`);
    setSelectedBranches([]);
  };

  const handleViewAnalytics = (branch: any) => {
    setSelectedBranchForAnalytics(branch);
    setShowAnalyticsDialog(true);
  };

  const exportBranchData = () => {
    const csvContent = [
      ['Code', 'Name', 'Address', 'City', 'Phone', 'Region', 'Type', 'Max Capacity', 'Current Queue', 'Status'].join(','),
      ...filteredBranches.map(branch => [
        branch.code,
        branch.name,
        branch.address,
        branch.city,
        branch.phone,
        branch.region,
        branch.branchType,
        branch.maxCapacity,
        branch.currentQueue,
        branch.isOpen ? 'Open' : 'Closed'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `branches_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Data cabang berhasil diekspor');
  };

  const getStatusColor = (isOpen: boolean) => {
    return isOpen ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'KCU': return 'bg-purple-100 text-purple-800';
      case 'KC': return 'bg-blue-100 text-blue-800';
      case 'KCP': return 'bg-green-100 text-green-800';
      case 'KK': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCapacityColor = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    if (percentage < 50) return 'text-green-600';
    if (percentage < 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const branchStats = {
    total: extendedBranches.length,
    open: extendedBranches.filter(b => b.isOpen).length,
    totalQueue: extendedBranches.reduce((acc, b) => acc + b.currentQueue, 0),
    avgWaitTime: Math.round(extendedBranches.reduce((acc, b) => acc + b.averageWaitTime, 0) / extendedBranches.length)
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen Cabang</h1>
          <p className="text-gray-600">Kelola informasi cabang dan kapasitas</p>
        </div>
        
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" onClick={exportBranchData}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" onClick={() => setShowMapDialog(true)}>
            <MapPin className="mr-2 h-4 w-4" />
            Map View
          </Button>
          <Button onClick={handleCreateBranch} className="bg-red-600 hover:bg-red-700">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Cabang
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Cabang</p>
                <p className="text-2xl font-bold">{branchStats.total}</p>
              </div>
              <Building className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Cabang Buka</p>
                <p className="text-2xl font-bold text-green-600">{branchStats.open}</p>
              </div>
              <CheckCircle className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Antrian</p>
                <p className="text-2xl font-bold text-orange-600">{branchStats.totalQueue}</p>
              </div>
              <Users className="h-6 w-6 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rata-rata Tunggu</p>
                <p className="text-2xl font-bold text-purple-600">{branchStats.avgWaitTime}m</p>
              </div>
              <Clock className="h-6 w-6 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bulk Actions */}
      {selectedBranches.length > 0 && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <p className="text-sm font-medium text-blue-900">
                  {selectedBranches.length} cabang dipilih
                </p>
                <Button size="sm" variant="outline" onClick={() => setSelectedBranches([])}>
                  Clear Selection
                </Button>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => handleBulkStatusUpdate(true)}>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Buka Cabang
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkStatusUpdate(false)}>
                  <XCircle className="mr-2 h-4 w-4" />
                  Tutup Cabang
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari cabang berdasarkan nama, kode, atau alamat..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterRegion} onValueChange={setFilterRegion}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Pilih Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Region</SelectItem>
                <SelectItem value="Jakarta">Jakarta</SelectItem>
                <SelectItem value="Surabaya">Surabaya</SelectItem>
                <SelectItem value="Bandung">Bandung</SelectItem>
                <SelectItem value="Medan">Medan</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Tipe Cabang" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Tipe</SelectItem>
                <SelectItem value="KCU">KCU - Kantor Cabang Utama</SelectItem>
                <SelectItem value="KC">KC - Kantor Cabang</SelectItem>
                <SelectItem value="KCP">KCP - Kantor Cabang Pembantu</SelectItem>
                <SelectItem value="KK">KK - Kantor Kas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Branches Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Cabang</CardTitle>
          <CardDescription>
            Total {filteredBranches.length} cabang ditemukan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <input
                    type="checkbox"
                    checked={selectedBranches.length === filteredBranches.length && filteredBranches.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300"
                  />
                </TableHead>
                <TableHead>Kode</TableHead>
                <TableHead>Nama Cabang</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Kapasitas</TableHead>
                <TableHead>Rata-rata Tunggu</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBranches.map((branch) => (
                <TableRow key={branch.id} className={selectedBranches.includes(branch.id) ? 'bg-blue-50' : ''}>
                  <TableCell>
                    <input
                      type="checkbox"
                      checked={selectedBranches.includes(branch.id)}
                      onChange={() => handleSelectBranch(branch.id)}
                      className="rounded border-gray-300"
                    />
                  </TableCell>
                  <TableCell className="font-mono">{branch.code}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{branch.name}</div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {branch.city}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {branch.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getTypeColor(branch.branchType)}>
                      {branch.branchType}
                    </Badge>
                  </TableCell>
                  <TableCell>{branch.region}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className={`font-medium ${getCapacityColor(branch.currentQueue, branch.maxCapacity)}`}>
                        {branch.currentQueue} / {branch.maxCapacity}
                      </div>
                      <Progress 
                        value={(branch.currentQueue / branch.maxCapacity) * 100} 
                        className="h-2"
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      {branch.averageWaitTime} menit
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge className={getStatusColor(branch.isOpen)}>
                        {branch.isOpen ? 'Buka' : 'Tutup'}
                      </Badge>
                      <div className="flex gap-1">
                        {branch.hasATM && <Badge variant="outline" className="text-xs">ATM</Badge>}
                        {branch.hasParking && <Badge variant="outline" className="text-xs">Parkir</Badge>}
                        {branch.hasWheelchairAccess && <Badge variant="outline" className="text-xs">Akses Kursi Roda</Badge>}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEditBranch(branch)}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleViewAnalytics(branch)}>
                        <BarChart3 className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleDeleteBranch(branch.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Branch Form Dialog */}
      <Dialog open={showBranchDialog} onOpenChange={setShowBranchDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingBranch ? 'Edit Cabang' : 'Tambah Cabang Baru'}
            </DialogTitle>
            <DialogDescription>
              {editingBranch 
                ? 'Update informasi cabang yang sudah ada'
                : 'Buat cabang baru untuk sistem antrian'
              }
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="basic" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">Info Dasar</TabsTrigger>
              <TabsTrigger value="location">Lokasi & Kontak</TabsTrigger>
              <TabsTrigger value="operations">Operasional</TabsTrigger>
              <TabsTrigger value="facilities">Fasilitas</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Kode Cabang *</Label>
                  <Input
                    value={formData.code}
                    onChange={(e) => setFormData(prev => ({...prev, code: e.target.value}))}
                    placeholder="Contoh: JKT001"
                  />
                </div>
                <div>
                  <Label>Tipe Cabang *</Label>
                  <Select value={formData.branchType} onValueChange={(value: any) => setFormData(prev => ({...prev, branchType: value}))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="KCU">KCU - Kantor Cabang Utama</SelectItem>
                      <SelectItem value="KC">KC - Kantor Cabang</SelectItem>
                      <SelectItem value="KCP">KCP - Kantor Cabang Pembantu</SelectItem>
                      <SelectItem value="KK">KK - Kantor Kas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Nama Cabang *</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                  placeholder="Contoh: BANK KCU Sudirman"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Region *</Label>
                  <Select value={formData.region} onValueChange={(value) => setFormData(prev => ({...prev, region: value}))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Jakarta">Jakarta</SelectItem>
                      <SelectItem value="Surabaya">Surabaya</SelectItem>
                      <SelectItem value="Bandung">Bandung</SelectItem>
                      <SelectItem value="Medan">Medan</SelectItem>
                      <SelectItem value="Makassar">Makassar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Maksimal Kapasitas *</Label>
                  <Input
                    type="number"
                    value={formData.maxCapacity}
                    onChange={(e) => setFormData(prev => ({...prev, maxCapacity: Number(e.target.value)}))}
                    min="1"
                    max="500"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="location" className="space-y-4">
              <div>
                <Label>Alamat Lengkap *</Label>
                <Textarea
                  value={formData.address}
                  onChange={(e) => setFormData(prev => ({...prev, address: e.target.value}))}
                  placeholder="Alamat lengkap cabang..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Kota *</Label>
                  <Input
                    value={formData.city}
                    onChange={(e) => setFormData(prev => ({...prev, city: e.target.value}))}
                    placeholder="Jakarta"
                  />
                </div>
                <div>
                  <Label>Nomor Telepon *</Label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                    placeholder="021-2300046"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Latitude</Label>
                  <Input
                    type="number"
                    value={formData.coordinates.lat}
                    onChange={(e) => setFormData(prev => ({
                      ...prev, 
                      coordinates: {...prev.coordinates, lat: Number(e.target.value)}
                    }))}
                    step="0.000001"
                  />
                </div>
                <div>
                  <Label>Longitude</Label>
                  <Input
                    type="number"
                    value={formData.coordinates.lng}
                    onChange={(e) => setFormData(prev => ({
                      ...prev, 
                      coordinates: {...prev.coordinates, lng: Number(e.target.value)}
                    }))}
                    step="0.000001"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="operations" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Jam Buka</Label>
                  <Input
                    type="time"
                    value={formData.operationalHours.open}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      operationalHours: {...prev.operationalHours, open: e.target.value}
                    }))}
                  />
                </div>
                <div>
                  <Label>Jam Tutup</Label>
                  <Input
                    type="time"
                    value={formData.operationalHours.close}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      operationalHours: {...prev.operationalHours, close: e.target.value}
                    }))}
                  />
                </div>
              </div>

              <div>
                <Label>Hari Operasional</Label>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                    <div key={day} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.operationalHours.days.includes(day)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData(prev => ({
                              ...prev,
                              operationalHours: {
                                ...prev.operationalHours,
                                days: [...prev.operationalHours.days, day]
                              }
                            }));
                          } else {
                            setFormData(prev => ({
                              ...prev,
                              operationalHours: {
                                ...prev.operationalHours,
                                days: prev.operationalHours.days.filter(d => d !== day)
                              }
                            }));
                          }
                        }}
                      />
                      <Label className="text-sm">{day.slice(0, 3)}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.isOpen}
                  onCheckedChange={(checked) => setFormData(prev => ({...prev, isOpen: checked}))}
                />
                <Label>Cabang Sedang Buka</Label>
              </div>
            </TabsContent>

            <TabsContent value="facilities" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={formData.hasATM}
                    onCheckedChange={(checked) => setFormData(prev => ({...prev, hasATM: checked}))}
                  />
                  <Label>ATM Tersedia</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    checked={formData.hasParking}
                    onCheckedChange={(checked) => setFormData(prev => ({...prev, hasParking: checked}))}
                  />
                  <Label>Area Parkir</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    checked={formData.hasWheelchairAccess}
                    onCheckedChange={(checked) => setFormData(prev => ({...prev, hasWheelchairAccess: checked}))}
                  />
                  <Label>Akses Kursi Roda</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    checked={formData.hasPrayerRoom}
                    onCheckedChange={(checked) => setFormData(prev => ({...prev, hasPrayerRoom: checked}))}
                  />
                  <Label>Mushola</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    checked={formData.hasWifi}
                    onCheckedChange={(checked) => setFormData(prev => ({...prev, hasWifi: checked}))}
                  />
                  <Label>WiFi Gratis</Label>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex gap-3">
            <Button onClick={handleSaveBranch} className="flex-1">
              {editingBranch ? 'Update Cabang' : 'Buat Cabang'}
            </Button>
            <Button variant="outline" onClick={() => setShowBranchDialog(false)} className="flex-1">
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus Cabang</DialogTitle>
            <DialogDescription>
              Yakin ingin menghapus cabang ini? Aksi ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Menghapus cabang akan mempengaruhi semua data antrian dan booking yang terkait.
            </AlertDescription>
          </Alert>

          <div className="flex gap-3">
            <Button onClick={confirmDeleteBranch} variant="destructive" className="flex-1">
              Hapus
            </Button>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)} className="flex-1">
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Branch Analytics Dialog */}
      <Dialog open={showAnalyticsDialog} onOpenChange={setShowAnalyticsDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Analytics - {selectedBranchForAnalytics?.name}</DialogTitle>
            <DialogDescription>
              Detailed performance analytics and metrics for this branch
            </DialogDescription>
          </DialogHeader>

          {selectedBranchForAnalytics && (
            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Daily Queue</p>
                      <p className="text-2xl font-bold text-blue-600">156</p>
                      <p className="text-xs text-green-600">+12% vs yesterday</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Avg Wait Time</p>
                      <p className="text-2xl font-bold text-orange-600">{selectedBranchForAnalytics.averageWaitTime}m</p>
                      <p className="text-xs text-red-600">+2m vs target</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Satisfaction</p>
                      <p className="text-2xl font-bold text-green-600">4.2</p>
                      <div className="flex justify-center mt-1">
                        {Array.from({length: 5}, (_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Efficiency</p>
                      <p className="text-2xl font-bold text-purple-600">87%</p>
                      <p className="text-xs text-green-600">Above target</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Service Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Service Distribution Today</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { service: 'Teller Services', count: 45, percentage: 35, color: 'bg-blue-500' },
                      { service: 'Customer Service', count: 38, percentage: 30, color: 'bg-green-500' },
                      { service: 'Priority Banking', count: 25, percentage: 20, color: 'bg-purple-500' },
                      { service: 'Corporate Banking', count: 19, percentage: 15, color: 'bg-orange-500' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                          <span className="text-sm font-medium">{item.service}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${item.color}`}
                              style={{ width: `${item.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 w-12 text-right">{item.count}</span>
                          <span className="text-sm text-gray-500 w-8 text-right">{item.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Hourly Traffic */}
              <Card>
                <CardHeader>
                  <CardTitle>Peak Hours Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-12 gap-1 mb-4">
                    {Array.from({length: 12}, (_, i) => {
                      const hour = i + 8; // 8 AM to 7 PM
                      const traffic = Math.random() * 100;
                      return (
                        <div key={i} className="text-center">
                          <div
                            className="bg-blue-500 rounded-t mb-1"
                            style={{ height: `${traffic}px` }}
                          ></div>
                          <span className="text-xs text-gray-600">{hour}:00</span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-sm text-gray-600 text-center">
                    Peak hours: 10:00-12:00 and 14:00-16:00
                  </p>
                </CardContent>
              </Card>

              {/* Staff Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Staff Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: 'Jane Smith', served: 28, rating: 4.8, status: 'active' },
                      { name: 'John Doe', served: 24, rating: 4.5, status: 'active' },
                      { name: 'Alice Johnson', served: 20, rating: 4.9, status: 'break' }
                    ].map((staff, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-600">{staff.name.split(' ').map(n => n[0]).join('')}</span>
                          </div>
                          <div>
                            <p className="font-medium">{staff.name}</p>
                            <p className="text-sm text-gray-500">{staff.served} customers served</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex">
                            {Array.from({length: 5}, (_, i) => (
                              <Star key={i} className={`h-3 w-3 ${i < Math.floor(staff.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                            ))}
                          </div>
                          <Badge className={staff.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                            {staff.status === 'active' ? 'Active' : 'Break'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <Button onClick={() => setShowAnalyticsDialog(false)}>
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Map View Dialog */}
      <Dialog open={showMapDialog} onOpenChange={setShowMapDialog}>
        <DialogContent className="max-w-5xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Branch Locations Map</DialogTitle>
            <DialogDescription>
              Geographic view of all branch locations with real-time status
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Map placeholder */}
            <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center border">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Interactive Map</p>
                <p className="text-sm text-gray-500">Branch locations with real-time queue status</p>
              </div>
            </div>

            {/* Branch List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-64 overflow-y-auto">
              {filteredBranches.map((branch) => (
                <div key={branch.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${branch.isOpen ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <div>
                      <p className="font-medium text-sm">{branch.name}</p>
                      <p className="text-xs text-gray-500">{branch.city}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{branch.currentQueue}</p>
                    <p className="text-xs text-gray-500">queue</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={exportBranchData}>
              <Download className="mr-2 h-4 w-4" />
              Export Location Data
            </Button>
            <Button variant="outline" onClick={() => setShowMapDialog(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
