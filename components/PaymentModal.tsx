import React from 'react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  totalAmount: number;
}

const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onConfirm, totalAmount }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      aria-labelledby="payment-modal-title"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-xl p-8 m-4 max-w-sm w-full transform transition-all" 
        role="document"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="payment-modal-title" className="text-2xl font-bold text-center text-gray-800 mb-4">
          QRIS Payment
        </h2>
        
        <div className="flex justify-center mb-6">
          <img 
            src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example" 
            alt="QRIS Code" 
            className="w-48 h-48 rounded-lg"
          />
        </div>

        <div className="mb-6 text-center">
          <p className="text-sm font-medium text-gray-700 mb-1">
            Total Amount
          </p>
          <p className="text-3xl font-bold text-gray-900">
            {formatRupiah(totalAmount)}
          </p>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-md text-sm font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-6 py-2 rounded-md text-sm font-semibold bg-dark text-white hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dark"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};