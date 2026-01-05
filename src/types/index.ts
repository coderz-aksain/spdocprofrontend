export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin';
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface Document {
  id: string;
  type: DocumentType;
  subtype?: string;
  recipientName: string;
  createdAt: string;
  metadata: DocumentMetadata;
}

export type DocumentType =
  | 'tender'
  | 'invoice'
  | 'quotation'
  | 'certificate'
  | 'internship-certificate'
  | 'appreciation'
  | 'annual-award'
  | 'anniversary'
  | 'offer-letter'
  | 'joining-letter';

export interface DocumentMetadata {
  // Common fields
  issueDate?: string;
  organizationLogo?: string;

  // Tender specific
  sevenProcureLogo?: string;
  clientLogo?: string;
  auctionItem?: string;
  location?: string;
  auctionDate?: string;
  contactPerson?: string;
  emdAmount?: string;
  excelFile?: File;
  images?: string[];
  imageNames?: string[];
  lots?: Record<string, string>[];
  termsAndConditions?: string;
  declaration?: string;
  clientId?: string;
  clientName?: string;
  clientAddress?: string;
  tenderId?: string;

  // Certificate specific
  certificateTitle?: string;
  courseEventAchievement?: string;
  yearsOfService?: number;
  startDate?: string;
  endDate?: string;
  additionalDescription?: string;

  // Letter specific
  position?: string;
  salary?: string;
  joiningDate?: string;

  // Invoice/Quotation specific
  amount?: string;
  description?: string;
}

export interface Client {
  _id: string;
  name: string;
  logoUrl: string;
  address: string;
  termsAndConditionsHtml: string;
  declarationHtml: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface TenderData {
  clientId?: string;
  auctionName: string;
  location: string;
  auctionDate: string;
  contactPerson: string;
  emdAmount: string;
  lots: Record<string, string>[];
  images: string[];
  imageNames?: string[];
  materialFiles?: File[];
  termsAndConditions: string;
  declaration: string;
}

export interface Lot {
  lotNo: string;
  itemDescription: string;
  location: string;
  concernPerson: string;
}

export interface DocumentContextType {
  documents: Document[];
  addDocument: (document: Omit<Document, 'id' | 'createdAt'>) => Promise<void>;
  deleteDocument: (id: string) => void;
  getDocument: (id: string) => Document | undefined;
  updateDocument: (id: string, updates: Partial<Document>) => void;
}