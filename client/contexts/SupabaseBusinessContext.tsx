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
import {
  supabase,
  createQueueItem,
  updateQueueItem,
  getQueueItems,
  createAppointment,
  getServices,
  getBranches,
  getStaff,
  subscribeToQueueUpdates,
  subscribeToAppointmentUpdates,
  testSupabaseConnection,
  testNetworkConnectivity,
} from "../lib/supabase";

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

interface SupabaseBusinessContextType {
  // Service Management
  serviceConfigurations: ServiceConfiguration[];
  getServicesByCategory: (category: string) => Promise<Service[]>;
  validateServiceEligibility: (
    serviceId: string,
    customerId: string,
  ) => Promise<boolean>;
  getRequiredDocuments: (serviceId: string) => Document[];

  // Queue Management (Enhanced with Supabase)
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
  getQueueForBranch: (
    branchId: string,
    status?: string,
  ) => Promise<QueueItem[]>;

  // Appointment Management (Enhanced with Supabase)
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
  getStaffAvailability: (
    branchId: string,
    serviceType?: string,
  ) => Promise<Staff[]>;
  updateCounterStatus: (
    counterId: string,
    status: "open" | "closed" | "break",
  ) => Promise<void>;
  getBranchesList: () => Promise<Branch[]>;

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

const SupabaseBusinessContext = createContext<
  SupabaseBusinessContextType | undefined
>(undefined);

export function SupabaseBusinessProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [serviceConfigurations, setServiceConfigurations] = useState<
    ServiceConfiguration[]
  >([]);
  const [systemConfig, setSystemConfig] = useState<SystemConfiguration>({
    branchId: "main-branch",
    queueSettings: {
      enabledCategories: [
        "teller",
        "customer_service",
        "priority_banking",
        "corporate_banking",
      ],
      priorityWeights: {
        teller: 1,
        customer_service: 2,
        priority_banking: 1,
        corporate_banking: 1,
      },
      maxQueueLength: 100,
      estimationAlgorithm: "simple",
    },
    displaySettings: {
      autoRefreshInterval: 5000,
      showWaitTime: true,
      showQueueLength: true,
      languages: ["id", "en"],
      defaultLanguage: "id",
    },
    notificationSettings: {
      enabledChannels: ["sms", "email"],
      templates: {
        reminder: "Your appointment is scheduled",
        queue_update: "Queue status updated",
      },
      retryAttempts: 3,
      escalationRules: [],
    },
    securitySettings: {
      sessionTimeout: 3600,
      maxLoginAttempts: 3,
      requireTwoFactor: false,
      dataRetentionDays: 90,
    },
  });

  const [branchOperations, setBranchOperations] = useState<BranchOperations[]>([
    {
      id: "main-branch",
      counters: [],
      staff: [],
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

  // Initialize service configurations from Supabase on mount
  useEffect(() => {
    const initializeServices = async () => {
      try {
        // Test basic network connectivity first
        const networkTest = await testNetworkConnectivity();
        console.log("Network connectivity test:", networkTest);

        // If network test indicates fallback mode, skip Supabase initialization
        if (networkTest.fallbackMode) {
          console.log("Running in fallback mode - Supabase unavailable");
          setServiceConfigurations([]);
          return;
        }

        // Test Supabase connection
        const connectionTest = await testSupabaseConnection();
        console.log("Supabase connection test:", connectionTest);

        // If Supabase connection indicates fallback mode, skip initialization
        if (connectionTest.fallbackMode) {
          console.log(
            "Running in fallback mode - Supabase configuration invalid",
          );
          setServiceConfigurations([]);
          return;
        }

        console.log("Initializing services from Supabase...");
        const services = await getServices();
        console.log("Services loaded:", services ? services.length : 0);
        console.log("Services data sample:", services?.slice(0, 2));

        if (!services || services.length === 0) {
          console.warn("No services returned, using fallback configuration");
          setServiceConfigurations([]);
          return;
        }

        const groupedServices = services.reduce((acc, service) => {
          const existingConfig = acc.find(
            (config) => config.category === service.category,
          );
          if (existingConfig) {
            existingConfig.services.push(service);
          } else {
            acc.push({
              category: service.category,
              services: [service],
              businessRules: service.business_rules || {},
              requiredDocuments: [],
              eligibilityRules: {
                customerTypes: service.eligible_customer_types || [],
                verificationLevel: "basic",
              },
            });
          }
          return acc;
        }, [] as ServiceConfiguration[]);

        console.log("Service configurations created:", groupedServices.length);
        setServiceConfigurations(groupedServices);
      } catch (error) {
        console.error("Error initializing services:", error);
        // Continue with empty configurations - app will still work with fallback data
        setServiceConfigurations([]);
      }
    };

    initializeServices();
  }, []);

  // Service Management Functions
  const getServicesByCategory = async (
    category: string,
  ): Promise<Service[]> => {
    try {
      return await getServices(category);
    } catch (error) {
      console.error("Error getting services by category:", error);
      return [];
    }
  };

  const validateServiceEligibility = async (
    serviceId: string,
    customerId: string,
  ): Promise<boolean> => {
    // Mock validation logic - implement based on business rules
    return true;
  };

  const getRequiredDocuments = (serviceId: string): Document[] => {
    // Mock implementation
    return [];
  };

  // Queue Management Functions (Enhanced with Supabase)
  const addToQueue = async (
    queueData: Omit<QueueItem, "id" | "createdAt" | "updatedAt">,
  ): Promise<QueueItem> => {
    try {
      // Generate queue number based on service category
      const existingQueue = await getQueueItems(queueData.branchId);
      const categoryPrefix =
        queueData.serviceCategory === "teller"
          ? "A"
          : queueData.serviceCategory === "customer_service"
            ? "C"
            : queueData.serviceCategory === "priority_banking"
              ? "P"
              : "CB";
      const queueNumber = `${categoryPrefix}-${String(existingQueue.length + 1).padStart(3, "0")}`;

      const supabaseData = {
        queue_number: queueNumber,
        ticket_number: `TKT-${Date.now()}`,
        customer_id: queueData.customerId,
        customer_name: queueData.customerName || "Walk-in Customer",
        customer_phone: queueData.customerPhone || "",
        customer_type: queueData.customerType || "walk_in",
        service_id: queueData.serviceId,
        service_name: queueData.serviceName,
        service_category: queueData.serviceCategory as
          | "teller"
          | "customer_service"
          | "priority_banking"
          | "corporate_banking",
        branch_id: queueData.branchId,
        branch_name: queueData.branchName || "Main Branch",
        priority: queueData.priority || 3,
        estimated_time: queueData.estimatedTime || 15,
        status: queueData.status || "waiting",
        notes: queueData.notes || "",
      };

      const result = await createQueueItem(supabaseData);

      // Convert back to QueueItem format
      const newQueueItem: QueueItem = {
        id: result.id,
        queueNumber: result.queue_number,
        ticketNumber: result.ticket_number,
        customerId: result.customer_id,
        customerName: result.customer_name,
        customerPhone: result.customer_phone,
        customerType: result.customer_type as any,
        serviceId: result.service_id,
        serviceName: result.service_name,
        serviceCategory: result.service_category,
        branchId: result.branch_id,
        branchName: result.branch_name,
        priority: result.priority,
        estimatedTime: result.estimated_time,
        actualWaitTime: result.actual_wait_time,
        status: result.status as any,
        counterId: result.counter_id,
        staffId: result.staff_id,
        staffName: result.staff_name,
        bookingId: result.booking_id,
        createdAt: new Date(result.created_at),
        calledAt: result.called_at ? new Date(result.called_at) : undefined,
        servedAt: result.served_at ? new Date(result.served_at) : undefined,
        completedAt: result.completed_at
          ? new Date(result.completed_at)
          : undefined,
        cancelledAt: result.cancelled_at
          ? new Date(result.cancelled_at)
          : undefined,
        cancellationReason: result.cancellation_reason,
        notes: result.notes,
        documents: result.documents,
        estimatedCompletion: result.estimated_completion
          ? new Date(result.estimated_completion)
          : undefined,
        customerRating: result.customer_rating,
        serviceFeedback: result.service_feedback,
      };

      return newQueueItem;
    } catch (error) {
      console.error("Error adding to queue:", error);
      throw error;
    }
  };

  const updateQueueStatus = async (
    queueId: string,
    status: QueueItem["status"],
  ): Promise<void> => {
    try {
      const updates: any = { status };

      // Add timestamps based on status
      const now = new Date().toISOString();
      switch (status) {
        case "called":
          updates.called_at = now;
          break;
        case "serving":
          updates.served_at = now;
          break;
        case "completed":
          updates.completed_at = now;
          break;
        case "cancelled":
          updates.cancelled_at = now;
          break;
      }

      await updateQueueItem(queueId, updates);
    } catch (error) {
      console.error("Error updating queue status:", error);
      throw error;
    }
  };

  const transferToCounter = async (
    queueId: string,
    counterId: string,
    staffId: string,
  ): Promise<void> => {
    try {
      await updateQueueItem(queueId, {
        counter_id: counterId,
        staff_id: staffId,
        status: "called",
      });
    } catch (error) {
      console.error("Error transferring to counter:", error);
      throw error;
    }
  };

  const escalateToManager = async (
    queueId: string,
    reason: string,
  ): Promise<void> => {
    try {
      await updateQueueItem(queueId, {
        notes: `Escalated to manager: ${reason}`,
        priority: 1, // Highest priority
      });
    } catch (error) {
      console.error("Error escalating to manager:", error);
      throw error;
    }
  };

  const getQueueForBranch = async (
    branchId: string,
    status?: string,
  ): Promise<QueueItem[]> => {
    try {
      const items = await getQueueItems(branchId, status);
      return items.map((item) => ({
        id: item.id,
        queueNumber: item.queue_number,
        ticketNumber: item.ticket_number,
        customerId: item.customer_id,
        customerName: item.customer_name,
        customerPhone: item.customer_phone,
        customerType: item.customer_type as any,
        serviceId: item.service_id,
        serviceName: item.service_name,
        serviceCategory: item.service_category,
        branchId: item.branch_id,
        branchName: item.branch_name,
        priority: item.priority,
        estimatedTime: item.estimated_time,
        actualWaitTime: item.actual_wait_time,
        status: item.status as any,
        counterId: item.counter_id,
        staffId: item.staff_id,
        staffName: item.staff_name,
        bookingId: item.booking_id,
        createdAt: new Date(item.created_at),
        calledAt: item.called_at ? new Date(item.called_at) : undefined,
        servedAt: item.served_at ? new Date(item.served_at) : undefined,
        completedAt: item.completed_at
          ? new Date(item.completed_at)
          : undefined,
        cancelledAt: item.cancelled_at
          ? new Date(item.cancelled_at)
          : undefined,
        cancellationReason: item.cancellation_reason,
        notes: item.notes,
        documents: item.documents,
        estimatedCompletion: item.estimated_completion
          ? new Date(item.estimated_completion)
          : undefined,
        customerRating: item.customer_rating,
        serviceFeedback: item.service_feedback,
      }));
    } catch (error) {
      console.error("Error getting queue for branch:", error);
      return [];
    }
  };

  // Appointment Management Functions (Enhanced with Supabase)
  const createAppointmentBooking = async (
    appointmentData: Omit<Appointment, "id" | "createdAt" | "updatedAt">,
  ): Promise<Appointment> => {
    try {
      const supabaseData = {
        booking_number: `BK-${Date.now()}`,
        customer_id: appointmentData.customerId,
        customer_name: appointmentData.customerName,
        customer_phone: appointmentData.customerPhone,
        service_id: appointmentData.serviceId,
        service_name: appointmentData.serviceName,
        branch_id: appointmentData.branchId,
        branch_name: appointmentData.branchName,
        appointment_date: appointmentData.appointmentDate
          .toISOString()
          .split("T")[0],
        time_slot:
          typeof appointmentData.timeSlot === "object"
            ? `${appointmentData.timeSlot.start}-${appointmentData.timeSlot.end}`
            : appointmentData.timeSlot,
        estimated_duration: appointmentData.estimatedDuration,
        status: appointmentData.status,
        required_documents: appointmentData.requiredDocuments,
        customer_notes: appointmentData.customerNotes,
        qr_code: `QR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        priority: appointmentData.priority,
      };

      const result = await createAppointment(supabaseData);

      // Convert back to Appointment format
      const appointment: Appointment = {
        id: result.id,
        bookingNumber: result.booking_number,
        customerId: result.customer_id,
        customerName: result.customer_name,
        customerPhone: result.customer_phone,
        serviceId: result.service_id,
        serviceName: result.service_name,
        branchId: result.branch_id,
        branchName: result.branch_name,
        appointmentDate: new Date(result.appointment_date),
        timeSlot:
          typeof result.time_slot === "string" && result.time_slot.includes("-")
            ? {
                start: result.time_slot.split("-")[0],
                end: result.time_slot.split("-")[1],
              }
            : { start: result.time_slot, end: result.time_slot },
        estimatedDuration: result.estimated_duration,
        status: result.status as any,
        queueId: result.queue_id,
        staffId: result.staff_id,
        counterId: result.counter_id,
        requiredDocuments: result.required_documents,
        customerNotes: result.customer_notes,
        staffNotes: result.staff_notes,
        qrCode: result.qr_code,
        remindersSent: result.reminders_sent?.map((d) => new Date(d)) || [],
        createdAt: new Date(result.created_at),
        confirmedAt: result.confirmed_at
          ? new Date(result.confirmed_at)
          : undefined,
        checkedInAt: result.checked_in_at
          ? new Date(result.checked_in_at)
          : undefined,
        completedAt: result.completed_at
          ? new Date(result.completed_at)
          : undefined,
        cancelledAt: result.cancelled_at
          ? new Date(result.cancelled_at)
          : undefined,
        rescheduledFrom: result.rescheduled_from,
        cancellationReason: result.cancellation_reason,
        priority: result.priority,
      };

      return appointment;
    } catch (error) {
      console.error("Error creating appointment:", error);
      throw error;
    }
  };

  const getAvailableSlots = async (
    serviceType: string,
    date: string,
    branchId: string,
  ) => {
    // Mock available slots - implement based on staff availability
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
    throw new Error("Not implemented");
  };

  const cancelAppointment = async (
    appointmentId: string,
    reason: string,
  ): Promise<void> => {
    console.log(`Cancelling appointment ${appointmentId}. Reason: ${reason}`);
  };

  const sendAppointmentReminder = async (
    appointmentId: string,
  ): Promise<void> => {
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
        cif: "CIF001",
        name: "John Doe",
        email: "john@example.com",
        phone: "08123456789",
        identityType: "KTP",
        identityNumber: "1234567890123456",
        address: {
          street: "Jl. Sudirman No. 1",
          city: "Jakarta",
          province: "DKI Jakarta",
          postalCode: "10110",
        },
        birthDate: new Date("1990-01-01"),
        gender: "M",
        maritalStatus: "single",
        occupation: "Engineer",
        monthlyIncome: 15000000,
        customerType: "priority",
        registrationDate: new Date(),
        lastActivity: new Date(),
        status: "active",
        preferredBranch: "main-branch",
        riskProfile: "low",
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
    console.log(`Updating preferences for customer ${customerId}`);
  };

  const verifyCustomerIdentity = async (
    customerId: string,
    verificationData: any,
  ): Promise<boolean> => {
    return true;
  };

  // Branch Operations Functions
  const getBranchOperations = (branchId: string): BranchOperations => {
    return (
      branchOperations.find((branch) => branch.id === branchId) ||
      branchOperations[0]
    );
  };

  const getStaffAvailability = async (
    branchId: string,
    serviceType?: string,
  ): Promise<Staff[]> => {
    try {
      return await getStaff(branchId);
    } catch (error) {
      console.error("Error getting staff availability:", error);
      return [];
    }
  };

  const updateCounterStatus = async (
    counterId: string,
    status: "open" | "closed" | "break",
  ): Promise<void> => {
    console.log(`Updating counter ${counterId} status to ${status}`);
  };

  const getBranchesList = async (): Promise<Branch[]> => {
    try {
      return await getBranches();
    } catch (error) {
      console.error("Error getting branches:", error);
      return [];
    }
  };

  // Business Rules Functions
  const validateBusinessRules = async (
    operation: string,
    data: any,
  ): Promise<{ valid: boolean; violations: string[] }> => {
    return { valid: true, violations: [] };
  };

  const getServiceLimits = async (serviceId: string, customerId: string) => {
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
    };
    return newNotification;
  };

  const getCustomerNotifications = async (
    customerId: string,
  ): Promise<Notification[]> => {
    return [];
  };

  const markNotificationRead = async (
    notificationId: string,
  ): Promise<void> => {
    console.log(`Marking notification ${notificationId} as read`);
  };

  // Analytics Functions
  const getDailyStatistics = async (branchId: string, date: string) => {
    const branch = getBranchOperations(branchId);
    return branch.dailyStatistics;
  };

  const getServicePerformance = async (serviceId: string, period: string) => {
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
  const subscribeToQueueUpdatesReal = (
    branchId: string,
    callback: (updates: QueueItem[]) => void,
  ) => {
    const subscription = subscribeToQueueUpdates(branchId, async (payload) => {
      // Handle real-time updates from Supabase
      const queueItems = await getQueueForBranch(branchId);
      callback(queueItems);
    });

    // Return unsubscribe function
    return () => {
      subscription.unsubscribe();
    };
  };

  const subscribeToAppointmentUpdatesReal = (
    callback: (updates: Appointment[]) => void,
  ) => {
    const subscription = subscribeToAppointmentUpdates((payload) => {
      // Handle real-time updates from Supabase
      callback([]);
    });

    // Return unsubscribe function
    return () => {
      subscription.unsubscribe();
    };
  };

  return (
    <SupabaseBusinessContext.Provider
      value={{
        serviceConfigurations,
        getServicesByCategory,
        validateServiceEligibility,
        getRequiredDocuments,
        addToQueue,
        updateQueueStatus,
        transferToCounter,
        escalateToManager,
        getQueueForBranch,
        createAppointment: createAppointmentBooking,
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
        getBranchesList,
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
        subscribeToQueueUpdates: subscribeToQueueUpdatesReal,
        subscribeToAppointmentUpdates: subscribeToAppointmentUpdatesReal,
      }}
    >
      {children}
    </SupabaseBusinessContext.Provider>
  );
}

export function useSupabaseBusiness() {
  const context = useContext(SupabaseBusinessContext);
  if (context === undefined) {
    throw new Error(
      "useSupabaseBusiness must be used within a SupabaseBusinessProvider",
    );
  }
  return context;
}
