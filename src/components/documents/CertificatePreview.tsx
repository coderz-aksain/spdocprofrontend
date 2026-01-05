import React from 'react';
import sevenProcureIcon from '../../images/icon.png';

interface CertificatePreviewProps {
  certificateData: any; // Keep as any for now, since it has mixed fields
  certificateType: string;
  recipientName?: string;
  onBack: () => void;
  onSave: () => Promise<void>;
  isModal?: boolean;
}

export const CertificatePreview: React.FC<CertificatePreviewProps> = ({
  certificateData,
  certificateType,
  recipientName,
  onBack,
  onSave,
  isModal = false,
}) => {
  const [isSaving, setIsSaving] = React.useState(false);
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
      return `${certificateData.yearsOfService} years of dedicated service`;
    }
    return certificateData.additionalDescription || 'excellent service';
  };

  const formattedDate = new Date(certificateData.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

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

        <div class="recipient">${recipientName || certificateData.recipientName}</div>

        <div class="divider"></div>

        <div class="content">
            ${certificateType === 'internship'
              ? `In appreciation for your successful <strong>${getDetailsText()}</strong> at Seven Procure.<br/>The Internship was conducted between <strong>${getDurationText()}</strong>.`
              : certificateType === 'anniversary'
              ? `In appreciation of your <strong>${getAchievementText()}</strong> at Seven Procure.${certificateData.additionalDescription ? `<br/><br/>${certificateData.additionalDescription}` : ''}`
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

  if (isModal) {
    return (
      <iframe
        srcDoc={htmlTemplate}
        className="w-full h-full border-0"
        title="Certificate Preview"
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Preview Certificate</h2>
          <p className="text-gray-600 mt-1">Review the generated certificate</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={onBack}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Back to Edit
          </button>
          <button
            onClick={async () => {
              setIsSaving(true);
              try {
                await onSave();
              } finally {
                setIsSaving(false);
              }
            }}
            disabled={isSaving}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {isSaving ? 'Saving...' : 'Save Certificate'}
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <p className="text-sm text-gray-600">
            This is a preview of how the certificate will appear when printed or exported as PDF.
          </p>
        </div>

        <div className="p-6">
          <iframe
            srcDoc={htmlTemplate}
            className="w-full h-[700px] border border-gray-300 rounded-lg"
            title="Certificate Preview"
          />
        </div>
      </div>
    </div>
  );
};