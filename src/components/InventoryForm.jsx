import React, { useState } from 'react';

const CATEGORIES = ['Meat', 'Veggies', 'Dairy', 'Grains', 'Fruits', 'Other'];

const InventoryForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Veggies');
  const [otherCategory, setOtherCategory] = useState('');
  const [expiryDate, setExpiryDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !expiryDate) return;

    const finalCategory = category === 'Other' ? otherCategory : category;
    onAdd({ name, category: finalCategory, expiryDate });

    setName('');
    setCategory('Veggies');
    setOtherCategory('');
    setExpiryDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md border border-emerald-200">
      <h2 className="text-xl font-bold mb-4 text-emerald-800">Add Item to Inventory</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="itemName" className="block text-sm font-medium text-emerald-700">Item Name</label>
          <input
            id="itemName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full rounded-md border-emerald-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 bg-emerald-50 p-2"
            placeholder="e.g. Chicken Breast"
            required
          />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-emerald-700">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 block w-full rounded-md border-emerald-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 bg-emerald-50 p-2"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        {category === 'Other' && (
          <div>
            <label className="block text-sm font-medium text-emerald-700">Specify Category</label>
            <input
              type="text"
              value={otherCategory}
              onChange={(e) => setOtherCategory(e.target.value)}
              className="mt-1 block w-full rounded-md border-emerald-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 bg-emerald-50 p-2"
              placeholder="Enter category"
              required
            />
          </div>
        )}
        <div>
          <label htmlFor="expiryDate" className="block text-sm font-medium text-emerald-700">Expiration Date</label>
          <input
            id="expiryDate"
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            className="mt-1 block w-full rounded-md border-emerald-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 bg-emerald-50 p-2"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-emerald-600 text-white py-2 px-4 rounded-md hover:bg-emerald-700 transition-colors font-semibold shadow-sm"
        >
          Add to Inventory
        </button>
      </div>
    </form>
  );
};

export default InventoryForm;
