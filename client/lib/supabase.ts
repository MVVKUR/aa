import { createClient } from "@supabase/supabase-js";

// Supabase configuration with fallback
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || "https://demo.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "demo-key";

// Check if we have valid Supabase configuration
const hasValidSupabaseConfig =
  supabaseUrl !== "https://demo.supabase.co" && supabaseAnonKey !== "demo-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
  global: {
    headers: {
      "X-Client-Info": "qms-opsi-kiosk",
    },
  },
  db: {
    schema: "public",
  },
});

// Database Types (matching our schema)
export interface Database {
  public: {
    Tables: {
      customers: {
        Row: {
          id: string;
          cif: string;
          name: string;
          email: string;
          phone: string;
          identity_type: string;
          identity_number: string;
          address: any;
          birth_date: string;
          gender: "M" | "F";
          marital_status: "single" | "married" | "divorced" | "widowed";
          occupation: string;
          monthly_income: number;
          customer_type: "individual" | "corporate" | "priority" | "private";
          registration_date: string;
          last_activity: string;
          status: "active" | "inactive" | "blocked";
          preferred_branch: string;
          risk_profile: "low" | "medium" | "high";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          cif: string;
          name: string;
          email: string;
          phone: string;
          identity_type: string;
          identity_number: string;
          address: any;
          birth_date: string;
          gender: "M" | "F";
          marital_status?: "single" | "married" | "divorced" | "widowed";
          occupation?: string;
          monthly_income?: number;
          customer_type?: "individual" | "corporate" | "priority" | "private";
          registration_date?: string;
          last_activity?: string;
          status?: "active" | "inactive" | "blocked";
          preferred_branch?: string;
          risk_profile?: "low" | "medium" | "high";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          cif?: string;
          name?: string;
          email?: string;
          phone?: string;
          identity_type?: string;
          identity_number?: string;
          address?: any;
          birth_date?: string;
          gender?: "M" | "F";
          marital_status?: "single" | "married" | "divorced" | "widowed";
          occupation?: string;
          monthly_income?: number;
          customer_type?: "individual" | "corporate" | "priority" | "private";
          registration_date?: string;
          last_activity?: string;
          status?: "active" | "inactive" | "blocked";
          preferred_branch?: string;
          risk_profile?: "low" | "medium" | "high";
          created_at?: string;
          updated_at?: string;
        };
      };
      branches: {
        Row: {
          id: string;
          code: string;
          name: string;
          type: "main" | "sub" | "unit" | "mobile";
          region: string;
          address: any;
          coordinates: any;
          phone: string;
          email: string;
          manager: string;
          operational_hours: any;
          services: string[];
          facilities: string[];
          capacity: any;
          status: "active" | "maintenance" | "closed";
          current_stats: any;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          name: string;
          type?: "main" | "sub" | "unit" | "mobile";
          region?: string;
          address: any;
          coordinates: any;
          phone?: string;
          email?: string;
          manager?: string;
          operational_hours: any;
          services?: string[];
          facilities?: string[];
          capacity: any;
          status?: "active" | "maintenance" | "closed";
          current_stats?: any;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          code?: string;
          name?: string;
          type?: "main" | "sub" | "unit" | "mobile";
          region?: string;
          address?: any;
          coordinates?: any;
          phone?: string;
          email?: string;
          manager?: string;
          operational_hours?: any;
          services?: string[];
          facilities?: string[];
          capacity?: any;
          status?: "active" | "maintenance" | "closed";
          current_stats?: any;
          created_at?: string;
          updated_at?: string;
        };
      };
      staff: {
        Row: {
          id: string;
          employee_id: string;
          name: string;
          email: string;
          phone: string;
          position: string;
          department: string;
          branch_id: string;
          role:
            | "teller"
            | "customer_service"
            | "supervisor"
            | "manager"
            | "admin";
          level: "junior" | "senior" | "lead" | "manager";
          permissions: string[];
          skills: string[];
          certifications: string[];
          is_active: boolean;
          hire_date: string;
          last_login: string;
          working_hours: any;
          daily_target: any;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          name: string;
          email: string;
          phone: string;
          position?: string;
          department?: string;
          branch_id?: string;
          role:
            | "teller"
            | "customer_service"
            | "supervisor"
            | "manager"
            | "admin";
          level?: "junior" | "senior" | "lead" | "manager";
          permissions?: string[];
          skills?: string[];
          certifications?: string[];
          is_active?: boolean;
          hire_date: string;
          last_login?: string;
          working_hours: any;
          daily_target?: any;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          name?: string;
          email?: string;
          phone?: string;
          position?: string;
          department?: string;
          branch_id?: string;
          role?:
            | "teller"
            | "customer_service"
            | "supervisor"
            | "manager"
            | "admin";
          level?: "junior" | "senior" | "lead" | "manager";
          permissions?: string[];
          skills?: string[];
          certifications?: string[];
          is_active?: boolean;
          hire_date?: string;
          last_login?: string;
          working_hours?: any;
          daily_target?: any;
          created_at?: string;
          updated_at?: string;
        };
      };
      services: {
        Row: {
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
          queue_prefix: string;
          estimated_duration: number;
          max_duration: number;
          requires_appointment: boolean;
          requires_documents: boolean;
          required_documents: string[];
          eligible_customer_types: (
            | "individual"
            | "corporate"
            | "priority"
            | "private"
          )[];
          fee: number;
          priority_level: number;
          is_active: boolean;
          available_channels: string[];
          working_hours: any;
          prerequisites: string[];
          business_rules: any;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          name: string;
          category:
            | "teller"
            | "customer_service"
            | "priority_banking"
            | "corporate_banking";
          subcategory?: string;
          description?: string;
          queue_prefix: string;
          estimated_duration: number;
          max_duration: number;
          requires_appointment?: boolean;
          requires_documents?: boolean;
          required_documents?: string[];
          eligible_customer_types?: (
            | "individual"
            | "corporate"
            | "priority"
            | "private"
          )[];
          fee?: number;
          priority_level?: number;
          is_active?: boolean;
          available_channels?: string[];
          working_hours?: any;
          prerequisites?: string[];
          business_rules?: any;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          code?: string;
          name?: string;
          category?:
            | "teller"
            | "customer_service"
            | "priority_banking"
            | "corporate_banking";
          subcategory?: string;
          description?: string;
          queue_prefix?: string;
          estimated_duration?: number;
          max_duration?: number;
          requires_appointment?: boolean;
          requires_documents?: boolean;
          required_documents?: string[];
          eligible_customer_types?: (
            | "individual"
            | "corporate"
            | "priority"
            | "private"
          )[];
          fee?: number;
          priority_level?: number;
          is_active?: boolean;
          available_channels?: string[];
          working_hours?: any;
          prerequisites?: string[];
          business_rules?: any;
          created_at?: string;
          updated_at?: string;
        };
      };
      queue_items: {
        Row: {
          id: string;
          queue_number: string;
          ticket_number: string;
          customer_id: string;
          customer_name: string;
          customer_phone: string;
          customer_type: "walk_in" | "appointment" | "priority" | "corporate";
          service_id: string;
          service_name: string;
          service_category:
            | "teller"
            | "customer_service"
            | "priority_banking"
            | "corporate_banking";
          branch_id: string;
          branch_name: string;
          priority: number;
          estimated_time: number;
          actual_wait_time: number;
          status:
            | "waiting"
            | "called"
            | "serving"
            | "completed"
            | "no_show"
            | "cancelled";
          counter_id: string;
          staff_id: string;
          staff_name: string;
          booking_id: string;
          called_at: string;
          served_at: string;
          completed_at: string;
          cancelled_at: string;
          cancellation_reason: string;
          notes: string;
          documents: string[];
          estimated_completion: string;
          customer_rating: number;
          service_feedback: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          queue_number: string;
          ticket_number: string;
          customer_id?: string;
          customer_name: string;
          customer_phone: string;
          customer_type?: "walk_in" | "appointment" | "priority" | "corporate";
          service_id: string;
          service_name: string;
          service_category:
            | "teller"
            | "customer_service"
            | "priority_banking"
            | "corporate_banking";
          branch_id: string;
          branch_name: string;
          priority?: number;
          estimated_time: number;
          actual_wait_time?: number;
          status?:
            | "waiting"
            | "called"
            | "serving"
            | "completed"
            | "no_show"
            | "cancelled";
          counter_id?: string;
          staff_id?: string;
          staff_name?: string;
          booking_id?: string;
          called_at?: string;
          served_at?: string;
          completed_at?: string;
          cancelled_at?: string;
          cancellation_reason?: string;
          notes?: string;
          documents?: string[];
          estimated_completion?: string;
          customer_rating?: number;
          service_feedback?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          queue_number?: string;
          ticket_number?: string;
          customer_id?: string;
          customer_name?: string;
          customer_phone?: string;
          customer_type?: "walk_in" | "appointment" | "priority" | "corporate";
          service_id?: string;
          service_name?: string;
          service_category?:
            | "teller"
            | "customer_service"
            | "priority_banking"
            | "corporate_banking";
          branch_id?: string;
          branch_name?: string;
          priority?: number;
          estimated_time?: number;
          actual_wait_time?: number;
          status?:
            | "waiting"
            | "called"
            | "serving"
            | "completed"
            | "no_show"
            | "cancelled";
          counter_id?: string;
          staff_id?: string;
          staff_name?: string;
          booking_id?: string;
          called_at?: string;
          served_at?: string;
          completed_at?: string;
          cancelled_at?: string;
          cancellation_reason?: string;
          notes?: string;
          documents?: string[];
          estimated_completion?: string;
          customer_rating?: number;
          service_feedback?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      appointments: {
        Row: {
          id: string;
          booking_number: string;
          customer_id: string;
          customer_name: string;
          customer_phone: string;
          service_id: string;
          service_name: string;
          branch_id: string;
          branch_name: string;
          appointment_date: string;
          time_slot: any;
          estimated_duration: number;
          status:
            | "scheduled"
            | "confirmed"
            | "checked_in"
            | "completed"
            | "cancelled"
            | "no_show"
            | "rescheduled";
          queue_id: string;
          staff_id: string;
          counter_id: string;
          required_documents: string[];
          customer_notes: string;
          staff_notes: string;
          qr_code: string;
          reminders_sent: string[];
          confirmed_at: string;
          checked_in_at: string;
          completed_at: string;
          cancelled_at: string;
          rescheduled_from: string;
          cancellation_reason: string;
          priority: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          booking_number: string;
          customer_id: string;
          customer_name: string;
          customer_phone: string;
          service_id: string;
          service_name: string;
          branch_id: string;
          branch_name: string;
          appointment_date: string;
          time_slot: any;
          estimated_duration: number;
          status?:
            | "scheduled"
            | "confirmed"
            | "checked_in"
            | "completed"
            | "cancelled"
            | "no_show"
            | "rescheduled";
          queue_id?: string;
          staff_id?: string;
          counter_id?: string;
          required_documents?: string[];
          customer_notes?: string;
          staff_notes?: string;
          qr_code: string;
          reminders_sent?: string[];
          confirmed_at?: string;
          checked_in_at?: string;
          completed_at?: string;
          cancelled_at?: string;
          rescheduled_from?: string;
          cancellation_reason?: string;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          booking_number?: string;
          customer_id?: string;
          customer_name?: string;
          customer_phone?: string;
          service_id?: string;
          service_name?: string;
          branch_id?: string;
          branch_name?: string;
          appointment_date?: string;
          time_slot?: any;
          estimated_duration?: number;
          status?:
            | "scheduled"
            | "confirmed"
            | "checked_in"
            | "completed"
            | "cancelled"
            | "no_show"
            | "rescheduled";
          queue_id?: string;
          staff_id?: string;
          counter_id?: string;
          required_documents?: string[];
          customer_notes?: string;
          staff_notes?: string;
          qr_code?: string;
          reminders_sent?: string[];
          confirmed_at?: string;
          checked_in_at?: string;
          completed_at?: string;
          cancelled_at?: string;
          rescheduled_from?: string;
          cancellation_reason?: string;
          priority?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

// Basic network connectivity test
export const testNetworkConnectivity = async () => {
  try {
    // Check if we have valid configuration first
    if (!hasValidSupabaseConfig) {
      console.warn(
        "No valid Supabase configuration found. Using fallback mode.",
      );
      return {
        connected: false,
        error: "No valid Supabase configuration - using fallback mode",
        fallbackMode: true,
      };
    }

    console.log("Testing basic network connectivity...");
    const response = await fetch(supabaseUrl + "/rest/v1/", {
      method: "HEAD",
      mode: "cors",
    });

    console.log("Network test response:", {
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries()),
    });

    return {
      connected: response.ok,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error) {
    console.error("Network connectivity test failed:", error);
    return {
      connected: false,
      error: error.message || "Network error",
      fallbackMode: true,
    };
  }
};

// Connection test utility
export const testSupabaseConnection = async () => {
  try {
    // Check if we have valid configuration first
    if (!hasValidSupabaseConfig) {
      console.warn(
        "No valid Supabase configuration found. Using fallback mode.",
      );
      return {
        connected: false,
        error: "No valid Supabase configuration - using fallback mode",
        fallbackMode: true,
      };
    }

    console.log("Testing Supabase connection...");
    console.log("URL:", supabaseUrl);
    console.log("Key starts with:", supabaseAnonKey.substring(0, 20) + "...");

    // Try multiple connection test methods
    let testResult;

    // Method 1: Try simple REST API endpoint health check
    try {
      const response = await fetch(supabaseUrl + "/rest/v1/", {
        headers: {
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
        },
      });

      if (response.ok || response.status === 404) {
        // 404 is fine, means API is responding
        console.log("Connection test method 1 (REST API) successful");
        return { connected: true, error: null };
      }

      testResult = { error: { message: `API returned ${response.status}` } };
    } catch (fetchError) {
      console.log(
        "Connection test method 1 failed, trying method 2...",
        fetchError,
      );
      testResult = { error: fetchError };
    }

    // Method 2: Try a simple auth check if RPC failed
    if (testResult?.error) {
      try {
        testResult = await supabase.auth.getSession();
        console.log("Connection test method 2 (auth session) successful");
      } catch (authError) {
        console.log("Connection test method 2 failed, trying method 3...");
      }
    }

    // Method 3: Try to access any table (will fail gracefully if no tables exist)
    if (testResult?.error) {
      try {
        testResult = await supabase
          .from("information_schema.tables")
          .select("count", { count: "exact", head: true });
        console.log("Connection test method 3 (table count) successful");
      } catch (tableError) {
        console.log("All connection test methods failed");
      }
    }

    const { data, error } = testResult || {
      data: null,
      error: { message: "All connection methods failed" },
    };

    if (error) {
      console.error("Supabase connection test failed:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      return {
        connected: false,
        error: `${error.message} (Code: ${error.code})`,
        details: error,
      };
    }

    console.log("Supabase connection successful");
    return { connected: true, error: null };
  } catch (error) {
    console.error("Supabase connection test failed:", {
      error,
      message: error?.message,
      name: error?.name,
      stack: error?.stack,
    });

    let errorMessage = "Unknown connection error";
    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === "string") {
      errorMessage = error;
    } else if (error && typeof error === "object") {
      errorMessage = JSON.stringify(error);
    }

    return {
      connected: false,
      error: errorMessage,
      details: error,
    };
  }
};

// Auth utilities
export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const signUp = async (
  email: string,
  password: string,
  userData: any,
) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: userData,
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message);
  }
};

export const getCurrentUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    throw new Error(error.message);
  }

  return user;
};

// Real-time subscriptions
export const subscribeToQueueUpdates = (
  branchId: string,
  callback: (payload: any) => void,
) => {
  return supabase
    .channel("queue_updates")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "queue_items",
        filter: `branch_id=eq.${branchId}`,
      },
      callback,
    )
    .subscribe();
};

export const subscribeToAppointmentUpdates = (
  callback: (payload: any) => void,
) => {
  return supabase
    .channel("appointment_updates")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "appointments",
      },
      callback,
    )
    .subscribe();
};

// Database utilities
export const createQueueItem = async (
  queueData: Database["public"]["Tables"]["queue_items"]["Insert"],
) => {
  try {
    const { data, error } = await supabase
      .from("queue_items")
      .insert(queueData)
      .select()
      .single();

    if (error) {
      console.warn("Database insert failed, using mock data:", error.message);
      return createMockQueueItem(queueData);
    }

    return data;
  } catch (error) {
    console.warn("Supabase connection failed, using mock data:", error);
    return createMockQueueItem(queueData);
  }
};

// Create mock queue item when database is not available
const createMockQueueItem = (queueData: any) => {
  return {
    id: `mock_${Date.now()}`,
    queue_number: queueData.queue_number,
    ticket_number: queueData.ticket_number,
    customer_id: queueData.customer_id,
    customer_name: queueData.customer_name,
    customer_phone: queueData.customer_phone,
    customer_type: queueData.customer_type,
    service_id: queueData.service_id,
    service_name: queueData.service_name,
    service_category: queueData.service_category,
    branch_id: queueData.branch_id,
    branch_name: queueData.branch_name,
    priority: queueData.priority,
    estimated_time: queueData.estimated_time,
    actual_wait_time: null,
    status: queueData.status,
    counter_id: null,
    staff_id: null,
    staff_name: null,
    booking_id: null,
    called_at: null,
    served_at: null,
    completed_at: null,
    cancelled_at: null,
    cancellation_reason: null,
    notes: queueData.notes,
    documents: queueData.documents || [],
    estimated_completion: null,
    customer_rating: null,
    service_feedback: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
};

export const updateQueueItem = async (
  id: string,
  updates: Database["public"]["Tables"]["queue_items"]["Update"],
) => {
  const { data, error } = await supabase
    .from("queue_items")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const getQueueItems = async (branchId: string, status?: string) => {
  try {
    let query = supabase
      .from("queue_items")
      .select("*")
      .eq("branch_id", branchId)
      .order("created_at", { ascending: true });

    if (status) {
      query = query.eq("status", status);
    }

    const { data, error } = await query;

    if (error) {
      console.warn(
        "Database query failed, returning empty queue:",
        error.message,
      );
      return [];
    }

    return data || [];
  } catch (error) {
    console.warn("Supabase connection failed, returning empty queue:", error);
    return [];
  }
};

export const createAppointment = async (
  appointmentData: Database["public"]["Tables"]["appointments"]["Insert"],
) => {
  try {
    const { data, error } = await supabase
      .from("appointments")
      .insert(appointmentData)
      .select()
      .single();

    if (error) {
      console.warn(
        "Database insert failed, using mock appointment:",
        error.message,
      );
      return createMockAppointment(appointmentData);
    }

    return data;
  } catch (error) {
    console.warn("Supabase connection failed, using mock appointment:", error);
    return createMockAppointment(appointmentData);
  }
};

// Create mock appointment when database is not available
const createMockAppointment = (appointmentData: any) => {
  return {
    id: `mock_appointment_${Date.now()}`,
    booking_number: appointmentData.booking_number,
    customer_id: appointmentData.customer_id,
    customer_name: appointmentData.customer_name,
    customer_phone: appointmentData.customer_phone,
    service_id: appointmentData.service_id,
    service_name: appointmentData.service_name,
    branch_id: appointmentData.branch_id,
    branch_name: appointmentData.branch_name,
    appointment_date: appointmentData.appointment_date,
    time_slot: appointmentData.time_slot,
    estimated_duration: appointmentData.estimated_duration,
    status: appointmentData.status,
    queue_id: null,
    staff_id: null,
    counter_id: null,
    required_documents: appointmentData.required_documents || [],
    customer_notes: appointmentData.customer_notes,
    staff_notes: null,
    qr_code: appointmentData.qr_code,
    reminders_sent: [],
    confirmed_at: null,
    checked_in_at: null,
    completed_at: null,
    cancelled_at: null,
    rescheduled_from: null,
    cancellation_reason: null,
    priority: appointmentData.priority,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
};

export const getServices = async (category?: string) => {
  try {
    let query = supabase.from("services").select("*").eq("is_active", true);

    if (category) {
      query = query.eq("category", category);
    }

    const { data, error } = await query;

    if (error) {
      console.warn(
        "Database query failed, using fallback data:",
        error.message,
      );
      return getFallbackServices(category);
    }

    return data || [];
  } catch (error) {
    console.warn("Supabase connection failed, using fallback data:", error);
    return getFallbackServices(category);
  }
};

// Fallback services data when database is not available
const getFallbackServices = (category?: string) => {
  const fallbackServices = [
    {
      id: "t001",
      code: "T001",
      name: "Cash Deposit",
      category: "teller",
      subcategory: "cash_transaction",
      description: "Deposit cash to account",
      queue_prefix: "A",
      estimated_duration: 5,
      max_duration: 10,
      requires_appointment: false,
      requires_documents: false,
      required_documents: [],
      eligible_customer_types: [
        "individual",
        "corporate",
        "priority",
        "private",
      ],
      fee: 0,
      priority_level: 3,
      is_active: true,
      available_channels: ["branch", "kiosk"],
      working_hours: null,
      prerequisites: [],
      business_rules: { maxAmount: 100000000 },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "t002",
      code: "T002",
      name: "Cash Withdrawal",
      category: "teller",
      subcategory: "cash_transaction",
      description: "Withdraw cash from account",
      queue_prefix: "A",
      estimated_duration: 3,
      max_duration: 8,
      requires_appointment: false,
      requires_documents: false,
      required_documents: [],
      eligible_customer_types: [
        "individual",
        "corporate",
        "priority",
        "private",
      ],
      fee: 0,
      priority_level: 3,
      is_active: true,
      available_channels: ["branch", "kiosk"],
      working_hours: null,
      prerequisites: [],
      business_rules: { maxAmount: 50000000 },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "cs001",
      code: "CS001",
      name: "Account Opening",
      category: "customer_service",
      subcategory: "account_management",
      description: "Open new savings account",
      queue_prefix: "C",
      estimated_duration: 20,
      max_duration: 45,
      requires_appointment: true,
      requires_documents: true,
      required_documents: ["KTP", "NPWP"],
      eligible_customer_types: ["individual", "corporate"],
      fee: 0,
      priority_level: 2,
      is_active: true,
      available_channels: ["branch"],
      working_hours: null,
      prerequisites: [],
      business_rules: { minAge: 17, requiredDocuments: ["KTP", "NPWP"] },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "pb001",
      code: "PB001",
      name: "Investment Consultation",
      category: "priority_banking",
      subcategory: "investment",
      description: "Investment advisory service",
      queue_prefix: "P",
      estimated_duration: 45,
      max_duration: 90,
      requires_appointment: true,
      requires_documents: true,
      required_documents: ["KTP", "Financial Statement"],
      eligible_customer_types: ["priority", "private"],
      fee: 0,
      priority_level: 1,
      is_active: true,
      available_channels: ["branch"],
      working_hours: null,
      prerequisites: [],
      business_rules: { minBalance: 500000000 },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "cb001",
      code: "CB001",
      name: "Corporate Lending",
      category: "corporate_banking",
      subcategory: "lending",
      description: "Corporate credit facility",
      queue_prefix: "CB",
      estimated_duration: 60,
      max_duration: 120,
      requires_appointment: true,
      requires_documents: true,
      required_documents: ["Company Registration", "Financial Statements"],
      eligible_customer_types: ["corporate"],
      fee: 0,
      priority_level: 1,
      is_active: true,
      available_channels: ["branch"],
      working_hours: null,
      prerequisites: [],
      business_rules: { minTurnover: 10000000000 },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];

  if (category) {
    return fallbackServices.filter((service) => service.category === category);
  }

  return fallbackServices;
};

export const getBranches = async () => {
  try {
    const { data, error } = await supabase
      .from("branches")
      .select("*")
      .eq("status", "active");

    if (error) {
      console.warn(
        "Database query failed, using fallback data:",
        error.message,
      );
      return getFallbackBranches();
    }

    return data || [];
  } catch (error) {
    console.warn("Supabase connection failed, using fallback data:", error);
    return getFallbackBranches();
  }
};

// Fallback branches data when database is not available
const getFallbackBranches = () => {
  return [
    {
      id: "main-branch",
      code: "MAIN",
      name: "Main Branch Jakarta",
      type: "main",
      region: "Jakarta",
      address: {
        street: "Jl. Sudirman No. 1",
        city: "Jakarta",
        province: "DKI Jakarta",
        postalCode: "10110",
      },
      coordinates: { lat: -6.2088, lng: 106.8456 },
      phone: "021-2300046",
      email: "main@bank.co.id",
      manager: null,
      operational_hours: {
        weekdays: { open: "08:00", close: "15:00" },
        saturday: { open: "08:00", close: "12:00" },
        sunday: { open: "00:00", close: "00:00" },
      },
      services: [
        "teller",
        "customer_service",
        "priority_banking",
        "corporate_banking",
      ],
      facilities: [
        "Parking",
        "ATM",
        "Wheelchair Access",
        "Prayer Room",
        "WiFi",
      ],
      capacity: { counters: 12, waitingArea: 50, parking: 20 },
      status: "active",
      current_stats: {
        totalQueue: 0,
        averageWaitTime: 0,
        busyCounters: 0,
        totalCounters: 12,
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];
};

export const getStaff = async (branchId?: string) => {
  let query = supabase.from("staff").select("*").eq("is_active", true);

  if (branchId) {
    query = query.eq("branch_id", branchId);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return data;
};
