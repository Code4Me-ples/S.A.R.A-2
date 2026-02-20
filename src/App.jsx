import React, { useState } from 'react';
import { useInventory } from './hooks/useInventory';
import InventoryForm from './components/InventoryForm';
import InventoryList from './components/InventoryList';
import RecipeSearch from './components/RecipeSearch';
import RecipeCard from './components/RecipeCard';
import HardwareDashboard from './components/HardwareDashboard';

function App() {
  const { inventory, addItem, removeItem } = useInventory();
  const [recipes, setRecipes] = useState([]);

  return (
    <div className="min-h-screen bg-emerald-50 text-emerald-900 font-sans p-4 md:p-8">
      <header className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-center border-b border-emerald-200 pb-6">
        <div>
          <h1 className="text-4xl font-black text-emerald-800 tracking-tight">S.A.R.A.</h1>
          <p className="text-emerald-600 font-medium">Sustainable Analysis & Recipe Assistant</p>
        </div>
        <div className="mt-4 md:mt-0 text-right">
          <div className="text-xs font-bold text-emerald-500 uppercase">System Status</div>
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>
            <span className="text-sm font-semibold">Dashboard Online</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Inventory and Hardware */}
          <div className="lg:col-span-4 space-y-8">
            <HardwareDashboard />
            <InventoryForm onAdd={addItem} />
            <InventoryList inventory={inventory} onRemove={removeItem} />
          </div>

          {/* Right Column: Recipe Search and Results */}
          <div className="lg:col-span-8 space-y-8">
            <RecipeSearch inventory={inventory} onRecipesFound={setRecipes} />

            {recipes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} inventory={inventory} />
                ))}
              </div>
            )}

            {recipes.length === 0 && (
              <div className="bg-emerald-100/50 rounded-xl p-12 border-2 border-dashed border-emerald-200 flex flex-col items-center justify-center text-center">
                <div className="text-6xl mb-4">🥗</div>
                <h3 className="text-xl font-bold text-emerald-800 mb-2">Ready to Cook?</h3>
                <p className="text-emerald-600 max-w-sm">
                  Add items to your inventory and click "Find Recipes" to generate smart meal ideas that minimize waste.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto mt-12 pt-8 border-t border-emerald-200 text-center text-emerald-500 text-sm">
        &copy; {new Date().getFullYear()} S.A.R.A. Eco-Tech Solutions. Powered by Spoonacular API.
      </footer>
    </div>
  );
}

export default App;
