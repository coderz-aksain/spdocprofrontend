import React from 'react';
import { Document, TenderData, Client } from '../../types';
import { X, Download, Loader } from 'lucide-react';
import { DocumentPreview } from './DocumentPreview';
import { TenderPreview } from '../documents/TenderPreview';
import { saveAs } from 'file-saver';
import { getCertificatePdf } from '../../services/api';
import sevenProcureIcon from '../../images/icon.png';

interface PreviewModalProps {
  document: Document;
  onClose: () => void;
}

const generateCertificateHTML = (document: Document) => {
  const certificateType = document.subtype || 'internship';
  const certificateData = document.metadata;
  const recipientName = document.recipientName;

  const getCertificateTitle = () => {
    switch (certificateType) {
      case 'internship':
        return 'CERTIFICATE OF INTERNSHIP';
      case 'appreciation':
        return 'CERTIFICATE OF APPRECIATION';
      case 'annual-award':
        return 'CERTIFICATE OF ANNUAL AWARDS';
      case 'anniversary':
        return 'CERTIFICATE OF ANNIVERSARY';
      default:
        return 'CERTIFICATE';
    }
  };

  const getDetailsText = () => {
    if (certificateType === 'anniversary') {
      return `${certificateData.yearsOfService} years of service`;
    }
    return certificateData.courseEventAchievement || 'outstanding performance';
  };

  const getDurationText = () => {
    if (certificateData.startDate && certificateData.endDate) {
      return `${new Date(certificateData.startDate).toLocaleDateString()} to ${new Date(certificateData.endDate).toLocaleDateString()}`;
    }
    return 'the specified period';
  };

  const getAchievementText = () => {
    if (certificateData.yearsOfService) {
      return `successful completion of ${certificateData.yearsOfService} years of service`;
    }
    return certificateData.additionalDescription || 'excellent service';
  };

  const date = new Date(certificateData.issueDate || document.createdAt);
  const formattedDate = `${date.getDate()} ${date.toLocaleDateString('en-US', { month: 'long' })} ${date.getFullYear()}`;

  const logoUrl = sevenProcureIcon;

  const htmlTemplate = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>${getCertificateTitle()}</title>

    <style>
        body {
            margin: 0;
            padding: 0;
            background: #f2f2f2;
            font-family: "Times New Roman", Georgia, serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }

        .certificate {
            width: 1000px;
            height: 600px;
            background: #ffffff;
            position: relative;
            padding: 50px 60px;
            box-sizing: border-box;
            border: 8px solid #d4af37;
        }

        .inner-border {
            position: absolute;
            top: 14px;
            left: 14px;
            right: 14px;
            bottom: 14px;
            border: 2px solid #d4af37;
            pointer-events: none;
        }

        .header {
            text-align: center;
            margin-top: 10px;
        }

        .title {
            font-size: 36px;
            letter-spacing: 4px;
            color: #1f2f4a;
            font-weight: bold;
            text-transform: uppercase;
            margin-bottom: 20px;
        }

        .present-text {
            font-size: 18px;
            color: #555;
            text-align: center;
            margin: 20px 0;
        }

        .recipient {
            font-size: 48px;
            font-family: "Brush Script MT", "Lucida Handwriting", cursive;
            color: #d4af37;
            text-align: center;
            margin-bottom: 20px;
        }

        .divider {
            width: 60%;
            margin: 0 auto 30px;
            border-bottom: 1px solid #999;
        }

        .content {
            text-align: center;
            font-size: 20px;
            line-height: 1.6;
            color: #2c3e50;
            padding: 0 40px;
            margin-bottom: 60px;
        }

        .footer {
            position: absolute;
            bottom: 30px;
            left: 70px;
            right: 70px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            font-size: 16px;
            color: #1f2f4a;
        }

        .signature {
            text-align: right;
            font-size: 18px;
        }
    </style>
    </head>

    <body>

    <div class="certificate">

        <div class="inner-border"></div>

        <div class="header">
            <img src="${logoUrl}" style="width:120px; margin-bottom:20px;">
            <div class="title">${getCertificateTitle()}</div>
        </div>

        <div class="present-text">We Present This Certificate To</div>

        <div class="recipient">${recipientName}</div>

        <div class="divider"></div>

        <div class="content">
            ${certificateType === 'internship'
              ? `In appreciation for your successful <strong>${getDetailsText()}</strong> at Seven Procure.<br/>The Internship was conducted between <strong>${getDurationText()}</strong>.`
              : certificateType === 'anniversary'
              ? `In appreciation of your <strong>${getAchievementText()}</strong> at Seven Procure.`
              : certificateType === 'annual-award'
              ? `In recognition of your outstanding achievement as <strong>${getDetailsText()}</strong> at Seven Procure.${certificateData.additionalDescription ? `<br/><br/>${certificateData.additionalDescription}` : ''}`
              : certificateType === 'appreciation'
              ? `In appreciation for your <strong>${getDetailsText()}</strong> at Seven Procure.${certificateData.additionalDescription ? `<br/><br/>${certificateData.additionalDescription}` : ''}`
              : `In appreciation for your successful <strong>${getDetailsText()}</strong> at Seven Procure.`
            }
        </div>

        <div class="footer">
            <div>Date: ${formattedDate}</div>

            <div class="signature">
                <strong>Nitin Bansal</strong><br/>
                CEO, Seven Procure
            </div>
        </div>

    </div>

    </body>
    </html>
  `;

  return htmlTemplate;
};

export const PreviewModal: React.FC<PreviewModalProps> = ({ document, onClose }) => {
  const [isDownloading, setIsDownloading] = React.useState(false);
  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      if (document.type === 'certificate') {
        const blob = await getCertificatePdf(document.id);
        saveAs(blob, `certificate-${document.id}.pdf`);
      } else {
        const response = await fetch(`http://localhost:5000/api/tenders/${document.id}/pdf`);
        if (!response.ok) {
          throw new Error('Download failed');
        }
        const blob = await response.blob();
        saveAs(blob, `${document.metadata.tenderId || document.id}.pdf`);
      }
    } catch (error) {
      console.error('Download failed', error);
      alert('Failed to download PDF');
    } finally {
      setIsDownloading(false);
    }
  };

  const renderPreviewContent = () => {
    if (document.type === 'tender') {
      const tenderData: TenderData = {
        auctionName: document.metadata.auctionItem || '',
        location: document.metadata.location || '',
        auctionDate: document.metadata.auctionDate || '',
        contactPerson: document.metadata.contactPerson || '',
        emdAmount: document.metadata.emdAmount || '',
        lots: document.metadata.lots || [],
        images: document.metadata.images || [],
        imageNames: document.metadata.imageNames || [],
        termsAndConditions: document.metadata.termsAndConditions || '',
        declaration: document.metadata.declaration || ''
      };

      const selectedClient: Client = {
        _id: document.metadata.clientId || '',
        name: document.metadata.clientName || '',
        logoUrl: document.metadata.clientLogo || '',
        address: document.metadata.clientAddress || '',
        termsAndConditionsHtml: '',
        declarationHtml: '',
        createdAt: '',
        updatedAt: '',
        __v: 0
      };

      return (
        <TenderPreview
          tenderData={tenderData}
          selectedClient={selectedClient}
          onBack={() => {}}
          onSave={() => {}}
          isModal={true}
          tenderId={document.metadata.tenderId || document.id}
        />
      );
    }

    if (document.type === 'certificate') {
      const certificateHTML = generateCertificateHTML(document);
      return (
        <iframe
          srcDoc={certificateHTML}
          className="w-full h-full border-0"
          title="Certificate Preview"
        />
      );
    }

    return <DocumentPreview document={document} />;
  };

  return (
<div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[9999]">
  <div className="bg-white rounded-lg shadow-xl w-full max-w-7xl h-[95vh] flex flex-col">

    {/* Header (Fixed Height) */}
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 shrink-0">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">
          Document Preview
        </h3>
        <p className="text-sm text-gray-600">
          {document.type === 'certificate' ? document.recipientName : (document.metadata.tenderId || document.id)}
        </p>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {isDownloading ? <Loader size={16} className="animate-spin" /> : <Download size={16} />}
          <span>Download PDF</span>
        </button>

        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </div>

    {/* Scrollable Content */}
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
      {renderPreviewContent()}
    </div>

  </div>
</div>

  );
};