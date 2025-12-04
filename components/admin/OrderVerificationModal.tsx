import React, { useState, useEffect } from 'react';
import { Order } from '../../types';
import { products } from '../../constants';
import { formatRupiah } from '../../utils';

interface OrderVerificationModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: Order | null;
    onUpdateOrder: (updatedOrder: Order) => void;
}

const OrderVerificationModal: React.FC<OrderVerificationModalProps> = ({ isOpen, onClose, order, onUpdateOrder }) => {
    const [editedDate, setEditedDate] = useState(order?.pickupDate || '');
    const [adminNotes, setAdminNotes] = useState(order?.adminNotes || '');

    useEffect(() => {
        if (order) {
            setEditedDate(order.pickupDate);
            setAdminNotes(order.adminNotes || '');
        }
    }, [order]);
    
    if (!isOpen || !order) return null;

    const getWhatsAppLink = () => {
        const message = encodeURIComponent("Kak, bukti transfernya buram, tolong kirim ulang ya. Terima kasih. (Order ID: " + order.id + ")");
        return `https://wa.me/${order.customerPhone}?text=${message}`;
    };
    
    const handleSaveChanges = () => {
        const updatedOrder = { ...order, pickupDate: editedDate, adminNotes };
        onUpdateOrder(updatedOrder);
        onClose();
    };

    const handleAccept = () => {
        const updatedOrder = { ...order, status: 'Preparing' as 'Preparing', pickupDate: editedDate, adminNotes };
        onUpdateOrder(updatedOrder);
    }
    
    const handleReject = () => {
        const updatedOrder = { ...order, status: 'Rejected' as 'Rejected', pickupDate: editedDate, adminNotes };
        onUpdateOrder(updatedOrder);
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="p-6 border-b flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-800">Verify Order: {order.id}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-bold text-lg mb-4">Order Details</h3>
                        <div className="space-y-3">
                            <div><strong>Customer:</strong> {order.customerName}</div>
                            <div><strong>Phone:</strong> {order.customerPhone}</div>
                            <div><strong>Total:</strong> {formatRupiah(order.totalAmount)}</div>
                            <div className="space-y-2">
                                <strong>Items:</strong>
                                {order.items.map(item => {
                                    const product = products.find(p => p.id === item.productId);
                                    return <div key={item.productId} className="pl-4">{item.quantity}x {product?.name || 'Unknown Product'}</div>;
                                })}
                            </div>
                            <div className="mt-4">
                                <label className="block font-bold mb-1">Tanggal Pengambilan:</label>
                                <input type="date" value={editedDate} onChange={(e) => setEditedDate(e.target.value)} className="w-full p-2 border rounded-md"/>
                            </div>
                             <div className="mt-4">
                                <label className="block font-bold mb-1">Catatan Admin:</label>
                                <textarea value={adminNotes} onChange={(e) => setAdminNotes(e.target.value)} rows={3} className="w-full p-2 border rounded-md" placeholder="e.g., Customer agreed to move pickup date."></textarea>
                             </div>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4">Payment Proof</h3>
                        {order.paymentProofUrl ? (
                            <a href={order.paymentProofUrl} target="_blank" rel="noopener noreferrer">
                                <img src={order.paymentProofUrl} alt="Payment Proof" className="w-full rounded-lg shadow-md cursor-pointer" />
                            </a>
                        ) : (
                            <p className="text-gray-500">No payment proof uploaded.</p>
                        )}
                    </div>
                </div>
                <div className="p-6 bg-gray-50 border-t flex flex-wrap justify-between items-center gap-4">
                    <div className="flex gap-2">
                         <button onClick={handleSaveChanges} className="px-4 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700">Save Changes</button>
                         <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-green-500 text-white rounded-md font-semibold hover:bg-green-600">
                           Chat WA
                         </a>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded-md font-semibold hover:bg-gray-400">Close</button>
                        <button onClick={handleReject} className="px-4 py-2 bg-red-600 text-white rounded-md font-semibold hover:bg-red-700">Tolak</button>
                        <button onClick={handleAccept} className="px-4 py-2 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700">Terima</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderVerificationModal;
