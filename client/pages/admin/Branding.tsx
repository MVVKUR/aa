import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import {
  Building2,
  Eye,
  Star,
  FileText,
  Monitor,
  Settings,
  Upload,
  Download,
  Trash2,
  CheckCircle,
  Globe,
  Palette,
  Type,
  Layout,
  Zap,
  Save,
  RotateCcw,
  Smartphone,
  Tablet,
  Laptop,
  Copy,
  Check,
  ImageIcon,
  Paintbrush,
  Sun,
  Moon,
  Contrast,
  Accessibility,
  RefreshCw,
  AlertTriangle,
  Info,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Search,
  Filter,
  SortAsc,
  SortDesc,
  Grid,
  List,
  MoreHorizontal,
  Plus,
  Minus,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Link,
  Unlink,
  Clock
} from 'lucide-react';

export default function AdminBranding() {
  const [activeTab, setActiveTab] = useState('organization');
  const [previewMode, setPreviewMode] = useState('desktop');
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // File upload refs
  const primaryRef = useRef<HTMLInputElement>(null);
  const secondaryRef = useRef<HTMLInputElement>(null);
  const faviconRef = useRef<HTMLInputElement>(null);
  const watermarkRef = useRef<HTMLInputElement>(null);
  const loginBackgroundRef = useRef<HTMLInputElement>(null);
  const mobileLogoRef = useRef<HTMLInputElement>(null);
  const printLogoRef = useRef<HTMLInputElement>(null);
  const emailHeaderRef = useRef<HTMLInputElement>(null);
  const loadingSpinnerRef = useRef<HTMLInputElement>(null);

  const fileInputRefs = {
    primary: primaryRef,
    secondary: secondaryRef,
    favicon: faviconRef,
    watermark: watermarkRef,
    loginBackground: loginBackgroundRef,
    mobileLogo: mobileLogoRef,
    printLogo: printLogoRef,
    emailHeader: emailHeaderRef,
    loadingSpinner: loadingSpinnerRef
  };

  // Branding and theme state
  const [brandingSettings, setBrandingSettings] = useState({
    organization: {
      name: 'BANK Digital Services',
      shortName: 'BANK',
      tagline: 'Melayani Dengan Setulus Hati',
      description: 'Bank terkemuka di Indonesia yang mengutamakan kepercayaan dan pelayanan terbaik untuk semua kalangan masyarakat',
      website: 'https://www.bank.co.id',
      supportEmail: 'support@bank.co.id',
      supportPhone: '1500123',
      address: 'Jl. Sudirman No. 123, Jakarta 12345, Indonesia',
      establishedYear: '1990',
      socialMedia: {
        facebook: 'https://facebook.com/bank.id',
        twitter: 'https://twitter.com/BANK_ID',
        instagram: 'https://instagram.com/bank_id',
        linkedin: 'https://linkedin.com/company/bank',
        youtube: 'https://youtube.com/BANKChannelOfficial'
      },
      businessHours: {
        weekdays: '08:00 - 16:00',
        saturday: '08:00 - 12:00',
        sunday: 'Closed',
        timezone: 'Asia/Jakarta'
      }
    },
    logos: {
      primary: '/logos/bank-logo-primary.png',
      secondary: '/logos/bank-logo-secondary.png',
      favicon: '/logos/bank-favicon.ico',
      watermark: '/logos/bank-watermark.png',
      loginBackground: '/images/bank-login-bg.jpg',
      mobileLogo: '/logos/bank-mobile.png',
      printLogo: '/logos/bank-print.png',
      emailHeader: '/logos/bank-email-header.png',
      loadingSpinner: '/logos/bank-spinner.svg'
    },
    theme: {
      mode: 'light',
      primaryColor: '#E31E24',
      primaryColorDark: '#B91C1C',
      primaryColorLight: '#FEE2E2',
      secondaryColor: '#1E40AF',
      secondaryColorDark: '#1E3A8A',
      secondaryColorLight: '#DBEAFE',
      accentColor: '#059669',
      warningColor: '#F59E0B',
      errorColor: '#DC2626',
      successColor: '#10B981',
      infoColor: '#3B82F6',
      backgroundColor: '#FFFFFF',
      backgroundColorDark: '#0F172A',
      surfaceColor: '#F8FAFC',
      surfaceColorDark: '#1E293B',
      textColor: '#1F2937',
      textColorDark: '#F1F5F9',
      textColorSecondary: '#6B7280',
      borderColor: '#E5E7EB',
      borderColorDark: '#374151',
      shadowColor: '#00000015',
      gradientStart: '#E31E24',
      gradientEnd: '#1E40AF'
    },
    typography: {
      primaryFont: 'Inter',
      secondaryFont: 'Roboto',
      monospaceFont: 'JetBrains Mono',
      fontSize: 'medium',
      fontWeight: 'normal',
      lineHeight: 'normal',
      letterSpacing: 'normal',
      fontScale: 1.0,
      readabilityMode: false
    },
    layout: {
      borderRadius: 'medium',
      spacing: 'comfortable',
      density: 'standard',
      sidebarWidth: 'standard',
      headerHeight: 'standard',
      containerWidth: 'standard',
      gridColumns: 'auto',
      cardElevation: 'medium',
      transitionSpeed: 'normal'
    },
    features: {
      darkMode: true,
      customThemes: true,
      multiLanguage: true,
      rightToLeft: false,
      animations: true,
      compactView: false,
      accessibilityMode: false,
      highContrast: false,
      reducedMotion: false,
      soundEffects: false,
      keyboardNavigation: true,
      screenReader: true,
      colorBlindSupport: false
    },
    customization: {
      allowUserThemes: true,
      allowFontChange: false,
      allowLayoutChange: true,
      showBrandWatermark: true,
      customCSS: '/* Custom CSS styles */\n.custom-brand {\n  /* Add your styles here */\n}',
      headerCustomization: true,
      footerCustomization: true,
      enableBrandingApi: true,
      themeInheritance: 'organization'
    },
    advanced: {
      cssVariables: {
        '--primary': '#E31E24',
        '--secondary': '#1E40AF',
        '--accent': '#059669',
        '--background': '#FFFFFF',
        '--foreground': '#1F2937'
      },
      breakpoints: {
        mobile: '640px',
        tablet: '768px',
        desktop: '1024px',
        widescreen: '1280px'
      },
      animations: {
        duration: '300ms',
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        enableHover: true,
        enableFocus: true
      }
    }
  });

  const handleSaveBranding = () => {
    // Validate required fields
    if (!brandingSettings.organization.name || !brandingSettings.organization.shortName) {
      toast.error('Organization name and short name are required');
      return;
    }

    // Mock save operation with progress
    const saveProgress = [
      { step: 'Validating configuration...', progress: 20 },
      { step: 'Updating organization settings...', progress: 40 },
      { step: 'Processing logo assets...', progress: 60 },
      { step: 'Applying theme changes...', progress: 80 },
      { step: 'Finalizing branding settings...', progress: 100 }
    ];

    let currentStep = 0;
    const saveInterval = setInterval(() => {
      if (currentStep < saveProgress.length) {
        toast.loading(saveProgress[currentStep].step);
        currentStep++;
      } else {
        clearInterval(saveInterval);
        toast.success('Branding settings saved successfully');
        setHasUnsavedChanges(false);
        setShowSaveDialog(false);
      }
    }, 500);
  };

  const handleFileUpload = (logoType: string) => {
    const fileInput = fileInputRefs[logoType as keyof typeof fileInputRefs];
    if (fileInput.current) {
      fileInput.current.click();
    }
  };

  const handleFileChange = (logoType: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      toast.error('Please upload a valid image file (PNG, JPG, SVG, or GIF)');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    // Mock file upload with preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const mockUrl = e.target?.result as string;
      setBrandingSettings(prev => ({
        ...prev,
        logos: {
          ...prev.logos,
          [logoType]: mockUrl
        }
      }));
      setHasUnsavedChanges(true);
      toast.success(`${logoType} logo uploaded successfully`);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = (logoType: string) => {
    setBrandingSettings(prev => ({
      ...prev,
      logos: {
        ...prev.logos,
        [logoType]: ''
      }
    }));
    setHasUnsavedChanges(true);
    toast.success(`${logoType} logo removed`);
  };

  const handleColorChange = (colorType: string, color: string) => {
    setBrandingSettings(prev => ({
      ...prev,
      theme: {
        ...prev.theme,
        [colorType]: color
      }
    }));
    setHasUnsavedChanges(true);
  };

  const handleResetTheme = () => {
    setBrandingSettings(prev => ({
      ...prev,
      theme: {
        mode: 'light',
        primaryColor: '#E31E24',
        primaryColorDark: '#B91C1C',
        primaryColorLight: '#FEE2E2',
        secondaryColor: '#1E40AF',
        secondaryColorDark: '#1E3A8A',
        secondaryColorLight: '#DBEAFE',
        accentColor: '#059669',
        warningColor: '#F59E0B',
        errorColor: '#DC2626',
        successColor: '#10B981',
        infoColor: '#3B82F6',
        backgroundColor: '#FFFFFF',
        backgroundColorDark: '#0F172A',
        surfaceColor: '#F8FAFC',
        surfaceColorDark: '#1E293B',
        textColor: '#1F2937',
        textColorDark: '#F1F5F9',
        textColorSecondary: '#6B7280',
        borderColor: '#E5E7EB',
        borderColorDark: '#374151',
        shadowColor: '#00000015',
        gradientStart: '#E31E24',
        gradientEnd: '#1E40AF'
      }
    }));
    setHasUnsavedChanges(true);
    toast.success('Theme reset to default BANK colors');
  };

  const handleExportTheme = () => {
    const themeData = {
      branding: brandingSettings,
      exportDate: new Date().toISOString(),
      version: '2.0',
      exportedBy: 'admin',
      metadata: {
        organizationName: brandingSettings.organization.name,
        primaryColor: brandingSettings.theme.primaryColor,
        logoCount: Object.values(brandingSettings.logos).filter(logo => logo).length
      }
    };

    const blob = new Blob([JSON.stringify(themeData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${brandingSettings.organization.shortName}-branding-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    toast.success('Branding configuration exported successfully');
  };

  const handleImportTheme = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const themeData = JSON.parse(e.target?.result as string);
        if (themeData.branding) {
          setBrandingSettings(themeData.branding);
          setHasUnsavedChanges(true);
          toast.success(`Branding configuration imported from ${themeData.metadata?.organizationName || 'unknown source'}`);
        } else {
          toast.error('Invalid branding file format');
        }
      } catch (error) {
        toast.error('Failed to import branding file. Please check the file format.');
      }
    };
    reader.readAsText(file);
  };

  const copyColorCode = (color: string) => {
    navigator.clipboard.writeText(color);
    toast.success('Color code copied to clipboard');
  };

  const generateColorPalette = (baseColor: string) => {
    // Simple color palette generator based on base color
    const colors = {
      primary: baseColor,
      light: baseColor + '20',
      dark: baseColor.replace('#', '#').slice(0, 7) + '80'
    };
    return colors;
  };

  const previewTheme = (themeName: string) => {
    // Mock theme preview
    toast.info(`Previewing ${themeName} theme`);
  };

  const duplicateTheme = () => {
    const timestamp = Date.now();
    setBrandingSettings(prev => ({
      ...prev,
      organization: {
        ...prev.organization,
        name: `${prev.organization.name} (Copy)`,
        shortName: `${prev.organization.shortName}_${timestamp.toString().slice(-4)}`
      }
    }));
    setHasUnsavedChanges(true);
    toast.success('Theme duplicated successfully');
  };

  const getPreviewClass = () => {
    switch (previewMode) {
      case 'mobile': return 'max-w-sm mx-auto transform transition-all duration-300';
      case 'tablet': return 'max-w-2xl mx-auto transform transition-all duration-300';
      case 'desktop': return 'w-full transform transition-all duration-300';
      default: return 'w-full transform transition-all duration-300';
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
              <Palette className="h-5 w-5 text-white" />
            </div>
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Branding & Theme Management
            </span>
          </h1>
          <p className="text-muted-foreground text-sm lg:text-base">
            Customize your organization's visual identity and user interface themes across all platforms
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={handleExportTheme} className="shrink-0">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" className="shrink-0">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          {hasUnsavedChanges && (
            <Button onClick={() => setShowSaveDialog(true)} className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shrink-0">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          )}
        </div>
      </div>

      {/* Quick Stats Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-md bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-blue-700 dark:text-blue-300 uppercase tracking-wide">Active Theme</p>
                <p className="text-xl font-bold text-blue-900 dark:text-blue-100 capitalize">{brandingSettings.theme.mode}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
                <Monitor className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-green-700 dark:text-green-300 uppercase tracking-wide">Primary Font</p>
                <p className="text-xl font-bold text-green-900 dark:text-green-100">{brandingSettings.typography.primaryFont}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center">
                <Type className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-purple-700 dark:text-purple-300 uppercase tracking-wide">Assets Uploaded</p>
                <p className="text-xl font-bold text-purple-900 dark:text-purple-100">
                  {Object.values(brandingSettings.logos).filter(logo => logo).length}/{Object.keys(brandingSettings.logos).length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center">
                <Eye className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-orange-700 dark:text-orange-300 uppercase tracking-wide">Features Active</p>
                <p className="text-xl font-bold text-orange-900 dark:text-orange-100">
                  {Object.values(brandingSettings.features).filter(Boolean).length}/{Object.keys(brandingSettings.features).length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center">
                <Settings className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Unsaved Changes Warning */}
      {hasUnsavedChanges && (
        <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 shadow-lg">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center animate-pulse">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-amber-900">Unsaved Changes Detected</p>
                  <p className="text-sm text-amber-700">Your branding configuration has pending changes that need to be saved</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button size="sm" variant="outline" onClick={handleResetTheme} className="border-amber-300 text-amber-700 hover:bg-amber-100">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                <Button size="sm" onClick={() => setShowSaveDialog(true)} className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white">
                  <Save className="h-4 w-4 mr-2" />
                  Save Now
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Configuration Panel */}
        <div className="xl:col-span-3">
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Settings className="h-4 w-4 text-white" />
                </div>
                <span className="text-xl font-bold">Branding Configuration</span>
              </CardTitle>
              <CardDescription className="text-base">
                Configure your organization's visual identity and theme settings across all applications
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <div className="border-b bg-white dark:bg-gray-900">
                  <div className="px-4 sm:px-6 overflow-x-auto">
                    <TabsList className="grid w-full grid-cols-6 h-12 bg-transparent">
                      <TabsTrigger value="organization" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm py-2 px-2 sm:px-4 data-[state=active]:bg-blue-100 data-[state=active]:text-blue-900 data-[state=active]:shadow-md">
                        <Building2 className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline">Organization</span>
                        <span className="sm:hidden">Org</span>
                      </TabsTrigger>
                      <TabsTrigger value="logos" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm py-2 px-2 sm:px-4 data-[state=active]:bg-green-100 data-[state=active]:text-green-900 data-[state=active]:shadow-md">
                        <ImageIcon className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline">Assets</span>
                        <span className="sm:hidden">Media</span>
                      </TabsTrigger>
                      <TabsTrigger value="colors" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm py-2 px-2 sm:px-4 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-900 data-[state=active]:shadow-md">
                        <Palette className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline">Colors</span>
                        <span className="sm:hidden">Color</span>
                      </TabsTrigger>
                      <TabsTrigger value="typography" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm py-2 px-2 sm:px-4 data-[state=active]:bg-orange-100 data-[state=active]:text-orange-900 data-[state=active]:shadow-md">
                        <Type className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline">Typography</span>
                        <span className="sm:hidden">Font</span>
                      </TabsTrigger>
                      <TabsTrigger value="layout" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm py-2 px-2 sm:px-4 data-[state=active]:bg-red-100 data-[state=active]:text-red-900 data-[state=active]:shadow-md">
                        <Layout className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline">Layout</span>
                        <span className="sm:hidden">UI</span>
                      </TabsTrigger>
                      <TabsTrigger value="advanced" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm py-2 px-2 sm:px-4 data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900 data-[state=active]:shadow-md">
                        <Settings className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline">Advanced</span>
                        <span className="sm:hidden">More</span>
                      </TabsTrigger>
                    </TabsList>
                  </div>
                </div>

                <div className="p-4 sm:p-6 max-h-[80vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                  {/* Hidden file inputs */}
                  {Object.keys(fileInputRefs).map(logoType => (
                    <input
                      key={logoType}
                      ref={fileInputRefs[logoType as keyof typeof fileInputRefs]}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileChange(logoType, e)}
                    />
                  ))}
                  {/* Organization Tab */}
                  <TabsContent value="organization" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Basic Information */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Building2 className="h-5 w-5" />
                            Basic Information
                          </CardTitle>
                          <CardDescription>Core organization details displayed across the system</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="org-name">Organization Name *</Label>
                            <Input
                              id="org-name"
                              value={brandingSettings.organization.name}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: { ...prev.organization, name: e.target.value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              placeholder="BANK Digital Services Corporation"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="short-name">Short Name *</Label>
                            <Input
                              id="short-name"
                              value={brandingSettings.organization.shortName}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: { ...prev.organization, shortName: e.target.value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              placeholder="BANK"
                              maxLength={10}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="tagline">Tagline</Label>
                            <Input
                              id="tagline"
                              value={brandingSettings.organization.tagline}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: { ...prev.organization, tagline: e.target.value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              placeholder="Melayani Dengan Setulus Hati"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                              id="description"
                              value={brandingSettings.organization.description}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: { ...prev.organization, description: e.target.value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              rows={4}
                              placeholder="Brief description of your organization..."
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="established">Established Year</Label>
                            <Input
                              id="established"
                              type="number"
                              value={brandingSettings.organization.establishedYear}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: { ...prev.organization, establishedYear: e.target.value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              placeholder="1990"
                              min="1900"
                              max={new Date().getFullYear()}
                            />
                          </div>
                        </CardContent>
                      </Card>

                      {/* Contact Information */}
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
                            <Label htmlFor="website">Website URL</Label>
                            <div className="flex">
                              <Input
                                id="website"
                                type="url"
                                value={brandingSettings.organization.website}
                                onChange={(e) => {
                                  setBrandingSettings(prev => ({
                                    ...prev,
                                    organization: { ...prev.organization, website: e.target.value }
                                  }));
                                  setHasUnsavedChanges(true);
                                }}
                                placeholder="https://www.bank.co.id"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                className="ml-2"
                                onClick={() => window.open(brandingSettings.organization.website, '_blank')}
                                disabled={!brandingSettings.organization.website}
                              >
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="support-email">Support Email</Label>
                            <Input
                              id="support-email"
                              type="email"
                              value={brandingSettings.organization.supportEmail}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: { ...prev.organization, supportEmail: e.target.value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              placeholder="support@bank.co.id"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="support-phone">Support Phone</Label>
                            <Input
                              id="support-phone"
                              value={brandingSettings.organization.supportPhone}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: { ...prev.organization, supportPhone: e.target.value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              placeholder="1500046"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Textarea
                              id="address"
                              value={brandingSettings.organization.address}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: { ...prev.organization, address: e.target.value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              rows={3}
                              placeholder="Full organization address..."
                            />
                          </div>
                        </CardContent>
                      </Card>

                      {/* Business Hours */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Clock className="h-5 w-5" />
                            Business Hours
                          </CardTitle>
                          <CardDescription>Operating hours for customer service</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="weekdays">Weekdays (Mon-Fri)</Label>
                            <Input
                              id="weekdays"
                              value={brandingSettings.organization.businessHours.weekdays}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: {
                                    ...prev.organization,
                                    businessHours: { ...prev.organization.businessHours, weekdays: e.target.value }
                                  }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              placeholder="08:00 - 16:00"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="saturday">Saturday</Label>
                            <Input
                              id="saturday"
                              value={brandingSettings.organization.businessHours.saturday}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: {
                                    ...prev.organization,
                                    businessHours: { ...prev.organization.businessHours, saturday: e.target.value }
                                  }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              placeholder="08:00 - 12:00"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="sunday">Sunday</Label>
                            <Input
                              id="sunday"
                              value={brandingSettings.organization.businessHours.sunday}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: {
                                    ...prev.organization,
                                    businessHours: { ...prev.organization.businessHours, sunday: e.target.value }
                                  }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              placeholder="Closed"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="timezone">Timezone</Label>
                            <Select
                              value={brandingSettings.organization.businessHours.timezone}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  organization: {
                                    ...prev.organization,
                                    businessHours: { ...prev.organization.businessHours, timezone: value }
                                  }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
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
                        </CardContent>
                      </Card>

                      {/* Social Media */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Link className="h-5 w-5" />
                            Social Media Links
                          </CardTitle>
                          <CardDescription>Social media presence and links</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {Object.entries(brandingSettings.organization.socialMedia).map(([platform, url]) => (
                            <div key={platform} className="space-y-2">
                              <Label htmlFor={platform} className="capitalize">{platform}</Label>
                              <div className="flex">
                                <Input
                                  id={platform}
                                  type="url"
                                  value={url}
                                  onChange={(e) => {
                                    setBrandingSettings(prev => ({
                                      ...prev,
                                      organization: {
                                        ...prev.organization,
                                        socialMedia: { ...prev.organization.socialMedia, [platform]: e.target.value }
                                      }
                                    }));
                                    setHasUnsavedChanges(true);
                                  }}
                                  placeholder={`https://${platform}.com/...`}
                                />
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="ml-2"
                                  onClick={() => window.open(url, '_blank')}
                                  disabled={!url}
                                >
                                  <ExternalLink className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </div>

                    {/* Organization Preview */}
                    <Card className="mt-6">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Eye className="h-5 w-5" />
                          Organization Preview
                        </CardTitle>
                        <CardDescription>Preview how your organization information will appear</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="p-6 bg-gradient-to-r from-blue-50 to-orange-50 rounded-lg space-y-4">
                          <div className="text-center">
                            <h2 className="text-2xl font-bold text-blue-900">{brandingSettings.organization.shortName}</h2>
                            <h3 className="text-lg text-gray-700">{brandingSettings.organization.name}</h3>
                            <p className="text-blue-600 italic mt-2">{brandingSettings.organization.tagline}</p>
                          </div>
                          <Separator />
                          <div className="grid md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <h4 className="font-semibold mb-2">Contact</h4>
                              <p>{brandingSettings.organization.supportPhone}</p>
                              <p>{brandingSettings.organization.supportEmail}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold mb-2">Hours</h4>
                              <p>Mon-Fri: {brandingSettings.organization.businessHours.weekdays}</p>
                              <p>Saturday: {brandingSettings.organization.businessHours.saturday}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold mb-2">Established</h4>
                              <p>{brandingSettings.organization.establishedYear}</p>
                              <p>{brandingSettings.organization.businessHours.timezone}</p>
                            </div>
                          </div>
                          <div>
                            <p className="text-gray-600">{brandingSettings.organization.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Logos/Assets Tab */}
                  <TabsContent value="logos" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Primary Logos */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <ImageIcon className="h-5 w-5" />
                            Primary Brand Assets
                          </CardTitle>
                          <CardDescription>Main logos used throughout the system</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          {Object.entries({
                            primary: { label: 'Primary Logo', size: 'w-40 h-24', desc: 'Main logo for light backgrounds', format: 'PNG/SVG, 400x200px' },
                            secondary: { label: 'Secondary Logo', size: 'w-40 h-24', desc: 'Logo for dark backgrounds', format: 'PNG/SVG, 400x200px' },
                            favicon: { label: 'Favicon', size: 'w-16 h-16', desc: 'Browser icon', format: 'ICO/PNG, 32x32px' }
                          }).map(([key, config]) => (
                            <div key={key} className="space-y-3 p-4 border rounded-lg">
                              <div className="flex items-center justify-between">
                                <div>
                                  <Label className="text-base font-medium">{config.label}</Label>
                                  <p className="text-sm text-muted-foreground">{config.desc}</p>
                                  <p className="text-xs text-muted-foreground">{config.format}</p>
                                </div>
                                <Badge variant="outline" className="text-xs">
                                  {brandingSettings.logos[key as keyof typeof brandingSettings.logos] ? 'Uploaded' : 'Missing'}
                                </Badge>
                              </div>

                              <div className="flex items-center gap-4">
                                <div className={`border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center ${
                                  key === 'secondary' ? 'bg-gray-800' : 'bg-gray-50'
                                } ${config.size}`}>
                                  {brandingSettings.logos[key as keyof typeof brandingSettings.logos] ? (
                                    <img
                                      src={brandingSettings.logos[key as keyof typeof brandingSettings.logos]}
                                      alt={config.label}
                                      className="max-w-full max-h-full object-contain"
                                    />
                                  ) : (
                                    <span className={`text-sm text-center ${key === 'secondary' ? 'text-gray-400' : 'text-gray-400'}`}>
                                      No {config.label}
                                    </span>
                                  )}
                                </div>

                                <div className="flex flex-col gap-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleFileUpload(key)}
                                  >
                                    <Upload className="h-4 w-4 mr-2" />
                                    Upload
                                  </Button>
                                  {brandingSettings.logos[key as keyof typeof brandingSettings.logos] && (
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => handleRemoveLogo(key)}
                                    >
                                      <Trash2 className="h-4 w-4 mr-2" />
                                      Remove
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      {/* Supporting Assets */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            Supporting Assets
                          </CardTitle>
                          <CardDescription>Additional brand assets and backgrounds</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          {Object.entries({
                            watermark: { label: 'Watermark', size: 'w-32 h-20', desc: 'Semi-transparent overlay', format: 'PNG with transparency' },
                            loginBackground: { label: 'Login Background', size: 'w-40 h-24', desc: 'Login page backdrop', format: 'JPG/PNG, 1920x1080px' },
                            mobileLogo: { label: 'Mobile Logo', size: 'w-24 h-24', desc: 'App icon', format: 'PNG, 512x512px' },
                            printLogo: { label: 'Print Logo', size: 'w-32 h-20', desc: 'High-res for printing', format: 'PNG/PDF, 300 DPI' },
                            emailHeader: { label: 'Email Header', size: 'w-40 h-16', desc: 'Email template header', format: 'PNG, 600x200px' }
                          }).map(([key, config]) => (
                            <div key={key} className="space-y-3 p-4 border rounded-lg">
                              <div className="flex items-center justify-between">
                                <div>
                                  <Label className="text-base font-medium">{config.label}</Label>
                                  <p className="text-sm text-muted-foreground">{config.desc}</p>
                                  <p className="text-xs text-muted-foreground">{config.format}</p>
                                </div>
                                <Badge variant="outline" className="text-xs">
                                  {brandingSettings.logos[key as keyof typeof brandingSettings.logos] ? 'Uploaded' : 'Missing'}
                                </Badge>
                              </div>

                              <div className="flex items-center gap-4">
                                <div className={`border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center ${
                                  key === 'loginBackground' ? 'bg-gradient-to-br from-blue-100 to-orange-100' :
                                  key === 'watermark' ? 'bg-gray-100' : 'bg-gray-50'
                                } ${config.size}`}>
                                  {brandingSettings.logos[key as keyof typeof brandingSettings.logos] ? (
                                    <img
                                      src={brandingSettings.logos[key as keyof typeof brandingSettings.logos]}
                                      alt={config.label}
                                      className={`max-w-full max-h-full object-contain ${key === 'watermark' ? 'opacity-30' : ''}`}
                                    />
                                  ) : (
                                    <span className="text-gray-400 text-sm text-center">
                                      No {config.label}
                                    </span>
                                  )}
                                </div>

                                <div className="flex flex-col gap-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleFileUpload(key)}
                                  >
                                    <Upload className="h-4 w-4 mr-2" />
                                    Upload
                                  </Button>
                                  {brandingSettings.logos[key as keyof typeof brandingSettings.logos] && (
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => handleRemoveLogo(key)}
                                    >
                                      <Trash2 className="h-4 w-4 mr-2" />
                                      Remove
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </div>

                    {/* Enhanced Asset Management Tools */}
                    <Card className="shadow-lg border-0">
                      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-950">
                        <CardTitle className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                            <Settings className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <span className="text-xl font-bold">Asset Management</span>
                            <p className="text-sm text-muted-foreground mt-1">Advanced tools for managing and optimizing your brand assets</p>
                          </div>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                          {/* Bulk Actions Section */}
                          <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                                <Download className="h-4 w-4 text-blue-600" />
                              </div>
                              <h4 className="font-semibold text-lg">Bulk Actions</h4>
                            </div>

                            <div className="space-y-3">
                              <Button variant="outline" className="w-full justify-start hover:bg-blue-50 hover:border-blue-200 group">
                                <Download className="h-4 w-4 mr-3 group-hover:text-blue-600" />
                                <div className="text-left">
                                  <div className="font-medium">Download All Assets</div>
                                  <div className="text-xs text-gray-500">Export complete asset package</div>
                                </div>
                              </Button>

                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="outline" className="w-full justify-start hover:bg-green-50 hover:border-green-200 group">
                                    <Upload className="h-4 w-4 mr-3 group-hover:text-green-600" />
                                    <div className="text-left">
                                      <div className="font-medium">Bulk Upload</div>
                                      <div className="text-xs text-gray-500">Upload multiple assets at once</div>
                                    </div>
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader className="space-y-3">
                                    <div className="flex items-center gap-3">
                                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                                        <Upload className="h-6 w-6 text-white" />
                                      </div>
                                      <div>
                                        <DialogTitle className="text-xl">Bulk Upload Assets</DialogTitle>
                                        <DialogDescription>
                                          Upload multiple brand assets simultaneously with smart file recognition
                                        </DialogDescription>
                                      </div>
                                    </div>
                                  </DialogHeader>
                                  <div className="space-y-6">
                                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-green-400 hover:bg-green-50 transition-colors cursor-pointer">
                                      <Upload className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                      <h3 className="text-lg font-semibold mb-2">Drop files here or browse</h3>
                                      <p className="text-gray-600 mb-4">Support for PNG, JPG, SVG, ICO files up to 5MB each</p>
                                      <Button variant="outline" className="mb-4">
                                        <Search className="h-4 w-4 mr-2" />
                                        Browse Files
                                      </Button>
                                    </div>

                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                      <h4 className="font-medium text-blue-900 mb-2">📁 Smart File Recognition</h4>
                                      <div className="text-sm text-blue-700 space-y-1">
                                        <p>• <strong>primary.png/svg</strong> → Primary Bank Logo</p>
                                      <p>• <strong>secondary.png/svg</strong> → Secondary Bank Logo</p>
                                      <p>• <strong>favicon.ico</strong> → Bank Favicon</p>
                                      <p>• <strong>watermark.png</strong> → Bank Watermark</p>
                                      <p>• <strong>background.jpg</strong> → Bank Login Background</p>
                                      </div>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>

                              <Button variant="outline" className="w-full justify-start hover:bg-red-50 hover:border-red-200 group">
                                <Trash2 className="h-4 w-4 mr-3 group-hover:text-red-600" />
                                <div className="text-left">
                                  <div className="font-medium">Clear All Assets</div>
                                  <div className="text-xs text-gray-500">Remove all uploaded assets</div>
                                </div>
                              </Button>
                            </div>
                          </div>

                          {/* Optimization Section */}
                          <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
                                <RefreshCw className="h-4 w-4 text-orange-600" />
                              </div>
                              <h4 className="font-semibold text-lg">Optimization</h4>
                            </div>

                            <div className="space-y-3">
                              <Button variant="outline" className="w-full justify-start hover:bg-orange-50 hover:border-orange-200 group">
                                <RefreshCw className="h-4 w-4 mr-3 group-hover:text-orange-600" />
                                <div className="text-left">
                                  <div className="font-medium">Optimize Images</div>
                                  <div className="text-xs text-gray-500">Compress and optimize all assets</div>
                                </div>
                              </Button>

                              <Button variant="outline" className="w-full justify-start hover:bg-purple-50 hover:border-purple-200 group">
                                <Maximize className="h-4 w-4 mr-3 group-hover:text-purple-600" />
                                <div className="text-left">
                                  <div className="font-medium">Resize Assets</div>
                                  <div className="text-xs text-gray-500">Auto-resize to standard dimensions</div>
                                </div>
                              </Button>

                              <Button variant="outline" className="w-full justify-start hover:bg-indigo-50 hover:border-indigo-200 group">
                                <Contrast className="h-4 w-4 mr-3 group-hover:text-indigo-600" />
                                <div className="text-left">
                                  <div className="font-medium">Format Converter</div>
                                  <div className="text-xs text-gray-500">Convert between PNG, SVG, WebP</div>
                                </div>
                              </Button>
                            </div>
                          </div>

                          {/* Guidelines & Quality Section */}
                          <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              </div>
                              <h4 className="font-semibold text-lg">Quality Guidelines</h4>
                            </div>

                            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 space-y-3">
                              <div className="space-y-2">
                                <h5 className="font-medium text-green-900">📏 Recommended Specs</h5>
                                <div className="text-sm text-green-700 space-y-1">
                                  <div className="flex items-center gap-2">
                                    <CheckCircle className="h-3 w-3 text-green-600" />
                                    <span>PNG/SVG for logos with transparency</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <CheckCircle className="h-3 w-3 text-green-600" />
                                    <span>SVG preferred for infinite scalability</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <CheckCircle className="h-3 w-3 text-green-600" />
                                    <span>Maximum file size: 5MB per asset</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <CheckCircle className="h-3 w-3 text-green-600" />
                                    <span>Maintain original aspect ratios</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <CheckCircle className="h-3 w-3 text-green-600" />
                                    <span>Primary logo: 400×200px minimum</span>
                                  </div>
                                </div>
                              </div>

                              <Separator className="bg-green-200" />

                              <div className="space-y-2">
                                <h5 className="font-medium text-green-900">🎨 Best Practices</h5>
                                <div className="text-sm text-green-700 space-y-1">
                                  <p>• Test logos on both light and dark backgrounds</p>
                                  <p>• Ensure readability at small sizes</p>
                                  <p>• Use consistent branding across all assets</p>
                                  <p>• Maintain high resolution for print materials</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Asset Statistics */}
                        <Separator className="my-6" />

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <div className="text-2xl font-bold text-blue-900">
                              {Object.values(brandingSettings.logos).filter(logo => logo).length}
                            </div>
                            <div className="text-sm text-blue-700">Assets Uploaded</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                            <div className="text-2xl font-bold text-green-900">
                              {Object.keys(brandingSettings.logos).length}
                            </div>
                            <div className="text-sm text-green-700">Total Slots</div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                            <div className="text-2xl font-bold text-orange-900">
                              {Math.round((Object.values(brandingSettings.logos).filter(logo => logo).length / Object.keys(brandingSettings.logos).length) * 100)}%
                            </div>
                            <div className="text-sm text-orange-700">Completion</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                            <div className="text-2xl font-bold text-purple-900">
                              {Object.values(brandingSettings.logos).filter(logo => logo && logo.includes('.svg')).length}
                            </div>
                            <div className="text-sm text-purple-700">SVG Assets</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Enhanced Asset Preview Grid */}
                    <Card className="shadow-lg border-0">
                      <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-100 dark:from-purple-950 dark:to-pink-950">
                        <CardTitle className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                              <Grid className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <span className="text-xl font-bold">Asset Preview Gallery</span>
                              <p className="text-sm text-muted-foreground mt-1">Visual overview of all brand assets with interactive preview</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="hover:bg-purple-50">
                              <List className="h-4 w-4 mr-2" />
                              List View
                            </Button>
                            <Button size="sm" variant="default" className="bg-purple-600 hover:bg-purple-700">
                              <Grid className="h-4 w-4 mr-2" />
                              Grid View
                            </Button>
                          </div>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                          {Object.entries(brandingSettings.logos).map(([key, url]) => {
                            const assetName = key.replace(/([A-Z])/g, ' $1').trim();
                            const isUploaded = Boolean(url);

                            return (
                              <div
                                key={key}
                                className={`group relative aspect-square border-2 rounded-xl p-3 flex flex-col items-center justify-center transition-all duration-300 hover:shadow-lg cursor-pointer ${
                                  isUploaded
                                    ? 'border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 hover:border-green-300 hover:shadow-green-100'
                                    : 'border-dashed border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100'
                                }`}
                                onClick={() => !isUploaded && handleFileUpload(key)}
                              >
                                {/* Status Badge */}
                                <div className={`absolute top-2 right-2 w-3 h-3 rounded-full ${
                                  isUploaded ? 'bg-green-500' : 'bg-gray-400'
                                }`}></div>

                                {/* Asset Content */}
                                <div className="flex-1 flex items-center justify-center w-full">
                                  {isUploaded ? (
                                    <div className="relative w-full h-full">
                                      <img
                                        src={url}
                                        alt={assetName}
                                        className="max-w-full max-h-full object-contain rounded-lg"
                                      />
                                      {/* Hover Actions */}
                                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-lg transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <div className="flex gap-2">
                                          <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                                            <Eye className="h-4 w-4" />
                                          </Button>
                                          <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                                            <Download className="h-4 w-4" />
                                          </Button>
                                          <Button size="sm" variant="destructive" className="h-8 w-8 p-0" onClick={(e) => {
                                            e.stopPropagation();
                                            handleRemoveLogo(key);
                                          }}>
                                            <Trash2 className="h-4 w-4" />
                                          </Button>
                                        </div>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="text-center group-hover:scale-105 transition-transform">
                                      <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-gray-200 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                                        <Plus className="h-6 w-6 text-gray-400 group-hover:text-blue-500" />
                                      </div>
                                      <p className="text-xs text-gray-500 group-hover:text-blue-600 font-medium">
                                        Upload {assetName}
                                      </p>
                                    </div>
                                  )}
                                </div>

                                {/* Asset Label */}
                                <div className="mt-2 text-center w-full">
                                  <p className={`text-xs font-medium capitalize ${
                                    isUploaded ? 'text-green-800' : 'text-gray-600'
                                  }`}>
                                    {assetName}
                                  </p>
                                  {isUploaded && (
                                    <div className="flex items-center justify-center gap-1 mt-1">
                                      <CheckCircle className="h-3 w-3 text-green-600" />
                                      <span className="text-xs text-green-600">Ready</span>
                                    </div>
                                  )}
                                </div>

                                {/* Upload Progress (placeholder for future implementation) */}
                                {!isUploaded && (
                                  <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                                      <div className="h-full bg-blue-500 rounded-full transition-all duration-300" style={{ width: '0%' }}></div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Drag & Drop Overlay (for future implementation) */}
                        <div className="mt-6 p-6 border-2 border-dashed border-gray-300 rounded-xl text-center hover:border-blue-400 hover:bg-blue-50 transition-colors">
                          <Upload className="h-8 w-8 text-gray-400 mx-auto mb-3" />
                          <h3 className="font-medium text-gray-700 mb-1">Drop assets anywhere to upload</h3>
                          <p className="text-sm text-gray-500">
                            Drag and drop your brand assets here for quick upload, or click on individual slots above
                          </p>
                        </div>

                        {/* Asset Statistics Summary */}
                        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                                <Info className="h-4 w-4 text-blue-600" />
                              </div>
                              <div>
                                <h4 className="font-medium text-gray-900">Asset Collection Status</h4>
                                <p className="text-sm text-gray-600">
                                  {Object.values(brandingSettings.logos).filter(logo => logo).length} of {Object.keys(brandingSettings.logos).length} assets uploaded
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-blue-900">
                                {Math.round((Object.values(brandingSettings.logos).filter(logo => logo).length / Object.keys(brandingSettings.logos).length) * 100)}%
                              </div>
                              <div className="text-sm text-blue-600">Complete</div>
                            </div>
                          </div>

                          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                              style={{
                                width: `${(Object.values(brandingSettings.logos).filter(logo => logo).length / Object.keys(brandingSettings.logos).length) * 100}%`
                              }}
                            ></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Colors Tab */}
                  <TabsContent value="colors" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Primary Brand Colors */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Palette className="h-5 w-5" />
                            Primary Brand Colors
                          </CardTitle>
                          <CardDescription>Core colors that define your brand identity</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {Object.entries({
                            primaryColor: { label: 'Primary Color', desc: 'Main brand color used throughout' },
                            primaryColorDark: { label: 'Primary Dark', desc: 'Darker variant for hover states' },
                            primaryColorLight: { label: 'Primary Light', desc: 'Light variant for backgrounds' },
                            secondaryColor: { label: 'Secondary Color', desc: 'Supporting brand color' },
                            secondaryColorDark: { label: 'Secondary Dark', desc: 'Darker secondary variant' },
                            secondaryColorLight: { label: 'Secondary Light', desc: 'Light secondary variant' }
                          }).map(([key, config]) => (
                            <div key={key} className="space-y-2 p-3 border rounded-lg">
                              <div className="flex items-center justify-between">
                                <div>
                                  <Label className="text-sm font-medium">{config.label}</Label>
                                  <p className="text-xs text-muted-foreground">{config.desc}</p>
                                </div>
                                <Badge variant="outline" className="text-xs font-mono">
                                  {brandingSettings.theme[key as keyof typeof brandingSettings.theme]}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer transition-transform hover:scale-105"
                                  style={{ backgroundColor: brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string }}
                                  onClick={() => copyColorCode(brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string)}
                                  title="Click to copy color code"
                                ></div>
                                <Input
                                  type="color"
                                  value={brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string}
                                  onChange={(e) => handleColorChange(key, e.target.value)}
                                  className="w-20 h-12 cursor-pointer"
                                />
                                <Input
                                  value={brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string}
                                  onChange={(e) => handleColorChange(key, e.target.value)}
                                  className="font-mono text-sm"
                                  placeholder="#000000"
                                />
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => copyColorCode(brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string)}
                                  title="Copy color code"
                                >
                                  <Copy className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      {/* Functional Colors */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Star className="h-5 w-5" />
                            Functional Colors
                          </CardTitle>
                          <CardDescription>Colors for UI states and feedback</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {Object.entries({
                            accentColor: { label: 'Accent Color', desc: 'Highlights and call-to-action elements' },
                            successColor: { label: 'Success Color', desc: 'Success messages and confirmations' },
                            warningColor: { label: 'Warning Color', desc: 'Warning messages and cautions' },
                            errorColor: { label: 'Error Color', desc: 'Error messages and alerts' },
                            infoColor: { label: 'Info Color', desc: 'Informational messages' }
                          }).map(([key, config]) => (
                            <div key={key} className="space-y-2 p-3 border rounded-lg">
                              <div className="flex items-center justify-between">
                                <div>
                                  <Label className="text-sm font-medium">{config.label}</Label>
                                  <p className="text-xs text-muted-foreground">{config.desc}</p>
                                </div>
                                <Badge variant="outline" className="text-xs font-mono">
                                  {brandingSettings.theme[key as keyof typeof brandingSettings.theme]}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer transition-transform hover:scale-105"
                                  style={{ backgroundColor: brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string }}
                                  onClick={() => copyColorCode(brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string)}
                                ></div>
                                <Input
                                  type="color"
                                  value={brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string}
                                  onChange={(e) => handleColorChange(key, e.target.value)}
                                  className="w-20 h-12 cursor-pointer"
                                />
                                <Input
                                  value={brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string}
                                  onChange={(e) => handleColorChange(key, e.target.value)}
                                  className="font-mono text-sm"
                                />
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => copyColorCode(brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string)}
                                >
                                  <Copy className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      {/* Interface Colors */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Monitor className="h-5 w-5" />
                            Interface Colors
                          </CardTitle>
                          <CardDescription>Background and surface colors for light/dark themes</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label>Theme Mode</Label>
                            <Select
                              value={brandingSettings.theme.mode}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  theme: { ...prev.theme, mode: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="light">
                                  <div className="flex items-center gap-2">
                                    <Sun className="h-4 w-4" />
                                    Light Mode
                                  </div>
                                </SelectItem>
                                <SelectItem value="dark">
                                  <div className="flex items-center gap-2">
                                    <Moon className="h-4 w-4" />
                                    Dark Mode
                                  </div>
                                </SelectItem>
                                <SelectItem value="auto">
                                  <div className="flex items-center gap-2">
                                    <Contrast className="h-4 w-4" />
                                    Auto (System)
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {Object.entries({
                            backgroundColor: { label: 'Background', desc: 'Main background color' },
                            backgroundColorDark: { label: 'Background (Dark)', desc: 'Dark mode background' },
                            surfaceColor: { label: 'Surface', desc: 'Card and panel backgrounds' },
                            surfaceColorDark: { label: 'Surface (Dark)', desc: 'Dark mode surfaces' },
                            textColor: { label: 'Text', desc: 'Primary text color' },
                            textColorDark: { label: 'Text (Dark)', desc: 'Dark mode text' },
                            borderColor: { label: 'Border', desc: 'Border and divider color' },
                            borderColorDark: { label: 'Border (Dark)', desc: 'Dark mode borders' }
                          }).map(([key, config]) => (
                            <div key={key} className="space-y-2 p-3 border rounded-lg">
                              <div className="flex items-center justify-between">
                                <div>
                                  <Label className="text-sm font-medium">{config.label}</Label>
                                  <p className="text-xs text-muted-foreground">{config.desc}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer"
                                  style={{ backgroundColor: brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string }}
                                  onClick={() => copyColorCode(brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string)}
                                ></div>
                                <Input
                                  type="color"
                                  value={brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string}
                                  onChange={(e) => handleColorChange(key, e.target.value)}
                                  className="w-20 h-12"
                                />
                                <Input
                                  value={brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string}
                                  onChange={(e) => handleColorChange(key, e.target.value)}
                                  className="font-mono text-sm"
                                />
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => copyColorCode(brandingSettings.theme[key as keyof typeof brandingSettings.theme] as string)}
                                >
                                  <Copy className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      {/* Color Tools */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Paintbrush className="h-5 w-5" />
                            Color Tools
                          </CardTitle>
                          <CardDescription>Advanced color management and utilities</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-2">
                            <Button variant="outline" onClick={handleResetTheme}>
                              <RotateCcw className="h-4 w-4 mr-2" />
                              Reset to Default
                            </Button>
                            <Button variant="outline">
                              <Paintbrush className="h-4 w-4 mr-2" />
                              Generate Palette
                            </Button>
                            <Button variant="outline">
                              <Contrast className="h-4 w-4 mr-2" />
                              Check Contrast
                            </Button>
                            <Button variant="outline">
                              <Eye className="h-4 w-4 mr-2" />
                              Color Blind Test
                            </Button>
                          </div>

                          <Separator />

                          <div className="space-y-2">
                            <Label>Quick Presets</Label>
                            <div className="grid grid-cols-3 gap-2">
                              {[
                                { name: 'BANK Classic', primary: '#E31E24', secondary: '#1E40AF' },
                                { name: 'Blue Ocean', primary: '#0EA5E9', secondary: '#1E40AF' },
                                { name: 'Forest Green', primary: '#059669', secondary: '#047857' },
                                { name: 'Sunset Orange', primary: '#F97316', secondary: '#EA580C' },
                                { name: 'Royal Purple', primary: '#9333EA', secondary: '#7C3AED' },
                                { name: 'Midnight', primary: '#1F2937', secondary: '#374151' }
                              ].map((preset) => (
                                <Button
                                  key={preset.name}
                                  variant="outline"
                                  size="sm"
                                  className="h-auto p-2 flex flex-col items-center gap-1"
                                  onClick={() => {
                                    handleColorChange('primaryColor', preset.primary);
                                    handleColorChange('secondaryColor', preset.secondary);
                                  }}
                                >
                                  <div className="flex gap-1">
                                    <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.primary }}></div>
                                    <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.secondary }}></div>
                                  </div>
                                  <span className="text-xs">{preset.name}</span>
                                </Button>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Color Preview */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Eye className="h-5 w-5" />
                          Color Preview
                        </CardTitle>
                        <CardDescription>See how your color scheme looks in practice</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div
                          className="p-6 rounded-lg space-y-4 border"
                          style={{
                            backgroundColor: brandingSettings.theme.backgroundColor,
                            color: brandingSettings.theme.textColor,
                            borderColor: brandingSettings.theme.borderColor
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold">Sample Interface</h3>
                            <Badge style={{ backgroundColor: brandingSettings.theme.primaryColor, color: 'white' }}>
                              Primary
                            </Badge>
                          </div>

                          <div
                            className="p-4 rounded-lg"
                            style={{ backgroundColor: brandingSettings.theme.surfaceColor }}
                          >
                            <p className="mb-4">This is how your content will look with the selected colors.</p>
                            <div className="flex gap-2 flex-wrap">
                              <Button style={{ backgroundColor: brandingSettings.theme.primaryColor, color: 'white' }}>
                                Primary Action
                              </Button>
                              <Button style={{ backgroundColor: brandingSettings.theme.secondaryColor, color: 'white' }}>
                                Secondary
                              </Button>
                              <Button style={{ backgroundColor: brandingSettings.theme.successColor, color: 'white' }}>
                                Success
                              </Button>
                              <Button style={{ backgroundColor: brandingSettings.theme.warningColor, color: 'white' }}>
                                Warning
                              </Button>
                              <Button style={{ backgroundColor: brandingSettings.theme.errorColor, color: 'white' }}>
                                Error
                              </Button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div className="text-center p-3 rounded" style={{ backgroundColor: brandingSettings.theme.primaryColorLight }}>
                              <div className="w-8 h-8 rounded-full mx-auto mb-2" style={{ backgroundColor: brandingSettings.theme.primaryColor }}></div>
                              <p>Primary Theme</p>
                            </div>
                            <div className="text-center p-3 rounded" style={{ backgroundColor: brandingSettings.theme.secondaryColorLight }}>
                              <div className="w-8 h-8 rounded-full mx-auto mb-2" style={{ backgroundColor: brandingSettings.theme.secondaryColor }}></div>
                              <p>Secondary Theme</p>
                            </div>
                            <div className="text-center p-3 rounded bg-green-50">
                              <div className="w-8 h-8 rounded-full mx-auto mb-2" style={{ backgroundColor: brandingSettings.theme.successColor }}></div>
                              <p>Success States</p>
                            </div>
                            <div className="text-center p-3 rounded bg-red-50">
                              <div className="w-8 h-8 rounded-full mx-auto mb-2" style={{ backgroundColor: brandingSettings.theme.errorColor }}></div>
                              <p>Error States</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Typography Tab */}
                  <TabsContent value="typography" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Font Selection */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Type className="h-5 w-5" />
                            Font Families
                          </CardTitle>
                          <CardDescription>Choose fonts that reflect your brand personality</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label>Primary Font (Headings & UI)</Label>
                            <Select
                              value={brandingSettings.typography.primaryFont}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  typography: { ...prev.typography, primaryFont: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Inter">Inter (Modern, Clean)</SelectItem>
                                <SelectItem value="Roboto">Roboto (Google Default)</SelectItem>
                                <SelectItem value="Open Sans">Open Sans (Friendly)</SelectItem>
                                <SelectItem value="Poppins">Poppins (Rounded)</SelectItem>
                                <SelectItem value="Nunito">Nunito (Soft)</SelectItem>
                                <SelectItem value="Source Sans Pro">Source Sans Pro (Professional)</SelectItem>
                                <SelectItem value="Lato">Lato (Humanist)</SelectItem>
                                <SelectItem value="system">System Default</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Secondary Font (Body Text)</Label>
                            <Select
                              value={brandingSettings.typography.secondaryFont}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  typography: { ...prev.typography, secondaryFont: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Roboto">Roboto</SelectItem>
                                <SelectItem value="Inter">Inter</SelectItem>
                                <SelectItem value="Open Sans">Open Sans</SelectItem>
                                <SelectItem value="Source Sans Pro">Source Sans Pro</SelectItem>
                                <SelectItem value="Lato">Lato</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Monospace Font (Code)</Label>
                            <Select
                              value={brandingSettings.typography.monospaceFont}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  typography: { ...prev.typography, monospaceFont: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="JetBrains Mono">JetBrains Mono</SelectItem>
                                <SelectItem value="Fira Code">Fira Code</SelectItem>
                                <SelectItem value="Source Code Pro">Source Code Pro</SelectItem>
                                <SelectItem value="Roboto Mono">Roboto Mono</SelectItem>
                                <SelectItem value="Monaco">Monaco</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Typography Settings */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Settings className="h-5 w-5" />
                            Typography Settings
                          </CardTitle>
                          <CardDescription>Fine-tune readability and appearance</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label>Base Font Size</Label>
                            <Select
                              value={brandingSettings.typography.fontSize}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  typography: { ...prev.typography, fontSize: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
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
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  typography: { ...prev.typography, fontWeight: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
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

                          <div className="space-y-2">
                            <Label>Line Height</Label>
                            <Select
                              value={brandingSettings.typography.lineHeight}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  typography: { ...prev.typography, lineHeight: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="tight">Tight (1.25)</SelectItem>
                                <SelectItem value="normal">Normal (1.5)</SelectItem>
                                <SelectItem value="relaxed">Relaxed (1.75)</SelectItem>
                                <SelectItem value="loose">Loose (2.0)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Letter Spacing</Label>
                            <Select
                              value={brandingSettings.typography.letterSpacing}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  typography: { ...prev.typography, letterSpacing: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="tight">Tight (-0.025em)</SelectItem>
                                <SelectItem value="normal">Normal (0em)</SelectItem>
                                <SelectItem value="wide">Wide (0.025em)</SelectItem>
                                <SelectItem value="wider">Wider (0.05em)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Font Scale: {brandingSettings.typography.fontScale}</Label>
                            <Slider
                              value={[brandingSettings.typography.fontScale]}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  typography: { ...prev.typography, fontScale: value[0] }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              min={0.8}
                              max={1.4}
                              step={0.1}
                              className="w-full"
                            />
                            <div className="flex justify-between text-xs text-muted-foreground">
                              <span>Small</span>
                              <span>Normal</span>
                              <span>Large</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Readability Mode</Label>
                              <p className="text-sm text-muted-foreground">Optimize for accessibility</p>
                            </div>
                            <Switch
                              checked={brandingSettings.typography.readabilityMode}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  typography: { ...prev.typography, readabilityMode: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Typography Preview */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Eye className="h-5 w-5" />
                          Typography Preview
                        </CardTitle>
                        <CardDescription>See how your typography settings look in practice</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div
                          className="space-y-4 p-6 border rounded-lg"
                          style={{
                            fontFamily: brandingSettings.typography.primaryFont,
                            fontSize: brandingSettings.typography.fontSize === 'small' ? `${14 * brandingSettings.typography.fontScale}px` :
                                     brandingSettings.typography.fontSize === 'medium' ? `${16 * brandingSettings.typography.fontScale}px` :
                                     brandingSettings.typography.fontSize === 'large' ? `${18 * brandingSettings.typography.fontScale}px` : `${20 * brandingSettings.typography.fontScale}px`,
                            fontWeight: brandingSettings.typography.fontWeight === 'light' ? '300' :
                                       brandingSettings.typography.fontWeight === 'normal' ? '400' :
                                       brandingSettings.typography.fontWeight === 'medium' ? '500' :
                                       brandingSettings.typography.fontWeight === 'semi-bold' ? '600' : '700',
                            lineHeight: brandingSettings.typography.lineHeight === 'tight' ? '1.25' :
                                       brandingSettings.typography.lineHeight === 'normal' ? '1.5' :
                                       brandingSettings.typography.lineHeight === 'relaxed' ? '1.75' : '2.0',
                            letterSpacing: brandingSettings.typography.letterSpacing === 'tight' ? '-0.025em' :
                                         brandingSettings.typography.letterSpacing === 'normal' ? '0em' :
                                         brandingSettings.typography.letterSpacing === 'wide' ? '0.025em' : '0.05em'
                          }}
                        >
                          <h1 className="text-4xl font-bold mb-2">Heading 1 - Main Title</h1>
                          <h2 className="text-3xl font-semibold mb-2">Heading 2 - Section Title</h2>
                          <h3 className="text-2xl font-medium mb-2">Heading 3 - Subsection</h3>
                          <h4 className="text-xl font-medium mb-4">Heading 4 - Component Title</h4>

                          <div style={{ fontFamily: brandingSettings.typography.secondaryFont }}>
                            <p className="text-base mb-4">
                              This is a paragraph of body text using the secondary font family. It demonstrates how readable text appears with your selected typography settings. The paragraph includes various elements to show spacing, line height, and overall readability.
                            </p>
                            <p className="text-sm text-muted-foreground mb-4">
                              This is smaller body text, often used for captions, descriptions, and secondary information. It should maintain good readability even at a smaller size.
                            </p>
                          </div>

                          <div style={{ fontFamily: brandingSettings.typography.monospaceFont }} className="bg-gray-100 p-3 rounded text-sm">
                            <code>// This is code text using the monospace font</code><br />
                            <code>const example = "Typography preview";</code><br />
                            <code>console.log(example);</code>
                          </div>

                          <div className="flex gap-2 mt-4">
                            <Button>Primary Button</Button>
                            <Button variant="outline">Secondary Button</Button>
                            <Button variant="ghost">Ghost Button</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Layout Tab */}
                  <TabsContent value="layout" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Layout Configuration */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Layout className="h-5 w-5" />
                            Layout Settings
                          </CardTitle>
                          <CardDescription>Configure interface layout and spacing</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label>Border Radius</Label>
                            <Select
                              value={brandingSettings.layout.borderRadius}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  layout: { ...prev.layout, borderRadius: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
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
                            <Label>Spacing Scale</Label>
                            <Select
                              value={brandingSettings.layout.spacing}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  layout: { ...prev.layout, spacing: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="compact">Compact (Tight spacing)</SelectItem>
                                <SelectItem value="comfortable">Comfortable (Balanced)</SelectItem>
                                <SelectItem value="spacious">Spacious (Generous spacing)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Interface Density</Label>
                            <Select
                              value={brandingSettings.layout.density}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  layout: { ...prev.layout, density: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="compact">Compact (More content)</SelectItem>
                                <SelectItem value="standard">Standard (Balanced)</SelectItem>
                                <SelectItem value="comfortable">Comfortable (More breathing room)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Sidebar Width</Label>
                            <Select
                              value={brandingSettings.layout.sidebarWidth}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  layout: { ...prev.layout, sidebarWidth: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="narrow">Narrow (200px)</SelectItem>
                                <SelectItem value="standard">Standard (256px)</SelectItem>
                                <SelectItem value="wide">Wide (320px)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Container Width</Label>
                            <Select
                              value={brandingSettings.layout.containerWidth}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  layout: { ...prev.layout, containerWidth: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="narrow">Narrow (1024px)</SelectItem>
                                <SelectItem value="standard">Standard (1280px)</SelectItem>
                                <SelectItem value="wide">Wide (1536px)</SelectItem>
                                <SelectItem value="full">Full Width</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Card Elevation</Label>
                            <Select
                              value={brandingSettings.layout.cardElevation}
                              onValueChange={(value) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  layout: { ...prev.layout, cardElevation: value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="none">None (Flat)</SelectItem>
                                <SelectItem value="subtle">Subtle (Light shadow)</SelectItem>
                                <SelectItem value="medium">Medium (Standard shadow)</SelectItem>
                                <SelectItem value="elevated">Elevated (Strong shadow)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Feature Settings */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Zap className="h-5 w-5" />
                            Interface Features
                          </CardTitle>
                          <CardDescription>Enable or disable interface features and behaviors</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Dark Mode Support</Label>
                              <p className="text-sm text-muted-foreground">Allow users to switch themes</p>
                            </div>
                            <Switch
                              checked={brandingSettings.features.darkMode}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  features: { ...prev.features, darkMode: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>UI Animations</Label>
                              <p className="text-sm text-muted-foreground">Enable smooth transitions</p>
                            </div>
                            <Switch
                              checked={brandingSettings.features.animations}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  features: { ...prev.features, animations: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Custom Themes</Label>
                              <p className="text-sm text-muted-foreground">Allow user theme customization</p>
                            </div>
                            <Switch
                              checked={brandingSettings.features.customThemes}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  features: { ...prev.features, customThemes: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Multi-Language Support</Label>
                              <p className="text-sm text-muted-foreground">Enable internationalization</p>
                            </div>
                            <Switch
                              checked={brandingSettings.features.multiLanguage}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  features: { ...prev.features, multiLanguage: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Accessibility Mode</Label>
                              <p className="text-sm text-muted-foreground">Enhanced accessibility features</p>
                            </div>
                            <Switch
                              checked={brandingSettings.features.accessibilityMode}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  features: { ...prev.features, accessibilityMode: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>High Contrast Mode</Label>
                              <p className="text-sm text-muted-foreground">Improved visibility</p>
                            </div>
                            <Switch
                              checked={brandingSettings.features.highContrast}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  features: { ...prev.features, highContrast: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Reduced Motion</Label>
                              <p className="text-sm text-muted-foreground">Respect motion preferences</p>
                            </div>
                            <Switch
                              checked={brandingSettings.features.reducedMotion}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  features: { ...prev.features, reducedMotion: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Layout Preview */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Eye className="h-5 w-5" />
                          Layout Preview
                        </CardTitle>
                        <CardDescription>Visualize how your layout settings affect the interface</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {['Mobile', 'Tablet', 'Desktop'].map((device) => (
                            <div key={device} className="space-y-2">
                              <h4 className="font-medium text-center">{device} View</h4>
                              <div className={`border rounded-lg p-4 ${
                                device === 'Mobile' ? 'max-w-sm mx-auto' :
                                device === 'Tablet' ? 'max-w-md mx-auto' : 'w-full'
                              }`} style={{
                                borderRadius: brandingSettings.layout.borderRadius === 'none' ? '0px' :
                                           brandingSettings.layout.borderRadius === 'small' ? '4px' :
                                           brandingSettings.layout.borderRadius === 'medium' ? '8px' :
                                           brandingSettings.layout.borderRadius === 'large' ? '12px' : '16px'
                              }}>
                                <div className="space-y-3">
                                  <div className="h-4 bg-gray-200 rounded" style={{
                                    borderRadius: brandingSettings.layout.borderRadius === 'none' ? '0px' : '4px'
                                  }}></div>
                                  <div className="grid grid-cols-2 gap-2">
                                    <div className="h-8 bg-gray-100 rounded" style={{
                                      borderRadius: brandingSettings.layout.borderRadius === 'none' ? '0px' : '4px'
                                    }}></div>
                                    <div className="h-8 bg-gray-100 rounded" style={{
                                      borderRadius: brandingSettings.layout.borderRadius === 'none' ? '0px' : '4px'
                                    }}></div>
                                  </div>
                                  <div className="h-6 bg-gray-200 rounded w-3/4" style={{
                                    borderRadius: brandingSettings.layout.borderRadius === 'none' ? '0px' : '4px'
                                  }}></div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Advanced Tab */}
                  <TabsContent value="advanced" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Custom CSS */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            Custom CSS
                          </CardTitle>
                          <CardDescription>Add custom styles to override default behavior</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label>Custom CSS Code</Label>
                            <Textarea
                              value={brandingSettings.customization.customCSS}
                              onChange={(e) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  customization: { ...prev.customization, customCSS: e.target.value }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                              rows={10}
                              className="font-mono text-sm"
                              placeholder="/* Add your custom CSS here */&#10;.custom-brand {&#10;  /* Your styles */&#10;}"
                            />
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              Preview CSS
                            </Button>
                            <Button variant="outline" size="sm">
                              <Check className="h-4 w-4 mr-2" />
                              Validate
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Advanced Settings */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Settings className="h-5 w-5" />
                            Advanced Configuration
                          </CardTitle>
                          <CardDescription>Expert-level customization options</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Allow User Themes</Label>
                              <p className="text-sm text-muted-foreground">Let users create custom themes</p>
                            </div>
                            <Switch
                              checked={brandingSettings.customization.allowUserThemes}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  customization: { ...prev.customization, allowUserThemes: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Header Customization</Label>
                              <p className="text-sm text-muted-foreground">Allow header modifications</p>
                            </div>
                            <Switch
                              checked={brandingSettings.customization.headerCustomization}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  customization: { ...prev.customization, headerCustomization: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Footer Customization</Label>
                              <p className="text-sm text-muted-foreground">Allow footer modifications</p>
                            </div>
                            <Switch
                              checked={brandingSettings.customization.footerCustomization}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  customization: { ...prev.customization, footerCustomization: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Brand Watermark</Label>
                              <p className="text-sm text-muted-foreground">Show brand watermark</p>
                            </div>
                            <Switch
                              checked={brandingSettings.customization.showBrandWatermark}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  customization: { ...prev.customization, showBrandWatermark: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Branding API</Label>
                              <p className="text-sm text-muted-foreground">Enable API access</p>
                            </div>
                            <Switch
                              checked={brandingSettings.customization.enableBrandingApi}
                              onCheckedChange={(checked) => {
                                setBrandingSettings(prev => ({
                                  ...prev,
                                  customization: { ...prev.customization, enableBrandingApi: checked }
                                }));
                                setHasUnsavedChanges(true);
                              }}
                            />
                          </div>
                        </CardContent>
                      </Card>

                      {/* CSS Variables */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Monitor className="h-5 w-5" />
                            CSS Variables
                          </CardTitle>
                          <CardDescription>Define custom CSS variables for advanced theming</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {Object.entries(brandingSettings.advanced.cssVariables).map(([variable, value]) => (
                            <div key={variable} className="space-y-2">
                              <Label className="font-mono text-sm">{variable}</Label>
                              <div className="flex gap-2">
                                <Input
                                  value={value}
                                  onChange={(e) => {
                                    setBrandingSettings(prev => ({
                                      ...prev,
                                      advanced: {
                                        ...prev.advanced,
                                        cssVariables: {
                                          ...prev.advanced.cssVariables,
                                          [variable]: e.target.value
                                        }
                                      }
                                    }));
                                    setHasUnsavedChanges(true);
                                  }}
                                  className="font-mono text-sm"
                                />
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => copyColorCode(value)}
                                >
                                  <Copy className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                          <Button variant="outline" size="sm">
                            <Plus className="h-4 w-4 mr-2" />
                            Add Variable
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Import/Export */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <RefreshCw className="h-5 w-5" />
                            Import/Export
                          </CardTitle>
                          <CardDescription>Backup and share your branding configuration</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-2">
                            <Button variant="outline" onClick={handleExportTheme}>
                              <Download className="h-4 w-4 mr-2" />
                              Export Config
                            </Button>
                            <div>
                              <input
                                type="file"
                                accept=".json"
                                onChange={handleImportTheme}
                                className="hidden"
                                id="import-theme"
                              />
                              <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => document.getElementById('import-theme')?.click()}
                              >
                                <Upload className="h-4 w-4 mr-2" />
                                Import Config
                              </Button>
                            </div>
                            <Button variant="outline" onClick={duplicateTheme}>
                              <Copy className="h-4 w-4 mr-2" />
                              Duplicate
                            </Button>
                            <Button variant="outline" onClick={handleResetTheme}>
                              <RotateCcw className="h-4 w-4 mr-2" />
                              Reset All
                            </Button>
                          </div>

                          <Separator />

                          <div className="space-y-2">
                            <Label>Configuration Summary</Label>
                            <div className="text-sm space-y-1 p-3 bg-gray-50 rounded">
                              <div>Organization: {brandingSettings.organization.shortName}</div>
                              <div>Primary Color: {brandingSettings.theme.primaryColor}</div>
                              <div>Font: {brandingSettings.typography.primaryFont}</div>
                              <div>Features: {Object.values(brandingSettings.features).filter(Boolean).length}/11</div>
                              <div>Last Modified: {new Date().toLocaleDateString()}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Live Preview Panel */}
        <div className="space-y-6">
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
              <CardTitle className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <span className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                    <Eye className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-lg font-bold">Live Preview</span>
                </span>
                <div className="flex gap-1 bg-white dark:bg-gray-800 p-1 rounded-lg border">
                  <Button
                    size="sm"
                    variant={previewMode === 'desktop' ? 'default' : 'ghost'}
                    onClick={() => setPreviewMode('desktop')}
                    className={previewMode === 'desktop' ? 'bg-blue-100 text-blue-900' : ''}
                  >
                    <Monitor className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant={previewMode === 'tablet' ? 'default' : 'ghost'}
                    onClick={() => setPreviewMode('tablet')}
                    className={previewMode === 'tablet' ? 'bg-blue-100 text-blue-900' : ''}
                  >
                    <Tablet className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant={previewMode === 'mobile' ? 'default' : 'ghost'}
                    onClick={() => setPreviewMode('mobile')}
                    className={previewMode === 'mobile' ? 'bg-blue-100 text-blue-900' : ''}
                  >
                    <Smartphone className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
              <CardDescription>
                Real-time preview of your branding changes across different devices
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className={`border-2 border-dashed border-gray-200 rounded-xl p-4 transition-all duration-300 ${getPreviewClass()}`}>
                <div
                  className="min-h-[400px] rounded-lg p-6 space-y-4 shadow-inner"
                  style={{
                    backgroundColor: brandingSettings.theme.backgroundColor,
                    color: brandingSettings.theme.textColor,
                    fontFamily: brandingSettings.typography.primaryFont,
                    borderColor: brandingSettings.theme.borderColor
                  }}
                >
                  {/* Enhanced Preview content based on active tab */}
                  {activeTab === 'organization' && (
                    <div className="space-y-6">
                      <div className="text-center space-y-3 p-6 rounded-lg" style={{ backgroundColor: brandingSettings.theme.surfaceColor }}>
                        <h3 className="text-2xl font-bold text-blue-900">{brandingSettings.organization.shortName}</h3>
                        <h4 className="text-lg text-gray-700">{brandingSettings.organization.name}</h4>
                        <p className="text-blue-600 italic font-medium">{brandingSettings.organization.tagline}</p>
                        <div className="flex justify-center gap-4 text-sm text-gray-600">
                          <span>📧 {brandingSettings.organization.supportEmail}</span>
                          <span>📞 {brandingSettings.organization.supportPhone}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'logos' && (
                    <div className="space-y-6">
                      <div className="text-center space-y-4 p-6 rounded-lg" style={{ backgroundColor: brandingSettings.theme.surfaceColor }}>
                        <div className="flex justify-center gap-4">
                          {brandingSettings.logos.primary && (
                            <div className="p-4 bg-white rounded-lg shadow-sm">
                              <img
                                src={brandingSettings.logos.primary}
                                alt="Primary Logo"
                                className="h-16 w-auto object-contain"
                              />
                              <p className="text-xs text-gray-500 mt-2">Primary</p>
                            </div>
                          )}
                          {brandingSettings.logos.secondary && (
                            <div className="p-4 bg-gray-800 rounded-lg shadow-sm">
                              <img
                                src={brandingSettings.logos.secondary}
                                alt="Secondary Logo"
                                className="h-16 w-auto object-contain"
                              />
                              <p className="text-xs text-gray-300 mt-2">Secondary</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'colors' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center">
                          <div
                            className="w-full h-16 rounded-lg shadow-md"
                            style={{ backgroundColor: brandingSettings.theme.primaryColor }}
                          ></div>
                          <p className="text-xs mt-2 font-mono">{brandingSettings.theme.primaryColor}</p>
                        </div>
                        <div className="text-center">
                          <div
                            className="w-full h-16 rounded-lg shadow-md"
                            style={{ backgroundColor: brandingSettings.theme.secondaryColor }}
                          ></div>
                          <p className="text-xs mt-2 font-mono">{brandingSettings.theme.secondaryColor}</p>
                        </div>
                        <div className="text-center">
                          <div
                            className="w-full h-16 rounded-lg shadow-md"
                            style={{ backgroundColor: brandingSettings.theme.accentColor }}
                          ></div>
                          <p className="text-xs mt-2 font-mono">{brandingSettings.theme.accentColor}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Button
                          style={{ backgroundColor: brandingSettings.theme.primaryColor, color: 'white' }}
                          className="w-full"
                        >
                          Primary Action Button
                        </Button>
                        <Button
                          style={{ backgroundColor: brandingSettings.theme.secondaryColor, color: 'white' }}
                          className="w-full"
                        >
                          Secondary Action Button
                        </Button>
                      </div>
                    </div>
                  )}

                  {activeTab === 'typography' && (
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg" style={{ backgroundColor: brandingSettings.theme.surfaceColor }}>
                        <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: brandingSettings.typography.primaryFont }}>
                          Heading Sample
                        </h1>
                        <h2 className="text-xl font-semibold mb-2" style={{ fontFamily: brandingSettings.typography.primaryFont }}>
                          Subheading Example
                        </h2>
                        <p className="mb-3" style={{ fontFamily: brandingSettings.typography.secondaryFont }}>
                          This is body text using the secondary font. It demonstrates readability and character spacing with your selected typography settings.
                        </p>
                        <div className="bg-gray-100 p-3 rounded-md">
                          <code
                            className="text-sm"
                            style={{ fontFamily: brandingSettings.typography.monospaceFont }}
                          >
                            const example = "Monospace font sample";
                          </code>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'layout' && (
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg border" style={{
                        backgroundColor: brandingSettings.theme.surfaceColor,
                        borderRadius: brandingSettings.layout.borderRadius === 'none' ? '0px' :
                                     brandingSettings.layout.borderRadius === 'small' ? '4px' :
                                     brandingSettings.layout.borderRadius === 'medium' ? '8px' :
                                     brandingSettings.layout.borderRadius === 'large' ? '12px' : '16px'
                      }}>
                        <h3 className="font-semibold mb-3">Layout Preview</h3>
                        <div className="space-y-2">
                          <div className="h-4 bg-gray-200 rounded" style={{
                            borderRadius: brandingSettings.layout.borderRadius === 'none' ? '0px' :
                                         brandingSettings.layout.borderRadius === 'small' ? '2px' :
                                         brandingSettings.layout.borderRadius === 'medium' ? '4px' :
                                         brandingSettings.layout.borderRadius === 'large' ? '6px' : '8px'
                          }}></div>
                          <div className="h-4 bg-gray-200 rounded w-3/4" style={{
                            borderRadius: brandingSettings.layout.borderRadius === 'none' ? '0px' :
                                         brandingSettings.layout.borderRadius === 'small' ? '2px' :
                                         brandingSettings.layout.borderRadius === 'medium' ? '4px' :
                                         brandingSettings.layout.borderRadius === 'large' ? '6px' : '8px'
                          }}></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'advanced' && (
                    <div className="space-y-4">
                      <div className="text-center p-6 rounded-lg" style={{ backgroundColor: brandingSettings.theme.surfaceColor }}>
                        <h3 className="font-bold text-lg mb-3">Advanced Configuration</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="p-3 bg-white rounded shadow-sm">
                            <p className="font-medium">CSS Variables</p>
                            <p className="text-xs text-gray-600">Custom properties applied</p>
                          </div>
                          <div className="p-3 bg-white rounded shadow-sm">
                            <p className="font-medium">Responsive</p>
                            <p className="text-xs text-gray-600">Multi-device support</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Device indicator */}
              <div className="flex justify-center mt-4">
                <Badge variant="outline" className="text-xs">
                  Viewing: {previewMode.charAt(0).toUpperCase() + previewMode.slice(1)} Mode
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Quick Actions */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                  <Zap className="h-4 w-4 text-white" />
                </div>
                <span className="text-lg font-bold">Quick Actions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              <Button variant="outline" onClick={duplicateTheme} className="w-full justify-start hover:bg-blue-50 hover:border-blue-200">
                <Copy className="h-4 w-4 mr-3" />
                <div className="text-left">
                  <div className="font-medium">Duplicate Theme</div>
                  <div className="text-xs text-gray-500">Create a copy of current settings</div>
                </div>
              </Button>

              <Button variant="outline" onClick={handleResetTheme} className="w-full justify-start hover:bg-red-50 hover:border-red-200">
                <RotateCcw className="h-4 w-4 mr-3" />
                <div className="text-left">
                  <div className="font-medium">Reset to Default</div>
                  <div className="text-xs text-gray-500">Restore original BANK theme</div>
                </div>
              </Button>

              <Button variant="outline" onClick={() => previewTheme('live')} className="w-full justify-start hover:bg-green-50 hover:border-green-200">
                <Eye className="h-4 w-4 mr-3" />
                <div className="text-left">
                  <div className="font-medium">Preview Live</div>
                  <div className="text-xs text-gray-500">See changes in real application</div>
                </div>
              </Button>

              <Separator />

              <div className="space-y-2 pt-2">
                <h4 className="text-sm font-medium text-gray-700">Theme Tools</h4>
                <div className="grid grid-cols-2 gap-2">
                  <Button size="sm" variant="ghost" className="text-xs">
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Auto-save
                  </Button>
                  <Button size="sm" variant="ghost" className="text-xs">
                    <Accessibility className="h-3 w-3 mr-1" />
                    A11y Check
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Enhanced Save Confirmation Dialog */}
      <AlertDialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                <Save className="h-6 w-6 text-white" />
              </div>
              <div>
                <AlertDialogTitle className="text-xl font-bold">Save Branding Configuration</AlertDialogTitle>
                <p className="text-sm text-muted-foreground">Apply changes system-wide</p>
              </div>
            </div>
            <AlertDialogDescription className="space-y-3">
              <p className="text-base">
                This will apply your branding changes to the entire BANK Digital Queue System. All users will see the updated design immediately.
              </p>

              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <h4 className="font-medium text-sm">Changes to be applied:</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: brandingSettings.theme.primaryColor }}></div>
                    <span>Primary color updated</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Type className="h-3 w-3" />
                    <span>Typography: {brandingSettings.typography.primaryFont}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-3 w-3" />
                    <span>Organization: {brandingSettings.organization.shortName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-600" />
                    <span>{Object.values(brandingSettings.features).filter(Boolean).length} features active</span>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-amber-900">Important Notice</p>
                    <p className="text-amber-700">Changes will be visible to all users immediately and may affect user experience.</p>
                  </div>
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="hover:bg-gray-100">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleSaveBranding}
              className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Apply Changes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
