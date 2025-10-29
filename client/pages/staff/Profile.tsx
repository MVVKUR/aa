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
import { User, Edit3, Shield, Bell, Clock, Download, Calendar, TrendingUp, Award, Users, Target, Settings, Phone, Mail, MapPin, Briefcase, Star, CheckCircle, AlertCircle, FileText } from 'lucide-react';

export default function StaffProfile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  
  // Profile data state
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || 'jane.smith@bank.co.id',
    employeeId: user?.employeeId || '',
    branch: user?.branch || '',
    position: 'Customer Service Representative',
    department: 'Customer Service',
    manager: 'John Doe',
    hireDate: '2022-01-15',
    workLocation: 'Jakarta Sudirman Branch',
    shiftPreference: 'morning',
    skills: ['Customer Service', 'Banking Products', 'Digital Banking'],
    certifications: ['BANK Banking Certificate', 'Customer Service Excellence'],
    emergencyContact: '08123456789',
    emergencyContactName: 'Jane Doe',
    relationship: 'Spouse'
  });

  // Performance data
  const performanceData = {
    currentRating: 4.8,
    currentMonth: {
      customersServed: 145,
      avgServiceTime: '4.2 minutes',
      customerSatisfaction: 94,
      targetsAchieved: 12,
      totalTargets: 15
    },
    yearToDate: {
      customersServed: 1847,
      avgServiceTime: '4.5 minutes',
      customerSatisfaction: 92,
      targetsAchieved: 156,
      totalTargets: 180
    },
    monthlyTrends: [
      { month: 'Jan', score: 4.7, customers: 156 },
      { month: 'Feb', score: 4.6, customers: 148 },
      { month: 'Mar', score: 4.8, customers: 162 },
      { month: 'Apr', score: 4.9, customers: 145 }
    ]
  };

  // Schedule data
  const scheduleData = {
    currentShift: 'Morning (08:00 - 16:00)',
    nextShift: 'Morning (08:00 - 16:00)',
    weeklyHours: 40,
    overtime: 8,
    breaks: {
      lunch: '12:00 - 13:00',
      break1: '10:00 - 10:15',
      break2: '14:00 - 14:15'
    },
    upcomingSchedule: [
      { date: '2024-01-16', shift: 'Morning', hours: 8, status: 'scheduled' },
      { date: '2024-01-17', shift: 'Morning', hours: 8, status: 'scheduled' },
      { date: '2024-01-18', shift: 'Off', hours: 0, status: 'off' },
      { date: '2024-01-19', shift: 'Morning', hours: 8, status: 'scheduled' },
      { date: '2024-01-20', shift: 'Afternoon', hours: 8, status: 'scheduled' }
    ]
  };

  // Training and development
  const trainingData = [
    {
      id: 'TR001',
      title: 'Advanced Customer Service',
      status: 'completed',
      completionDate: '2024-01-10',
      score: 92,
      provider: 'BANK Learning Center'
    },
    {
      id: 'TR002',
      title: 'Digital Banking Solutions',
      status: 'in-progress',
      progress: 75,
      dueDate: '2024-01-30',
      provider: 'BANK Learning Center'
    },
    {
      id: 'TR003',
      title: 'Risk Management Basics',
      status: 'pending',
      startDate: '2024-02-01',
      provider: 'External Provider'
    }
  ];

  // Goals and objectives
  const goalsData = [
    {
      id: 'G001',
      title: 'Customer Satisfaction Target',
      target: 95,
      current: 94,
      deadline: '2024-01-31',
      status: 'on-track'
    },
    {
      id: 'G002',
      title: 'Monthly Customer Service Count',
      target: 150,
      current: 145,
      deadline: '2024-01-31',
      status: 'on-track'
    },
    {
      id: 'G003',
      title: 'Product Sales Target',
      target: 20,
      current: 12,
      deadline: '2024-01-31',
      status: 'behind'
    }
  ];

  // Preferences state
  const [preferences, setPreferences] = useState({
    notifications: {
      scheduleChanges: true,
      performanceUpdates: true,
      trainingReminders: true,
      systemUpdates: false
    },
    communication: {
      preferredChannel: 'email',
      language: 'id'
    },
    privacy: {
      profileVisible: true,
      performanceVisible: true
    }
  });

  const handleSaveProfile = () => {
    toast.success('Profile updated successfully');
    setIsEditing(false);
  };

  const handleExportData = () => {
    const dataToExport = {
      profile: profileData,
      performance: performanceData,
      schedule: scheduleData,
      training: trainingData,
      goals: goalsData,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `staff-profile-${user?.employeeId}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast.success('Staff profile data exported successfully');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'on-track': return 'bg-green-100 text-green-800';
      case 'behind': return 'bg-red-100 text-red-800';
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'off': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Staff Profile</h1>
          <p className="text-muted-foreground">Manage your professional information and career development</p>
        </div>
        <div className="flex gap-2">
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
                <Badge variant="outline">{user?.branch}</Badge>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>
            </div>
            <div className="ml-auto text-right space-y-2">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="text-2xl font-bold">{performanceData.currentRating}</span>
                <span className="text-muted-foreground">/5.0</span>
              </div>
              <p className="text-sm text-muted-foreground">Performance Rating</p>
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
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="schedule" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Schedule
          </TabsTrigger>
          <TabsTrigger value="development" className="flex items-center gap-2">
            <Award className="h-4 w-4" />
            Development
          </TabsTrigger>
          <TabsTrigger value="goals" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Goals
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
                  Work Information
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
                  <Label htmlFor="branch">Branch</Label>
                  <Input
                    id="branch"
                    value={profileData.branch}
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manager">Direct Manager</Label>
                  <Input
                    id="manager"
                    value={profileData.manager}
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

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Skills & Certifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Skills</Label>
                  <div className="flex flex-wrap gap-2">
                    {profileData.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Certifications</Label>
                  <div className="space-y-2">
                    {profileData.certifications.map((cert, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Current Month</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performanceData.currentMonth.customersServed}</div>
                <p className="text-xs text-muted-foreground">Customers Served</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Service Time</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performanceData.currentMonth.avgServiceTime}</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Satisfaction</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performanceData.currentMonth.customerSatisfaction}%</div>
                <p className="text-xs text-muted-foreground">Customer rating</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Targets Met</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performanceData.currentMonth.targetsAchieved}/{performanceData.currentMonth.totalTargets}</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Performance Trends</CardTitle>
                <CardDescription>Your performance over the last 4 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData.monthlyTrends.map((month) => (
                    <div key={month.month} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 text-sm font-medium">{month.month}</div>
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{month.score}</span>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {month.customers} customers
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Year to Date Performance</CardTitle>
                <CardDescription>Cumulative performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Customers Served</span>
                    <span className="font-medium">{performanceData.yearToDate.customersServed}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Avg Service Time</span>
                    <span className="font-medium">{performanceData.yearToDate.avgServiceTime}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Customer Satisfaction</span>
                    <span className="font-medium">{performanceData.yearToDate.customerSatisfaction}%</span>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Targets Achievement</span>
                    <span className="font-medium">
                      {Math.round((performanceData.yearToDate.targetsAchieved / performanceData.yearToDate.totalTargets) * 100)}%
                    </span>
                  </div>
                  <Progress 
                    value={(performanceData.yearToDate.targetsAchieved / performanceData.yearToDate.totalTargets) * 100} 
                    className="h-2"
                  />
                  <p className="text-xs text-muted-foreground">
                    {performanceData.yearToDate.targetsAchieved} of {performanceData.yearToDate.totalTargets} targets achieved
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Schedule Tab */}
        <TabsContent value="schedule" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Current Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Current Shift</Label>
                  <div className="text-lg font-semibold">{scheduleData.currentShift}</div>
                </div>
                <div className="space-y-2">
                  <Label>Next Shift</Label>
                  <div className="text-lg font-semibold">{scheduleData.nextShift}</div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Weekly Hours</Label>
                    <div className="text-2xl font-bold">{scheduleData.weeklyHours}h</div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Overtime</Label>
                    <div className="text-2xl font-bold">{scheduleData.overtime}h</div>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label>Break Schedule</Label>
                  <div className="space-y-1 text-sm">
                    <div>Lunch: {scheduleData.breaks.lunch}</div>
                    <div>Morning Break: {scheduleData.breaks.break1}</div>
                    <div>Afternoon Break: {scheduleData.breaks.break2}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Upcoming Schedule</CardTitle>
                <CardDescription>Next 5 days schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {scheduleData.upcomingSchedule.map((day) => (
                    <div key={day.date} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{new Date(day.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' })}</div>
                        <div className="text-sm text-muted-foreground">{day.shift} Shift</div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(day.status)}>
                          {day.status}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-1">{day.hours}h</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Development Tab */}
        <TabsContent value="development" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Training & Development
              </CardTitle>
              <CardDescription>Your learning journey and skill development</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trainingData.map((training) => (
                  <div key={training.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{training.title}</h4>
                        <p className="text-sm text-muted-foreground">{training.provider}</p>
                      </div>
                      <Badge className={getStatusColor(training.status)}>
                        {training.status}
                      </Badge>
                    </div>
                    {training.status === 'completed' && (
                      <div className="flex items-center gap-4 text-sm">
                        <span>Completed: {training.completionDate}</span>
                        <span>Score: {training.score}%</span>
                      </div>
                    )}
                    {training.status === 'in-progress' && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{training.progress}%</span>
                        </div>
                        <Progress value={training.progress} className="h-2" />
                        <p className="text-sm text-muted-foreground">Due: {training.dueDate}</p>
                      </div>
                    )}
                    {training.status === 'pending' && (
                      <div className="text-sm text-muted-foreground">
                        Start Date: {training.startDate}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Goals Tab */}
        <TabsContent value="goals" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Goals & Objectives
              </CardTitle>
              <CardDescription>Track your current goals and objectives</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {goalsData.map((goal) => (
                  <div key={goal.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{goal.title}</h4>
                        <p className="text-sm text-muted-foreground">Deadline: {goal.deadline}</p>
                      </div>
                      <Badge className={getStatusColor(goal.status)}>
                        {goal.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{goal.current} / {goal.target}</span>
                      </div>
                      <Progress value={(goal.current / goal.target) * 100} className="h-2" />
                      <p className="text-sm text-muted-foreground">
                        {Math.round((goal.current / goal.target) * 100)}% complete
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Schedule Changes</Label>
                    <p className="text-sm text-muted-foreground">Get notified of schedule updates</p>
                  </div>
                  <Switch
                    checked={preferences.notifications.scheduleChanges}
                    onCheckedChange={(checked) => 
                      setPreferences(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, scheduleChanges: checked }
                      }))
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Performance Updates</Label>
                    <p className="text-sm text-muted-foreground">Receive performance feedback</p>
                  </div>
                  <Switch
                    checked={preferences.notifications.performanceUpdates}
                    onCheckedChange={(checked) => 
                      setPreferences(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, performanceUpdates: checked }
                      }))
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Training Reminders</Label>
                    <p className="text-sm text-muted-foreground">Get training deadlines and reminders</p>
                  </div>
                  <Switch
                    checked={preferences.notifications.trainingReminders}
                    onCheckedChange={(checked) => 
                      setPreferences(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, trainingReminders: checked }
                      }))
                    }
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Communication Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Preferred Language</Label>
                  <Select
                    value={preferences.communication.language}
                    onValueChange={(value) => 
                      setPreferences(prev => ({
                        ...prev,
                        communication: { ...prev.communication, language: value }
                      }))
                    }
                  >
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
                  <Label>Preferred Communication Channel</Label>
                  <Select
                    value={preferences.communication.preferredChannel}
                    onValueChange={(value) => 
                      setPreferences(prev => ({
                        ...prev,
                        communication: { ...prev.communication, preferredChannel: value }
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                      <SelectItem value="app">Mobile App</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Privacy Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Profile Visibility</Label>
                    <p className="text-sm text-muted-foreground">Allow colleagues to view your profile</p>
                  </div>
                  <Switch
                    checked={preferences.privacy.profileVisible}
                    onCheckedChange={(checked) => 
                      setPreferences(prev => ({
                        ...prev,
                        privacy: { ...prev.privacy, profileVisible: checked }
                      }))
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Performance Visibility</Label>
                    <p className="text-sm text-muted-foreground">Show performance metrics to team</p>
                  </div>
                  <Switch
                    checked={preferences.privacy.performanceVisible}
                    onCheckedChange={(checked) => 
                      setPreferences(prev => ({
                        ...prev,
                        privacy: { ...prev.privacy, performanceVisible: checked }
                      }))
                    }
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Data Export
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Download your professional data including performance, training, and goals.
                </p>
                <Button onClick={handleExportData} className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Export Staff Data
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
