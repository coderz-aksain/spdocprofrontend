import React from 'react';
import { Document } from '../../types';
import { Building2 } from 'lucide-react';

interface DocumentPreviewProps {
  document: Document;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ document }) => {
  const renderTenderPreview = () => (
    <div className="bg-white border border-gray-300 p-8 space-y-6">
      {/* Header with logos */}
      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
            <Building2 className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Seven Procure</h3>
            <p className="text-sm text-gray-600">Document Generation Platform</p>
          </div>
        </div>
        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
          <Building2 className="w-8 h-8 text-gray-400" />
        </div>
      </div>

      {/* Document Title */}
      <div className="text-center border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-900">TENDER DOCUMENT</h1>
        <p className="text-gray-600 mt-2">Document ID: {document.id}</p>
      </div>

      {/* Auction Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Auction Details</h3>
          <div className="space-y-2">
            <p><span className="font-medium">Item:</span> {document.metadata.auctionItem || 'N/A'}</p>
            <p><span className="font-medium">Location:</span> {document.metadata.location || 'N/A'}</p>
            <p><span className="font-medium">Date:</span> {document.metadata.auctionDate || 'N/A'}</p>
            <p><span className="font-medium">Contact:</span> {document.metadata.contactPerson || 'N/A'}</p>
            <p><span className="font-medium">EMD Amount:</span> {document.metadata.emdAmount || 'N/A'}</p>
          </div>
        </div>
        
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Document Info</h3>
          <div className="space-y-2">
            <p><span className="font-medium">Issue Date:</span> {document.metadata.issueDate}</p>
            <p><span className="font-medium">Recipient:</span> {document.recipientName}</p>
          </div>
        </div>
      </div>

      {/* Static sections */}
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Terms & Conditions</h3>
          <p className="text-sm text-gray-700">All bidders must comply with the auction terms and conditions as outlined in this document.</p>
        </div>
      </div>
    </div>
  );

  const renderCertificatePreview = () => (
    <div className="bg-white border-4 border-blue-200 p-12 text-center space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto flex items-center justify-center">
          <Building2 className="w-10 h-10 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-blue-900">CERTIFICATE OF {document.metadata.certificateTitle?.toUpperCase()}</h1>
      </div>

      {/* Content */}
      <div className="space-y-6">
        <p className="text-lg text-gray-700">This is to certify that</p>
        <h2 className="text-2xl font-bold text-gray-900">{document.recipientName}</h2>
        <p className="text-lg text-gray-700">
          has successfully completed the requirements for {document.metadata.purpose || 'the program'}
        </p>
        <p className="text-gray-600">Issued on {document.metadata.issueDate}</p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end mt-16">
        <div className="text-left">
          <div className="w-32 h-1 bg-gray-400 mb-2"></div>
          <p className="text-sm text-gray-600">Authorized Signature</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Document ID: {document.id}</p>
        </div>
      </div>
    </div>
  );

  const renderLetterPreview = () => (
    <div className="bg-white p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
          <Building2 className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h3 className="font-bold text-lg">Company Name</h3>
          <p className="text-sm text-gray-600">Human Resources Department</p>
        </div>
      </div>

      {/* Date and Address */}
      <div className="space-y-4">
        <p className="text-right text-gray-600">Date: {document.metadata.issueDate}</p>
        <div>
          <p className="font-medium">To,</p>
          <p>{document.recipientName}</p>
        </div>
      </div>

      {/* Subject */}
      <div>
        <p className="font-medium">Subject: {document.type === 'offer-letter' ? 'Job Offer' : 'Joining Letter'}</p>
      </div>

      {/* Content */}
      <div className="space-y-4">
        <p>Dear {document.recipientName.split(' ')[0]},</p>
        
        {document.type === 'offer-letter' ? (
          <div className="space-y-4">
            <p>We are pleased to offer you the position of <strong>{document.metadata.position}</strong> with our organization.</p>
            <div className="space-y-2">
              <p><strong>Position:</strong> {document.metadata.position}</p>
              <p><strong>Salary:</strong> {document.metadata.salary}</p>
              <p><strong>Joining Date:</strong> {document.metadata.joiningDate}</p>
            </div>
            <p>We look forward to your positive response and to welcoming you to our team.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p>Welcome to our organization! We are excited to have you join our team as <strong>{document.metadata.position}</strong>.</p>
            <p>Please report to the HR department on <strong>{document.metadata.joiningDate}</strong> to complete your joining formalities.</p>
          </div>
        )}

        <div className="mt-8">
          <p>Sincerely,</p>
          <div className="mt-8">
            <div className="w-32 h-1 bg-gray-400 mb-2"></div>
            <p>HR Manager</p>
            <p className="text-sm text-gray-600">Human Resources</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDefaultPreview = () => (
    <div className="bg-white p-8 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">{document.type.toUpperCase().replace('-', ' ')}</h1>
        <p className="text-gray-600">Document ID: {document.id}</p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-medium text-gray-900">Recipient:</p>
            <p className="text-gray-700">{document.recipientName}</p>
          </div>
          <div>
            <p className="font-medium text-gray-900">Issue Date:</p>
            <p className="text-gray-700">{document.metadata.issueDate}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPreview = () => {
    switch (document.type) {
      case 'tender':
        return renderTenderPreview();
      case 'training-certificate':
      case 'internship-certificate':
      case 'appreciation':
      case 'annual-award':
      case 'work-anniversary':
        return renderCertificatePreview();
      case 'offer-letter':
      case 'joining-letter':
        return renderLetterPreview();
      default:
        return renderDefaultPreview();
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gray-100 p-4 rounded-lg">
        {renderPreview()}
      </div>
    </div>
  );
};