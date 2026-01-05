

import React, { useState, useEffect } from 'react';
import { getAllTenders, deleteTender, getTenderDetails, Tender, getAllCertificates, Certificate, deleteCertificate, getCertificateDetails, getCertificatePdf } from '../../services/api';
import { StatsCard } from './StatsCard';
import { PreviewModal } from '../common/PreviewModal';
import { Document } from '../../types';
import { FileText, TrendingUp, Trash, Receipt, Award, DollarSign, Eye, Download, Search } from 'lucide-react';
import { saveAs } from 'file-saver';

type DocumentType = 'tenders' | 'quotations' | 'certificates' | 'offer-letters' | 'joining-letters';

export const Dashboard: React.FC = () => {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [selectedType, setSelectedType] = useState<DocumentType>('tenders');
  const [searchTerm, setSearchTerm] = useState('');
  const [previewDocument, setPreviewDocument] = useState<Document | null>(null);
  const [deleteTenderId, setDeleteTenderId] = useState<string | null>(null);
  const [deleteCertificateId, setDeleteCertificateId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchTenders = async () => {
      const response = await getAllTenders();
      if (response.success) {
        setTenders(response.data || []);
      }
    };
    const fetchCertificates = async () => {
      const response = await getAllCertificates();
      if (response.success) {
        setCertificates(response.data || []);
      }
    };
    fetchTenders();
    fetchCertificates();
  }, []);

  const filteredTenders = tenders.filter((tender) => {
    const clientName = (tender.clientId as unknown as { name: string })?.name || '';
    return (
      tender.tenderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tender.auctionName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      clientName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const stats = [
    {
      title: 'Tenders',
      value: tenders.length,
      icon: FileText,
      color: 'blue' as const,
      change: '',
      onClick: () => setSelectedType('tenders'),
      isSelected: selectedType === 'tenders',
    },
    {
      title: 'Quotation',
      value: 0,
      icon: DollarSign,
      color: 'green' as const,
      change: '+8%',
      onClick: () => setSelectedType('quotations'),
      isSelected: selectedType === 'quotations',
    },
    {
      title: 'Certificates',
      value: certificates.length,
      icon: Award,
      color: 'yellow' as const,
      change: '+8%',
      onClick: () => setSelectedType('certificates'),
      isSelected: selectedType === 'certificates',
    },
    {
      title: 'Offer Letters',
      value: 0,
      icon: Receipt,
      color: 'purple' as const,
      change: '+8%',
      onClick: () => setSelectedType('offer-letters'),
      isSelected: selectedType === 'offer-letters',
    },
    {
      title: 'Joining Letters',
      value: 0,
      icon: FileText,
      color: 'blue' as const,
      change: '+8%',
      onClick: () => setSelectedType('joining-letters'),
      isSelected: selectedType === 'joining-letters',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Manage your document from here!
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} onClick={stat.onClick} isSelected={stat.isSelected} />
        ))}
      </div>

      {/* Documents */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {selectedType === 'tenders' ? 'Tender Documents' :
             selectedType === 'quotations' ? 'Quotation Documents' :
             selectedType === 'certificates' ? 'Certificate Documents' :
             selectedType === 'offer-letters' ? 'Offer Letter Documents' :
             'Joining Letter Documents'}
          </h2>
        </div>

        <div className="p-6">
          {selectedType === 'tenders' ? (
            <>
              {/* Search Bar */}
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search by Tender ID, Auction Name, or Client Name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Tender ID</th>
                      <th className="text-left p-2">Auction Name</th>
                      <th className="text-left p-2">Client</th>
                      <th className="text-left p-2">Created At</th>
                      <th className="text-left p-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTenders.map((tender) => (
                      <tr
                        key={tender._id}
                        className="border-b hover:bg-gray-50 cursor-pointer"
                        onClick={async () => {
                          try {
                            const response = await getTenderDetails(tender._id);
                            if (response.success && response.data) {
                              const fullTender = response.data.tender;
                              const clientData = response.data.client;
                              const document: Document = {
                                id: fullTender._id,
                                type: 'tender',
                                subtype: '',
                                recipientName: clientData.name || 'Unknown',
                                createdAt: fullTender.createdAt,
                                metadata: {
                                  issueDate: fullTender.createdAt,
                                  organizationLogo: '',
                                  clientLogo: clientData.logoUrl || '',
                                  auctionItem: fullTender.auctionName || '',
                                  location: fullTender.location || '',
                                  auctionDate: fullTender.auctionDate || '',
                                  contactPerson: fullTender.contactPerson || '',
                                  emdAmount: fullTender.emdAmount?.toString() || '0',
                                  lots: fullTender.lots as Record<string, string>[] || [],
                                  images: fullTender.materialImages?.map((img: { imageUrl: string }) => img.imageUrl) || [],
                                  termsAndConditions: fullTender.termsHtml || '',
                                  declaration: fullTender.declarationHtml || '',
                                  clientId: clientData._id || '',
                                  clientName: clientData.name || '',
                                  clientAddress: clientData.address || '',
                                  tenderId: fullTender.tenderId,
                                }
                              };
                              setPreviewDocument(document);
                            } else {
                              alert('Failed to fetch tender details');
                            }
                          } catch (error) {
                            console.error('Error fetching tender details', error);
                            alert('Error fetching tender details');
                          }
                        }}
                      >
                        <td className="p-2">{tender.tenderId}</td>
                        <td className="p-2">{tender.auctionName}</td>
                        <td className="p-2">{typeof tender.clientId === 'object' && tender.clientId ? (tender.clientId as { name?: string }).name || 'Unknown Client' : 'Unknown Client'}</td>
                        <td className="p-2">{new Date(tender.createdAt).toLocaleDateString()}</td>
                        <td className="p-2">
                          <div className="flex space-x-2" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={async () => {
                                try {
                                  const response = await getTenderDetails(tender._id);
                                  if (response.success && response.data) {
                                    const fullTender = response.data.tender;
                                    const clientData = response.data.client;
                                    const document: Document = {
                                      id: fullTender._id,
                                      type: 'tender',
                                      subtype: '',
                                      recipientName: clientData.name || 'Unknown',
                                      createdAt: fullTender.createdAt,
                                      metadata: {
                                        issueDate: fullTender.createdAt,
                                        organizationLogo: '',
                                        clientLogo: clientData.logoUrl || '',
                                        auctionItem: fullTender.auctionName || '',
                                        location: fullTender.location || '',
                                        auctionDate: fullTender.auctionDate || '',
                                        contactPerson: fullTender.contactPerson || '',
                                        emdAmount: fullTender.emdAmount?.toString() || '0',
                                        lots: fullTender.lots as Record<string, string>[] || [],
                                        images: fullTender.materialImages?.map((img: { imageUrl: string }) => img.imageUrl) || [],
                                        termsAndConditions: fullTender.termsHtml || '',
                                        declaration: fullTender.declarationHtml || '',
                                        clientId: clientData._id || '',
                                        clientName: clientData.name || '',
                                        clientAddress: clientData.address || '',
                                        tenderId: fullTender.tenderId,
                                      }
                                    };
                                    setPreviewDocument(document);
                                  } else {
                                    alert('Failed to fetch tender details');
                                  }
                                } catch (error) {
                                  console.error('Error fetching tender details', error);
                                  alert('Error fetching tender details');
                                }
                              }}
                              className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                              title="Preview"
                            >
                              <Eye size={16} />
                            </button>
                            <button
                              onClick={async () => {
                                setDownloadingId(tender._id);
                                try {
                                  const response = await fetch(`http://localhost:5000/api/tenders/${tender._id}/pdf`);
                                  if (!response.ok) {
                                    throw new Error('Download failed');
                                  }
                                  const blob = await response.blob();
                                  saveAs(blob, `tender-${tender.tenderId}.pdf`);
                                } catch (error) {
                                  console.error('Download failed', error);
                                  alert('Failed to download PDF');
                                }
                                setDownloadingId(null);
                              }}
                              disabled={downloadingId === tender._id}
                              className="p-1 text-green-600 hover:bg-green-50 rounded disabled:opacity-50"
                              title="Download PDF"
                            >
                              <Download size={16} />
                            </button>
                            <button
                              onClick={() => setDeleteTenderId(tender._id)}
                              className="p-1 text-red-600 hover:bg-red-50 rounded"
                              title="Delete"
                            >
                             < Trash size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : selectedType === 'certificates' ? (
            <>
              {/* Search Bar */}
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search by Certificate Type, Recipient Name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Type</th>
                      <th className="text-left p-2">Recipient</th>
                      {/* <th className="text-left p-2">Course/Achievement</th> */}
                      <th className="text-left p-2">Created At</th>
                      <th className="text-left p-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {certificates.filter(cert =>
                      cert.certificateTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      cert.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      (cert.courseEventAchievement || '').toLowerCase().includes(searchTerm.toLowerCase())
                    ).map((cert) => (
                      <tr key={cert._id} className="border-b hover:bg-gray-50">
                        <td className="p-2">{cert.certificateTitle}</td>
                        <td className="p-2">{cert.recipientName}</td>
                        {/* <td className="p-2">{cert.courseEventAchievement || 'N/A'}</td> */}
                        <td className="p-2">{new Date(cert.createdAt).toLocaleDateString()}</td>
                        <td className="p-2">
                          <div className="flex space-x-2">
                            <button
                              onClick={async () => {
                                try {
                                  const response = await getCertificateDetails(cert._id);
                                  if (response.success && response.data) {
                                    const certificate = response.data;
                                    const document: Document = {
                                      id: certificate._id,
                                      type: 'certificate',
                                      subtype: certificate.type,
                                      recipientName: certificate.recipientName,
                                      createdAt: certificate.createdAt,
                                      metadata: {
                                        certificateTitle: certificate.certificateTitle,
                                        courseEventAchievement: certificate.courseEventAchievement,
                                        yearsOfService: certificate.yearsOfService,
                                        startDate: certificate.startDate?.toString(),
                                        endDate: certificate.endDate?.toString(),
                                        issueDate: certificate.date.toString(),
                                        additionalDescription: certificate.additionalDescription,
                                      }
                                    };
                                    setPreviewDocument(document);
                                  } else {
                                    alert('Failed to fetch certificate details');
                                  }
                                } catch (error) {
                                  console.error('Error fetching certificate details', error);
                                  alert('Error fetching certificate details');
                                }
                              }}
                              className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                              title="Preview"
                            >
                              <Eye size={16} />
                            </button>
                            <button
                              onClick={async () => {
                                setDownloadingId(cert._id);
                                try {
                                  const blob = await getCertificatePdf(cert._id);
                                  saveAs(blob, `certificate-${cert._id}.pdf`);
                                } catch (error) {
                                  console.error('Download failed', error);
                                  alert('Failed to download PDF');
                                }
                                setDownloadingId(null);
                              }}
                              disabled={downloadingId === cert._id}
                              className="p-1 text-green-600 hover:bg-green-50 rounded disabled:opacity-50"
                              title="Download PDF"
                            >
                              <Download size={16} />
                            </button>
                            <button
                              onClick={() => setDeleteCertificateId(cert._id)}
                              className="p-1 text-red-600 hover:bg-red-50 rounded"
                              title="Delete"
                            >
                             <Trash size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">
                No {selectedType.replace('-', ' ')} documents found.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Preview Modal */}
      {previewDocument && (
        <PreviewModal
          document={previewDocument}
          onClose={() => setPreviewDocument(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {(deleteTenderId || deleteCertificateId) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="mb-4">Are you sure you want to delete this {deleteTenderId ? 'tender' : 'certificate'}? This action cannot be undone.</p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => {
                  setDeleteTenderId(null);
                  setDeleteCertificateId(null);
                }}
                className="px-4 py-2 text-gray-600 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  const id = deleteTenderId || deleteCertificateId!;
                  setDeletingId(id);
                  const response = deleteTenderId ? await deleteTender(id) : await deleteCertificate(id);
                  if (response.success) {
                    if (deleteTenderId) {
                      setTenders(tenders.filter(t => t._id !== id));
                    } else {
                      setCertificates(certificates.filter(c => c._id !== id));
                    }
                  } else {
                    alert(`Failed to delete ${deleteTenderId ? 'tender' : 'certificate'}`);
                  }
                  setDeletingId(null);
                  setDeleteTenderId(null);
                  setDeleteCertificateId(null);
                }}
                disabled={deletingId === (deleteTenderId || deleteCertificateId)}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
              >
                {deletingId === (deleteTenderId || deleteCertificateId) ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
