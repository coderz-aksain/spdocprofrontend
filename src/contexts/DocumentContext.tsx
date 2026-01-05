import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Document, DocumentContextType } from '../types';
import { createCertificate, createTender } from '../services/api';

const DocumentContext = createContext<DocumentContextType | undefined>(undefined);

export const useDocuments = () => {
  const context = useContext(DocumentContext);
  if (context === undefined) {
    throw new Error('useDocuments must be used within a DocumentProvider');
  }
  return context;
};

type DocumentAction = 
  | { type: 'ADD_DOCUMENT'; payload: Omit<Document, 'id' | 'createdAt'> }
  | { type: 'DELETE_DOCUMENT'; payload: string }
  | { type: 'UPDATE_DOCUMENT'; payload: { id: string; updates: Partial<Document> } };

const documentReducer = (state: Document[], action: DocumentAction): Document[] => {
  switch (action.type) {
    case 'ADD_DOCUMENT':
      const newDocument: Document = {
        ...action.payload,
        id: `DOC${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      return [newDocument, ...state];
    
    case 'DELETE_DOCUMENT':
      return state.filter(doc => doc.id !== action.payload);
    
    case 'UPDATE_DOCUMENT':
      return state.map(doc => 
        doc.id === action.payload.id 
          ? { ...doc, ...action.payload.updates }
          : doc
      );
    
    default:
      return state;
  }
};

interface DocumentProviderProps {
  children: ReactNode;
}

export const DocumentProvider: React.FC<DocumentProviderProps> = ({ children }) => {
  const [documents, dispatch] = useReducer(documentReducer, []);

  const addDocument = async (document: Omit<Document, 'id' | 'createdAt'>) => {
    try {
      if (document.type.includes('certificate')) {
        // Map to CertificateData
        const certificateData = {
          type: document.subtype || 'internship',
          certificateTitle: document.metadata.certificateTitle || '',
          recipientName: document.recipientName,
          courseEventAchievement: document.metadata.courseEventAchievement,
          yearsOfService: document.metadata.yearsOfService,
          startDate: document.metadata.startDate,
          endDate: document.metadata.endDate,
          date: document.metadata.issueDate || new Date().toISOString(),
          additionalDescription: document.metadata.additionalDescription,
        };
        const response = await createCertificate(certificateData);
        if (response.success && response.data) {
          // Use the returned certificate data to create local document
          const cert = response.data;
          const localDoc: Document = {
            id: cert._id,
            type: document.type,
            subtype: document.subtype,
            recipientName: document.recipientName,
            createdAt: cert.createdAt,
            metadata: document.metadata,
          };
          dispatch({ type: 'ADD_DOCUMENT', payload: localDoc });
        } else {
          throw new Error(response.message || 'Failed to create certificate');
        }
      } else if (document.type === 'tender') {
        // For tenders, need more data, but for now, just add locally
        dispatch({ type: 'ADD_DOCUMENT', payload: document });
      } else {
        // For other types, add locally
        dispatch({ type: 'ADD_DOCUMENT', payload: document });
      }
    } catch (error) {
      console.error('Failed to save document:', error);
      // Still add locally as fallback
      dispatch({ type: 'ADD_DOCUMENT', payload: document });
    }
  };

  const deleteDocument = (id: string) => {
    dispatch({ type: 'DELETE_DOCUMENT', payload: id });
  };

  const updateDocument = (id: string, updates: Partial<Document>) => {
    dispatch({ type: 'UPDATE_DOCUMENT', payload: { id, updates } });
  };

  const getDocument = (id: string) => {
    return documents.find(doc => doc.id === id);
  };

  const value: DocumentContextType = {
    documents,
    addDocument,
    deleteDocument,
    getDocument,
    updateDocument
  };

  return (
    <DocumentContext.Provider value={value}>
      {children}
    </DocumentContext.Provider>
  );
};