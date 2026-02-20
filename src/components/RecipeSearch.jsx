import React, { useState } from 'react';
import { fetchRecipes } from '../services/recipeService';

const RecipeSearch = ({ inventory, onRecipesFound }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    try {
      const recipes = await fetchRecipes(inventory);
      onRecipesFound(recipes);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-emerald-200">
      <h2 className="text-xl font-bold mb-4 text-emerald-800">Smart Recipe Generator</h2>
      <p className="text-sm text-emerald-600 mb-4">
        Generate recipes based on your current inventory. (Limit: 5 searches per hour)
      </p>
      <button
        onClick={handleSearch}
        disabled={loading || inventory.length === 0}
        className={`w-full py-2 px-4 rounded-md font-semibold transition-colors ${
          loading || inventory.length === 0
            ? 'bg-emerald-300 cursor-not-allowed'
            : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
        }`}
      >
        {loading ? 'Searching...' : 'Find Recipes'}
      </button>
      {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}
      {inventory.length === 0 && (
        <p className="mt-2 text-amber-600 text-xs italic">Add items to inventory to start searching.</p>
      )}
    </div>
  );
};

export default RecipeSearch;
