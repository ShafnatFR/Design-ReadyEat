import React from 'react';
import { Order } from '../../types';

interface PickupCounterProps {
    orders: Order[];
    onMarkAsCompleted: (orderId: string) => void;
}

const PickupCounter: React.FC<PickupCounterProps> = ({ orders, onMarkAsCompleted }) => {
    if (orders.length === 0) {
        return (
            <div className="text-center py-16">
                <p className="text-xl text-gray-500">Tidak ada pesanan yang siap diambil atau cocok dengan pencarian Anda.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map(order => (
                <div key={order.id} className="bg-white rounded-lg shadow-lg p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-2xl font-bold text-dark-text">{order.customerName}</h3>
                                <p className="text-sm text-gray-500 font-mono">{order.id}</p>
                            </div>
                            <div className={`px-4 py-1 text-sm font-bold text-white rounded-full ${order.isPaid ? 'bg-green-500' : 'bg-red-500'}`}>
                                {order.isPaid ? 'LUNAS' : 'BELUM LUNAS'}
                            </div>
                        </div>
                        <ul className="mb-6 space-y-1 text-gray-600">
                            {order.items.map(item => (
                                <li key={item.productId}>{item.quantity}x {item.productId}</li>
                            ))}
                        </ul>
                    </div>
                    <button
                        onClick={() => onMarkAsCompleted(order.id)}
                        className="w-full bg-blue-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Tandai Sudah Diambil
                    </button>
                </div>
            ))}
        </div>
    );
};

export default PickupCounter;