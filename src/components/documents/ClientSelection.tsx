import React, { useState, useEffect } from 'react';
import { Plus, Check } from 'lucide-react';
import { Client } from '../../types';
import { ClientModal } from './ClientModal';
import { getClients } from '../../services/api';

interface ClientSelectionProps {
  selectedClientId?: string;
  onClientSelect: (client: Client) => void;
  isModalOpen: boolean;
  onModalClose: () => void;
  onClientCreated?: () => void;
}

export const ClientSelection: React.FC<ClientSelectionProps> = ({
  selectedClientId,
  onClientSelect,
  isModalOpen,
  onModalClose,
  onClientCreated,
}) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      const response = await getClients();
      console.log('Clients fetched:', response);
      if (response.success) {
        setClients(response.data as Client[] || []);
      }
      setLoading(false);
    };
    fetchClients();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Select Client</h2>
          <p className="text-gray-600 mt-1">Choose a client for the tender document</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map((client) => (
          <div
            key={client._id}
            className={`
              relative border rounded-lg p-6 cursor-pointer transition-all duration-200 hover:shadow-lg
              ${selectedClientId === client._id
                ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                : 'border-gray-200 hover:border-gray-300'
              }
            `}
            onClick={() => onClientSelect(client)}
          >
            {selectedClientId === client._id && (
              <div className="absolute top-4 right-4 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <Check size={14} className="text-white" />
              </div>
            )}

            <div className="flex flex-col items-center space-y-4">
              <img
                src={client.logoUrl}
                alt={`${client.name} logo`}
                className="h-16 w-auto object-contain"
              />

              <div className="text-center">
                <h3 className="font-semibold text-gray-900 text-lg">{client.name}</h3>
                <p className="text-sm text-gray-600 mt-2 line-clamp-3">{client.address}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {clients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No clients available. Add a new client to get started.</p>
        </div>
      )}

      <ClientModal
        isOpen={isModalOpen}
        onClose={onModalClose}
        onSuccess={() => {
          // Refetch clients
          const fetchClients = async () => {
            const response = await getClients();
            console.log('Clients refetched after creation:', response);
            if (response.success) {
              setClients(response.data as Client[] || []);
            }
          };
          fetchClients();
        }}
      />
    </div>
  );
};