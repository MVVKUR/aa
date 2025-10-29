import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { User, Edit3, Shield, Bell, Clock, Download, Database, Users, Settings, Phone, Mail, MapPin, Briefcase, Star, CheckCircle, AlertCircle, FileText, Key, Activity, Monitor, Lock, Eye, Calendar, BarChart3, Zap, UserCheck, Globe } from 'lucide-react';

export default function AdminProfile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  
  // Profile data state
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || 'admin@bank.co.id',
    employeeId: user?.employeeId || '',
    branch: user?.branch || '',
    position: 'System Administrator',
    department: 'IT Operations',
    adminLevel: 'Super Admin',
    clearanceLevel: 'Level 5',
    manager: 'IT Director',
    hireDate: '2020-01-15',
    lastLogin: '2024-01-15 14:30',
    sessionTimeout: 30,
    emergencyContact: '08123456789',
    emergencyContactName: 'Jane Doe',
    relationship: 'Spouse'
  });

  // System access data
  const systemAccess = {
    permissions: [
      { module: 'User Management', level: 'Full Access', active: true },
      { module: 'Branch Management', level: 'Full Access', active: true },
      { module: 'Service Configuration', level: 'Full Access', active: true },
      { module: 'Queue Management', level: 'Full Access', active: true },
      { module: 'Reports & Analytics', level: 'Full Access', active: true },
      { module: 'System Settings', level: 'Full Access', active: true },
      { module: 'Audit Logs', level: 'Read Only', active: true },
      { module: 'Database Access', level: 'Limited', active: true }
    ],
    activeTokens: [
      { id: 'AT001', device: 'Web Browser - Chrome', location: 'Jakarta HQ', created: '2024-01-15 08:00', expires: '2024-01-15 18:00', status: 'active' },
      { id: 'AT002', device: 'Mobile App - iOS', location: 'Jakarta HQ', created: '2024-01-15 07:30', expires: '2024-01-15 19:30', status: 'active' }
    ],
    recentActions: [
      { action: 'User Account Created', target: 'staff@bank.co.id', timestamp: '2024-01-15 14:25', result: 'success' },
      { action: 'Branch Settings Updated', target: 'Jakarta Sudirman', timestamp: '2024-01-15 13:45', result: 'success' },
      { action: 'Service Configuration Modified', target: 'Account Opening', timestamp: '2024-01-15 12:30', result: 'success' },
      { action: 'User Permission Changed', target: 'jane.smith@bank.co.id', timestamp: '2024-01-15 11:15', result: 'success' },
      { action: 'System Backup Initiated', target: 'Full Database', timestamp: '2024-01-15 02:00', result: 'success' }
    ]
  };

  // Audit logs data
  const auditLogs = [
    {
      id: 'AL001',
      timestamp: '2024-01-15 14:30:25',
      user: 'admin@bank.co.id',
      action: 'LOGIN_SUCCESS',
      resource: 'System',
      details: 'Admin login from 192.168.1.100',
      severity: 'info'
    },
    {
      id: 'AL002',
      timestamp: '2024-01-15 14:25:10',
      user: 'admin@bank.co.id',
      action: 'USER_CREATE',
      resource: 'User: staff@bank.co.id',
      details: 'New staff user account created',
      severity: 'info'
    },
    {
      id: 'AL003',
      timestamp: '2024-01-15 13:45:33',
      user: 'admin@bank.co.id',
      action: 'CONFIG_UPDATE',
      resource: 'Branch: Jakarta Sudirman',
      details: 'Operating hours updated',
      severity: 'warning'
    },
    {
      id: 'AL004',
      timestamp: '2024-01-15 12:30:15',
      user: 'admin@bank.co.id',
      action: 'SERVICE_MODIFY',
      resource: 'Service: Account Opening',
      details: 'Service duration changed from 15 to 20 minutes',
      severity: 'info'
    },
    {
      id: 'AL005',
      timestamp: '2024-01-15 11:15:42',
      user: 'admin@bank.co.id',
      action: 'PERMISSION_CHANGE',
      resource: 'User: jane.smith@bank.co.id',
      details: 'User role changed from Staff to Senior Staff',
      severity: 'warning'
    }
  ];

  // System monitoring data
  const systemMetrics = {
    serverHealth: {
      cpu: 45,
      memory: 68,
      disk: 72,
      network: 23
    },
    activeUsers: {
      total: 156,
      customers: 128,
      staff: 24,
      admins: 4
    },
    queueStats: {
      totalQueues: 45,
      activeQueues: 23,
      avgWaitTime: '8.5 minutes',
      peakHours: '10:00 - 12:00'
    },
    systemAlerts: [
      { id: 'SA001', type: 'warning', message: 'High memory usage on Server-02', timestamp: '2024-01-15 14:20' },
      { id: 'SA002', type: 'info', message: 'Daily backup completed successfully', timestamp: '2024-01-15 02:00' },
      { id: 'SA003', type: 'error', message: 'Failed login attempts exceeded threshold', timestamp: '2024-01-15 13:45' }
    ]
  };

  // Preferences state
  const [preferences, setPreferences] = useState({
    notifications: {
      systemAlerts: true,
      userActivity: true,
      securityEvents: true,
      maintenanceWindows: true
    },
    security: {
      twoFactorAuth: true,
      sessionTimeout: 30,
      ipWhitelist: true,
      auditTrail: true
    },
    dashboard: {
      defaultView: 'overview',
      refreshInterval: 30,
      showMetrics: true,
      autoLogout: 60
    }
  });

  // Branding and theme state
  const [brandingSettings, setBrandingSettings] = useState({
    organization: {
      name: 'BANK Digital Services',
      shortName: 'BANK',
      tagline: 'Melayani Dengan Setulus Hati',
      description: 'Bank terkemuka di Indonesia yang mengutamakan kepercayaan dan pelayanan terbaik',
      website: 'https://www.bank.co.id',
      supportEmail: 'support@bank.co.id',
      supportPhone: '1500123'
    },
    logos: {
      primary: '/logos/bank-logo-primary.png',
      secondary: '/logos/bank-logo-secondary.png',
      favicon: '/logos/bank-favicon.ico',
      watermark: '/logos/bank-watermark.png',
      loginBackground: '/images/bank-login-bg.jpg'
    },
    theme: {
      mode: 'light',
      primaryColor: '#E31E24',
      secondaryColor: '#1E40AF',
      accentColor: '#059669',
      warningColor: '#F59E0B',
      errorColor: '#DC2626',
      successColor: '#10B981',
      backgroundColor: '#FFFFFF',
      surfaceColor: '#F8FAFC',
      textColor: '#1F2937',
      borderColor: '#E5E7EB'
    },
    typography: {
      primaryFont: 'Inter',
      secondaryFont: 'Roboto',
      fontSize: 'medium',
      fontWeight: 'normal'
    },
    layout: {
      borderRadius: 'medium',
      spacing: 'comfortable',
      density: 'standard',
      sidebarWidth: 'standard'
    },
    features: {
      darkMode: true,
      customThemes: true,
      multiLanguage: true,
      rightToLeft: false,
      animations: true,
      compactView: false
    }
  });

  const handleSaveProfile = () => {
    toast.success('Admin profile updated successfully');
    setIsEditing(false);
  };

  const handleSaveBranding = () => {
    toast.success('Branding settings saved successfully');
  };

  const handleLogoUpload = (logoType: string, file: File) => {
    // Mock file upload - in real implementation, this would upload to server
    const mockUrl = `/logos/uploaded-${logoType}-${Date.now()}.${file.name.split('.').pop()}`;
    setBrandingSettings(prev => ({
      ...prev,
      logos: {
        ...prev.logos,
        [logoType]: mockUrl
      }
    }));
    toast.success(`${logoType} logo uploaded successfully`);
  };

  const handleColorChange = (colorType: string, color: string) => {
    setBrandingSettings(prev => ({
      ...prev,
      theme: {
        ...prev.theme,
        [colorType]: color
      }
    }));
  };

  const handleResetTheme = () => {
    setBrandingSettings(prev => ({
      ...prev,
      theme: {
        mode: 'light',
        primaryColor: '#E31E24',
        secondaryColor: '#1E40AF',
        accentColor: '#059669',
        warningColor: '#F59E0B',
        errorColor: '#DC2626',
        successColor: '#10B981',
        backgroundColor: '#FFFFFF',
        surfaceColor: '#F8FAFC',
        textColor: '#1F2937',
        borderColor: '#E5E7EB'
      }
    }));
    toast.success('Theme reset to default BANK colors');
  };

  const handleExportTheme = () => {
    const themeData = {
      branding: brandingSettings,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };

    const blob = new Blob([JSON.stringify(themeData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bank-theme-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    toast.success('Theme configuration exported successfully');
  };

  const handleImportTheme = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const themeData = JSON.parse(e.target?.result as string);
        if (themeData.branding) {
          setBrandingSettings(themeData.branding);
          toast.success('Theme configuration imported successfully');
        } else {
          toast.error('Invalid theme file format');
        }
      } catch (error) {
        toast.error('Failed to import theme file');
      }
    };
    reader.readAsText(file);
  };

  const handleExportAuditLogs = () => {
    const auditData = {
      logs: auditLogs,
      exportDate: new Date().toISOString(),
      exportedBy: user?.employeeId
    };
    
    const blob = new Blob([JSON.stringify(auditData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-logs-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast.success('Audit logs exported successfully');
  };

  const handleExportData = () => {
    const dataToExport = {
      profile: profileData,
      systemAccess: systemAccess,
      auditLogs: auditLogs,
      systemMetrics: systemMetrics,
      preferences: preferences,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admin-profile-${user?.employeeId}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast.success('Admin profile data exported successfully');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'success': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      case 'info': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'error': return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'warning': return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      default: return <CheckCircle className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Profile</h1>
          <p className="text-muted-foreground">Manage your administrative profile and system access</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportAuditLogs}>
            <Download className="h-4 w-4 mr-2" />
            Export Audit Logs
          </Button>
          <Button variant="outline" onClick={handleExportData}>
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              <Edit3 className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveProfile}>
                Save Changes
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Profile Overview Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src="/placeholder.svg" alt={user?.name} />
              <AvatarFallback className="text-lg">{user?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <h3 className="text-2xl font-semibold">{user?.name}</h3>
              <p className="text-muted-foreground">{profileData.position}</p>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">ID: {user?.employeeId}</Badge>
                <Badge variant="destructive">{profileData.adminLevel}</Badge>
                <Badge variant="outline">{profileData.clearanceLevel}</Badge>
              </div>
            </div>
            <div className="ml-auto text-right space-y-2">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium">System Online</span>
              </div>
              <p className="text-xs text-muted-foreground">Last Login: {profileData.lastLogin}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="personal" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Personal
          </TabsTrigger>
          <TabsTrigger value="access" className="flex items-center gap-2">
            <Key className="h-4 w-4" />
            System Access
          </TabsTrigger>
          <TabsTrigger value="audit" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Audit Logs
          </TabsTrigger>
          <TabsTrigger value="monitoring" className="flex items-center gap-2">
            <Monitor className="h-4 w-4" />
            Monitoring
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        {/* Personal Information Tab */}
        <TabsContent value="personal" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="employeeId">Employee ID</Label>
                    <Input
                      id="employeeId"
                      value={profileData.employeeId}
                      disabled
                      className="bg-muted"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                    disabled={!isEditing}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5" />
                  Administrative Role
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="position">Position</Label>
                  <Input
                    id="position"
                    value={profileData.position}
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    value={profileData.department}
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="adminLevel">Admin Level</Label>
                  <Input
                    id="adminLevel"
                    value={profileData.adminLevel}
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clearanceLevel">Security Clearance</Label>
                  <Input
                    id="clearanceLevel"
                    value={profileData.clearanceLevel}
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hireDate">Hire Date</Label>
                  <Input
                    id="hireDate"
                    value={profileData.hireDate}
                    disabled
                    className="bg-muted"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Emergency Contact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="emergencyContactName">Contact Name</Label>
                  <Input
                    id="emergencyContactName"
                    value={profileData.emergencyContactName}
                    onChange={(e) => setProfileData(prev => ({ ...prev, emergencyContactName: e.target.value }))}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact">Contact Phone</Label>
                  <Input
                    id="emergencyContact"
                    value={profileData.emergencyContact}
                    onChange={(e) => setProfileData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="relationship">Relationship</Label>
                  <Select
                    value={profileData.relationship}
                    onValueChange={(value) => setProfileData(prev => ({ ...prev, relationship: value }))}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Spouse">Spouse</SelectItem>
                      <SelectItem value="Parent">Parent</SelectItem>
                      <SelectItem value="Sibling">Sibling</SelectItem>
                      <SelectItem value="Child">Child</SelectItem>
                      <SelectItem value="Friend">Friend</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* System Access Tab */}
        <TabsContent value="access" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  System Permissions
                </CardTitle>
                <CardDescription>Your current system access levels</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {systemAccess.permissions.map((permission, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{permission.module}</h4>
                        <p className="text-sm text-muted-foreground">{permission.level}</p>
                      </div>
                      <Badge className={getStatusColor(permission.active ? 'active' : 'inactive')}>
                        {permission.active ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Active Sessions
                </CardTitle>
                <CardDescription>Your current login sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {systemAccess.activeTokens.map((token) => (
                    <div key={token.id} className="border rounded-lg p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{token.device}</h4>
                        <Badge className={getStatusColor(token.status)}>
                          {token.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p>Location: {token.location}</p>
                        <p>Created: {token.created}</p>
                        <p>Expires: {token.expires}</p>
                      </div>
                      <Button variant="outline" size="sm" className="w-full">
                        Revoke Session
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Administrative Actions
              </CardTitle>
              <CardDescription>Your recent system activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {systemAccess.recentActions.map((action, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{action.action}</h4>
                      <p className="text-sm text-muted-foreground">{action.target}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(action.result)}>
                        {action.result}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{action.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Audit Logs Tab */}
        <TabsContent value="audit" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    System Audit Logs
                  </CardTitle>
                  <CardDescription>Detailed system activity and security logs</CardDescription>
                </div>
                <Button onClick={handleExportAuditLogs}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Logs
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {auditLogs.map((log) => (
                  <div key={log.id} className="border rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getSeverityIcon(log.severity)}
                        <h4 className="font-medium">{log.action}</h4>
                      </div>
                      <Badge className={getStatusColor(log.severity)}>
                        {log.severity}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                      <div>User: {log.user}</div>
                      <div>Resource: {log.resource}</div>
                      <div>Time: {log.timestamp}</div>
                    </div>
                    <p className="text-sm">{log.details}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Monitoring Tab */}
        <TabsContent value="monitoring" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">CPU Usage</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{systemMetrics.serverHealth.cpu}%</div>
                <Progress value={systemMetrics.serverHealth.cpu} className="mt-2" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Memory Usage</CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{systemMetrics.serverHealth.memory}%</div>
                <Progress value={systemMetrics.serverHealth.memory} className="mt-2" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Disk Usage</CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{systemMetrics.serverHealth.disk}%</div>
                <Progress value={systemMetrics.serverHealth.disk} className="mt-2" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Network I/O</CardTitle>
                <Globe className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{systemMetrics.serverHealth.network}%</div>
                <Progress value={systemMetrics.serverHealth.network} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Active Users
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">{systemMetrics.activeUsers.customers}</div>
                    <p className="text-sm text-muted-foreground">Customers</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">{systemMetrics.activeUsers.staff}</div>
                    <p className="text-sm text-muted-foreground">Staff</p>
                  </div>
                </div>
                <Separator />
                <div className="text-center">
                  <div className="text-4xl font-bold">{systemMetrics.activeUsers.total}</div>
                  <p className="text-muted-foreground">Total Active Users</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Queue Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-bold">{systemMetrics.queueStats.totalQueues}</div>
                    <p className="text-sm text-muted-foreground">Total Queues</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{systemMetrics.queueStats.activeQueues}</div>
                    <p className="text-sm text-muted-foreground">Active Now</p>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Avg Wait Time</span>
                    <span className="font-medium">{systemMetrics.queueStats.avgWaitTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Peak Hours</span>
                    <span className="font-medium">{systemMetrics.queueStats.peakHours}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                System Alerts
              </CardTitle>
              <CardDescription>Recent system alerts and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {systemMetrics.systemAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {alert.type === 'error' && <AlertCircle className="h-5 w-5 text-red-500" />}
                      {alert.type === 'warning' && <AlertCircle className="h-5 w-5 text-yellow-500" />}
                      {alert.type === 'info' && <CheckCircle className="h-5 w-5 text-blue-500" />}
                      <div>
                        <h4 className="font-medium">{alert.message}</h4>
                        <p className="text-sm text-muted-foreground">{alert.timestamp}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(alert.type)}>
                      {alert.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Enhanced security for admin access</p>
                  </div>
                  <Switch
                    checked={preferences.security.twoFactorAuth}
                    onCheckedChange={(checked) => 
                      setPreferences(prev => ({
                        ...prev,
                        security: { ...prev.security, twoFactorAuth: checked }
                      }))
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>IP Whitelist</Label>
                    <p className="text-sm text-muted-foreground">Restrict access to approved IPs</p>
                  </div>
                  <Switch
                    checked={preferences.security.ipWhitelist}
                    onCheckedChange={(checked) => 
                      setPreferences(prev => ({
                        ...prev,
                        security: { ...prev.security, ipWhitelist: checked }
                      }))
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Audit Trail</Label>
                    <p className="text-sm text-muted-foreground">Log all administrative actions</p>
                  </div>
                  <Switch
                    checked={preferences.security.auditTrail}
                    onCheckedChange={(checked) => 
                      setPreferences(prev => ({
                        ...prev,
                        security: { ...prev.security, auditTrail: checked }
                      }))
                    }
                  />
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label>Session Timeout (minutes)</Label>
                  <Select
                    value={preferences.security.sessionTimeout.toString()}
                    onValueChange={(value) => 
                      setPreferences(prev => ({
                        ...prev,
                        security: { ...prev.security, sessionTimeout: parseInt(value) }
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  Advanced Security
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start" variant="outline">
                  <Key className="h-4 w-4 mr-2" />
                  Change Password
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Shield className="h-4 w-4 mr-2" />
                  Generate API Key
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Security Audit Report
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Eye className="h-4 w-4 mr-2" />
                  View Login History
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <UserCheck className="h-4 w-4 mr-2" />
                  Manage Admin Privileges
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <Tabs defaultValue="branding" className="space-y-6">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="branding" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Branding
              </TabsTrigger>
              <TabsTrigger value="system" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                System
              </TabsTrigger>
              <TabsTrigger value="application" className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Application
              </TabsTrigger>
              <TabsTrigger value="database" className="flex items-center gap-2">
                <Database className="h-4 w-4" />
                Database
              </TabsTrigger>
              <TabsTrigger value="integrations" className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Integrations
              </TabsTrigger>
              <TabsTrigger value="backup" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Backup
              </TabsTrigger>
              <TabsTrigger value="communications" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Communications
              </TabsTrigger>
            </TabsList>

            {/* Branding & Theme Tab */}
            <TabsContent value="branding" className="space-y-6">
              <Tabs defaultValue="organization" className="space-y-6">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="organization" className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    Organization
                  </TabsTrigger>
                  <TabsTrigger value="logos" className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    Logos & Assets
                  </TabsTrigger>
                  <TabsTrigger value="colors" className="flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    Colors & Theme
                  </TabsTrigger>
                  <TabsTrigger value="typography" className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Typography
                  </TabsTrigger>
                  <TabsTrigger value="layout" className="flex items-center gap-2">
                    <Monitor className="h-4 w-4" />
                    Layout & UI
                  </TabsTrigger>
                </TabsList>

                {/* Organization Info Tab */}
                <TabsContent value="organization" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Building2 className="h-5 w-5" />
                          Organization Details
                        </CardTitle>
                        <CardDescription>Basic organization information displayed across the system</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label>Organization Name</Label>
                          <Input
                            value={brandingSettings.organization.name}
                            onChange={(e) => setBrandingSettings(prev => ({
                              ...prev,
                              organization: { ...prev.organization, name: e.target.value }
                            }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Short Name</Label>
                          <Input
                            value={brandingSettings.organization.shortName}
                            onChange={(e) => setBrandingSettings(prev => ({
                              ...prev,
                              organization: { ...prev.organization, shortName: e.target.value }
                            }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Tagline</Label>
                          <Input
                            value={brandingSettings.organization.tagline}
                            onChange={(e) => setBrandingSettings(prev => ({
                              ...prev,
                              organization: { ...prev.organization, tagline: e.target.value }
                            }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Description</Label>
                          <Textarea
                            value={brandingSettings.organization.description}
                            onChange={(e) => setBrandingSettings(prev => ({
                              ...prev,
                              organization: { ...prev.organization, description: e.target.value }
                            }))}
                            rows={4}
                          />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Globe className="h-5 w-5" />
                          Contact Information
                        </CardTitle>
                        <CardDescription>Public contact details for customer support</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label>Website URL</Label>
                          <Input
                            type="url"
                            value={brandingSettings.organization.website}
                            onChange={(e) => setBrandingSettings(prev => ({
                              ...prev,
                              organization: { ...prev.organization, website: e.target.value }
                            }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Support Email</Label>
                          <Input
                            type="email"
                            value={brandingSettings.organization.supportEmail}
                            onChange={(e) => setBrandingSettings(prev => ({
                              ...prev,
                              organization: { ...prev.organization, supportEmail: e.target.value }
                            }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Support Phone</Label>
                          <Input
                            value={brandingSettings.organization.supportPhone}
                            onChange={(e) => setBrandingSettings(prev => ({
                              ...prev,
                              organization: { ...prev.organization, supportPhone: e.target.value }
                            }))}
                          />
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <h4 className="font-medium text-blue-900 mb-2">Preview</h4>
                          <div className="space-y-1 text-sm">
                            <div className="font-bold">{brandingSettings.organization.name}</div>
                            <div className="italic text-blue-700">{brandingSettings.organization.tagline}</div>
                            <div className="text-gray-600">{brandingSettings.organization.description}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Logos & Assets Tab */}
                <TabsContent value="logos" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Eye className="h-5 w-5" />
                          Main Logos
                        </CardTitle>
                        <CardDescription>Primary brand assets used throughout the system</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label>Primary Logo</Label>
                            <div className="flex items-center gap-4">
                              <div className="w-32 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                                {brandingSettings.logos.primary ? (
                                  <img src={brandingSettings.logos.primary} alt="Primary Logo" className="max-w-full max-h-full object-contain" />
                                ) : (
                                  <span className="text-gray-400 text-sm">No logo</span>
                                )}
                              </div>
                              <div className="flex flex-col gap-2">
                                <Button size="sm" variant="outline">
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload
                                </Button>
                                <Button size="sm" variant="ghost">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Remove
                                </Button>
                              </div>
                            </div>
                            <p className="text-sm text-gray-500">Recommended: 200x80px, PNG/SVG format</p>
                          </div>

                          <div className="space-y-2">
                            <Label>Secondary Logo (Dark Background)</Label>
                            <div className="flex items-center gap-4">
                              <div className="w-32 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-800">
                                {brandingSettings.logos.secondary ? (
                                  <img src={brandingSettings.logos.secondary} alt="Secondary Logo" className="max-w-full max-h-full object-contain" />
                                ) : (
                                  <span className="text-gray-400 text-sm">No logo</span>
                                )}
                              </div>
                              <div className="flex flex-col gap-2">
                                <Button size="sm" variant="outline">
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload
                                </Button>
                                <Button size="sm" variant="ghost">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Remove
                                </Button>
                              </div>
                            </div>
                            <p className="text-sm text-gray-500">Light version for dark backgrounds</p>
                          </div>

                          <div className="space-y-2">
                            <Label>Favicon</Label>
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                                {brandingSettings.logos.favicon ? (
                                  <img src={brandingSettings.logos.favicon} alt="Favicon" className="max-w-full max-h-full object-contain" />
                                ) : (
                                  <span className="text-gray-400 text-xs">Icon</span>
                                )}
                              </div>
                              <div className="flex flex-col gap-2">
                                <Button size="sm" variant="outline">
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload
                                </Button>
                                <Button size="sm" variant="ghost">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Remove
                                </Button>
                              </div>
                            </div>
                            <p className="text-sm text-gray-500">32x32px, ICO/PNG format</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <FileText className="h-5 w-5" />
                          Supporting Assets
                        </CardTitle>
                        <CardDescription>Additional brand assets and backgrounds</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label>Watermark</Label>
                            <div className="flex items-center gap-4">
                              <div className="w-32 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                                {brandingSettings.logos.watermark ? (
                                  <img src={brandingSettings.logos.watermark} alt="Watermark" className="max-w-full max-h-full object-contain opacity-30" />
                                ) : (
                                  <span className="text-gray-400 text-sm">Watermark</span>
                                )}
                              </div>
                              <div className="flex flex-col gap-2">
                                <Button size="sm" variant="outline">
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload
                                </Button>
                                <Button size="sm" variant="ghost">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Remove
                                </Button>
                              </div>
                            </div>
                            <p className="text-sm text-gray-500">Used for document watermarking</p>
                          </div>

                          <div className="space-y-2">
                            <Label>Login Background</Label>
                            <div className="flex items-center gap-4">
                              <div className="w-32 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 overflow-hidden">
                                {brandingSettings.logos.loginBackground ? (
                                  <img src={brandingSettings.logos.loginBackground} alt="Login Background" className="w-full h-full object-cover" />
                                ) : (
                                  <span className="text-gray-400 text-sm text-center">Background</span>
                                )}
                              </div>
                              <div className="flex flex-col gap-2">
                                <Button size="sm" variant="outline">
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload
                                </Button>
                                <Button size="sm" variant="ghost">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Remove
                                </Button>
                              </div>
                            </div>
                            <p className="text-sm text-gray-500">Login page background image</p>
                          </div>

                          <div className="p-4 bg-amber-50 rounded-lg">
                            <h4 className="font-medium text-amber-900 mb-2">Asset Guidelines</h4>
                            <ul className="text-sm text-amber-700 space-y-1">
                              <li>• Use high-resolution images for crisp display</li>
                              <li>• Maintain consistent brand colors</li>
                              <li>• Test logos on different backgrounds</li>
                              <li>• Keep file sizes optimized for web</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Colors & Theme Tab */}
                <TabsContent value="colors" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Star className="h-5 w-5" />
                          Brand Colors
                        </CardTitle>
                        <CardDescription>Primary brand colors used throughout the system</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Primary Color</Label>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-10 h-10 rounded border-2 border-gray-300"
                                style={{ backgroundColor: brandingSettings.theme.primaryColor }}
                              ></div>
                              <Input
                                type="color"
                                value={brandingSettings.theme.primaryColor}
                                onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                                className="w-20"
                              />
                              <Input
                                value={brandingSettings.theme.primaryColor}
                                onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Secondary Color</Label>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-10 h-10 rounded border-2 border-gray-300"
                                style={{ backgroundColor: brandingSettings.theme.secondaryColor }}
                              ></div>
                              <Input
                                type="color"
                                value={brandingSettings.theme.secondaryColor}
                                onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                                className="w-20"
                              />
                              <Input
                                value={brandingSettings.theme.secondaryColor}
                                onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Accent Color</Label>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-10 h-10 rounded border-2 border-gray-300"
                                style={{ backgroundColor: brandingSettings.theme.accentColor }}
                              ></div>
                              <Input
                                type="color"
                                value={brandingSettings.theme.accentColor}
                                onChange={(e) => handleColorChange('accentColor', e.target.value)}
                                className="w-20"
                              />
                              <Input
                                value={brandingSettings.theme.accentColor}
                                onChange={(e) => handleColorChange('accentColor', e.target.value)}
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Success Color</Label>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-10 h-10 rounded border-2 border-gray-300"
                                style={{ backgroundColor: brandingSettings.theme.successColor }}
                              ></div>
                              <Input
                                type="color"
                                value={brandingSettings.theme.successColor}
                                onChange={(e) => handleColorChange('successColor', e.target.value)}
                                className="w-20"
                              />
                              <Input
                                value={brandingSettings.theme.successColor}
                                onChange={(e) => handleColorChange('successColor', e.target.value)}
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Warning Color</Label>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-10 h-10 rounded border-2 border-gray-300"
                                style={{ backgroundColor: brandingSettings.theme.warningColor }}
                              ></div>
                              <Input
                                type="color"
                                value={brandingSettings.theme.warningColor}
                                onChange={(e) => handleColorChange('warningColor', e.target.value)}
                                className="w-20"
                              />
                              <Input
                                value={brandingSettings.theme.warningColor}
                                onChange={(e) => handleColorChange('warningColor', e.target.value)}
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Error Color</Label>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-10 h-10 rounded border-2 border-gray-300"
                                style={{ backgroundColor: brandingSettings.theme.errorColor }}
                              ></div>
                              <Input
                                type="color"
                                value={brandingSettings.theme.errorColor}
                                onChange={(e) => handleColorChange('errorColor', e.target.value)}
                                className="w-20"
                              />
                              <Input
                                value={brandingSettings.theme.errorColor}
                                onChange={(e) => handleColorChange('errorColor', e.target.value)}
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Monitor className="h-5 w-5" />
                          Interface Colors
                        </CardTitle>
                        <CardDescription>Background and surface colors for the interface</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label>Theme Mode</Label>
                          <Select
                            value={brandingSettings.theme.mode}
                            onValueChange={(value) => setBrandingSettings(prev => ({
                              ...prev,
                              theme: { ...prev.theme, mode: value }
                            }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="light">Light Mode</SelectItem>
                              <SelectItem value="dark">Dark Mode</SelectItem>
                              <SelectItem value="auto">Auto (System)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Background Color</Label>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-10 h-10 rounded border-2 border-gray-300"
                                style={{ backgroundColor: brandingSettings.theme.backgroundColor }}
                              ></div>
                              <Input
                                type="color"
                                value={brandingSettings.theme.backgroundColor}
                                onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                                className="w-20"
                              />
                              <Input
                                value={brandingSettings.theme.backgroundColor}
                                onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Surface Color</Label>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-10 h-10 rounded border-2 border-gray-300"
                                style={{ backgroundColor: brandingSettings.theme.surfaceColor }}
                              ></div>
                              <Input
                                type="color"
                                value={brandingSettings.theme.surfaceColor}
                                onChange={(e) => handleColorChange('surfaceColor', e.target.value)}
                                className="w-20"
                              />
                              <Input
                                value={brandingSettings.theme.surfaceColor}
                                onChange={(e) => handleColorChange('surfaceColor', e.target.value)}
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Text Color</Label>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-10 h-10 rounded border-2 border-gray-300"
                                style={{ backgroundColor: brandingSettings.theme.textColor }}
                              ></div>
                              <Input
                                type="color"
                                value={brandingSettings.theme.textColor}
                                onChange={(e) => handleColorChange('textColor', e.target.value)}
                                className="w-20"
                              />
                              <Input
                                value={brandingSettings.theme.textColor}
                                onChange={(e) => handleColorChange('textColor', e.target.value)}
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Border Color</Label>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-10 h-10 rounded border-2 border-gray-300"
                                style={{ backgroundColor: brandingSettings.theme.borderColor }}
                              ></div>
                              <Input
                                type="color"
                                value={brandingSettings.theme.borderColor}
                                onChange={(e) => handleColorChange('borderColor', e.target.value)}
                                className="w-20"
                              />
                              <Input
                                value={brandingSettings.theme.borderColor}
                                onChange={(e) => handleColorChange('borderColor', e.target.value)}
                                className="font-mono text-sm"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-4">
                          <Button variant="outline" onClick={handleResetTheme}>
                            <Settings className="h-4 w-4 mr-2" />
                            Reset to Default
                          </Button>
                          <Button variant="outline" onClick={handleExportTheme}>
                            <Download className="h-4 w-4 mr-2" />
                            Export Theme
                          </Button>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg" style={{
                          backgroundColor: brandingSettings.theme.surfaceColor,
                          color: brandingSettings.theme.textColor,
                          border: `1px solid ${brandingSettings.theme.borderColor}`
                        }}>
                          <h4 className="font-medium mb-2">Theme Preview</h4>
                          <p className="text-sm mb-3">This is how your theme will look in the interface.</p>
                          <div className="flex gap-2">
                            <Button size="sm" style={{ backgroundColor: brandingSettings.theme.primaryColor }}>
                              Primary
                            </Button>
                            <Button size="sm" style={{ backgroundColor: brandingSettings.theme.secondaryColor }}>
                              Secondary
                            </Button>
                            <Button size="sm" style={{ backgroundColor: brandingSettings.theme.successColor }}>
                              Success
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Typography Tab */}
                <TabsContent value="typography" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <FileText className="h-5 w-5" />
                          Font Settings
                        </CardTitle>
                        <CardDescription>Typography configuration for the entire system</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label>Primary Font Family</Label>
                          <Select
                            value={brandingSettings.typography.primaryFont}
                            onValueChange={(value) => setBrandingSettings(prev => ({
                              ...prev,
                              typography: { ...prev.typography, primaryFont: value }
                            }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Inter">Inter (Modern)</SelectItem>
                              <SelectItem value="Roboto">Roboto (Android Default)</SelectItem>
                              <SelectItem value="Source Sans Pro">Source Sans Pro</SelectItem>
                              <SelectItem value="Open Sans">Open Sans</SelectItem>
                              <SelectItem value="Lato">Lato</SelectItem>
                              <SelectItem value="Poppins">Poppins</SelectItem>
                              <SelectItem value="Nunito">Nunito</SelectItem>
                              <SelectItem value="system">System Default</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Secondary Font Family</Label>
                          <Select
                            value={brandingSettings.typography.secondaryFont}
                            onValueChange={(value) => setBrandingSettings(prev => ({
                              ...prev,
                              typography: { ...prev.typography, secondaryFont: value }
                            }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Roboto">Roboto</SelectItem>
                              <SelectItem value="Inter">Inter</SelectItem>
                              <SelectItem value="Roboto Mono">Roboto Mono (Monospace)</SelectItem>
                              <SelectItem value="JetBrains Mono">JetBrains Mono</SelectItem>
                              <SelectItem value="Fira Code">Fira Code</SelectItem>
                              <SelectItem value="Source Code Pro">Source Code Pro</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Base Font Size</Label>
                          <Select
                            value={brandingSettings.typography.fontSize}
                            onValueChange={(value) => setBrandingSettings(prev => ({
                              ...prev,
                              typography: { ...prev.typography, fontSize: value }
                            }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="small">Small (14px)</SelectItem>
                              <SelectItem value="medium">Medium (16px)</SelectItem>
                              <SelectItem value="large">Large (18px)</SelectItem>
                              <SelectItem value="extra-large">Extra Large (20px)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Font Weight</Label>
                          <Select
                            value={brandingSettings.typography.fontWeight}
                            onValueChange={(value) => setBrandingSettings(prev => ({
                              ...prev,
                              typography: { ...prev.typography, fontWeight: value }
                            }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="light">Light (300)</SelectItem>
                              <SelectItem value="normal">Normal (400)</SelectItem>
                              <SelectItem value="medium">Medium (500)</SelectItem>
                              <SelectItem value="semi-bold">Semi Bold (600)</SelectItem>
                              <SelectItem value="bold">Bold (700)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Eye className="h-5 w-5" />
                          Typography Preview
                        </CardTitle>
                        <CardDescription>Preview how your typography settings will look</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4 p-4 border rounded-lg" style={{
                          fontFamily: brandingSettings.typography.primaryFont,
                          fontSize: brandingSettings.typography.fontSize === 'small' ? '14px' :
                                   brandingSettings.typography.fontSize === 'medium' ? '16px' :
                                   brandingSettings.typography.fontSize === 'large' ? '18px' : '20px',
                          fontWeight: brandingSettings.typography.fontWeight === 'light' ? '300' :
                                     brandingSettings.typography.fontWeight === 'normal' ? '400' :
                                     brandingSettings.typography.fontWeight === 'medium' ? '500' :
                                     brandingSettings.typography.fontWeight === 'semi-bold' ? '600' : '700'
                        }}>
                          <h1 className="text-3xl font-bold">Heading 1</h1>
                          <h2 className="text-2xl font-semibold">Heading 2</h2>
                          <h3 className="text-xl font-medium">Heading 3</h3>
                          <p className="text-base">This is a paragraph showing how regular body text will appear with your selected typography settings. It includes various elements to demonstrate readability.</p>
                          <p className="text-sm text-gray-600">This is smaller text used for captions and descriptions.</p>
                          <div className="flex gap-2">
                            <Button>Primary Button</Button>
                            <Button variant="outline">Secondary Button</Button>
                          </div>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium mb-2">Typography Tips</h4>
                          <ul className="text-sm space-y-1 text-gray-600">
                            <li>• Use consistent font pairings</li>
                            <li>• Ensure good contrast for readability</li>
                            <li>• Test on different screen sizes</li>
                            <li>• Consider loading performance</li>
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Layout & UI Tab */}
                <TabsContent value="layout" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Monitor className="h-5 w-5" />
                          Layout Configuration
                        </CardTitle>
                        <CardDescription>Interface layout and spacing settings</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label>Border Radius</Label>
                          <Select
                            value={brandingSettings.layout.borderRadius}
                            onValueChange={(value) => setBrandingSettings(prev => ({
                              ...prev,
                              layout: { ...prev.layout, borderRadius: value }
                            }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">None (0px)</SelectItem>
                              <SelectItem value="small">Small (4px)</SelectItem>
                              <SelectItem value="medium">Medium (8px)</SelectItem>
                              <SelectItem value="large">Large (12px)</SelectItem>
                              <SelectItem value="extra-large">Extra Large (16px)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Spacing</Label>
                          <Select
                            value={brandingSettings.layout.spacing}
                            onValueChange={(value) => setBrandingSettings(prev => ({
                              ...prev,
                              layout: { ...prev.layout, spacing: value }
                            }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="compact">Compact</SelectItem>
                              <SelectItem value="comfortable">Comfortable</SelectItem>
                              <SelectItem value="spacious">Spacious</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Interface Density</Label>
                          <Select
                            value={brandingSettings.layout.density}
                            onValueChange={(value) => setBrandingSettings(prev => ({
                              ...prev,
                              layout: { ...prev.layout, density: value }
                            }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="compact">Compact (More content)</SelectItem>
                              <SelectItem value="standard">Standard</SelectItem>
                              <SelectItem value="comfortable">Comfortable (More spacing)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Sidebar Width</Label>
                          <Select
                            value={brandingSettings.layout.sidebarWidth}
                            onValueChange={(value) => setBrandingSettings(prev => ({
                              ...prev,
                              layout: { ...prev.layout, sidebarWidth: value }
                            }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="narrow">Narrow (200px)</SelectItem>
                              <SelectItem value="standard">Standard (250px)</SelectItem>
                              <SelectItem value="wide">Wide (300px)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Settings className="h-5 w-5" />
                          Feature Settings
                        </CardTitle>
                        <CardDescription>Enable or disable interface features</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Dark Mode Support</Label>
                            <p className="text-sm text-muted-foreground">Allow users to switch to dark theme</p>
                          </div>
                          <Switch
                            checked={brandingSettings.features.darkMode}
                            onCheckedChange={(checked) => setBrandingSettings(prev => ({
                              ...prev,
                              features: { ...prev.features, darkMode: checked }
                            }))}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Custom Themes</Label>
                            <p className="text-sm text-muted-foreground">Allow users to create custom themes</p>
                          </div>
                          <Switch
                            checked={brandingSettings.features.customThemes}
                            onCheckedChange={(checked) => setBrandingSettings(prev => ({
                              ...prev,
                              features: { ...prev.features, customThemes: checked }
                            }))}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Multi-Language Support</Label>
                            <p className="text-sm text-muted-foreground">Enable multiple language options</p>
                          </div>
                          <Switch
                            checked={brandingSettings.features.multiLanguage}
                            onCheckedChange={(checked) => setBrandingSettings(prev => ({
                              ...prev,
                              features: { ...prev.features, multiLanguage: checked }
                            }))}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Right-to-Left Support</Label>
                            <p className="text-sm text-muted-foreground">Support RTL languages</p>
                          </div>
                          <Switch
                            checked={brandingSettings.features.rightToLeft}
                            onCheckedChange={(checked) => setBrandingSettings(prev => ({
                              ...prev,
                              features: { ...prev.features, rightToLeft: checked }
                            }))}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>UI Animations</Label>
                            <p className="text-sm text-muted-foreground">Enable interface animations</p>
                          </div>
                          <Switch
                            checked={brandingSettings.features.animations}
                            onCheckedChange={(checked) => setBrandingSettings(prev => ({
                              ...prev,
                              features: { ...prev.features, animations: checked }
                            }))}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Compact View</Label>
                            <p className="text-sm text-muted-foreground">Default to compact interface</p>
                          </div>
                          <Switch
                            checked={brandingSettings.features.compactView}
                            onCheckedChange={(checked) => setBrandingSettings(prev => ({
                              ...prev,
                              features: { ...prev.features, compactView: checked }
                            }))}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Save/Reset Actions for Branding */}
                <div className="flex justify-between items-center pt-6 border-t">
                  <div className="text-sm text-muted-foreground">
                    Branding changes will be applied system-wide
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={handleExportTheme}>
                      <Download className="h-4 w-4 mr-2" />
                      Export Configuration
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import Configuration
                    </Button>
                    <Button onClick={handleSaveBranding} className="bg-red-600 hover:bg-red-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Save Branding Settings
                    </Button>
                  </div>
                </div>
              </Tabs>
            </TabsContent>

            {/* System Configuration Tab */}
            <TabsContent value="system" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Monitor className="h-5 w-5" />
                      Server Configuration
                    </CardTitle>
                    <CardDescription>Core system server settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Server Environment</Label>
                      <Select defaultValue="production">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="production">Production</SelectItem>
                          <SelectItem value="staging">Staging</SelectItem>
                          <SelectItem value="development">Development</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>System Time Zone</Label>
                      <Select defaultValue="Asia/Jakarta">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Asia/Jakarta">Asia/Jakarta (WIB)</SelectItem>
                          <SelectItem value="Asia/Makassar">Asia/Makassar (WITA)</SelectItem>
                          <SelectItem value="Asia/Jayapura">Asia/Jayapura (WIT)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Log Level</Label>
                      <Select defaultValue="info">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="error">Error Only</SelectItem>
                          <SelectItem value="warn">Warning & Error</SelectItem>
                          <SelectItem value="info">Info, Warning & Error</SelectItem>
                          <SelectItem value="debug">Debug (All Logs)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Maintenance Mode</Label>
                        <p className="text-sm text-muted-foreground">Enable system maintenance</p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Security Configuration
                    </CardTitle>
                    <CardDescription>System security and access control</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Password Policy</Label>
                      <Select defaultValue="strong">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="basic">Basic (8+ characters)</SelectItem>
                          <SelectItem value="medium">Medium (8+ chars, numbers)</SelectItem>
                          <SelectItem value="strong">Strong (8+ chars, numbers, symbols)</SelectItem>
                          <SelectItem value="enterprise">Enterprise (12+ chars, complex)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Session Timeout (minutes)</Label>
                      <Select defaultValue="30">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutes</SelectItem>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="60">1 hour</SelectItem>
                          <SelectItem value="120">2 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Failed Login Attempts</Label>
                      <Select defaultValue="5">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3">3 attempts</SelectItem>
                          <SelectItem value="5">5 attempts</SelectItem>
                          <SelectItem value="10">10 attempts</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Force 2FA for Admins</Label>
                        <p className="text-sm text-muted-foreground">Require 2FA for all admin users</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Performance Settings
                    </CardTitle>
                    <CardDescription>System performance and optimization</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Cache Duration (hours)</Label>
                      <Select defaultValue="24">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 hour</SelectItem>
                          <SelectItem value="6">6 hours</SelectItem>
                          <SelectItem value="24">24 hours</SelectItem>
                          <SelectItem value="168">1 week</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Max Concurrent Users</Label>
                      <Input type="number" defaultValue="1000" />
                    </div>
                    <div className="space-y-2">
                      <Label>Request Rate Limit (per minute)</Label>
                      <Input type="number" defaultValue="100" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Enable Compression</Label>
                        <p className="text-sm text-muted-foreground">Compress API responses</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Audit & Compliance
                    </CardTitle>
                    <CardDescription>Audit logging and compliance settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Audit Log Retention (days)</Label>
                      <Select defaultValue="365">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30">30 days</SelectItem>
                          <SelectItem value="90">90 days</SelectItem>
                          <SelectItem value="365">1 year</SelectItem>
                          <SelectItem value="1095">3 years</SelectItem>
                          <SelectItem value="2555">7 years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Log All User Actions</Label>
                        <p className="text-sm text-muted-foreground">Track all user activities</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Log API Requests</Label>
                        <p className="text-sm text-muted-foreground">Log all API calls</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Enable GDPR Compliance</Label>
                        <p className="text-sm text-muted-foreground">Data protection compliance</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Application Settings Tab */}
            <TabsContent value="application" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="h-5 w-5" />
                      Organization Settings
                    </CardTitle>
                    <CardDescription>Core organization and branding</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Organization Name</Label>
                      <Input defaultValue="BANK Digital Services" />
                    </div>
                    <div className="space-y-2">
                      <Label>Default Language</Label>
                      <Select defaultValue="id">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="id">Bahasa Indonesia</SelectItem>
                          <SelectItem value="en">English</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Default Currency</Label>
                      <Select defaultValue="IDR">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="IDR">Indonesian Rupiah (IDR)</SelectItem>
                          <SelectItem value="USD">US Dollar (USD)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Contact Email</Label>
                      <Input type="email" defaultValue="support@bank.co.id" />
                    </div>
                    <div className="space-y-2">
                      <Label>Contact Phone</Label>
                      <Input defaultValue="1500123" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Queue Management Settings
                    </CardTitle>
                    <CardDescription>Default queue and service configuration</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Default Service Duration (minutes)</Label>
                      <Input type="number" defaultValue="15" />
                    </div>
                    <div className="space-y-2">
                      <Label>Queue Number Format</Label>
                      <Select defaultValue="letter-number">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="letter-number">A001, B002, C003</SelectItem>
                          <SelectItem value="number-only">001, 002, 003</SelectItem>
                          <SelectItem value="branch-letter-number">JKT-A001</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Max Queue Per Day</Label>
                      <Input type="number" defaultValue="500" />
                    </div>
                    <div className="space-y-2">
                      <Label>Queue Reset Time</Label>
                      <Input type="time" defaultValue="00:00" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Allow Online Booking</Label>
                        <p className="text-sm text-muted-foreground">Enable web/mobile booking</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Operating Hours
                    </CardTitle>
                    <CardDescription>Default branch operating schedules</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Weekday Open</Label>
                        <Input type="time" defaultValue="08:00" />
                      </div>
                      <div className="space-y-2">
                        <Label>Weekday Close</Label>
                        <Input type="time" defaultValue="16:00" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Saturday Open</Label>
                        <Input type="time" defaultValue="08:00" />
                      </div>
                      <div className="space-y-2">
                        <Label>Saturday Close</Label>
                        <Input type="time" defaultValue="12:00" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Sunday Operations</Label>
                        <p className="text-sm text-muted-foreground">Enable Sunday service</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="space-y-2">
                      <Label>Holiday Calendar</Label>
                      <Select defaultValue="indonesia">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="indonesia">Indonesian National Holidays</SelectItem>
                          <SelectItem value="custom">Custom Holiday Schedule</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Notification Settings
                    </CardTitle>
                    <CardDescription>System notification preferences</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Queue Notifications</Label>
                        <p className="text-sm text-muted-foreground">Notify customers about queue status</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>SMS Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send SMS updates</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send email updates</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Push Notifications</Label>
                        <p className="text-sm text-muted-foreground">Mobile app push notifications</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Database Configuration Tab */}
            <TabsContent value="database" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="h-5 w-5" />
                      Database Connection
                    </CardTitle>
                    <CardDescription>Primary database configuration</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Database Type</Label>
                      <Select defaultValue="postgresql">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="postgresql">PostgreSQL</SelectItem>
                          <SelectItem value="mysql">MySQL</SelectItem>
                          <SelectItem value="oracle">Oracle Database</SelectItem>
                          <SelectItem value="sqlserver">SQL Server</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Host</Label>
                      <Input defaultValue="db.bank.internal" />
                    </div>
                    <div className="space-y-2">
                      <Label>Port</Label>
                      <Input type="number" defaultValue="5432" />
                    </div>
                    <div className="space-y-2">
                      <Label>Database Name</Label>
                      <Input defaultValue="bank_queue_system" />
                    </div>
                    <div className="space-y-2">
                      <Label>Connection Pool Size</Label>
                      <Input type="number" defaultValue="20" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Database Security
                    </CardTitle>
                    <CardDescription>Database security and encryption</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>SSL Connection</Label>
                        <p className="text-sm text-muted-foreground">Use encrypted connections</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Data Encryption at Rest</Label>
                        <p className="text-sm text-muted-foreground">Encrypt stored data</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="space-y-2">
                      <Label>Backup Encryption Key</Label>
                      <div className="flex gap-2">
                        <Input type="password" placeholder="••••••••••••••••" />
                        <Button variant="outline">Generate</Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Connection Timeout (seconds)</Label>
                      <Input type="number" defaultValue="30" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Performance Monitoring
                    </CardTitle>
                    <CardDescription>Database performance settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Query Timeout (seconds)</Label>
                      <Input type="number" defaultValue="60" />
                    </div>
                    <div className="space-y-2">
                      <Label>Slow Query Threshold (ms)</Label>
                      <Input type="number" defaultValue="1000" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Enable Query Logging</Label>
                        <p className="text-sm text-muted-foreground">Log slow queries</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Performance Monitoring</Label>
                        <p className="text-sm text-muted-foreground">Track DB performance metrics</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Maintenance Settings
                    </CardTitle>
                    <CardDescription>Database maintenance and cleanup</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Auto Vacuum Schedule</Label>
                      <Select defaultValue="daily">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hourly">Every Hour</SelectItem>
                          <SelectItem value="daily">Daily at 2:00 AM</SelectItem>
                          <SelectItem value="weekly">Weekly on Sunday</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Archive Old Data After (days)</Label>
                      <Input type="number" defaultValue="365" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Auto Archive</Label>
                        <p className="text-sm text-muted-foreground">Automatically archive old records</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Maintenance Window</Label>
                        <p className="text-sm text-muted-foreground">2:00 AM - 4:00 AM Daily</p>
                      </div>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Integrations Tab */}
            <TabsContent value="integrations" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-5 w-5" />
                      External APIs
                    </CardTitle>
                    <CardDescription>Third-party service integrations</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>SMS Gateway Provider</Label>
                      <Select defaultValue="telkomsel">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="telkomsel">Telkomsel</SelectItem>
                          <SelectItem value="twilio">Twilio</SelectItem>
                          <SelectItem value="nexmo">Vonage (Nexmo)</SelectItem>
                          <SelectItem value="local">Local Provider</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>SMS API Key</Label>
                      <div className="flex gap-2">
                        <Input type="password" placeholder="••••••••••••••••" />
                        <Button variant="outline">Test</Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Email Service Provider</Label>
                      <Select defaultValue="sendgrid">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sendgrid">SendGrid</SelectItem>
                          <SelectItem value="ses">Amazon SES</SelectItem>
                          <SelectItem value="mailgun">Mailgun</SelectItem>
                          <SelectItem value="smtp">Custom SMTP</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Email API Key</Label>
                      <div className="flex gap-2">
                        <Input type="password" placeholder="••••••••••••••••" />
                        <Button variant="outline">Test</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <UserCheck className="h-5 w-5" />
                      Authentication Services
                    </CardTitle>
                    <CardDescription>SSO and authentication integrations</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>LDAP Integration</Label>
                        <p className="text-sm text-muted-foreground">Active Directory login</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="space-y-2">
                      <Label>LDAP Server</Label>
                      <Input placeholder="ldap://dc.bank.internal" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>SAML SSO</Label>
                        <p className="text-sm text-muted-foreground">Single Sign-On integration</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="space-y-2">
                      <Label>SSO Identity Provider</Label>
                      <Input placeholder="https://sso.bank.internal" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>OAuth 2.0</Label>
                        <p className="text-sm text-muted-foreground">OAuth authentication</p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Analytics Integration
                    </CardTitle>
                    <CardDescription>Business intelligence and analytics</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Google Analytics</Label>
                        <p className="text-sm text-muted-foreground">Web analytics tracking</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="space-y-2">
                      <Label>GA Tracking ID</Label>
                      <Input placeholder="GA-XXXXXXXXX-X" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Power BI Integration</Label>
                        <p className="text-sm text-muted-foreground">Microsoft Power BI reports</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="space-y-2">
                      <Label>Power BI Workspace</Label>
                      <Input placeholder="workspace-id" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Key className="h-5 w-5" />
                      API Management
                    </CardTitle>
                    <CardDescription>API keys and rate limiting</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>API Rate Limit (requests/hour)</Label>
                      <Input type="number" defaultValue="1000" />
                    </div>
                    <div className="space-y-2">
                      <Label>API Version</Label>
                      <Select defaultValue="v1">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="v1">Version 1.0</SelectItem>
                          <SelectItem value="v1.1">Version 1.1</SelectItem>
                          <SelectItem value="v2">Version 2.0 (Beta)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>API Documentation</Label>
                        <p className="text-sm text-muted-foreground">Public API docs</p>
                      </div>
                      <Switch />
                    </div>
                    <Button className="w-full" variant="outline">
                      <Key className="h-4 w-4 mr-2" />
                      Generate New API Key
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Backup & Maintenance Tab */}
            <TabsContent value="backup" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Download className="h-5 w-5" />
                      Backup Configuration
                    </CardTitle>
                    <CardDescription>System backup and recovery settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Backup Schedule</Label>
                      <Select defaultValue="daily">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hourly">Every Hour</SelectItem>
                          <SelectItem value="daily">Daily at 2:00 AM</SelectItem>
                          <SelectItem value="weekly">Weekly on Sunday</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Backup Retention (days)</Label>
                      <Input type="number" defaultValue="30" />
                    </div>
                    <div className="space-y-2">
                      <Label>Backup Location</Label>
                      <Select defaultValue="aws-s3">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="local">Local Storage</SelectItem>
                          <SelectItem value="aws-s3">Amazon S3</SelectItem>
                          <SelectItem value="gcp-storage">Google Cloud Storage</SelectItem>
                          <SelectItem value="azure-blob">Azure Blob Storage</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Auto Backup</Label>
                        <p className="text-sm text-muted-foreground">Enable scheduled backups</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Backup Compression</Label>
                        <p className="text-sm text-muted-foreground">Compress backup files</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Disaster Recovery
                    </CardTitle>
                    <CardDescription>Emergency recovery procedures</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Recovery Point Objective (RPO)</Label>
                      <Select defaultValue="1hour">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15min">15 minutes</SelectItem>
                          <SelectItem value="1hour">1 hour</SelectItem>
                          <SelectItem value="4hour">4 hours</SelectItem>
                          <SelectItem value="24hour">24 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Recovery Time Objective (RTO)</Label>
                      <Select defaultValue="4hours">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1hour">1 hour</SelectItem>
                          <SelectItem value="4hours">4 hours</SelectItem>
                          <SelectItem value="8hours">8 hours</SelectItem>
                          <SelectItem value="24hours">24 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Failover Location</Label>
                      <Input defaultValue="Jakarta Secondary DC" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Auto Failover</Label>
                        <p className="text-sm text-muted-foreground">Automatic disaster recovery</p>
                      </div>
                      <Switch />
                    </div>
                    <Button className="w-full" variant="outline">
                      <Eye className="h-4 w-4 mr-2" />
                      Test Recovery Plan
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5" />
                      Maintenance Windows
                    </CardTitle>
                    <CardDescription>Scheduled maintenance periods</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Primary Maintenance Window</Label>
                      <div className="grid grid-cols-2 gap-2">
                        <Input type="time" defaultValue="02:00" />
                        <Input type="time" defaultValue="04:00" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Maintenance Day</Label>
                      <Select defaultValue="sunday">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sunday">Sunday</SelectItem>
                          <SelectItem value="saturday">Saturday</SelectItem>
                          <SelectItem value="daily">Daily</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Maintenance Notifications</Label>
                        <p className="text-sm text-muted-foreground">Notify users before maintenance</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="space-y-2">
                      <Label>Notification Lead Time (hours)</Label>
                      <Input type="number" defaultValue="24" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      System Health Monitoring
                    </CardTitle>
                    <CardDescription>Automated system monitoring</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Health Check Monitoring</Label>
                        <p className="text-sm text-muted-foreground">Monitor system health</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="space-y-2">
                      <Label>Check Interval (minutes)</Label>
                      <Input type="number" defaultValue="5" />
                    </div>
                    <div className="space-y-2">
                      <Label>Alert Threshold (%)</Label>
                      <Input type="number" defaultValue="80" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Auto Recovery</Label>
                        <p className="text-sm text-muted-foreground">Attempt automatic recovery</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Communications Tab */}
            <TabsContent value="communications" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mail className="h-5 w-5" />
                      Email Configuration
                    </CardTitle>
                    <CardDescription>SMTP and email service settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>SMTP Server</Label>
                      <Input defaultValue="smtp.bank.internal" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Port</Label>
                        <Input type="number" defaultValue="587" />
                      </div>
                      <div className="space-y-2">
                        <Label>Security</Label>
                        <Select defaultValue="tls">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="tls">TLS</SelectItem>
                            <SelectItem value="ssl">SSL</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Username</Label>
                      <Input defaultValue="noreply@bank.co.id" />
                    </div>
                    <div className="space-y-2">
                      <Label>Password</Label>
                      <div className="flex gap-2">
                        <Input type="password" placeholder="••••••••••••••••" />
                        <Button variant="outline">Test</Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>From Name</Label>
                      <Input defaultValue="BANK Queue System" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Phone className="h-5 w-5" />
                      SMS Configuration
                    </CardTitle>
                    <CardDescription>SMS gateway and messaging settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>SMS Provider</Label>
                      <Select defaultValue="telkomsel">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="telkomsel">Telkomsel</SelectItem>
                          <SelectItem value="xl">XL Axiata</SelectItem>
                          <SelectItem value="indosat">Indosat Ooredoo</SelectItem>
                          <SelectItem value="twilio">Twilio</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>API Endpoint</Label>
                      <Input defaultValue="https://api.telkomsel.com/sms" />
                    </div>
                    <div className="space-y-2">
                      <Label>API Key</Label>
                      <div className="flex gap-2">
                        <Input type="password" placeholder="••••••••••••••••" />
                        <Button variant="outline">Test</Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Sender ID</Label>
                      <Input defaultValue="BANK" />
                    </div>
                    <div className="space-y-2">
                      <Label>Daily SMS Limit</Label>
                      <Input type="number" defaultValue="10000" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Push Notification Settings
                    </CardTitle>
                    <CardDescription>Mobile app push notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Push Service Provider</Label>
                      <Select defaultValue="firebase">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="firebase">Firebase Cloud Messaging</SelectItem>
                          <SelectItem value="apns">Apple Push Notification</SelectItem>
                          <SelectItem value="onesignal">OneSignal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Firebase Server Key</Label>
                      <div className="flex gap-2">
                        <Input type="password" placeholder="••••••••••••••••" />
                        <Button variant="outline">Test</Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Push Notification Icon</Label>
                      <Input defaultValue="/icons/notification-icon.png" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Silent Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send background updates</p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Message Templates
                    </CardTitle>
                    <CardDescription>Default message templates</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Queue Confirmation SMS</Label>
                      <Textarea
                        defaultValue="Your queue number is {queueNumber}. Estimated wait time: {waitTime}. Thank you for choosing BANK."
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Queue Ready Email Subject</Label>
                      <Input defaultValue="Your Queue is Ready - BANK Service" />
                    </div>
                    <div className="space-y-2">
                      <Label>Appointment Reminder</Label>
                      <Textarea
                        defaultValue="Reminder: Your appointment at BANK {branchName} is scheduled for {date} at {time}."
                        rows={3}
                      />
                    </div>
                    <Button className="w-full" variant="outline">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview Templates
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Save/Reset Actions */}
            <div className="flex justify-between items-center pt-6 border-t">
              <div className="text-sm text-muted-foreground">
                Last saved: {new Date().toLocaleString('id-ID')}
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  Reset to Default
                </Button>
                <Button onClick={() => toast.success('System settings saved successfully')}>
                  Save All Settings
                </Button>
              </div>
            </div>
          </Tabs>
        </TabsContent>
      </Tabs>
    </div>
  );
}
