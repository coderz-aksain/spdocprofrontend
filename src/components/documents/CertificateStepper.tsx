import React, { useState } from 'react';
import { useDocuments } from '../../contexts/DocumentContext';
import { useNavigate, useParams } from 'react-router-dom';
import { Stepper } from '../common/Stepper';
import { CertificateForm } from './CertificateForm';
import { CertificatePreview } from './CertificatePreview';

export const CertificateStepper: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const { addDocument } = useDocuments();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [certificateData, setCertificateData] = useState<any>({});

  const steps = [
    { id: 1, title: 'Certificate Details', description: 'Fill in certificate information' },
    { id: 2, title: 'Preview', description: 'Review and save certificate' },
  ];

  const handleFormSubmit = (data: any) => {
    setCertificateData(data);
    setCurrentStep(2);
  };

  const getApiType = (t: string) => {
    switch (t) {
      case 'annual-award': return 'annual_award';
      default: return t;
    }
  };

  const handleSave = async () => {
    const apiType = getApiType(type || '');
    const document = {
      type: `${type}-certificate` as any,
      subtype: apiType,
      recipientName: certificateData.recipientName,
      metadata: certificateData,
    };

    await addDocument(document);
    navigate('/dashboard');
  };

  const handleStepClick = (step: number) => {
    if (step <= currentStep) {
      setCurrentStep(step);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <CertificateForm onSubmit={handleFormSubmit} initialData={certificateData} />;
      case 2:
        return (
          <CertificatePreview
            certificateData={certificateData}
            certificateType={type || ''}
            onBack={() => setCurrentStep(1)}
            onSave={handleSave}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto py-8 px-4">
        <div className="mb-4 ">
          <h1 className="text-3xl font-bold text-gray-900 jus">Create Certificate</h1>
          <p className="text-gray-600 mt-2">Generate a professional certificate document</p>
        </div>

        <div className="mb-4">
          <Stepper
            steps={steps}
            currentStep={currentStep}
            onStepClick={handleStepClick}
          />
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {renderStepContent()}
        </div>
      </div>
    </div>
  );
};
