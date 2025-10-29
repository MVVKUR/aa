import React, { createContext, useContext, useState, useEffect } from "react";
import {
  QueueItem,
  Appointment,
  Customer,
  Service,
  Staff,
  Counter,
  Branch,
  Transaction,
  Product,
  Document,
  Notification,
  BusinessRules,
  SystemConfiguration,
} from "../types/database";

interface ServiceConfiguration {
  category:
    | "teller"
    | "customer_service"
    | "priority_banking"
    | "corporate_banking";
  services: Service[];
  businessRules: BusinessRules;
  requiredDocuments: Document[];
  eligibilityRules: {
    minimumBalance?: number;
    customerTypes: string[];
    accountAge?: number;
    verificationLevel: "basic" | "enhanced" | "full";
  };
}

interface BranchOperations {
  id: string;
  counters: Counter[];
  staff: Staff[];
  currentQueue: QueueItem[];
  averageWaitTime: number;
  dailyStatistics: {
    totalCustomers: number;
    averageServiceTime: number;
    completionRate: number;
    customerSatisfaction: number;
  };
  operationalStatus: "open" | "closed" | "limited";
}

interface CustomerProfile {
  customer: Customer;
  accounts: any[];
  transactions: Transaction[];
  products: Product[];
  riskProfile: "conservative" | "moderate" | "aggressive";
  relationshipManager?: Staff;
  preferredServices: string[];
  communicationPreferences: {
    email: boolean;
    sms: boolean;
    call: boolean;
    whatsapp: boolean;
  };
}

interface BusinessContextType {
  // Service Management
  serviceConfigurations: ServiceConfiguration[];
  getServicesByCategory: (category: string) => Service[];
  validateServiceEligibility: (
    serviceId: string,
    customerId: string,
  ) => Promise<boolean>;
  getRequiredDocuments: (serviceId: string) => Document[];

  // Queue Management (Enhanced)
  addToQueue: (
    queueData: Omit<QueueItem, "id" | "createdAt" | "updatedAt">,
  ) => Promise<QueueItem>;
  updateQueueStatus: (
    queueId: string,
    status: QueueItem["status"],
  ) => Promise<void>;
  transferToCounter: (
    queueId: string,
    counterId: string,
    staffId: string,
  ) => Promise<void>;
  escalateToManager: (queueId: string, reason: string) => Promise<void>;

  // Appointment Management
  createAppointment: (
    appointmentData: Omit<Appointment, "id" | "createdAt" | "updatedAt">,
  ) => Promise<Appointment>;
  getAvailableSlots: (
    serviceType: string,
    date: string,
    branchId: string,
  ) => Promise<{ time: string; staffId: string; available: boolean }[]>;
  rescheduleAppointment: (
    appointmentId: string,
    newDate: string,
    newTime: string,
  ) => Promise<Appointment>;
  cancelAppointment: (appointmentId: string, reason: string) => Promise<void>;
  sendAppointmentReminder: (appointmentId: string) => Promise<void>;

  // Customer Management
  getCustomerProfile: (customerId: string) => Promise<CustomerProfile>;
  updateCustomerPreferences: (
    customerId: string,
    preferences: Partial<CustomerProfile>,
  ) => Promise<void>;
  verifyCustomerIdentity: (
    customerId: string,
    verificationData: any,
  ) => Promise<boolean>;

  // Branch Operations
  getBranchOperations: (branchId: string) => BranchOperations;
  getStaffAvailability: (branchId: string, serviceType?: string) => Staff[];
  updateCounterStatus: (
    counterId: string,
    status: "open" | "closed" | "break",
  ) => Promise<void>;

  // Business Rules
  validateBusinessRules: (
    operation: string,
    data: any,
  ) => Promise<{ valid: boolean; violations: string[] }>;
  getServiceLimits: (
    serviceId: string,
    customerId: string,
  ) => Promise<{
    dailyLimit?: number;
    monthlyLimit?: number;
    remaining: number;
  }>;
  checkOperatingHours: (branchId: string, serviceType?: string) => boolean;

  // Notifications
  sendNotification: (
    notification: Omit<Notification, "id" | "createdAt" | "updatedAt">,
  ) => Promise<Notification>;
  getCustomerNotifications: (customerId: string) => Promise<Notification[]>;
  markNotificationRead: (notificationId: string) => Promise<void>;

  // Analytics and Reporting
  getDailyStatistics: (branchId: string, date: string) => Promise<any>;
  getServicePerformance: (serviceId: string, period: string) => Promise<any>;
  getCustomerSatisfactionMetrics: (
    branchId: string,
    period: string,
  ) => Promise<any>;

  // System Configuration
  systemConfig: SystemConfiguration;
  updateSystemConfig: (config: Partial<SystemConfiguration>) => Promise<void>;

  // Real-time Updates
  subscribeToQueueUpdates: (
    branchId: string,
    callback: (updates: QueueItem[]) => void,
  ) => () => void;
  subscribeToAppointmentUpdates: (
    callback: (updates: Appointment[]) => void,
  ) => () => void;
}

const BusinessContext = createContext<BusinessContextType | undefined>(
  undefined,
);

export function BusinessProvider({ children }: { children: React.ReactNode }) {
  const [serviceConfigurations, setServiceConfigurations] = useState<
    ServiceConfiguration[]
  >([
    {
      category: "teller",
      services: [
        {
          id: "teller_cash_deposit",
          code: "T001",
          name: "Setor Tunai",
          category: "teller",
          description: "Penyetoran uang tunai ke rekening",
          estimatedDuration: 5,
          maxDuration: 10,
          requiresAppointment: false,
          priority: 3,
          isActive: true,
          operatingHours: { start: "08:00", end: "15:00" },
          requiredDocuments: ["ktp", "buku_tabungan"],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: "teller_cash_withdrawal",
          code: "T002",
          name: "Tarik Tunai",
          category: "teller",
          description: "Penarikan uang tunai dari rekening",
          estimatedDuration: 3,
          maxDuration: 8,
          requiresAppointment: false,
          priority: 3,
          isActive: true,
          operatingHours: { start: "08:00", end: "15:00" },
          requiredDocuments: ["ktp", "kartu_atm"],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      businessRules: {
        id: "teller_rules",
        serviceCategory: "teller",
        rules: {
          maxDailyWithdrawal: 50000000,
          requiresVerification: true,
          allowedCustomerTypes: ["regular", "priority", "private"],
          operatingHours: { start: "08:00", end: "15:00" },
        },
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      requiredDocuments: [],
      eligibilityRules: {
        customerTypes: ["regular", "priority", "private"],
        verificationLevel: "basic",
      },
    },
    {
      category: "customer_service",
      services: [
        {
          id: "cs_account_opening",
          code: "CS001",
          name: "Pembukaan Rekening",
          category: "customer_service",
          description: "Pembukaan rekening tabungan, giro, atau deposito baru",
          estimatedDuration: 20,
          maxDuration: 45,
          requiresAppointment: true,
          priority: 2,
          isActive: true,
          operatingHours: { start: "08:00", end: "15:00" },
          requiredDocuments: ["ktp", "npwp", "slip_gaji"],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      businessRules: {
        id: "cs_rules",
        serviceCategory: "customer_service",
        rules: {
          minimumAge: 17,
          requiresNPWP: true,
          minimumInitialDeposit: 100000,
          allowedCustomerTypes: ["prospective", "regular", "priority"],
        },
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      requiredDocuments: [],
      eligibilityRules: {
        customerTypes: ["prospective", "regular", "priority"],
        verificationLevel: "enhanced",
      },
    },
    {
      category: "priority_banking",
      services: [
        {
          id: "pb_wealth_management",
          code: "PB001",
          name: "Wealth Management",
          category: "priority_banking",
          description: "Layanan pengelolaan kekayaan komprehensif",
          estimatedDuration: 45,
          maxDuration: 90,
          requiresAppointment: true,
          priority: 1,
          isActive: true,
          operatingHours: { start: "09:00", end: "16:00" },
          requiredDocuments: [
            "ktp",
            "bukti_penghasilan",
            "portofolio_investasi",
          ],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      businessRules: {
        id: "pb_rules",
        serviceCategory: "priority_banking",
        rules: {
          minimumBalance: 500000000,
          requiresRelationshipManager: true,
          allowedCustomerTypes: ["priority", "private", "wealth"],
        },
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      requiredDocuments: [],
      eligibilityRules: {
        minimumBalance: 500000000,
        customerTypes: ["priority", "private", "wealth"],
        verificationLevel: "full",
      },
    },
    {
      category: "corporate_banking",
      services: [
        {
          id: "cb_lending",
          code: "CB001",
          name: "Corporate Lending",
          category: "corporate_banking",
          description: "Fasilitas kredit untuk kebutuhan korporat",
          estimatedDuration: 60,
          maxDuration: 120,
          requiresAppointment: true,
          priority: 1,
          isActive: true,
          operatingHours: { start: "09:00", end: "16:00" },
          requiredDocuments: [
            "akta_perusahaan",
            "laporan_keuangan",
            "npwp_perusahaan",
          ],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      businessRules: {
        id: "cb_rules",
        serviceCategory: "corporate_banking",
        rules: {
          minimumTurnover: 10000000000,
          requiresSpecialist: true,
          allowedCustomerTypes: ["corporate", "sme", "enterprise"],
        },
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      requiredDocuments: [],
      eligibilityRules: {
        minimumBalance: 10000000000,
        customerTypes: ["corporate", "sme", "enterprise"],
        verificationLevel: "full",
      },
    },
  ]);

  const [systemConfig, setSystemConfig] = useState<SystemConfiguration>({
    id: "main_config",
    maxQueuePerCustomer: 3,
    maxAppointmentPerDay: 50,
    operatingHours: { start: "08:00", end: "15:00" },
    holidays: [],
    maintenanceMode: false,
    allowWalkIn: true,
    requiresRegistration: false,
    notificationSettings: {
      email: true,
      sms: true,
      push: true,
      reminderHours: 24,
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  const [branchOperations, setBranchOperations] = useState<BranchOperations[]>([
    {
      id: "main-branch",
      counters: [
        {
          id: "counter_01",
          number: "01",
          type: "teller",
          isActive: true,
          currentCustomer: null,
          branchId: "main-branch",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: "counter_02",
          number: "02",
          type: "customer_service",
          isActive: true,
          currentCustomer: null,
          branchId: "main-branch",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      staff: [
        {
          id: "staff_001",
          employeeId: "EMP001",
          name: "John Doe",
          role: "teller",
          specialization: ["cash_handling", "customer_service"],
          isActive: true,
          currentCounter: "counter_01",
          workingHours: { start: "08:00", end: "15:00" },
          branchId: "main-branch",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      currentQueue: [],
      averageWaitTime: 10,
      dailyStatistics: {
        totalCustomers: 150,
        averageServiceTime: 8,
        completionRate: 0.95,
        customerSatisfaction: 4.2,
      },
      operationalStatus: "open",
    },
  ]);

  // Service Management Functions
  const getServicesByCategory = (category: string): Service[] => {
    const config = serviceConfigurations.find((sc) => sc.category === category);
    return config?.services || [];
  };

  const validateServiceEligibility = async (
    serviceId: string,
    customerId: string,
  ): Promise<boolean> => {
    // Mock validation logic
    return true;
  };

  const getRequiredDocuments = (serviceId: string): Document[] => {
    // Mock implementation
    return [];
  };

  // Queue Management Functions
  const addToQueue = async (
    queueData: Omit<QueueItem, "id" | "createdAt" | "updatedAt">,
  ): Promise<QueueItem> => {
    const newQueueItem: QueueItem = {
      id: `queue_${Date.now()}`,
      ...queueData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setBranchOperations((prev) =>
      prev.map((branch) =>
        branch.id === queueData.branchId
          ? { ...branch, currentQueue: [...branch.currentQueue, newQueueItem] }
          : branch,
      ),
    );

    return newQueueItem;
  };

  const updateQueueStatus = async (
    queueId: string,
    status: QueueItem["status"],
  ): Promise<void> => {
    setBranchOperations((prev) =>
      prev.map((branch) => ({
        ...branch,
        currentQueue: branch.currentQueue.map((item) =>
          item.id === queueId
            ? { ...item, status, updatedAt: new Date() }
            : item,
        ),
      })),
    );
  };

  const transferToCounter = async (
    queueId: string,
    counterId: string,
    staffId: string,
  ): Promise<void> => {
    setBranchOperations((prev) =>
      prev.map((branch) => ({
        ...branch,
        currentQueue: branch.currentQueue.map((item) =>
          item.id === queueId
            ? {
                ...item,
                counterAssigned: counterId,
                staffAssigned: staffId,
                updatedAt: new Date(),
              }
            : item,
        ),
      })),
    );
  };

  const escalateToManager = async (
    queueId: string,
    reason: string,
  ): Promise<void> => {
    // Mock escalation logic
    console.log(`Escalating queue ${queueId} to manager. Reason: ${reason}`);
  };

  // Appointment Management Functions
  const createAppointment = async (
    appointmentData: Omit<Appointment, "id" | "createdAt" | "updatedAt">,
  ): Promise<Appointment> => {
    const appointment: Appointment = {
      id: `appointment_${Date.now()}`,
      ...appointmentData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return appointment;
  };

  const getAvailableSlots = async (
    serviceType: string,
    date: string,
    branchId: string,
  ) => {
    // Mock available slots
    const slots = [
      { time: "09:00", staffId: "staff_001", available: true },
      { time: "10:00", staffId: "staff_001", available: false },
      { time: "11:00", staffId: "staff_002", available: true },
      { time: "13:00", staffId: "staff_001", available: true },
      { time: "14:00", staffId: "staff_002", available: true },
      { time: "15:00", staffId: "staff_001", available: false },
    ];

    return slots;
  };

  const rescheduleAppointment = async (
    appointmentId: string,
    newDate: string,
    newTime: string,
  ): Promise<Appointment> => {
    // Mock reschedule logic
    throw new Error("Not implemented");
  };

  const cancelAppointment = async (
    appointmentId: string,
    reason: string,
  ): Promise<void> => {
    // Mock cancellation logic
    console.log(`Cancelling appointment ${appointmentId}. Reason: ${reason}`);
  };

  const sendAppointmentReminder = async (
    appointmentId: string,
  ): Promise<void> => {
    // Mock reminder logic
    console.log(`Sending reminder for appointment ${appointmentId}`);
  };

  // Customer Management Functions
  const getCustomerProfile = async (
    customerId: string,
  ): Promise<CustomerProfile> => {
    // Mock customer profile
    return {
      customer: {
        id: customerId,
        customerNumber: "CUST001",
        fullName: "John Doe",
        email: "john@example.com",
        phone: "08123456789",
        address: "Jakarta",
        dateOfBirth: "1990-01-01",
        customerType: "priority",
        status: "active",
        kycStatus: "verified",
        riskRating: "low",
        branchId: "main-branch",
        relationshipManagerId: "staff_001",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      accounts: [],
      transactions: [],
      products: [],
      riskProfile: "moderate",
      relationshipManager: undefined,
      preferredServices: [],
      communicationPreferences: {
        email: true,
        sms: true,
        call: false,
        whatsapp: true,
      },
    };
  };

  const updateCustomerPreferences = async (
    customerId: string,
    preferences: Partial<CustomerProfile>,
  ): Promise<void> => {
    // Mock update logic
    console.log(`Updating preferences for customer ${customerId}`);
  };

  const verifyCustomerIdentity = async (
    customerId: string,
    verificationData: any,
  ): Promise<boolean> => {
    // Mock verification logic
    return true;
  };

  // Branch Operations Functions
  const getBranchOperations = (branchId: string): BranchOperations => {
    return (
      branchOperations.find((branch) => branch.id === branchId) ||
      branchOperations[0]
    );
  };

  const getStaffAvailability = (
    branchId: string,
    serviceType?: string,
  ): Staff[] => {
    const branch = getBranchOperations(branchId);
    return branch.staff.filter(
      (staff) =>
        staff.isActive &&
        (!serviceType || staff.specialization.includes(serviceType)),
    );
  };

  const updateCounterStatus = async (
    counterId: string,
    status: "open" | "closed" | "break",
  ): Promise<void> => {
    setBranchOperations((prev) =>
      prev.map((branch) => ({
        ...branch,
        counters: branch.counters.map((counter) =>
          counter.id === counterId
            ? { ...counter, isActive: status === "open", updatedAt: new Date() }
            : counter,
        ),
      })),
    );
  };

  // Business Rules Functions
  const validateBusinessRules = async (
    operation: string,
    data: any,
  ): Promise<{ valid: boolean; violations: string[] }> => {
    // Mock validation logic
    return { valid: true, violations: [] };
  };

  const getServiceLimits = async (serviceId: string, customerId: string) => {
    // Mock limits
    return { dailyLimit: 1000000, monthlyLimit: 50000000, remaining: 45000000 };
  };

  const checkOperatingHours = (
    branchId: string,
    serviceType?: string,
  ): boolean => {
    const now = new Date();
    const currentTime = now.getHours() * 100 + now.getMinutes();
    return currentTime >= 800 && currentTime <= 1500; // 08:00 - 15:00
  };

  // Notification Functions
  const sendNotification = async (
    notification: Omit<Notification, "id" | "createdAt" | "updatedAt">,
  ): Promise<Notification> => {
    const newNotification: Notification = {
      id: `notification_${Date.now()}`,
      ...notification,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return newNotification;
  };

  const getCustomerNotifications = async (
    customerId: string,
  ): Promise<Notification[]> => {
    // Mock notifications
    return [];
  };

  const markNotificationRead = async (
    notificationId: string,
  ): Promise<void> => {
    // Mock mark as read
    console.log(`Marking notification ${notificationId} as read`);
  };

  // Analytics Functions
  const getDailyStatistics = async (branchId: string, date: string) => {
    const branch = getBranchOperations(branchId);
    return branch.dailyStatistics;
  };

  const getServicePerformance = async (serviceId: string, period: string) => {
    // Mock performance data
    return {
      totalRequests: 150,
      averageWaitTime: 12,
      completionRate: 0.95,
      customerSatisfaction: 4.2,
    };
  };

  const getCustomerSatisfactionMetrics = async (
    branchId: string,
    period: string,
  ) => {
    // Mock satisfaction metrics
    return {
      overallRating: 4.2,
      serviceRating: 4.1,
      waitTimeRating: 3.9,
      staffRating: 4.5,
      totalResponses: 245,
    };
  };

  // System Configuration Functions
  const updateSystemConfig = async (
    config: Partial<SystemConfiguration>,
  ): Promise<void> => {
    setSystemConfig((prev) => ({ ...prev, ...config, updatedAt: new Date() }));
  };

  // Real-time Updates
  const subscribeToQueueUpdates = (
    branchId: string,
    callback: (updates: QueueItem[]) => void,
  ) => {
    const interval = setInterval(() => {
      const branch = getBranchOperations(branchId);
      callback(branch.currentQueue);
    }, 5000);

    return () => clearInterval(interval);
  };

  const subscribeToAppointmentUpdates = (
    callback: (updates: Appointment[]) => void,
  ) => {
    // Mock subscription
    const interval = setInterval(() => {
      callback([]);
    }, 10000);

    return () => clearInterval(interval);
  };

  return (
    <BusinessContext.Provider
      value={{
        serviceConfigurations,
        getServicesByCategory,
        validateServiceEligibility,
        getRequiredDocuments,
        addToQueue,
        updateQueueStatus,
        transferToCounter,
        escalateToManager,
        createAppointment,
        getAvailableSlots,
        rescheduleAppointment,
        cancelAppointment,
        sendAppointmentReminder,
        getCustomerProfile,
        updateCustomerPreferences,
        verifyCustomerIdentity,
        getBranchOperations,
        getStaffAvailability,
        updateCounterStatus,
        validateBusinessRules,
        getServiceLimits,
        checkOperatingHours,
        sendNotification,
        getCustomerNotifications,
        markNotificationRead,
        getDailyStatistics,
        getServicePerformance,
        getCustomerSatisfactionMetrics,
        systemConfig,
        updateSystemConfig,
        subscribeToQueueUpdates,
        subscribeToAppointmentUpdates,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  const context = useContext(BusinessContext);
  if (context === undefined) {
    throw new Error("useBusiness must be used within a BusinessProvider");
  }
  return context;
}
