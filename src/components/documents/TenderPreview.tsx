import React from 'react';
import { TenderData, Client } from '../../types';

interface TenderPreviewProps {
   tenderData: TenderData;
   selectedClient: Client;
   onBack: () => void;
   onSave: () => void;
   isModal?: boolean;
   tenderId?: string;
 }

export const TenderPreview: React.FC<TenderPreviewProps> = ({
   tenderData,
   selectedClient,
   onBack,
   onSave,
   isModal = false,
   tenderId: propTenderId,
 }) => {
   const sevenProcureLogo = 'https://res.cloudinary.com/dga1zxhj4/image/upload/v1766036806/tender/logos/jomhleebw6oh0kzaoq37.png';
   const tenderId = propTenderId || `TENDER-${Date.now()}`;

  const generateLotHeaders = () => {
    if (!tenderData.lots || tenderData.lots.length === 0) return '';
    const headers = Object.keys(tenderData.lots[0]);
    return headers.map(header => `<th>${header}</th>`).join('');
  };

  const generateLotRows = () => {
    if (!tenderData.lots || tenderData.lots.length === 0) return '';
    return tenderData.lots.map(lot => {
      const cells = Object.values(lot).map(value => `<td>${value}</td>`).join('');
      return `<tr>${cells}</tr>`;
    }).join('');
  };

  const generateMaterialImages = () => {
    if (!tenderData.images || tenderData.images.length === 0) {
      return '<div class="images-grid"><p>No images available</p></div>';
    }

    const existingCount = tenderData.images.length - (tenderData.imageNames?.length || 0);
    return `
      <div class="images-grid">
        ${tenderData.images.map((image, index) => `
          <div class="image-item">
            <img src="${image}" alt="Material" />
            ${index >= existingCount && tenderData.imageNames?.[index - existingCount] ? `<p class="image-name"><strong>${tenderData.imageNames[index - existingCount]}</strong></p>` : ''}
          </div>
        `).join('')}
      </div>
    `;
  };

  const htmlTemplate = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <style>
          @page {
            margin: 1in;
            @top-left {
              content: url("${sevenProcureLogo}");
              width: 60px;
              height: 60px;
            }
            @top-right {
              content: "Tender ID: ${tenderId}";
              font-size: 10px;
              color: #666;
            }
            @bottom-center {
              content: "Page " counter(page);
              font-size: 10px;
              color: #666;
            }
          }
          body {
            font-family: Arial, sans-serif;
            font-size: 14px;
            color: #1f2937;
            background-color: #ffffff;
            margin: 0;
            padding: 5px;
          }
          .header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            border-bottom: 2px solid #d1d5db;
            padding-bottom: 24px;
            margin-bottom: 24px;
          }
          .logos {
            display: flex;
            gap: 16px;
          }
          .logo {
            height: 64px;
            width: auto;
            object-fit: contain;
          }
          .title-section {
            text-align: right;
          }
          .title-section p:first-child {
            font-weight: bold;
            font-size: 18px;
            margin: 0;
          }
          .title-section p:last-child {
            font-size: 12px;
            color: #6b7280;
            margin: 4px 0 0 0;
          }
          .info-grid {
            margin-bottom: 24px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
          }
          .info-section {
            border: 2px solid #000;
            padding: 16px;
            background: linear-gradient(to right, #ffffff, #ffffff, #ffffff);
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            border-radius: 8px;
          }
          .info-section h3 {
            font-weight: bold;
            font-size: 16px;
            margin-bottom: 8px;
            color: #1e40af;
          }
          .info-section p {
            margin: 0 0 4px 0;
            font-size: 12px;
          }
          .info-section p strong {
            font-weight: 600;
          }
          .auction-details {
            margin-bottom: 24px;
            border: 2px solid #000;
            padding: 16px;
            background: linear-gradient(to right, #ffffff, #ede5e5, #ffffff);
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            border-radius: 8px;
          }
          .auction-details h3 {
            font-weight: bold;
            font-size: 16px;
            margin-bottom: 12px;
            color: #1e40af;
            border-bottom: 1px solid #d1d5db;
            padding-bottom: 4px;
          }
          .details-grid {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 12px;
          }
          .details-grid > div {
            flex: 1 1 48%;
            min-width: 200px;
          }
          .static-terms {
            margin-bottom: 24px;
            border: 1px solid #e5e7eb;
            padding: 16px;
            background-color: #f9fafb;
            border-radius: 8px;
            font-size: 12px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }
          .static-terms p {
            margin: 0;
            font-weight: normal;
          }
          .static-terms p::before {
            content: '→ ';
            color: #6b7280;
            font-weight: bold;
          }
          .lot-details {
            margin-bottom: 24px;
          }
          .lot-details h3 {
            font-weight: bold;
            font-size: 16px;
            margin-bottom: 12px;
            color: #1e40af;
            border-bottom: 1px solid #d1d5db;
            padding-bottom: 4px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            border: 3px solid #000;
            font-size: 12px;
            background-color: rgba(249, 250, 251, 0.8);
          }
          th {
            background-color: #f3f4f6;
            border: 3px solid #000;
            padding: 4px 8px;
            text-align: left;
            font-weight: bold;
          }
          td {
            border: 3px solid #000;
            padding: 4px 12px;
          }
          .material-images {
            margin-bottom: 24px;
          }
          .material-images h3 {
            font-weight: bold;
            font-size: 16px;
            margin-bottom: 12px;
            color: #1e40af;
            border-bottom: 1px solid #d1d5db;
            padding-bottom: 4px;
          }
          .images-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
          }
          .images-grid img {
            max-width: 100%;
            height: auto;
            object-fit: contain;
            border: 1px solid #d1d5db;
            border-radius: 4px;
          }
          .image-item {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .image-name {
            font-size: 10px;
            color: #666;
            margin-top: 4px;
            text-align: center;
          }
          .terms-conditions {
            margin-bottom: 24px;
            border: 1px solid #d1d5db;
            padding: 16px;
            background-color: #f9fafb;
            border-radius: 8px;
            font-size: 12px;
          }
          .terms-conditions img {
            max-width: 100%;
            height: auto;
          }
          .terms-conditions p {
            margin: 0 0 8px 0;
          }
          .terms-conditions p:last-child {
            margin-bottom: 0;
          }
          .declaration {
            border-top: 2px solid #d1d5db;
            padding-top: 16px;
            border: 1px solid #d1d5db;
            padding: 16px;
            background-color: #f9fafb;
            border-radius: 8px;
            font-size: 12px;
          }
          .declaration img {
            max-width: 100%;
            height: auto;
          }
          .declaration p {
            margin: 0 0 8px 0;
          }
          .declaration p:last-child {
            margin-bottom: 0;
          }
        </style>
      </head>
      <body>
        <!-- Header -->
        <div class="header">
          <div class="logos">
            <img src="${sevenProcureLogo}" alt="Seven Procure" class="logo" />
            <img src="${selectedClient.logoUrl}" alt="${selectedClient.name}" class="logo" />
          </div>
          <div class="title-section">
            <p>TENDER DOCUMENT</p>
            <p>ID: ${tenderId}</p>
          </div>
        </div>

        <!-- Seller & Auction Support -->
        <div class="info-grid">
          <div class="info-section">
            <h3>SELLER</h3>
            <img src="${selectedClient.logoUrl}" alt="${selectedClient.name}" class="logo" style="height: 40px; margin-bottom: 8px;" />
            <p><strong>${selectedClient.name}</strong></p>
            <p>${selectedClient.address}</p>
          </div>
          <div class="info-section">
            <h3>AUCTION SUPPORT</h3>
            <p><strong>Seven Procure</strong></p>
            <p>Contact Person – Ms. Khushboo Sharma</p>
            <p>Mobile: +91-7599550707</p>
            <p>Email: khushboo.sharma@sevenprocure.com</p>
          </div>
        </div>

        <!-- Auction Details -->
        <div class="auction-details">
          <h3>AUCTION DETAILS</h3>
          <div class="details-grid">
            <div><strong>Auction Item:</strong> ${tenderData.auctionName}</div>
            <div><strong>Location:</strong> ${tenderData.location}</div>
            <div><strong>Auction Date:</strong> ${new Date(tenderData.auctionDate).toLocaleDateString()}</div>
            <div><strong>Contact Person:</strong> ${tenderData.contactPerson}</div>
            <div><strong>EMD Amount:</strong> ₹ ${tenderData.emdAmount}</div>
          </div>
        </div>

        <!-- Static Terms -->
        <div class="static-terms">
          <div>
            <p><strong>Lifting Time:</strong> Within 15 days from payment</p>
            <p><strong>Price Validity:</strong> 7 days from auction date</p>
            <p><strong>Loading:</strong> Buyer's responsibility</p>
          </div>
          <div>
            <p><strong>Price Quotation Basis:</strong> Per lot, as-is-where-is</p>
            <p><strong>Payment Terms:</strong> 100% advance before delivery</p>
          </div>
        </div>

        <!-- Material in Auction & Lot Details -->
        <div class="lot-details">
          <h3>MATERIAL IN AUCTION & LOT DETAILS</h3>
          <table>
            <thead>
              <tr>
                ${generateLotHeaders()}
              </tr>
            </thead>
            <tbody>
              ${generateLotRows()}
            </tbody>
          </table>
        </div>

        <!-- Material Pictures -->
        <div class="material-images">
          <h3>MATERIAL PICTURES</h3>
          ${generateMaterialImages()}
        </div>

        <!-- Terms and Conditions -->
        <div class="terms-conditions">
          ${tenderData.termsAndConditions}
        </div>

        <!-- Declaration -->
        <div class="declaration">
          ${tenderData.declaration}
        </div>
      </body>
    </html>
  `;

  if (isModal) {
    return (
      <iframe
        srcDoc={htmlTemplate}
        className="w-full h-full border-0"
        title="Tender Document Preview"
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Preview Tender Document</h2>
          <p className="text-gray-600 mt-1">Review the generated tender document</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={onBack}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Back to Edit
          </button>
          <button
            onClick={onSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Save Document
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <p className="text-sm text-gray-600">
            This is a preview of how the tender document will appear when printed or exported as PDF.
          </p>
        </div>

        <div className="p-6">
          <iframe
            srcDoc={htmlTemplate}
            className="w-full h-[600px] border border-gray-300 rounded-lg"
            title="Tender Document Preview"
          />
        </div>
      </div>
    </div>
  );
};