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
import { 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter,
  Clock,
  Users,
  Star,
  CheckCircle,
  XCircle,
  Copy,
  Download,
  Upload,
  MoreHorizontal,
  Eye,
  AlertTriangle
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { toast } from "sonner";

interface ServiceFormData {
  id?: string;
  code: string;
  name: string;
  category: 'teller' | 'customer_service' | 'priority_banking' | 'corporate_banking';
  queuePrefix: string;
  estimatedDuration: number;
  maxDuration: number;
  requiresAppointment: boolean;
  priorityLevel: number;
  description: string;
  requiredDocuments: string[];
  isActive: boolean;
}

export default function AdminServices() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showServiceDialog, setShowServiceDialog] = useState(false);
  const [editingService, setEditingService] = useState<ServiceFormData | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState<string>("");
  const [formData, setFormData] = useState<ServiceFormData>({
    code: '',
    name: '',
    category: 'teller',
    queuePrefix: '',
    estimatedDuration: 10,
    maxDuration: 30,
    requiresAppointment: false,
    priorityLevel: 3,
    description: '',
    requiredDocuments: [],
    isActive: true
  });
  const [documentInput, setDocumentInput] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [csvData, setCsvData] = useState("");
  const [importPreview, setImportPreview] = useState<any[]>([]);

  const { services } = useQueue();

  // Filter services
  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          service.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || service.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreateService = () => {
    setEditingService(null);
    setFormData({
      code: '',
      name: '',
      category: 'teller',
      queuePrefix: '',
      estimatedDuration: 10,
      maxDuration: 30,
      requiresAppointment: false,
      priorityLevel: 3,
      description: '',
      requiredDocuments: [],
      isActive: true
    });
    setShowServiceDialog(true);
  };

  const handleEditService = (service: any) => {
    setEditingService(service);
    setFormData({
      id: service.id,
      code: service.code,
      name: service.name,
      category: service.category,
      queuePrefix: service.queuePrefix,
      estimatedDuration: service.estimatedDuration,
      maxDuration: service.maxDuration,
      requiresAppointment: service.requiresAppointment,
      priorityLevel: service.priorityLevel,
      description: service.description,
      requiredDocuments: service.requiredDocuments || [],
      isActive: service.isActive
    });
    setShowServiceDialog(true);
  };

  const handleDeleteService = (serviceId: string) => {
    setServiceToDelete(serviceId);
    setShowDeleteDialog(true);
  };

  const handleSaveService = () => {
    // Validation
    if (!formData.code || !formData.name || !formData.queuePrefix) {
      toast.error("Mohon lengkapi semua field yang wajib");
      return;
    }

    // Simulate save
    if (editingService) {
      toast.success(`Service ${formData.name} berhasil diupdate`);
    } else {
      toast.success(`Service ${formData.name} berhasil dibuat`);
    }
    
    setShowServiceDialog(false);
    setEditingService(null);
  };

  const confirmDeleteService = () => {
    const service = services.find(s => s.id === serviceToDelete);
    toast.success(`Service ${service?.name} berhasil dihapus`);
    setShowDeleteDialog(false);
    setServiceToDelete("");
  };

  const handleDuplicateService = (service: any) => {
    setEditingService(null);
    setFormData({
      code: `${service.code}_COPY`,
      name: `${service.name} (Copy)`,
      category: service.category,
      queuePrefix: service.queuePrefix,
      estimatedDuration: service.estimatedDuration,
      maxDuration: service.maxDuration,
      requiresAppointment: service.requiresAppointment,
      priorityLevel: service.priorityLevel,
      description: service.description,
      requiredDocuments: service.requiredDocuments || [],
      isActive: false
    });
    setShowServiceDialog(true);
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleSelectAll = () => {
    if (selectedServices.length === filteredServices.length) {
      setSelectedServices([]);
    } else {
      setSelectedServices(filteredServices.map(s => s.id));
    }
  };

  const handleBulkDelete = () => {
    toast.success(`${selectedServices.length} layanan berhasil dihapus`);
    setSelectedServices([]);
    setShowBulkActions(false);
  };

  const handleBulkActivate = (active: boolean) => {
    toast.success(`${selectedServices.length} layanan berhasil ${active ? 'diaktifkan' : 'dinonaktifkan'}`);
    setSelectedServices([]);
    setShowBulkActions(false);
  };

  const handleExportServices = () => {
    const csvContent = [
      ['Code', 'Name', 'Category', 'Queue Prefix', 'Estimated Duration', 'Max Duration', 'Priority Level', 'Description', 'Active'].join(','),
      ...filteredServices.map(service => [
        service.code,
        service.name,
        service.category,
        service.queuePrefix,
        service.estimatedDuration,
        service.maxDuration,
        service.priorityLevel,
        service.description,
        service.isActive
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `services_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Data layanan berhasil diekspor');
  };

  const handleImportServices = () => {
    if (!csvData.trim()) {
      toast.error('Mohon masukkan data CSV');
      return;
    }

    try {
      const lines = csvData.trim().split('\n');
      const headers = lines[0].split(',');
      const data = lines.slice(1).map(line => {
        const values = line.split(',');
        return headers.reduce((obj, header, index) => {
          obj[header.trim()] = values[index]?.trim();
          return obj;
        }, {} as any);
      });

      setImportPreview(data);
      toast.success(`Preview ${data.length} layanan siap diimport`);
    } catch (error) {
      toast.error('Format CSV tidak valid');
    }
  };

  const confirmImport = () => {
    toast.success(`${importPreview.length} layanan berhasil diimport`);
    setShowImportDialog(false);
    setCsvData('');
    setImportPreview([]);
  };

  const generateTemplate = () => {
    const template = [
      ['Code', 'Name', 'Category', 'Queue Prefix', 'Estimated Duration', 'Max Duration', 'Priority Level', 'Description', 'Active'].join(','),
      ['CS001', 'Customer Service', 'customer_service', 'A', '10', '30', '3', 'General customer service', 'true'].join(','),
      ['TL001', 'Teller Service', 'teller', 'B', '5', '15', '2', 'Teller transactions', 'true'].join(',')
    ].join('\n');

    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'services_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Template berhasil didownload');
  };

  const addDocument = () => {
    if (documentInput.trim() && !formData.requiredDocuments.includes(documentInput.trim())) {
      setFormData(prev => ({
        ...prev,
        requiredDocuments: [...prev.requiredDocuments, documentInput.trim()]
      }));
      setDocumentInput("");
    }
  };

  const removeDocument = (index: number) => {
    setFormData(prev => ({
      ...prev,
      requiredDocuments: prev.requiredDocuments.filter((_, i) => i !== index)
    }));
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'teller': return 'bg-blue-100 text-blue-800';
      case 'customer_service': return 'bg-green-100 text-green-800';
      case 'priority_banking': return 'bg-purple-100 text-purple-800';
      case 'corporate_banking': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityStars = (level: number) => {
    return Array.from({length: 5}, (_, i) => (
      <Star key={i} className={`h-3 w-3 ${i < level ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
    ));
  };

  const serviceStats = {
    total: services.length,
    active: services.filter(s => s.isActive).length,
    requiresAppointment: services.filter(s => s.requiresAppointment).length,
    avgDuration: Math.round(services.reduce((acc, s) => acc + s.estimatedDuration, 0) / services.length)
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen Layanan</h1>
          <p className="text-gray-600">Konfigurasi layanan dan kategori antrian</p>
        </div>
        
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowImportDialog(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" onClick={handleExportServices}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={handleCreateService} className="bg-red-600 hover:bg-red-700">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Layanan
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Layanan</p>
                <p className="text-2xl font-bold">{serviceStats.total}</p>
              </div>
              <Settings className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Layanan Aktif</p>
                <p className="text-2xl font-bold text-green-600">{serviceStats.active}</p>
              </div>
              <CheckCircle className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Perlu Booking</p>
                <p className="text-2xl font-bold text-orange-600">{serviceStats.requiresAppointment}</p>
              </div>
              <Clock className="h-6 w-6 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rata-rata Durasi</p>
                <p className="text-2xl font-bold text-purple-600">{serviceStats.avgDuration}m</p>
              </div>
              <Users className="h-6 w-6 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bulk Actions */}
      {selectedServices.length > 0 && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <p className="text-sm font-medium text-blue-900">
                  {selectedServices.length} layanan dipilih
                </p>
                <Button size="sm" variant="outline" onClick={() => setSelectedServices([])}>
                  Clear Selection
                </Button>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => handleBulkActivate(true)}>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Aktifkan
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkActivate(false)}>
                  <XCircle className="mr-2 h-4 w-4" />
                  Nonaktifkan
                </Button>
                <Button size="sm" variant="destructive" onClick={handleBulkDelete}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Hapus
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
                placeholder="Cari layanan berdasarkan nama atau kode..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                <SelectItem value="teller">Teller</SelectItem>
                <SelectItem value="customer_service">Customer Service</SelectItem>
                <SelectItem value="priority_banking">Priority Banking</SelectItem>
                <SelectItem value="corporate_banking">Corporate Banking</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Services Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Layanan</CardTitle>
          <CardDescription>
            Total {filteredServices.length} layanan ditemukan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <input
                    type="checkbox"
                    checked={selectedServices.length === filteredServices.length && filteredServices.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300"
                  />
                </TableHead>
                <TableHead>Kode</TableHead>
                <TableHead>Nama Layanan</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Prefix</TableHead>
                <TableHead>Durasi</TableHead>
                <TableHead>Prioritas</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServices.map((service) => (
                <TableRow key={service.id} className={selectedServices.includes(service.id) ? 'bg-blue-50' : ''}>
                  <TableCell>
                    <input
                      type="checkbox"
                      checked={selectedServices.includes(service.id)}
                      onChange={() => handleSelectService(service.id)}
                      className="rounded border-gray-300"
                    />
                  </TableCell>
                  <TableCell className="font-mono">{service.code}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{service.name}</div>
                      <div className="text-sm text-gray-500">{service.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getCategoryColor(service.category)}>
                      {service.category.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono font-bold">{service.queuePrefix}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{service.estimatedDuration}m (est.)</div>
                      <div className="text-gray-500">{service.maxDuration}m (max)</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex">
                      {getPriorityStars(service.priorityLevel)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <Badge variant={service.isActive ? "default" : "secondary"}>
                        {service.isActive ? 'Aktif' : 'Non-aktif'}
                      </Badge>
                      {service.requiresAppointment && (
                        <Badge variant="outline" className="text-xs">
                          Perlu Booking
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEditService(service)}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleDuplicateService(service)}>
                        <Copy className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleDeleteService(service.id)}>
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

      {/* Service Form Dialog */}
      <Dialog open={showServiceDialog} onOpenChange={setShowServiceDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingService ? 'Edit Layanan' : 'Tambah Layanan Baru'}
            </DialogTitle>
            <DialogDescription>
              {editingService 
                ? 'Update informasi layanan yang sudah ada'
                : 'Buat layanan baru untuk sistem antrian'
              }
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Kode Layanan *</Label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData(prev => ({...prev, code: e.target.value}))}
                  placeholder="Contoh: CS001"
                />
              </div>
              <div>
                <Label>Prefix Antrian *</Label>
                <Input
                  value={formData.queuePrefix}
                  onChange={(e) => setFormData(prev => ({...prev, queuePrefix: e.target.value}))}
                  placeholder="Contoh: A, B, C"
                  maxLength={1}
                />
              </div>
            </div>

            <div>
              <Label>Nama Layanan *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                placeholder="Contoh: Pembukaan Rekening"
              />
            </div>

            <div>
              <Label>Kategori *</Label>
              <Select value={formData.category} onValueChange={(value: any) => setFormData(prev => ({...prev, category: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="teller">Teller</SelectItem>
                  <SelectItem value="customer_service">Customer Service</SelectItem>
                  <SelectItem value="priority_banking">Priority Banking</SelectItem>
                  <SelectItem value="corporate_banking">Corporate Banking</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Deskripsi</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({...prev, description: e.target.value}))}
                placeholder="Deskripsi layanan..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>Estimasi Durasi (menit) *</Label>
                <Input
                  type="number"
                  value={formData.estimatedDuration}
                  onChange={(e) => setFormData(prev => ({...prev, estimatedDuration: Number(e.target.value)}))}
                  min="1"
                  max="120"
                />
              </div>
              <div>
                <Label>Maksimal Durasi (menit) *</Label>
                <Input
                  type="number"
                  value={formData.maxDuration}
                  onChange={(e) => setFormData(prev => ({...prev, maxDuration: Number(e.target.value)}))}
                  min="1"
                  max="180"
                />
              </div>
              <div>
                <Label>Level Prioritas</Label>
                <Select value={formData.priorityLevel.toString()} onValueChange={(value) => setFormData(prev => ({...prev, priorityLevel: Number(value)}))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 - Tertinggi</SelectItem>
                    <SelectItem value="2">2 - Tinggi</SelectItem>
                    <SelectItem value="3">3 - Normal</SelectItem>
                    <SelectItem value="4">4 - Rendah</SelectItem>
                    <SelectItem value="5">5 - Terendah</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Dokumen yang Diperlukan</Label>
              <div className="flex gap-2">
                <Input
                  value={documentInput}
                  onChange={(e) => setDocumentInput(e.target.value)}
                  placeholder="Contoh: KTP, NPWP"
                  onKeyPress={(e) => e.key === 'Enter' && addDocument()}
                />
                <Button type="button" onClick={addDocument}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {formData.requiredDocuments.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.requiredDocuments.map((doc, index) => (
                    <Badge key={index} variant="outline" className="cursor-pointer" onClick={() => removeDocument(index)}>
                      {doc} <XCircle className="h-3 w-3 ml-1" />
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.requiresAppointment}
                  onCheckedChange={(checked) => setFormData(prev => ({...prev, requiresAppointment: checked}))}
                />
                <Label>Memerlukan Booking Online</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData(prev => ({...prev, isActive: checked}))}
                />
                <Label>Layanan Aktif</Label>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleSaveService} className="flex-1">
                {editingService ? 'Update Layanan' : 'Buat Layanan'}
              </Button>
              <Button variant="outline" onClick={() => setShowServiceDialog(false)} className="flex-1">
                Batal
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus Layanan</DialogTitle>
            <DialogDescription>
              Yakin ingin menghapus layanan ini? Aksi ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Menghapus layanan akan mempengaruhi semua antrian yang sedang menggunakan layanan ini.
            </AlertDescription>
          </Alert>

          <div className="flex gap-3">
            <Button onClick={confirmDeleteService} variant="destructive" className="flex-1">
              Hapus
            </Button>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)} className="flex-1">
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Import Dialog */}
      <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Import Layanan</DialogTitle>
            <DialogDescription>
              Import data layanan dari file CSV. Download template untuk format yang benar.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div className="flex gap-3">
              <Button variant="outline" onClick={generateTemplate}>
                <Download className="mr-2 h-4 w-4" />
                Download Template
              </Button>
              <Button variant="outline" onClick={() => setShowTemplateDialog(true)}>
                <Eye className="mr-2 h-4 w-4" />
                Lihat Format
              </Button>
            </div>

            <div>
              <Label>CSV Data</Label>
              <Textarea
                value={csvData}
                onChange={(e) => setCsvData(e.target.value)}
                placeholder="Paste CSV data here or upload file..."
                rows={10}
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={handleImportServices} variant="outline">
                Preview Import
              </Button>
              {importPreview.length > 0 && (
                <Button onClick={confirmImport}>
                  Import {importPreview.length} Layanan
                </Button>
              )}
            </div>

            {importPreview.length > 0 && (
              <div>
                <h3 className="font-medium mb-3">Preview Import ({importPreview.length} layanan)</h3>
                <div className="border rounded-lg max-h-64 overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Code</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {importPreview.slice(0, 10).map((item, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-mono">{item.Code}</TableCell>
                          <TableCell>{item.Name}</TableCell>
                          <TableCell>{item.Category}</TableCell>
                          <TableCell>{item['Estimated Duration']}m</TableCell>
                          <TableCell>
                            <Badge variant={item.Active === 'true' ? 'default' : 'secondary'}>
                              {item.Active === 'true' ? 'Aktif' : 'Non-aktif'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {importPreview.length > 10 && (
                    <div className="p-3 text-sm text-gray-500 text-center border-t">
                      ... dan {importPreview.length - 10} layanan lainnya
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowImportDialog(false)} className="flex-1">
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Template Info Dialog */}
      <Dialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Format CSV Template</DialogTitle>
            <DialogDescription>
              Format yang diperlukan untuk import data layanan
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Required Columns:</h4>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>• <strong>Code</strong>: Kode unik layanan (contoh: CS001)</li>
                <li>• <strong>Name</strong>: Nama layanan</li>
                <li>• <strong>Category</strong>: teller, customer_service, priority_banking, corporate_banking</li>
                <li>• <strong>Queue Prefix</strong>: Prefix antrian (A, B, C, dll)</li>
                <li>• <strong>Estimated Duration</strong>: Durasi estimasi dalam menit</li>
                <li>• <strong>Max Duration</strong>: Durasi maksimal dalam menit</li>
                <li>• <strong>Priority Level</strong>: Level prioritas (1-5)</li>
                <li>• <strong>Description</strong>: Deskripsi layanan</li>
                <li>• <strong>Active</strong>: true atau false</li>
              </ul>
            </div>

            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Pastikan semua kolom wajib terisi dan format data sesuai dengan template.
              </AlertDescription>
            </Alert>
          </div>

          <Button onClick={() => setShowTemplateDialog(false)}>
            Mengerti
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
