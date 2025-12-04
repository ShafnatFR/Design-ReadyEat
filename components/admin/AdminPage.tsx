import React, { useState, useMemo } from 'react';
import { Page, Order, OrderStatus, Product } from '../../types';
import { mockOrders } from '../../constants';
import { formatRupiah, getTomorrowDateString } from '../../utils';
import AdminHeader from './AdminHeader';
import OrderVerificationModal from './OrderVerificationModal';
import PickupCounter from './PickupCounter';
import ProductEditModal from './ProductEditModal';

interface AdminPageProps {
    onNavigate: (page: Page, params?: any) => void;
    products: Product[];
    onProductUpdate: (product: Product) => void;
    onProductAdd: (product: Omit<Product, 'id'>) => void;
    onProductDelete: (productId: number) => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ onNavigate, products, onProductUpdate, onProductAdd, onProductDelete }) => {
    const [orders, setOrders] = useState(mockOrders);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [activeTab, setActiveTab] = useState<'verification' | 'production' | 'products' | 'pickup'>('verification');
    const [productionDate, setProductionDate] = useState(getTomorrowDateString());
    const [searchQuery, setSearchQuery] = useState('');

    const handleUpdateOrder = (updatedOrder: Order) => {
        setOrders(prevOrders => prevOrders.map(o => o.id === updatedOrder.id ? updatedOrder : o));
        setIsVerificationModalOpen(false);
    };

    const handleMarkAsCompleted = (orderId: string) => {
        setOrders(prevOrders =>
            prevOrders.map(o =>
                o.id === orderId ? { ...o, status: 'Completed' } : o
            )
        );
    };

    const openVerificationModal = (order: Order) => {
        setSelectedOrder(order);
        setIsVerificationModalOpen(true);
    };

    const handleOpenEditModal = (product: Product | null) => {
        setEditingProduct(product);
        setIsEditModalOpen(true);
    };

    const handleSaveProduct = (productData: Product | Omit<Product, 'id'>) => {
        if ('id' in productData) {
            onProductUpdate(productData);
        } else {
            onProductAdd(productData);
        }
        setIsEditModalOpen(false);
    };

    const handleDeleteProduct = (productId: number) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            onProductDelete(productId);
        }
    };
    
    const handleToggleAvailability = (product: Product) => {
        onProductUpdate({ ...product, isAvailable: !product.isAvailable });
    };

    const orderSummary = useMemo(() => {
        return orders.reduce((acc, order) => {
            acc[order.status] = (acc[order.status] || 0) + 1;
            return acc;
        }, {} as Record<OrderStatus, number>);
    }, [orders]);
    
    const productionRecap = useMemo(() => {
        const recap: { [productId: number]: { name: string; quantity: number; quota: number; imageUrl: string; } } = {};
        orders
            .filter(o => o.pickupDate === productionDate && (o.status === 'Preparing' || o.status === 'Ready for Pickup'))
            .forEach(order => {
                order.items.forEach(item => {
                    const product = products.find(p => p.id === item.productId);
                    if (product) {
                       if (!recap[item.productId]) {
                            recap[item.productId] = { name: product.name, quantity: 0, quota: product.dailyQuota, imageUrl: product.imageUrl };
                        }
                        recap[item.productId].quantity += item.quantity;
                    }
                });
            });
        return Object.values(recap);
    }, [orders, productionDate, products]);
    
    const pendingVerificationOrders = orders.filter(o => o.status === 'Pending Verification');

    const pickupOrders = useMemo(() => {
        return orders
            .filter(o => o.status === 'Ready for Pickup')
            .filter(o => 
                o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                o.id.toLowerCase().includes(searchQuery.toLowerCase())
            );
    }, [orders, searchQuery]);

    return (
        <div className="bg-gray-100 min-h-screen">
            <AdminHeader onNavigate={onNavigate} />
            <main className="container mx-auto p-4 sm:p-6 lg:p-8 print:p-0">
                <div className="print:hidden">
                    <h2 className="text-3xl font-bold text-dark-text mb-6">Dashboard</h2>
                    <div className="border-b border-gray-200 mb-6">
                        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                            <button onClick={() => setActiveTab('verification')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'verification' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>Verifikasi Pesanan</button>
                            <button onClick={() => setActiveTab('production')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'production' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>Perencanaan Produksi</button>
                            <button onClick={() => setActiveTab('products')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'products' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>Manajemen Produk</button>
                            <button onClick={() => setActiveTab('pickup')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'pickup' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>Loket Pengambilan</button>
                        </nav>
                    </div>
                </div>

                {activeTab === 'verification' && (
                    <div className="print:hidden">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                            { (['Pending Verification', 'Preparing', 'Ready for Pickup', 'Completed'] as OrderStatus[]).map(status => (
                                <div key={status} className="bg-white p-6 rounded-lg shadow-md">
                                    <h3 className="text-lg font-semibold text-gray-600">{status}</h3>
                                    <p className="text-3xl font-bold text-dark-text mt-2">{orderSummary[status] || 0}</p>
                                </div>
                            ))}
                        </div>
                        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                           <div className="p-4 border-b"><h3 className="text-xl font-bold text-dark-text">Pesanan Perlu Verifikasi</h3></div>
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider">
                                  <tr>
                                    <th scope="col" className="p-4 font-medium">Order ID</th>
                                    <th scope="col" className="p-4 font-medium">Customer</th>
                                    <th scope="col" className="p-4 font-medium">Tanggal Ambil</th>
                                    <th scope="col" className="p-4 font-medium">Total</th>
                                    <th scope="col" className="p-4 font-medium">Aksi</th>
                                  </tr>
                                </thead>
                                <tbody>
                                    {pendingVerificationOrders.length > 0 ? (
                                        pendingVerificationOrders.map(order => (
                                            <tr key={order.id} className="border-b hover:bg-gray-50">
                                                <td className="p-4 whitespace-nowrap">{order.id}</td>
                                                <td className="p-4 whitespace-nowrap">{order.customerName}</td>
                                                <td className="p-4 whitespace-nowrap">{order.pickupDate}</td>
                                                <td className="p-4 whitespace-nowrap">{formatRupiah(order.totalAmount)}</td>
                                                <td className="p-4 whitespace-nowrap"><button onClick={() => openVerificationModal(order)} className="text-blue-600 hover:underline font-semibold">Verify</button></td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="text-center p-8 text-gray-500">
                                                Tidak ada pesanan yang perlu diverifikasi saat ini.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
                
                {activeTab === 'production' && (
                     <div className="bg-white rounded-lg shadow-md overflow-x-auto" id="production-recap">
                        <div className="p-4 border-b flex justify-between items-center print:hidden">
                            <div>
                                <h3 className="text-xl font-bold text-dark-text">Rekap Produksi Harian</h3>
                                <p className="text-sm text-gray-500">Menampilkan rekap untuk pesanan yang sudah terverifikasi.</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <input type="date" value={productionDate} onChange={(e) => setProductionDate(e.target.value)} className="border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary"/>
                                <button onClick={() => window.print()} className="bg-primary text-white px-4 py-2 rounded-md font-semibold hover:bg-orange-600">Cetak Daftar Belanja</button>
                            </div>
                        </div>
                        <div className="p-4 hidden print:block text-center"><h2 className="text-2xl font-bold">Daftar Produksi - {productionDate}</h2></div>
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider">
                              <tr>
                                <th scope="col" className="p-4 font-medium">Menu</th>
                                <th scope="col" className="p-4 font-medium">Jumlah Porsi</th>
                                <th scope="col" className="p-4 font-medium">Kuota Harian</th>
                              </tr>
                            </thead>
                            <tbody>
                                {productionRecap.map(item => (
                                    <tr key={item.name} className="border-b">
                                        <td className="p-4 font-semibold">
                                            <div className="flex items-center space-x-4">
                                                <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-md object-cover"/>
                                                <span>{item.name}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-xl font-bold">{item.quantity}</td>
                                        <td className="p-4 text-gray-600">{item.quota}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'products' && (
                    <div className="bg-white rounded-lg shadow-md overflow-x-auto print:hidden">
                        <div className="p-4 border-b flex justify-between items-center">
                            <h3 className="text-xl font-bold text-dark-text">Product Management</h3>
                            <button onClick={() => handleOpenEditModal(null)} className="bg-primary text-white px-4 py-2 rounded-md font-semibold hover:bg-orange-600">Add New Product</button>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider">
                              <tr>
                                <th scope="col" className="p-4 font-medium">Name</th>
                                <th scope="col" className="p-4 font-medium">Price</th>
                                <th scope="col" className="p-4 font-medium">Daily Quota</th>
                                <th scope="col" className="p-4 font-medium">Availability</th>
                                <th scope="col" className="p-4 font-medium">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                                {products.map(product => (
                                    <tr key={product.id} className={`border-b hover:bg-gray-50 ${!product.isAvailable ? 'bg-gray-200 opacity-60' : ''}`}>
                                        <td className="p-4 font-semibold">
                                            <div className="flex items-center space-x-4">
                                                <img src={product.imageUrl} alt={product.name} className="w-12 h-12 rounded-md object-cover"/>
                                                <span>{product.name}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">{formatRupiah(product.price)}</td>
                                        <td className="p-4 font-semibold">{product.dailyQuota}</td>
                                        <td className="p-4">
                                            <label className="relative inline-flex items-center cursor-pointer">
                                              <input type="checkbox" checked={product.isAvailable} onChange={() => handleToggleAvailability(product)} className="sr-only peer" />
                                              <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                                            </label>
                                        </td>
                                        <td className="p-4"><div className="flex space-x-2"><button onClick={() => handleOpenEditModal(product)} className="text-blue-600 hover:underline">Edit</button><button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:underline">Delete</button></div></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                
                {activeTab === 'pickup' && (
                    <div>
                        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
                            <input
                                type="text"
                                placeholder="Cari berdasarkan nama atau Order ID (mis: 'Shaf' atau 'ORD-011')"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full p-4 text-lg border-2 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                        <PickupCounter
                            orders={pickupOrders}
                            onMarkAsCompleted={handleMarkAsCompleted}
                        />
                    </div>
                )}

            </main>
            <OrderVerificationModal isOpen={isVerificationModalOpen} onClose={() => setIsVerificationModalOpen(false)} order={selectedOrder} onUpdateOrder={handleUpdateOrder} />
            <ProductEditModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} onSave={handleSaveProduct} productToEdit={editingProduct} />
            <style>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    #production-recap, #production-recap * {
                        visibility: visible;
                    }
                    #production-recap {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                    }
                }
            `}</style>
        </div>
    );
};

export default AdminPage;