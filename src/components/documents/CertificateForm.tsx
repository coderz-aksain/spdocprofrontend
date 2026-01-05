import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

interface CertificateFormProps {
  onSubmit: (data: any) => void;
  initialData?: any;
}

export const CertificateForm: React.FC<CertificateFormProps> = ({ onSubmit, initialData }) => {
  const { type } = useParams<{ type: string }>();

  const [formData, setFormData] = useState({
    recipientName: initialData?.recipientName || '',
    certificateTitle: initialData?.certificateTitle || '',
    courseEventAchievement: initialData?.courseEventAchievement || '',
    yearsOfService: initialData?.yearsOfService?.toString() || '',
    startDate: initialData?.startDate || '',
    endDate: initialData?.endDate || '',
    date: initialData?.date || new Date().toISOString().split('T')[0],
    additionalDescription: initialData?.additionalDescription || '',
  });



  const certificateTypes = {
    'internship': 'Internship Certificate',
    'appreciation': 'In-House Appreciation',
    'annual-award': 'Annual Award',
    'anniversary': 'Work Anniversary Certificate'
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      type: type,
      recipientName: formData.recipientName,
      certificateTitle: formData.certificateTitle,
      courseEventAchievement: formData.courseEventAchievement,
      yearsOfService: formData.yearsOfService ? parseInt(formData.yearsOfService) : undefined,
      ...(type !== 'appreciation' && type !== 'annual-award' && type !== 'anniversary' && {
        startDate: formData.startDate,
        endDate: formData.endDate,
      }),
      date: formData.date,
      additionalDescription: formData.additionalDescription,
    };

    onSubmit(data);
  };


  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Create {certificateTypes[type as keyof typeof certificateTypes] || 'Certificate'}
        </h1>
        <p className="text-gray-600 mt-2">Generate a professional certificate document</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
        {/* Form */}
        <div className="bg-white max-w-6xl rounded-lg border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Basic Information */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Recipient Name
                </label>
                <input
                  type="text"
                  name="recipientName"
                  value={formData.recipientName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Certificate Title
                </label>
                <input
                  type="text"
                  name="certificateTitle"
                  value={formData.certificateTitle}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={certificateTypes[type as keyof typeof certificateTypes] || 'Certificate Title'}
                  required
                />
              </div>

              {type !== 'anniversary' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course / Event / Achievement
                  </label>
                  <textarea
                    name="courseEventAchievement"
                    value={formData.courseEventAchievement}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe the course, event, or achievement..."
                    required
                  />
                </div>
              )}

              {type === 'anniversary' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Years of Service
                  </label>
                  <input
                    type="number"
                    name="yearsOfService"
                    value={formData.yearsOfService}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Number of years"
                    min="1"
                    required
                  />
                </div>
              )}

              {type !== 'appreciation' && type !== 'annual-award' && type !== 'anniversary' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Date
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Issue Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Description
                </label>
                <textarea
                  name="additionalDescription"
                  value={formData.additionalDescription}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Any additional notes or description..."
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end pt-6">
              <button
                type="submit"
                className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Continue to Preview
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};