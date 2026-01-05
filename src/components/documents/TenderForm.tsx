import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Stepper } from '../common/Stepper';
import { ClientSelection } from './ClientSelection';
import { TenderDetailsForm } from './TenderDetailsForm';
import { TenderPreview } from './TenderPreview';
import { TenderData, Client } from '../../types';
import { createTender, TenderData as ApiTenderData } from '../../services/api';

export const TenderForm: React.FC = () => {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedClientId, setSelectedClientId] = useState<string>();
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [tenderData, setTenderData] = useState<Partial<TenderData>>({});
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);

  const steps = [
    { id: 1, title: 'Select Client', description: 'Choose or add a client' },
    { id: 2, title: 'Tender Details', description: 'Fill in auction information' },
    { id: 3, title: 'Preview', description: 'Review and save document' },
  ];
  

  const handleClientSelect = (client: Client) => {
    setSelectedClientId(client._id);
    setSelectedClient(client);
    setCurrentStep(2);
  };


  const handleTenderDetailsSubmit = (data: TenderData) => {
    setTenderData(data);
    setCurrentStep(3);
  };

  const handleSave = async () => {
    if (!selectedClient || !tenderData) return;

    const apiData: ApiTenderData = {
      clientId: selectedClient._id,
      auctionName: tenderData.auctionName || '',
      location: tenderData.location || '',
      auctionDate: tenderData.auctionDate || '',
      contactPerson: tenderData.contactPerson || '',
      emdAmount: Number(tenderData.emdAmount) || 0,
      termsHtml: tenderData.termsAndConditions || '',
      declarationHtml: tenderData.declaration || '',
      lots: tenderData.lots,
      excel: (tenderData as { excel?: File }).excel,
      materials: tenderData.materialFiles,
    };

    try {
      const response = await createTender(apiData);
      if (response.success) {
        navigate('/dashboard');
      } else {
        alert('Failed to create tender: ' + response.message);
      }
    } catch {
      alert('An error occurred while creating tender');
    }
  };

  const handleStepClick = (step: number) => {
    if (step <= currentStep) {
      setCurrentStep(step);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <ClientSelection
            selectedClientId={selectedClientId}
            onClientSelect={handleClientSelect}
            isModalOpen={isClientModalOpen}
            onModalClose={() => setIsClientModalOpen(false)}
            onClientCreated={() => {
              // Could refresh client list if needed
            }}
          />
        );
      case 2:
        return (
          <TenderDetailsForm
            selectedClientId={selectedClientId}
            selectedClient={selectedClient}
            onSubmit={handleTenderDetailsSubmit}
            initialData={tenderData}
          />
        );
      case 3:
        return selectedClient && tenderData ? (
          <TenderPreview
            tenderData={tenderData as TenderData}
            selectedClient={selectedClient}
            onBack={() => setCurrentStep(2)}
            onSave={handleSave}
          />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create Tender Document</h1>
          <p className="text-gray-600 mt-2">Generate a professional tender document with auction details</p>
        </div>
        {currentStep === 1 && (
          <button
            onClick={() => setIsClientModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            <span>Add New Client</span>
          </button>
        )}
      </div>

      <Stepper
        steps={steps}
        currentStep={currentStep}
        onStepClick={handleStepClick}
      />

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {renderStepContent()}
      </div>
    </div>
  );
};