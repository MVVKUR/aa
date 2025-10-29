import React, { createContext, useContext, useState, useEffect } from 'react';

interface QueueItem {
  id: string;
  queueNumber: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  branchId: string;
  branchName: string;
  status: 'waiting' | 'called' | 'serving' | 'completed' | 'noshow';
  priority: 1 | 2 | 3 | 4 | 5; // 1 = highest priority
  estimatedTime: number; // in minutes
  actualWaitTime?: number;
  createdAt: Date;
  calledAt?: Date;
  servedAt?: Date;
  completedAt?: Date;
  counterId?: string;
  staffId?: string;
}

interface Booking {
  id: string;
  bookingNumber: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  branchId: string;
  branchName: string;
  appointmentDate: Date;
  timeSlot: string;
  status: 'confirmed' | 'checked_in' | 'completed' | 'cancelled' | 'no_show';
  qrCode: string;
  documents?: string[];
  estimatedDuration: number;
  createdAt: Date;
}

interface Service {
  id: string;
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

interface Branch {
  id: string;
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
  currentQueue: number;
  averageWaitTime: number;
  isOpen: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
  facilities: string[];
}

interface QueueContextType {
  // Queue Management
  queue: QueueItem[];
  currentServing: { [counterId: string]: QueueItem | null };
  
  // Bookings
  bookings: Booking[];
  
  // Services & Branches
  services: Service[];
  branches: Branch[];
  
  // Queue Actions
  takeNumber: (serviceId: string, branchId: string, customerData: { name: string; phone: string }) => Promise<QueueItem>;
  callNext: (counterId: string, serviceCategory?: string) => Promise<QueueItem | null>;
  skipCustomer: (queueId: string, reason: string) => Promise<void>;
  completeService: (queueId: string, notes?: string) => Promise<void>;
  transferQueue: (queueId: string, targetCounter: string, reason: string) => Promise<void>;
  
  // Booking Actions
  createBooking: (bookingData: CreateBookingData) => Promise<Booking>;
  cancelBooking: (bookingId: string, reason: string) => Promise<void>;
  checkInBooking: (bookingId: string) => Promise<QueueItem>;
  modifyBooking: (bookingId: string, changes: Partial<CreateBookingData>) => Promise<Booking>;
  
  // Status & Info
  getQueueStatus: (branchId: string, serviceCategory?: string) => QueueItem[];
  getWaitTime: (branchId: string, serviceId: string) => number;
  getBranchCapacity: (branchId: string) => { current: number; max: number };
  
  // Real-time updates
  subscribeToQueueUpdates: (callback: (queue: QueueItem[]) => void) => () => void;
}

interface CreateBookingData {
  serviceId: string;
  branchId: string;
  appointmentDate: Date;
  timeSlot: string;
  customerData: {
    name: string;
    phone: string;
    email?: string;
  };
  documents?: string[];
}

const QueueContext = createContext<QueueContextType | undefined>(undefined);

export function QueueProvider({ children }: { children: React.ReactNode }) {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [currentServing, setCurrentServing] = useState<{ [counterId: string]: QueueItem | null }>({});
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [services] = useState<Service[]>([
    {
      id: 'teller-001',
      code: 'T001',
      name: 'Setor Tunai',
      category: 'teller',
      queuePrefix: 'A',
      estimatedDuration: 5,
      maxDuration: 10,
      requiresAppointment: false,
      priorityLevel: 3,
      description: 'Penyetoran uang tunai ke rekening',
      requiredDocuments: ['KTP', 'Buku Tabungan'],
      isActive: true
    },
    {
      id: 'teller-002',
      code: 'T002',
      name: 'Tarik Tunai',
      category: 'teller',
      queuePrefix: 'A',
      estimatedDuration: 3,
      maxDuration: 8,
      requiresAppointment: false,
      priorityLevel: 3,
      description: 'Penarikan uang tunai',
      requiredDocuments: ['KTP', 'Kartu ATM'],
      isActive: true
    },
    {
      id: 'cs-001',
      code: 'CS001',
      name: 'Pembukaan Rekening',
      category: 'customer_service',
      queuePrefix: 'C',
      estimatedDuration: 20,
      maxDuration: 30,
      requiresAppointment: true,
      priorityLevel: 2,
      description: 'Pembukaan rekening tabungan baru',
      requiredDocuments: ['KTP', 'NPWP', 'Slip Gaji'],
      isActive: true
    },
    {
      id: 'priority-001',
      code: 'P001',
      name: 'Konsultasi Investasi',
      category: 'priority_banking',
      queuePrefix: 'P',
      estimatedDuration: 30,
      maxDuration: 45,
      requiresAppointment: true,
      priorityLevel: 1,
      description: 'Konsultasi produk investasi dan wealth management',
      requiredDocuments: ['KTP', 'Bukti Penghasilan'],
      isActive: true
    }
  ]);
  
  const [branches] = useState<Branch[]>([
    {
      id: 'branch-001',
      code: 'JKT001',
      name: 'BANK KCU Sudirman',
      address: 'Jl. Jend. Sudirman Kav. 1, Jakarta Pusat',
      city: 'Jakarta',
      phone: '021-2300046',
      operationalHours: {
        open: '08:00',
        close: '15:00',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
      },
      currentQueue: 15,
      averageWaitTime: 12,
      isOpen: true,
      coordinates: { lat: -6.2088, lng: 106.8456 },
      facilities: ['Parking', 'ATM', 'Wheelchair Access', 'Prayer Room']
    },
    {
      id: 'branch-002',
      code: 'JKT002',
      name: 'BANK KC Thamrin',
      address: 'Jl. M.H. Thamrin No. 5, Jakarta Pusat',
      city: 'Jakarta',
      phone: '021-3901234',
      operationalHours: {
        open: '08:00',
        close: '15:00',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
      },
      currentQueue: 8,
      averageWaitTime: 8,
      isOpen: true,
      coordinates: { lat: -6.1944, lng: 106.8229 },
      facilities: ['Parking', 'ATM', 'Wheelchair Access']
    }
  ]);

  // Mock queue updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setQueue(prevQueue => {
        const newQueue = [...prevQueue];
        // Simulate queue progression
        newQueue.forEach(item => {
          if (item.status === 'waiting' && Math.random() < 0.1) {
            item.status = 'called';
            item.calledAt = new Date();
          } else if (item.status === 'called' && Math.random() < 0.3) {
            item.status = 'serving';
            item.servedAt = new Date();
          } else if (item.status === 'serving' && Math.random() < 0.2) {
            item.status = 'completed';
            item.completedAt = new Date();
          }
        });
        return newQueue;
      });
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const takeNumber = async (serviceId: string, branchId: string, customerData: { name: string; phone: string }): Promise<QueueItem> => {
    const service = services.find(s => s.id === serviceId);
    if (!service) throw new Error('Service not found');

    const queueNumber = `${service.queuePrefix}-${String(queue.length + 1).padStart(3, '0')}`;
    
    const newQueueItem: QueueItem = {
      id: Math.random().toString(36).substr(2, 9),
      queueNumber,
      customerName: customerData.name,
      customerPhone: customerData.phone,
      serviceId,
      serviceName: service.name,
      branchId,
      branchName: branches.find(b => b.id === branchId)?.name || '',
      status: 'waiting',
      priority: service.priorityLevel as 1 | 2 | 3 | 4 | 5,
      estimatedTime: service.estimatedDuration,
      createdAt: new Date()
    };

    setQueue(prev => [...prev, newQueueItem]);
    return newQueueItem;
  };

  const createBooking = async (bookingData: CreateBookingData): Promise<Booking> => {
    const service = services.find(s => s.id === bookingData.serviceId);
    const branch = branches.find(b => b.id === bookingData.branchId);
    
    if (!service || !branch) throw new Error('Service or branch not found');

    const booking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      bookingNumber: `BK-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
      customerPhone: bookingData.customerData.phone,
      serviceId: bookingData.serviceId,
      serviceName: service.name,
      branchId: bookingData.branchId,
      branchName: branch.name,
      appointmentDate: bookingData.appointmentDate,
      timeSlot: bookingData.timeSlot,
      status: 'confirmed',
      qrCode: `QR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      documents: bookingData.documents,
      estimatedDuration: service.estimatedDuration,
      createdAt: new Date()
    };

    setBookings(prev => [...prev, booking]);
    return booking;
  };

  const callNext = async (counterId: string, serviceCategory?: string): Promise<QueueItem | null> => {
    const waitingQueue = queue
      .filter(item => item.status === 'waiting')
      .filter(item => !serviceCategory || services.find(s => s.id === item.serviceId)?.category === serviceCategory)
      .sort((a, b) => a.priority - b.priority || a.createdAt.getTime() - b.createdAt.getTime());

    if (waitingQueue.length === 0) return null;

    const nextCustomer = waitingQueue[0];
    nextCustomer.status = 'called';
    nextCustomer.calledAt = new Date();

    setQueue(prev => prev.map(item => item.id === nextCustomer.id ? nextCustomer : item));
    setCurrentServing(prev => ({ ...prev, [counterId]: nextCustomer }));

    return nextCustomer;
  };

  const completeService = async (queueId: string, notes?: string): Promise<void> => {
    setQueue(prev => prev.map(item => 
      item.id === queueId 
        ? { ...item, status: 'completed', completedAt: new Date() }
        : item
    ));
  };

  const getQueueStatus = (branchId: string, serviceCategory?: string) => {
    return queue.filter(item => 
      item.branchId === branchId && 
      (!serviceCategory || services.find(s => s.id === item.serviceId)?.category === serviceCategory)
    );
  };

  const getWaitTime = (branchId: string, serviceId: string) => {
    const branchQueue = queue.filter(item => 
      item.branchId === branchId && 
      item.serviceId === serviceId && 
      item.status === 'waiting'
    );
    
    const avgServiceTime = services.find(s => s.id === serviceId)?.estimatedDuration || 10;
    return branchQueue.length * avgServiceTime;
  };

  const getBranchCapacity = (branchId: string) => {
    const current = queue.filter(item => item.branchId === branchId && item.status !== 'completed').length;
    return { current, max: 100 }; // Mock max capacity
  };

  const subscribeToQueueUpdates = (callback: (queue: QueueItem[]) => void) => {
    // Mock subscription - in real app would use WebSocket
    const interval = setInterval(() => callback(queue), 5000);
    return () => clearInterval(interval);
  };

  const skipCustomer = async (queueId: string, reason: string): Promise<void> => {
    setQueue(prev => prev.map(item => 
      item.id === queueId 
        ? { ...item, status: 'noshow' }
        : item
    ));
  };

  const checkInBooking = async (bookingId: string): Promise<QueueItem> => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) throw new Error('Booking not found');

    const queueItem = await takeNumber(booking.serviceId, booking.branchId, {
      name: 'Customer', // In real app, get from booking
      phone: booking.customerPhone
    });

    setBookings(prev => prev.map(b => 
      b.id === bookingId 
        ? { ...b, status: 'checked_in' }
        : b
    ));

    return queueItem;
  };

  const cancelBooking = async (bookingId: string, reason: string): Promise<void> => {
    setBookings(prev => prev.map(b => 
      b.id === bookingId 
        ? { ...b, status: 'cancelled' }
        : b
    ));
  };

  const modifyBooking = async (bookingId: string, changes: Partial<CreateBookingData>): Promise<Booking> => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) throw new Error('Booking not found');

    const updatedBooking = { ...booking, ...changes };
    setBookings(prev => prev.map(b => b.id === bookingId ? updatedBooking : b));
    return updatedBooking;
  };

  const transferQueue = async (queueId: string, targetCounter: string, reason: string): Promise<void> => {
    setQueue(prev => prev.map(item => 
      item.id === queueId 
        ? { ...item, counterId: targetCounter }
        : item
    ));
  };

  return (
    <QueueContext.Provider value={{
      queue,
      currentServing,
      bookings,
      services,
      branches,
      takeNumber,
      callNext,
      skipCustomer,
      completeService,
      transferQueue,
      createBooking,
      cancelBooking,
      checkInBooking,
      modifyBooking,
      getQueueStatus,
      getWaitTime,
      getBranchCapacity,
      subscribeToQueueUpdates
    }}>
      {children}
    </QueueContext.Provider>
  );
}

export function useQueue() {
  const context = useContext(QueueContext);
  if (context === undefined) {
    throw new Error('useQueue must be used within a QueueProvider');
  }
  return context;
}
