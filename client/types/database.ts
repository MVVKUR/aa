// Database Schema Types for Comprehensive Banking System

export interface Customer {
  id: string;
  cif: string; // Customer Information File
  name: string;
  email: string;
  phone: string;
  identityType: "KTP" | "SIM" | "PASSPORT";
  identityNumber: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
  };
  birthDate: Date;
  gender: "M" | "F";
  maritalStatus: "single" | "married" | "divorced" | "widowed";
  occupation: string;
  monthlyIncome: number;
  customerType: "individual" | "corporate" | "priority" | "private";
  registrationDate: Date;
  lastActivity: Date;
  status: "active" | "inactive" | "blocked";
  preferredBranch: string;
  riskProfile: "low" | "medium" | "high";
}

export interface Account {
  id: string;
  accountNumber: string;
  customerId: string;
  productCode: string;
  productName: string;
  accountType: "savings" | "checking" | "deposit" | "loan" | "credit";
  currency: "IDR" | "USD" | "EUR" | "SGD";
  balance: number;
  availableBalance: number;
  holdAmount: number;
  interestRate: number;
  status: "active" | "dormant" | "closed" | "blocked";
  openDate: Date;
  lastTransactionDate: Date;
  branchId: string;
  officerId: string;
  isJointAccount: boolean;
  jointAccountHolders?: string[];
  minimumBalance: number;
  overdraftLimit?: number;
}

export interface Transaction {
  id: string;
  accountId: string;
  customerId: string;
  type: "debit" | "credit";
  category:
    | "deposit"
    | "withdrawal"
    | "transfer"
    | "payment"
    | "fee"
    | "interest";
  amount: number;
  balance: number;
  description: string;
  referenceNumber: string;
  channel: "teller" | "atm" | "mobile" | "internet" | "kiosk";
  branchId: string;
  tellerId?: string;
  counterpartyAccount?: string;
  counterpartyName?: string;
  fee: number;
  status: "pending" | "completed" | "failed" | "reversed";
  authorizationCode?: string;
  processedAt: Date;
  valueDate: Date;
  createdAt: Date;
}

export interface Service {
  id: string;
  code: string;
  name: string;
  category:
    | "teller"
    | "customer_service"
    | "priority_banking"
    | "corporate_banking";
  subcategory: string;
  description: string;
  queuePrefix: string;
  estimatedDuration: number; // minutes
  maxDuration: number;
  requiresAppointment: boolean;
  requiresDocuments: boolean;
  requiredDocuments: string[];
  eligibleCustomerTypes: (
    | "individual"
    | "corporate"
    | "priority"
    | "private"
  )[];
  fee: number;
  priorityLevel: number; // 1-5, 1 = highest
  isActive: boolean;
  availableChannels: ("branch" | "mobile" | "internet" | "kiosk")[];
  workingHours: {
    days: string[];
    startTime: string;
    endTime: string;
  };
  prerequisites?: string[];
  businessRules: {
    minAmount?: number;
    maxAmount?: number;
    dailyLimit?: number;
    monthlyLimit?: number;
    requiresApproval?: boolean;
    approvalLevel?: string;
  };
}

export interface Staff {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  branchId: string;
  role: "teller" | "customer_service" | "supervisor" | "manager" | "admin";
  level: "junior" | "senior" | "lead" | "manager";
  permissions: string[];
  skills: string[];
  certifications: string[];
  isActive: boolean;
  hireDate: Date;
  lastLogin: Date;
  workingHours: {
    days: string[];
    startTime: string;
    endTime: string;
  };
  dailyTarget?: {
    transactions: number;
    customers: number;
    revenue: number;
  };
}

export interface Counter {
  id: string;
  counterId: string;
  branchId: string;
  type: "teller" | "customer_service" | "priority" | "corporate";
  serviceCategories: string[];
  status: "open" | "closed" | "maintenance" | "break";
  currentStaff?: string;
  currentCustomer?: string;
  queueAssigned: string[];
  capabilities: string[];
  lastActivity: Date;
  dailyStats: {
    customersServed: number;
    totalTransactions: number;
    totalAmount: number;
    averageServiceTime: number;
  };
}

export interface Branch {
  id: string;
  code: string;
  name: string;
  type: "main" | "sub" | "unit" | "mobile";
  region: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  phone: string;
  email: string;
  manager: string;
  operationalHours: {
    weekdays: { open: string; close: string };
    saturday: { open: string; close: string };
    sunday: { open: string; close: string };
    holidays: { open: string; close: string };
  };
  services: string[];
  facilities: string[];
  capacity: {
    counters: number;
    waitingArea: number;
    parking: number;
  };
  status: "active" | "maintenance" | "closed";
  currentStats: {
    totalQueue: number;
    averageWaitTime: number;
    busyCounters: number;
    totalCounters: number;
  };
}

export interface QueueItem {
  id: string;
  queueNumber: string;
  ticketNumber: string;
  customerId?: string;
  customerName: string;
  customerPhone: string;
  customerType: "walk_in" | "appointment" | "priority" | "corporate";
  serviceId: string;
  serviceName: string;
  serviceCategory: string;
  branchId: string;
  branchName: string;
  priority: number; // 1-5, 1 = highest
  estimatedTime: number;
  actualWaitTime?: number;
  status:
    | "waiting"
    | "called"
    | "serving"
    | "completed"
    | "no_show"
    | "cancelled";
  counterId?: string;
  staffId?: string;
  staffName?: string;
  bookingId?: string;
  createdAt: Date;
  calledAt?: Date;
  servedAt?: Date;
  completedAt?: Date;
  cancelledAt?: Date;
  cancellationReason?: string;
  notes?: string;
  documents?: string[];
  estimatedCompletion?: Date;
  customerRating?: number;
  serviceFeedback?: string;
}

export interface Appointment {
  id: string;
  bookingNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  branchId: string;
  branchName: string;
  appointmentDate: Date;
  timeSlot: {
    start: string;
    end: string;
  };
  estimatedDuration: number;
  status:
    | "scheduled"
    | "confirmed"
    | "checked_in"
    | "completed"
    | "cancelled"
    | "no_show"
    | "rescheduled";
  queueId?: string;
  staffId?: string;
  counterId?: string;
  requiredDocuments: string[];
  customerNotes?: string;
  staffNotes?: string;
  qrCode: string;
  remindersSent: Date[];
  createdAt: Date;
  confirmedAt?: Date;
  checkedInAt?: Date;
  completedAt?: Date;
  cancelledAt?: Date;
  rescheduledFrom?: string;
  cancellationReason?: string;
  priority: number;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category:
    | "savings"
    | "deposit"
    | "loan"
    | "credit_card"
    | "investment"
    | "insurance";
  type: string;
  description: string;
  features: string[];
  benefits: string[];
  requirements: {
    minAge: number;
    maxAge: number;
    minIncome: number;
    requiredDocuments: string[];
    citizenship: string[];
  };
  terms: {
    minAmount: number;
    maxAmount: number;
    interestRate: number;
    tenure?: number;
    fees: {
      opening: number;
      monthly: number;
      closing: number;
      penalty: number;
    };
  };
  isActive: boolean;
  launchDate: Date;
  targetSegment: string[];
  salesTargets: {
    monthly: number;
    quarterly: number;
    yearly: number;
  };
}

export interface Document {
  id: string;
  type:
    | "KTP"
    | "NPWP"
    | "salary_slip"
    | "bank_statement"
    | "business_license"
    | "other";
  name: string;
  customerId: string;
  serviceId?: string;
  appointmentId?: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  status: "pending" | "verified" | "rejected";
  verifiedBy?: string;
  verifiedAt?: Date;
  rejectionReason?: string;
  uploadedAt: Date;
  expiryDate?: Date;
  isRequired: boolean;
}

export interface Notification {
  id: string;
  type:
    | "queue_update"
    | "appointment_reminder"
    | "service_complete"
    | "document_required"
    | "promotion";
  recipient: string; // phone or email
  channel: "sms" | "email" | "push" | "whatsapp";
  title: string;
  message: string;
  data?: any;
  status: "pending" | "sent" | "delivered" | "failed";
  sentAt?: Date;
  deliveredAt?: Date;
  retryCount: number;
  scheduledFor?: Date;
  queueId?: string;
  appointmentId?: string;
  customerId?: string;
}

export interface Analytics {
  id: string;
  date: Date;
  branchId: string;
  serviceId?: string;
  staffId?: string;
  metrics: {
    totalCustomers: number;
    totalTransactions: number;
    totalAmount: number;
    averageWaitTime: number;
    averageServiceTime: number;
    customerSatisfaction: number;
    appointmentUtilization: number;
    noShowRate: number;
    completionRate: number;
  };
  hourlyBreakdown: {
    hour: number;
    customers: number;
    waitTime: number;
    serviceTime: number;
  }[];
  serviceBreakdown: {
    serviceId: string;
    count: number;
    totalTime: number;
    revenue: number;
  }[];
}

// Business Logic Types
export interface BusinessRules {
  queueing: {
    maxQueuePerService: number;
    maxAdvanceBookingDays: number;
    allowWalkInPriority: boolean;
    emergencyQueueEnabled: boolean;
  };
  appointments: {
    allowSameDayBooking: boolean;
    maxRescheduleCount: number;
    reminderHours: number[];
    cancellationHours: number;
  };
  services: {
    requiresCustomerVerification: boolean;
    allowPartialService: boolean;
    mandatoryFeedback: boolean;
    photoDocumentationRequired: boolean;
  };
  operations: {
    maxServiceTimeExtension: number;
    supervisorApprovalRequired: boolean;
    auditTrailEnabled: boolean;
    biometricVerificationRequired: boolean;
  };
}

export interface SystemConfiguration {
  branchId: string;
  queueSettings: {
    enabledCategories: string[];
    priorityWeights: { [key: string]: number };
    maxQueueLength: number;
    estimationAlgorithm: "simple" | "machine_learning" | "historical";
  };
  displaySettings: {
    autoRefreshInterval: number;
    showWaitTime: boolean;
    showQueueLength: boolean;
    languages: string[];
    defaultLanguage: string;
  };
  notificationSettings: {
    enabledChannels: string[];
    templates: { [key: string]: string };
    retryAttempts: number;
    escalationRules: any[];
  };
  securitySettings: {
    sessionTimeout: number;
    maxLoginAttempts: number;
    requireTwoFactor: boolean;
    dataRetentionDays: number;
  };
}
