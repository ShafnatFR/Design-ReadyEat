import React, { useState, useEffect } from 'react';
import { Product } from '../../types';
import { formatRupiah } from '../../utils';

interface ProductEditModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (product: Product | Omit<Product, 'id'>) => void;
    productToEdit: Product | null;
}

const ProductEditModal: React.FC<ProductEditModalProps> = ({ isOpen, onClose, onSave, productToEdit }) => {
    const [formData, setFormData] = useState<Omit<Product, 'id'>>({
        name: '',
        description: '',
        price: 0,
        imageUrl: '',
        category: 'Meal',
        dailyQuota: 0,
        isAvailable: true,
    });

    useEffect(() => {
        if (productToEdit) {
            setFormData(productToEdit);
        } else {
            setFormData({
                name: '',
                description: '',
                price: 0,
                imageUrl: '',
                category: 'Meal',
                dailyQuota: 0,
                isAvailable: true,
            });
        }
    }, [productToEdit, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        
        if (type === 'checkbox') {
            const { checked } = e.target as HTMLInputElement;
            setFormData(prev => ({ ...prev, [name]: checked }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: (name === 'price' || name === 'dailyQuota') ? Number(value) : value
            }));
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (productToEdit) {
            onSave({ ...formData, id: productToEdit.id });
        } else {
            onSave(formData);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 border-b">
                        <h2 className="text-2xl font-bold text-gray-800">{productToEdit ? 'Edit Product' : 'Add New Product'}</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <div>
                            <label className="block font-semibold">Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" required />
                        </div>
                        <div>
                            <label className="block font-semibold">Description</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full p-2 border rounded" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block font-semibold">Price (IDR)</label>
                                <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full p-2 border rounded" required />
                            </div>
                            <div>
                                <label className="block font-semibold">Daily Quota</label>
                                <input type="number" name="dailyQuota" value={formData.dailyQuota} onChange={handleChange} className="w-full p-2 border rounded" required />
                            </div>
                        </div>
                        <div>
                            <label className="block font-semibold">Image URL</label>
                            <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full p-2 border rounded" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block font-semibold">Category</label>
                                <select name="category" value={formData.category} onChange={handleChange} className="w-full p-2 border rounded">
                                    <option value="Meal">Meal</option>
                                    <option value="Snack">Snack</option>
                                    <option value="Drink">Drink</option>
                                    <option value="Dessert">Dessert</option>
                                    <option value="Kit">Kit</option>
                                </select>
                            </div>
                             <div>
                                <label className="block font-semibold">Availability (Panic Button)</label>
                                <label className="relative inline-flex items-center cursor-pointer mt-2">
                                  <input type="checkbox" name="isAvailable" checked={formData.isAvailable} onChange={handleChange} className="sr-only peer" />
                                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                                  <span className="ml-3 text-sm font-medium text-gray-900">{formData.isAvailable ? 'Available' : 'Not Available'}</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 bg-gray-50 border-t flex justify-end gap-4">
                        <button type="button" onClick={onClose} className="px-6 py-2 bg-gray-300 rounded-md font-semibold hover:bg-gray-400">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-primary text-white rounded-md font-semibold hover:bg-orange-600">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductEditModal;
