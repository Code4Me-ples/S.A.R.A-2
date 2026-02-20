import React from 'react';

const InventoryList = ({ inventory, onRemove }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-emerald-200">
      <h2 className="text-xl font-bold mb-4 text-emerald-800">Current Inventory</h2>
      {inventory.length === 0 ? (
        <p className="text-emerald-600 italic">Your inventory is empty.</p>
      ) : (
        <ul className="divide-y divide-emerald-100">
          {inventory.map((item) => (
            <li key={item.id} className="py-3 flex justify-between items-center">
              <div>
                <span className="font-semibold text-emerald-900">{item.name}</span>
                <div className="text-xs text-emerald-600">
                  <span className="bg-emerald-100 px-2 py-0.5 rounded-full mr-2">{item.category}</span>
                  <span>Expires: {item.expiryDate}</span>
                </div>
              </div>
              <button
                onClick={() => onRemove(item.id)}
                className="text-red-500 hover:text-red-700 text-sm font-medium"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default InventoryList;
