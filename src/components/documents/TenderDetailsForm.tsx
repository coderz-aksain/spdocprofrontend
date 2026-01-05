import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import * as XLSX from 'xlsx';
import { Upload, FileText, Plus, X } from 'lucide-react';
import { RichTextEditor } from '../common/RichTextEditor';
import { TenderData, Client, Lot } from '../../types';

const tenderSchema = z.object({
  auctionName: z.string().min(1, 'Auction name is required'),
  location: z.string().min(1, 'Location is required'),
  auctionDate: z.string().min(1, 'Auction date is required'),
  contactPerson: z.string().min(1, 'Contact person is required'),
  emdAmount: z.string().min(1, 'EMD amount is required'),
  termsAndConditions: z.string().min(1, 'Terms and conditions are required'),
  declaration: z.string().min(1, 'Declaration is required'),
});

type TenderFormData = z.infer<typeof tenderSchema>;

interface TenderDetailsFormProps {
  selectedClientId?: string;
  selectedClient?: Client | null;
  onSubmit: (data: TenderData) => void;
  initialData?: Partial<TenderData>;
}

export const TenderDetailsForm: React.FC<TenderDetailsFormProps> = ({
  selectedClientId,
  selectedClient: propSelectedClient,
  onSubmit,
  initialData,
}) => {
  const [selectedClient, setSelectedClient] = useState<Client | null>(propSelectedClient || null);
  const [materialFiles, setMaterialFiles] = useState<File[]>([]);
  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [parsedLots, setParsedLots] = useState<Record<string, string>[]>(initialData?.lots || []);
  const [existingImages, setExistingImages] = useState<string[]>(initialData?.images || []);
  const [imageNames, setImageNames] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    watch,
  } = useForm<TenderFormData>({
    resolver: zodResolver(tenderSchema),
    defaultValues: {
      auctionName: initialData?.auctionName || '',
      location: initialData?.location || '',
      auctionDate: initialData?.auctionDate || '',
      contactPerson: initialData?.contactPerson || '',
      emdAmount: initialData?.emdAmount || '',
      termsAndConditions: initialData?.termsAndConditions || '',
      declaration: initialData?.declaration || '',
    },
  });


  const handleExcelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setExcelFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData: any[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        if (jsonData.length === 0) return;

        // First row is headers
        const headers = jsonData[0] as string[];
        // Data rows
        const dataRows = jsonData.slice(1);

        // Convert to lots with dynamic columns, filter out blank rows
        const lots: any[] = dataRows
          .map((row: any[]) => {
            const lot: any = {};
            headers.forEach((header, index) => {
              lot[header] = row[index] || '';
            });
            return lot;
          })
          .filter(lot => {
            // Keep rows that have at least one non-empty value
            return Object.values(lot).some(value => value && value.toString().trim() !== '');
          });

        setParsedLots(lots);
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setMaterialFiles(prev => [...prev, ...files]);
    setImageNames(prev => [...prev, ...files.map(f => f.name)]);
  };

  const removeImage = (index: number) => {
    setMaterialFiles(prev => prev.filter((_, i) => i !== index));
    setImageNames(prev => prev.filter((_, i) => i !== index));
  };

  // Set selectedClient from prop
  useEffect(() => {
    if (propSelectedClient) {
      setSelectedClient(propSelectedClient);
      // Set default terms and conditions from client
      if (!initialData?.termsAndConditions) {
        setValue('termsAndConditions', propSelectedClient.termsAndConditionsHtml || '');
      }
      // Set default declaration from client
      if (!initialData?.declaration) {
        setValue('declaration', propSelectedClient.declarationHtml || '');
      }
    }
  }, [propSelectedClient, setValue, initialData]);

  const onFormSubmit = (data: TenderFormData) => {
    onSubmit({
      ...data,
      clientId: selectedClientId,
      images: [...existingImages, ...materialFiles.map(img => URL.createObjectURL(img))],
      materialFiles: materialFiles,
      lots: parsedLots,
      imageNames: imageNames,
    });
  };

  const sevenProcureLogo = 'https://res.cloudinary.com/dga1zxhj4/image/upload/v1766036806/tender/logos/jomhleebw6oh0kzaoq37.png';

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Tender Details</h2>
        <p className="text-gray-600 mt-1">Fill in the tender document details</p>
      </div>

      {/* Logos Section */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Logos</h3>
        <div className="flex items-center space-x-8">
          <div className="text-center">
            <img
              src={sevenProcureLogo}
              alt="Seven Procure"
              className="h-16 w-auto object-contain mx-auto mb-2"
            />
            <p className="text-sm text-gray-600">Seven Procure</p>
          </div>
          {selectedClient && (
            <div className="text-center">
              <img
                src={selectedClient.logoUrl}
                alt={selectedClient.name}
                className="h-16 w-auto object-contain mx-auto mb-2"
              />
              <p className="text-sm text-gray-600">{selectedClient.name}</p>
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {/* Basic Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Auction Item
            </label>
            <input
              {...register('auctionName')}
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter auction item"
            />
            {errors.auctionName && (
              <p className="mt-1 text-sm text-red-600">{errors.auctionName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <input
              {...register('location')}
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter location"
            />
            {errors.location && (
              <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Auction Date
            </label>
            <input
              {...register('auctionDate')}
              type="date"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {errors.auctionDate && (
              <p className="mt-1 text-sm text-red-600">{errors.auctionDate.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contact Person
            </label>
            <input
              {...register('contactPerson')}
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter contact person"
            />
            {errors.contactPerson && (
              <p className="mt-1 text-sm text-red-600">{errors.contactPerson.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              EMD Amount
            </label>
            <input
              {...register('emdAmount')}
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter EMD amount (e.g., ₹10,000)"
            />
            {errors.emdAmount && (
              <p className="mt-1 text-sm text-red-600">{errors.emdAmount.message}</p>
            )}
          </div>
        </div>

        {/* Lots Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Material in Auction & Lot Details</h3>

          {/* Excel Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Excel File with Lot Details
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleExcelUpload}
                className="hidden"
                id="excel-upload"
              />
              <label htmlFor="excel-upload" className="cursor-pointer">
                <FileText className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">
                  {excelFile ? excelFile.name : 'Upload Excel file with lot details'}
                </p>
                <p className="text-xs text-gray-500 mt-1">Columns: Lot No, Item Description, Location, Concern Person</p>
              </label>
            </div>
          </div>

          {/* Lots Preview */}
          {parsedLots.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Parsed Lots ({parsedLots.length} items)</h4>
              <div className="border border-gray-200 rounded-lg overflow-hidden max-h-96 overflow-y-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      {Object.keys(parsedLots[0]).map((header) => (
                        <th key={header} className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {parsedLots.map((lot, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        {Object.values(lot).map((value, cellIndex) => (
                          <td key={cellIndex} className="px-3 py-2 text-sm text-gray-900 border-b">
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Images Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Material Pictures</h3>
          <div className="space-y-4">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="image-upload"
            />
            <label
              htmlFor="image-upload"
              className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 transition-colors"
            >
              <div className="text-center">
                <Upload className="mx-auto h-8 w-8 text-gray-400" />
                <p className="mt-2 text-sm text-gray-500">Click to upload material images</p>
              </div>
            </label>

            {(existingImages.length > 0 || materialFiles.length > 0) && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {existingImages.map((imageUrl, index) => (
                  <div key={`existing-${index}`} className="relative">
                    <img
                      src={imageUrl}
                      alt={`Existing Material ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                      Existing
                    </span>
                  </div>
                ))}
                {materialFiles.map((image, index) => (
                  <div key={`new-${index}`} className="relative">
                    <img
                      src={URL.createObjectURL(image)}
                      alt={`New Material ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                    >
                      <X size={12} />
                    </button>
                    <p className="text-xs font-bold text-gray-600 mt-1">{imageNames[index]}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Terms and Conditions */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Terms and Conditions
          </label>
          <RichTextEditor
            value={watch('termsAndConditions') || ''}
            onChange={(value) => setValue('termsAndConditions', value)}
            placeholder="Enter terms and conditions with formatting..."
          />
          {errors.termsAndConditions && (
            <p className="mt-1 text-sm text-red-600">{errors.termsAndConditions.message}</p>
          )}
        </div>

        {/* Declaration */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Declaration
          </label>
          <RichTextEditor
            value={watch('declaration') || ''}
            onChange={(value) => setValue('declaration', value)}
            placeholder="Enter declaration with formatting..."
          />
          {errors.declaration && (
            <p className="mt-1 text-sm text-red-600">{errors.declaration.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Continue to Preview
          </button>
        </div>
      </form>
    </div>
  );
};