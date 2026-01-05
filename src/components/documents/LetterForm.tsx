import React, { useState } from 'react';
import { useDocuments } from '../../contexts/DocumentContext';
import { useNavigate, useParams } from 'react-router-dom';
import { DocumentPreview } from '../common/DocumentPreview';

export const LetterForm: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const { addDocument } = useDocuments();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    recipientName: '',
    position: '',
    salary: '',
    joiningDate: '',
    issueDate: new Date().toISOString().split('T')[0],
  });

  const [showPreview, setShowPreview] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const document = {
      type: `${type}-letter` as any,
      recipientName: formData.recipientName,
      metadata: {
        issueDate: formData.issueDate,
        position: formData.position,
        salary: formData.salary,
        joiningDate: formData.joiningDate,
      }
    };

    addDocument(document);
    navigate('/dashboard');
  };

  const previewDocument = {
    id: 'PREVIEW',
    type: `${type}-letter` as any,
    recipientName: formData.recipientName || 'Sample Recipient',
    createdAt: new Date().toISOString(),
    metadata: {
      issueDate: formData.issueDate,
      position: formData.position || 'Position Title',
      salary: formData.salary || 'Salary Amount',
      joiningDate: formData.joiningDate || 'Joining Date',
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Create {type === 'offer' ? 'Offer Letter' : 'Joining Letter'}
        </h1>
        <p className="text-gray-600 mt-2">Generate a professional {type} letter</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Candidate Name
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
                Position
              </label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {type === 'offer' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Salary
                </label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., $50,000 per annum"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Joining Date
              </label>
              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Issue Date
              </label>
              <input
                type="date"
                name="issueDate"
                value={formData.issueDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-6">
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Generate Letter
              </button>
            </div>
          </form>
        </div>

        {/* Preview */}
        {showPreview && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Preview</h3>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <DocumentPreview document={previewDocument} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};