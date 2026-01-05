import { Client } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

export interface RegisterAdminData {
  name: string;
  email: string;
  phone: string;
  imageUrl: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface Lot {
  [key: string]: unknown;
}

export interface CertificateData {
  type: string;
  certificateTitle: string;
  recipientName: string;
  courseEventAchievement?: string;
  yearsOfService?: number;
  startDate?: string;
  endDate?: string;
  date: string;
  additionalDescription?: string;
}

export interface Certificate {
  _id: string;
  type: string;
  certificateTitle: string;
  recipientName: string;
  courseEventAchievement?: string;
  yearsOfService?: number;
  startDate?: Date;
  endDate?: Date;
  date: Date;
  additionalDescription?: string;
  pdfUrl?: string;
  createdAt: string;
}

export interface MaterialImage {
  imageUrl: string;
}

export interface TenderData {
  clientId: string;
  auctionName: string;
  location: string;
  auctionDate: string;
  contactPerson: string;
  emdAmount: number;
  termsHtml: string;
  declarationHtml: string;
  lots?: Lot[];
  excel?: File;
  materials?: File[];
}

export interface Tender {
  _id: string;
  tenderId: string;
  clientId: string;
  auctionName: string;
  location: string;
  auctionDate: string;
  contactPerson: string;
  emdAmount: number;
  termsHtml: string;
  declarationHtml: string;
  lots: Lot[];
  materialImages: MaterialImage[];
  excelUrl?: string;
  pdfUrl?: string;
  createdAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
}

// Admin APIs
export const registerAdmin = async (data: RegisterAdminData): Promise<ApiResponse<unknown>> => {
  const response = await fetch(`${API_BASE_URL}/auth/register-admin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const loginAdmin = async (data: LoginData): Promise<ApiResponse<unknown>> => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  return response.json();
};

// Tender APIs
export const createTender = async (data: TenderData): Promise<ApiResponse<Tender>> => {
  const formData = new FormData();

  // Add basic fields
  formData.append('clientId', data.clientId);
  formData.append('auctionName', data.auctionName);
  formData.append('location', data.location);
  formData.append('auctionDate', data.auctionDate);
  formData.append('contactPerson', data.contactPerson);
  formData.append('emdAmount', data.emdAmount.toString());
  formData.append('termsHtml', data.termsHtml);
  formData.append('declarationHtml', data.declarationHtml);

  if (data.lots && data.lots.length > 0) {
    formData.append('lots', JSON.stringify(data.lots));
  }

  if (data.excel) {
    formData.append('excel', data.excel);
  }

  if (data.materials) {
    data.materials.forEach((file) => {
      formData.append('materials', file);
    });
  }

  const response = await fetch(`${API_BASE_URL}/tenders`, {
    method: 'POST',
    body: formData,
  });
  return response.json();
};

export const getAllTenders = async (): Promise<ApiResponse<Tender[]>> => {
  const response = await fetch(`${API_BASE_URL}/tenders`);
  return response.json();
};

export interface TenderDetailsResponse {
  tender: Tender;
  client: Client;
  lots: Lot[];
  images: MaterialImage[];
}

export const getTenderDetails = async (tenderId: string): Promise<ApiResponse<TenderDetailsResponse>> => {
  const response = await fetch(`${API_BASE_URL}/tenders/${tenderId}`);
  return response.json();
};

export const deleteTender = async (tenderId: string): Promise<ApiResponse<unknown>> => {
  const response = await fetch(`${API_BASE_URL}/tenders/${tenderId}`, {
    method: 'DELETE',
  });
  return response.json();
};

// Client APIs
export interface CreateClientData {
  name: string;
  address: string;
  termsAndConditionsHtml: string;
  declarationHtml: string;
  logo: File;
}

export const createClient = async (data: CreateClientData): Promise<ApiResponse<unknown>> => {
  const formData = new FormData();
  formData.append('name', data.name);
  formData.append('address', data.address);
  formData.append('termsAndConditionsHtml', data.termsAndConditionsHtml);
  formData.append('declarationHtml', data.declarationHtml);
  formData.append('logo', data.logo);

  console.log('FormData entries:');
  for (const [key, value] of formData.entries()) {
    console.log(key, value);
  }

  const response = await fetch(`${API_BASE_URL}/clients`, {
    method: 'POST',
    body: formData,
  });
  return response.json();
};

export const getClients = async (): Promise<ApiResponse<unknown[]>> => {
  const response = await fetch(`${API_BASE_URL}/clients`);
  return response.json();
};

// Certificate APIs
export const createCertificate = async (data: CertificateData): Promise<ApiResponse<Certificate>> => {
  console.log('Creating certificate with data:', data);
  const response = await fetch(`${API_BASE_URL}/certificates`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  console.log('Certificate creation response:', result);
  return result;
};

export const getAllCertificates = async (): Promise<ApiResponse<Certificate[]>> => {
  const response = await fetch(`${API_BASE_URL}/certificates`);
  return response.json();
};

export const getCertificateDetails = async (certificateId: string): Promise<ApiResponse<Certificate>> => {
  const response = await fetch(`${API_BASE_URL}/certificates/${certificateId}`);
  return response.json();
};

export const deleteCertificate = async (certificateId: string): Promise<ApiResponse<unknown>> => {
  const response = await fetch(`${API_BASE_URL}/certificates/${certificateId}`, {
    method: 'DELETE',
  });
  return response.json();
};

export const getCertificatePdf = async (certificateId: string): Promise<Blob> => {
  const response = await fetch(`${API_BASE_URL}/certificates/${certificateId}/pdf`);
  if (!response.ok) {
    throw new Error('Download failed');
  }
  return response.blob();
};