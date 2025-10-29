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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter,
  UserCheck,
  UserX,
  Shield,
  CheckCircle,
  XCircle,
  Copy,
  Download,
  Upload,
  Settings,
  Phone,
  Mail,
  Calendar,
  Clock,
  BarChart3,
  Star,
  AlertTriangle,
  Eye,
  Lock,
  Unlock,
  RotateCw
} from "lucide-react";
import { useQueue } from "@/contexts/QueueContext";
import { toast } from "sonner";

interface StaffFormData {
  id?: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  role: 'staff' | 'supervisor' | 'manager' | 'admin';
  branchId: string;
  branchName: string;
  position: string;
  department: 'teller' | 'customer_service' | 'priority_banking' | 'corporate_banking' | 'operations' | 'security';
  permissions: string[];
  isActive: boolean;
  canManageQueue: boolean;
  canManageCounters: boolean;
  canViewReports: boolean;
  canManageStaff: boolean;
  joinDate: string;
  lastLogin?: Date;
  performanceRating: number;
  totalCustomersServed: number;
  averageServiceTime: number;
  shiftSchedule: {
    monday: { start: string; end: string; };
    tuesday: { start: string; end: string; };
    wednesday: { start: string; end: string; };
    thursday: { start: string; end: string; };
    friday: { start: string; end: string; };
    saturday: { start: string; end: string; };
    sunday: { start: string; end: string; };
  };
}

export default function AdminStaff() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBranch, setFilterBranch] = useState("all");
  const [filterRole, setFilterRole] = useState("all");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [showStaffDialog, setShowStaffDialog] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffFormData | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [staffToDelete, setStaffToDelete] = useState<string>("");
  const [showPermissionsDialog, setShowPermissionsDialog] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffFormData | null>(null);
  const [selectedStaffIds, setSelectedStaffIds] = useState<string[]>([]);
  const [showPerformanceDialog, setShowPerformanceDialog] = useState(false);
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [showBulkEditDialog, setShowBulkEditDialog] = useState(false);
  const [bulkEditData, setBulkEditData] = useState({ role: '', department: '', isActive: true });
  const [formData, setFormData] = useState<StaffFormData>({
    employeeId: '',
    name: '',
    email: '',
    phone: '',
    role: 'staff',
    branchId: '',
    branchName: '',
    position: '',
    department: 'teller',
    permissions: [],
    isActive: true,
    canManageQueue: false,
    canManageCounters: false,
    canViewReports: false,
    canManageStaff: false,
    joinDate: new Date().toISOString().split('T')[0],
    performanceRating: 3,
    totalCustomersServed: 0,
    averageServiceTime: 0,
    shiftSchedule: {
      monday: { start: '08:00', end: '17:00' },
      tuesday: { start: '08:00', end: '17:00' },
      wednesday: { start: '08:00', end: '17:00' },
      thursday: { start: '08:00', end: '17:00' },
      friday: { start: '08:00', end: '17:00' },
      saturday: { start: '08:00', end: '12:00' },
      sunday: { start: '', end: '' }
    }
  });

  const { branches } = useQueue();

  // Mock staff data
  const mockStaff: StaffFormData[] = [
    {
      id: '1',
      employeeId: 'EMP001',
      name: 'Jane Smith',
      email: 'jane.smith@bank.co.id',
      phone: '08123456790',
      role: 'staff',
      branchId: 'branch-001',
      branchName: 'BANK KCU Sudirman',
      position: 'Teller',
      department: 'teller',
      permissions: ['queue_management', 'counter_control'],
      isActive: true,
      canManageQueue: true,
      canManageCounters: true,
      canViewReports: false,
      canManageStaff: false,
      joinDate: '2023-01-15',
      lastLogin: new Date(),
      performanceRating: 4,
      totalCustomersServed: 1250,
      averageServiceTime: 8,
      shiftSchedule: {
        monday: { start: '08:00', end: '17:00' },
        tuesday: { start: '08:00', end: '17:00' },
        wednesday: { start: '08:00', end: '17:00' },
        thursday: { start: '08:00', end: '17:00' },
        friday: { start: '08:00', end: '17:00' },
        saturday: { start: '08:00', end: '12:00' },
        sunday: { start: '', end: '' }
      }
    },
    {
      id: '2',
      employeeId: 'EMP002',
      name: 'John Doe',
      email: 'john.doe@bank.co.id',
      phone: '08123456791',
      role: 'supervisor',
      branchId: 'branch-001',
      branchName: 'BANK KCU Sudirman',
      position: 'Customer Service Supervisor',
      department: 'customer_service',
      permissions: ['queue_management', 'counter_control', 'reports', 'staff_management'],
      isActive: true,
      canManageQueue: true,
      canManageCounters: true,
      canViewReports: true,
      canManageStaff: true,
      joinDate: '2022-06-01',
      lastLogin: new Date(),
      performanceRating: 5,
      totalCustomersServed: 2100,
      averageServiceTime: 12,
      shiftSchedule: {
        monday: { start: '08:00', end: '17:00' },
        tuesday: { start: '08:00', end: '17:00' },
        wednesday: { start: '08:00', end: '17:00' },
        thursday: { start: '08:00', end: '17:00' },
        friday: { start: '08:00', end: '17:00' },
        saturday: { start: '', end: '' },
        sunday: { start: '', end: '' }
      }
    }
  ];

  // Filter staff
  const filteredStaff = mockStaff.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          staff.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          staff.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBranch = filterBranch === 'all' || staff.branchId === filterBranch;
    const matchesRole = filterRole === 'all' || staff.role === filterRole;
    const matchesDepartment = filterDepartment === 'all' || staff.department === filterDepartment;
    return matchesSearch && matchesBranch && matchesRole && matchesDepartment;
  });

  const handleCreateStaff = () => {
    setEditingStaff(null);
    setFormData({
      employeeId: '',
      name: '',
      email: '',
      phone: '',
      role: 'staff',
      branchId: '',
      branchName: '',
      position: '',
      department: 'teller',
      permissions: [],
      isActive: true,
      canManageQueue: false,
      canManageCounters: false,
      canViewReports: false,
      canManageStaff: false,
      joinDate: new Date().toISOString().split('T')[0],
      performanceRating: 3,
      totalCustomersServed: 0,
      averageServiceTime: 0,
      shiftSchedule: {
        monday: { start: '08:00', end: '17:00' },
        tuesday: { start: '08:00', end: '17:00' },
        wednesday: { start: '08:00', end: '17:00' },
        thursday: { start: '08:00', end: '17:00' },
        friday: { start: '08:00', end: '17:00' },
        saturday: { start: '08:00', end: '12:00' },
        sunday: { start: '', end: '' }
      }
    });
    setShowStaffDialog(true);
  };

  const handleEditStaff = (staff: StaffFormData) => {
    setEditingStaff(staff);
    setFormData(staff);
    setShowStaffDialog(true);
  };

  const handleDeleteStaff = (staffId: string) => {
    setStaffToDelete(staffId);
    setShowDeleteDialog(true);
  };

  const handleSaveStaff = () => {
    // Validation
    if (!formData.employeeId || !formData.name || !formData.email || !formData.phone) {
      toast.error("Mohon lengkapi semua field yang wajib");
      return;
    }

    // Update permissions based on role
    let permissions = [];
    if (formData.canManageQueue) permissions.push('queue_management');
    if (formData.canManageCounters) permissions.push('counter_control');
    if (formData.canViewReports) permissions.push('reports');
    if (formData.canManageStaff) permissions.push('staff_management');

    setFormData(prev => ({...prev, permissions}));

    // Set branch name from selected branch
    const selectedBranch = branches.find(b => b.id === formData.branchId);
    if (selectedBranch) {
      setFormData(prev => ({...prev, branchName: selectedBranch.name}));
    }

    // Simulate save
    if (editingStaff) {
      toast.success(`Staff ${formData.name} berhasil diupdate`);
    } else {
      toast.success(`Staff ${formData.name} berhasil dibuat`);
    }
    
    setShowStaffDialog(false);
    setEditingStaff(null);
  };

  const confirmDeleteStaff = () => {
    const staff = mockStaff.find(s => s.id === staffToDelete);
    toast.success(`Staff ${staff?.name} berhasil dihapus`);
    setShowDeleteDialog(false);
    setStaffToDelete("");
  };

  const handleResetPassword = (staffId: string) => {
    const staff = mockStaff.find(s => s.id === staffId);
    toast.success(`Password untuk ${staff?.name} berhasil direset`);
  };

  const handleToggleActiveStatus = (staffId: string) => {
    const staff = mockStaff.find(s => s.id === staffId);
    toast.success(`Status ${staff?.name} berhasil diubah`);
  };

  const handleSelectStaff = (staffId: string) => {
    setSelectedStaffIds(prev =>
      prev.includes(staffId)
        ? prev.filter(id => id !== staffId)
        : [...prev, staffId]
    );
  };

  const handleSelectAll = () => {
    if (selectedStaffIds.length === filteredStaff.length) {
      setSelectedStaffIds([]);
    } else {
      setSelectedStaffIds(filteredStaff.map(s => s.id!));
    }
  };

  const handleBulkAction = (action: string) => {
    switch (action) {
      case 'activate':
        toast.success(`${selectedStaffIds.length} staff berhasil diaktifkan`);
        break;
      case 'deactivate':
        toast.success(`${selectedStaffIds.length} staff berhasil dinonaktifkan`);
        break;
      case 'delete':
        toast.success(`${selectedStaffIds.length} staff berhasil dihapus`);
        break;
      case 'edit':
        setShowBulkEditDialog(true);
        return;
    }
    setSelectedStaffIds([]);
  };

  const handleBulkEdit = () => {
    toast.success(`${selectedStaffIds.length} staff berhasil diupdate`);
    setShowBulkEditDialog(false);
    setSelectedStaffIds([]);
  };

  const handleViewPerformance = (staff: StaffFormData) => {
    setSelectedStaff(staff);
    setShowPerformanceDialog(true);
  };

  const handleViewSchedule = (staff: StaffFormData) => {
    setSelectedStaff(staff);
    setShowScheduleDialog(true);
  };

  const exportStaffData = () => {
    const csvContent = [
      ['Employee ID', 'Name', 'Email', 'Phone', 'Role', 'Department', 'Branch', 'Status', 'Join Date', 'Performance Rating'].join(','),
      ...filteredStaff.map(staff => [
        staff.employeeId,
        staff.name,
        staff.email,
        staff.phone,
        staff.role,
        staff.department,
        staff.branchName,
        staff.isActive ? 'Active' : 'Inactive',
        staff.joinDate,
        staff.performanceRating
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `staff_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Data staff berhasil diekspor');
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800';
      case 'manager': return 'bg-purple-100 text-purple-800';
      case 'supervisor': return 'bg-blue-100 text-blue-800';
      case 'staff': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDepartmentColor = (department: string) => {
    switch (department) {
      case 'teller': return 'bg-blue-100 text-blue-800';
      case 'customer_service': return 'bg-green-100 text-green-800';
      case 'priority_banking': return 'bg-purple-100 text-purple-800';
      case 'corporate_banking': return 'bg-orange-100 text-orange-800';
      case 'operations': return 'bg-gray-100 text-gray-800';
      case 'security': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPerformanceStars = (rating: number) => {
    return Array.from({length: 5}, (_, i) => (
      <Star key={i} className={`h-3 w-3 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
    ));
  };

  const staffStats = {
    total: mockStaff.length,
    active: mockStaff.filter(s => s.isActive).length,
    byRole: {
      admin: mockStaff.filter(s => s.role === 'admin').length,
      manager: mockStaff.filter(s => s.role === 'manager').length,
      supervisor: mockStaff.filter(s => s.role === 'supervisor').length,
      staff: mockStaff.filter(s => s.role === 'staff').length,
    },
    avgPerformance: Math.round(mockStaff.reduce((acc, s) => acc + s.performanceRating, 0) / mockStaff.length * 10) / 10
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen Staff</h1>
          <p className="text-gray-600">Kelola akun staff dan hak akses</p>
        </div>
        
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" onClick={exportStaffData}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={handleCreateStaff} className="bg-red-600 hover:bg-red-700">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Staff
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Staff</p>
                <p className="text-2xl font-bold">{staffStats.total}</p>
              </div>
              <Users className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Staff Aktif</p>
                <p className="text-2xl font-bold text-green-600">{staffStats.active}</p>
              </div>
              <UserCheck className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Supervisor</p>
                <p className="text-2xl font-bold text-blue-600">{staffStats.byRole.supervisor}</p>
              </div>
              <Shield className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Admin</p>
                <p className="text-2xl font-bold text-red-600">{staffStats.byRole.admin}</p>
              </div>
              <Settings className="h-6 w-6 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Performance</p>
                <p className="text-2xl font-bold text-yellow-600">{staffStats.avgPerformance}/5</p>
              </div>
              <BarChart3 className="h-6 w-6 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bulk Actions */}
      {selectedStaffIds.length > 0 && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <p className="text-sm font-medium text-blue-900">
                  {selectedStaffIds.length} staff dipilih
                </p>
                <Button size="sm" variant="outline" onClick={() => setSelectedStaffIds([])}>
                  Clear Selection
                </Button>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => handleBulkAction('edit')}>
                  <Edit className="mr-2 h-4 w-4" />
                  Bulk Edit
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkAction('activate')}>
                  <UserCheck className="mr-2 h-4 w-4" />
                  Aktifkan
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkAction('deactivate')}>
                  <UserX className="mr-2 h-4 w-4" />
                  Nonaktifkan
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleBulkAction('delete')}>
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
                placeholder="Cari staff berdasarkan nama, ID, atau email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterBranch} onValueChange={setFilterBranch}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Pilih Cabang" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Cabang</SelectItem>
                {branches.map(branch => (
                  <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterRole} onValueChange={setFilterRole}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Pilih Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Role</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
                <SelectItem value="supervisor">Supervisor</SelectItem>
                <SelectItem value="staff">Staff</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterDepartment} onValueChange={setFilterDepartment}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Pilih Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Department</SelectItem>
                <SelectItem value="teller">Teller</SelectItem>
                <SelectItem value="customer_service">Customer Service</SelectItem>
                <SelectItem value="priority_banking">Priority Banking</SelectItem>
                <SelectItem value="corporate_banking">Corporate Banking</SelectItem>
                <SelectItem value="operations">Operations</SelectItem>
                <SelectItem value="security">Security</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Staff Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Staff</CardTitle>
          <CardDescription>
            Total {filteredStaff.length} staff ditemukan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <input
                    type="checkbox"
                    checked={selectedStaffIds.length === filteredStaff.length && filteredStaff.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300"
                  />
                </TableHead>
                <TableHead>Staff</TableHead>
                <TableHead>Role & Department</TableHead>
                <TableHead>Cabang</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((staff) => (
                <TableRow key={staff.id} className={selectedStaffIds.includes(staff.id!) ? 'bg-blue-50' : ''}>
                  <TableCell>
                    <input
                      type="checkbox"
                      checked={selectedStaffIds.includes(staff.id!)}
                      onChange={() => handleSelectStaff(staff.id!)}
                      className="rounded border-gray-300"
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          {staff.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{staff.name}</div>
                        <div className="text-sm text-gray-500">{staff.employeeId}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {staff.email}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {staff.phone}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge className={getRoleColor(staff.role)}>
                        {staff.role.toUpperCase()}
                      </Badge>
                      <Badge className={getDepartmentColor(staff.department)}>
                        {staff.department.replace('_', ' ')}
                      </Badge>
                      <div className="text-sm text-gray-600">{staff.position}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{staff.branchName}</div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex">
                        {getPerformanceStars(staff.performanceRating)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {staff.totalCustomersServed} customers
                      </div>
                      <div className="text-xs text-gray-500">
                        Avg: {staff.averageServiceTime}m
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {staff.lastLogin ? staff.lastLogin.toLocaleDateString() : 'Never'}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant={staff.isActive ? "default" : "secondary"}>
                        {staff.isActive ? 'Aktif' : 'Non-aktif'}
                      </Badge>
                      <div className="text-xs text-gray-500">
                        Joined: {new Date(staff.joinDate).toLocaleDateString()}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEditStaff(staff)}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => {
                        setSelectedStaff(staff);
                        setShowPermissionsDialog(true);
                      }}>
                        <Shield className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleViewPerformance(staff)}>
                        <BarChart3 className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleViewSchedule(staff)}>
                        <Calendar className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleResetPassword(staff.id!)}>
                        <RotateCw className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleToggleActiveStatus(staff.id!)}>
                        {staff.isActive ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleDeleteStaff(staff.id!)}>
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

      {/* Staff Form Dialog */}
      <Dialog open={showStaffDialog} onOpenChange={setShowStaffDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingStaff ? 'Edit Staff' : 'Tambah Staff Baru'}
            </DialogTitle>
            <DialogDescription>
              {editingStaff 
                ? 'Update informasi staff yang sudah ada'
                : 'Buat akun staff baru untuk sistem antrian'
              }
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="basic" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">Info Dasar</TabsTrigger>
              <TabsTrigger value="role">Role & Permissions</TabsTrigger>
              <TabsTrigger value="schedule">Jadwal Kerja</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Employee ID *</Label>
                  <Input
                    value={formData.employeeId}
                    onChange={(e) => setFormData(prev => ({...prev, employeeId: e.target.value}))}
                    placeholder="Contoh: EMP001"
                  />
                </div>
                <div>
                  <Label>Nama Lengkap *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                    placeholder="Nama lengkap staff"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Email *</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                    placeholder="email@bank.co.id"
                  />
                </div>
                <div>
                  <Label>Nomor Telepon *</Label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                    placeholder="08123456789"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Cabang *</Label>
                  <Select value={formData.branchId} onValueChange={(value) => setFormData(prev => ({...prev, branchId: value}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih cabang" />
                    </SelectTrigger>
                    <SelectContent>
                      {branches.map(branch => (
                        <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Posisi</Label>
                  <Input
                    value={formData.position}
                    onChange={(e) => setFormData(prev => ({...prev, position: e.target.value}))}
                    placeholder="Contoh: Teller, Customer Service"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Department *</Label>
                  <Select value={formData.department} onValueChange={(value: any) => setFormData(prev => ({...prev, department: value}))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="teller">Teller</SelectItem>
                      <SelectItem value="customer_service">Customer Service</SelectItem>
                      <SelectItem value="priority_banking">Priority Banking</SelectItem>
                      <SelectItem value="corporate_banking">Corporate Banking</SelectItem>
                      <SelectItem value="operations">Operations</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Tanggal Bergabung</Label>
                  <Input
                    type="date"
                    value={formData.joinDate}
                    onChange={(e) => setFormData(prev => ({...prev, joinDate: e.target.value}))}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="role" className="space-y-4">
              <div>
                <Label>Role *</Label>
                <Select value={formData.role} onValueChange={(value: any) => setFormData(prev => ({...prev, role: value}))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="staff">Staff</SelectItem>
                    <SelectItem value="supervisor">Supervisor</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <Label className="text-lg">Permissions</Label>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={formData.canManageQueue}
                      onCheckedChange={(checked) => setFormData(prev => ({...prev, canManageQueue: checked}))}
                    />
                    <div>
                      <Label>Queue Management</Label>
                      <p className="text-sm text-gray-500">Mengelola antrian nasabah</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={formData.canManageCounters}
                      onCheckedChange={(checked) => setFormData(prev => ({...prev, canManageCounters: checked}))}
                    />
                    <div>
                      <Label>Counter Control</Label>
                      <p className="text-sm text-gray-500">Mengontrol status counter</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={formData.canViewReports}
                      onCheckedChange={(checked) => setFormData(prev => ({...prev, canViewReports: checked}))}
                    />
                    <div>
                      <Label>View Reports</Label>
                      <p className="text-sm text-gray-500">Melihat laporan dan analytics</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={formData.canManageStaff}
                      onCheckedChange={(checked) => setFormData(prev => ({...prev, canManageStaff: checked}))}
                    />
                    <div>
                      <Label>Staff Management</Label>
                      <p className="text-sm text-gray-500">Mengelola staff lain</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData(prev => ({...prev, isActive: checked}))}
                />
                <Label>Akun Aktif</Label>
              </div>
            </TabsContent>

            <TabsContent value="schedule" className="space-y-4">
              <Label className="text-lg">Jadwal Kerja Mingguan</Label>
              
              {Object.entries(formData.shiftSchedule).map(([day, schedule]) => (
                <div key={day} className="grid grid-cols-4 gap-4 items-center">
                  <Label className="capitalize">{day}</Label>
                  <Input
                    type="time"
                    value={schedule.start}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      shiftSchedule: {
                        ...prev.shiftSchedule,
                        [day]: { ...prev.shiftSchedule[day as keyof typeof prev.shiftSchedule], start: e.target.value }
                      }
                    }))}
                  />
                  <Input
                    type="time"
                    value={schedule.end}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      shiftSchedule: {
                        ...prev.shiftSchedule,
                        [day]: { ...prev.shiftSchedule[day as keyof typeof prev.shiftSchedule], end: e.target.value }
                      }
                    }))}
                  />
                  <div className="text-sm text-gray-500">
                    {schedule.start && schedule.end ? `${schedule.start} - ${schedule.end}` : 'Off'}
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <div>
                <Label>Performance Rating (1-5)</Label>
                <Select value={formData.performanceRating.toString()} onValueChange={(value) => setFormData(prev => ({...prev, performanceRating: Number(value)}))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 - Poor</SelectItem>
                    <SelectItem value="2">2 - Below Average</SelectItem>
                    <SelectItem value="3">3 - Average</SelectItem>
                    <SelectItem value="4">4 - Good</SelectItem>
                    <SelectItem value="5">5 - Excellent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Total Customers Served</Label>
                  <Input
                    type="number"
                    value={formData.totalCustomersServed}
                    onChange={(e) => setFormData(prev => ({...prev, totalCustomersServed: Number(e.target.value)}))}
                    min="0"
                  />
                </div>
                <div>
                  <Label>Average Service Time (minutes)</Label>
                  <Input
                    type="number"
                    value={formData.averageServiceTime}
                    onChange={(e) => setFormData(prev => ({...prev, averageServiceTime: Number(e.target.value)}))}
                    min="0"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex gap-3">
            <Button onClick={handleSaveStaff} className="flex-1">
              {editingStaff ? 'Update Staff' : 'Buat Staff'}
            </Button>
            <Button variant="outline" onClick={() => setShowStaffDialog(false)} className="flex-1">
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus Staff</DialogTitle>
            <DialogDescription>
              Yakin ingin menghapus staff ini? Aksi ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Menghapus staff akan mempengaruhi semua data antrian dan shift yang terkait.
            </AlertDescription>
          </Alert>

          <div className="flex gap-3">
            <Button onClick={confirmDeleteStaff} variant="destructive" className="flex-1">
              Hapus
            </Button>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)} className="flex-1">
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Permissions Dialog */}
      <Dialog open={showPermissionsDialog} onOpenChange={setShowPermissionsDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Permissions - {selectedStaff?.name}</DialogTitle>
            <DialogDescription>
              Current permissions for this staff member
            </DialogDescription>
          </DialogHeader>
          
          {selectedStaff && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Current Role</Label>
                  <Badge className={getRoleColor(selectedStaff.role)}>
                    {selectedStaff.role.toUpperCase()}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Badge className={getDepartmentColor(selectedStaff.department)}>
                    {selectedStaff.department.replace('_', ' ')}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Permissions</Label>
                <div className="space-y-2">
                  {[
                    { key: 'canManageQueue', label: 'Queue Management' },
                    { key: 'canManageCounters', label: 'Counter Control' },
                    { key: 'canViewReports', label: 'View Reports' },
                    { key: 'canManageStaff', label: 'Staff Management' }
                  ].map(perm => (
                    <div key={perm.key} className="flex items-center justify-between">
                      <span className="text-sm">{perm.label}</span>
                      {selectedStaff[perm.key as keyof StaffFormData] ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <Button onClick={() => setShowPermissionsDialog(false)}>
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Performance Analytics Dialog */}
      <Dialog open={showPerformanceDialog} onOpenChange={setShowPerformanceDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Performance Analytics - {selectedStaff?.name}</DialogTitle>
            <DialogDescription>
              Detailed performance metrics and analytics for this staff member
            </DialogDescription>
          </DialogHeader>

          {selectedStaff && (
            <div className="space-y-6">
              {/* Performance Summary */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Overall Rating</p>
                      <p className="text-2xl font-bold text-blue-600">{selectedStaff.performanceRating}/5</p>
                      <div className="flex justify-center mt-1">
                        {Array.from({length: 5}, (_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < selectedStaff.performanceRating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Customers Served</p>
                      <p className="text-2xl font-bold text-green-600">{selectedStaff.totalCustomersServed}</p>
                      <p className="text-xs text-green-600">This month</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Avg Service Time</p>
                      <p className="text-2xl font-bold text-orange-600">{selectedStaff.averageServiceTime}m</p>
                      <p className="text-xs text-red-600">Target: 8m</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Efficiency</p>
                      <p className="text-2xl font-bold text-purple-600">92%</p>
                      <p className="text-xs text-green-600">Above average</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Performance Trends */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance Trends (Last 30 days)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Performance metrics chart placeholder */}
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      {Array.from({length: 30}, (_, i) => {
                        const performance = 60 + Math.random() * 40;
                        return (
                          <div key={i} className="text-center">
                            <div
                              className="bg-blue-500 rounded-t mb-1"
                              style={{ height: `${performance}px` }}
                            ></div>
                            <span className="text-xs text-gray-600">{i + 1}</span>
                          </div>
                        );
                      })}
                    </div>
                    <p className="text-sm text-gray-600 text-center">
                      Daily performance score based on speed, accuracy, and customer satisfaction
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Skills Assessment */}
              <Card>
                <CardHeader>
                  <CardTitle>Skills Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { skill: 'Customer Service', level: 90 },
                      { skill: 'Technical Knowledge', level: 85 },
                      { skill: 'Problem Solving', level: 88 },
                      { skill: 'Communication', level: 92 },
                      { skill: 'Efficiency', level: 87 },
                      { skill: 'Teamwork', level: 90 }
                    ].map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">{item.skill}</span>
                          <span className="text-sm text-gray-600">{item.level}%</span>
                        </div>
                        <Progress value={item.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Feedback */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Customer Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { date: '2024-01-15', rating: 5, comment: 'Sangat membantu dan ramah dalam pelayanan' },
                      { date: '2024-01-14', rating: 4, comment: 'Pelayanan cepat dan profesional' },
                      { date: '2024-01-13', rating: 5, comment: 'Staff yang sangat berpengalaman' }
                    ].map((feedback, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex">
                            {Array.from({length: 5}, (_, i) => (
                              <Star key={i} className={`h-3 w-3 ${i < feedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">{feedback.date}</span>
                        </div>
                        <p className="text-sm text-gray-700">{feedback.comment}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <Button onClick={() => setShowPerformanceDialog(false)}>
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Schedule Management Dialog */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Schedule Management - {selectedStaff?.name}</DialogTitle>
            <DialogDescription>
              View and manage weekly schedule and attendance
            </DialogDescription>
          </DialogHeader>

          {selectedStaff && (
            <div className="space-y-6">
              {/* Current Week Schedule */}
              <Card>
                <CardHeader>
                  <CardTitle>Current Week Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(selectedStaff.shiftSchedule).map(([day, schedule]) => (
                      <div key={day} className="grid grid-cols-4 gap-4 items-center p-3 border rounded-lg">
                        <span className="font-medium capitalize">{day}</span>
                        <span className="text-sm text-gray-600">
                          {schedule.start && schedule.end ? `${schedule.start} - ${schedule.end}` : 'Off'}
                        </span>
                        <div className="flex gap-2">
                          {schedule.start && schedule.end && (
                            <>
                              <Badge variant="outline" className="text-xs">
                                {(() => {
                                  const start = new Date(`2000-01-01T${schedule.start}`);
                                  const end = new Date(`2000-01-01T${schedule.end}`);
                                  const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
                                  return `${hours}h`;
                                })()}
                              </Badge>
                              <Badge variant="outline" className="text-xs bg-green-50 text-green-700">
                                Present
                              </Badge>
                            </>
                          )}
                        </div>
                        <div className="text-right">
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Attendance Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">This Month</p>
                      <p className="text-2xl font-bold text-green-600">22/24</p>
                      <p className="text-xs text-gray-500">Days present</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Late Arrivals</p>
                      <p className="text-2xl font-bold text-orange-600">2</p>
                      <p className="text-xs text-gray-500">This month</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Overtime Hours</p>
                      <p className="text-2xl font-bold text-blue-600">12h</p>
                      <p className="text-xs text-gray-500">This month</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <Button variant="outline">
              Generate Report
            </Button>
            <Button variant="outline" onClick={() => setShowScheduleDialog(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Bulk Edit Dialog */}
      <Dialog open={showBulkEditDialog} onOpenChange={setShowBulkEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Bulk Edit Staff</DialogTitle>
            <DialogDescription>
              Update multiple staff records at once. Only filled fields will be updated.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label>Role</Label>
              <Select value={bulkEditData.role} onValueChange={(value) => setBulkEditData(prev => ({...prev, role: value}))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">No change</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                  <SelectItem value="supervisor">Supervisor</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Department</Label>
              <Select value={bulkEditData.department} onValueChange={(value) => setBulkEditData(prev => ({...prev, department: value}))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select department (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">No change</SelectItem>
                  <SelectItem value="teller">Teller</SelectItem>
                  <SelectItem value="customer_service">Customer Service</SelectItem>
                  <SelectItem value="priority_banking">Priority Banking</SelectItem>
                  <SelectItem value="corporate_banking">Corporate Banking</SelectItem>
                  <SelectItem value="operations">Operations</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                checked={bulkEditData.isActive}
                onCheckedChange={(checked) => setBulkEditData(prev => ({...prev, isActive: checked}))}
              />
              <Label>Active Status</Label>
            </div>

            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                This will update {selectedStaffIds.length} staff records. Only non-empty fields will be changed.
              </AlertDescription>
            </Alert>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleBulkEdit} className="flex-1">
              Update {selectedStaffIds.length} Staff
            </Button>
            <Button variant="outline" onClick={() => setShowBulkEditDialog(false)} className="flex-1">
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
