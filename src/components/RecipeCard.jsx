import React, { useState } from 'react';

const RecipeCard = ({ recipe, inventory }) => {
  const [servings, setServings] = useState(recipe.servings || 4);
  const ratio = servings / (recipe.servings || 4);

  const missingIngredients = recipe.extendedIngredients.filter(ing => {
    const ingName = ing.name.toLowerCase();
    return !inventory.some(item =>
      item.name.toLowerCase().includes(ingName) ||
      ingName.includes(item.name.toLowerCase())
    );
  });

  const handleCopyToClipboard = () => {
    const list = missingIngredients.map(ing => `${ing.name}`).join(', ');
    navigator.clipboard.writeText(list);
    alert('Missing ingredients copied to clipboard!');
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-emerald-200 overflow-hidden flex flex-col h-full">
      <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover" />
      <div className="p-4 flex-grow">
        <h3 className="text-lg font-bold text-emerald-900 mb-2">{recipe.title}</h3>

        <div className="flex items-center justify-between text-sm text-emerald-600 mb-4">
          <span>Ready in: {recipe.readyInMinutes} mins</span>
          <div className="flex items-center space-x-2">
            <span>Servings:</span>
            <button
              onClick={() => setServings(Math.max(1, servings - 1))}
              className="bg-emerald-100 px-2 rounded hover:bg-emerald-200"
            >-</button>
            <span className="font-semibold">{servings}</span>
            <button
              onClick={() => setServings(servings + 1)}
              className="bg-emerald-100 px-2 rounded hover:bg-emerald-200"
            >+</button>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold text-emerald-800 text-sm mb-1">Ingredients:</h4>
          <ul className="text-xs text-emerald-700 list-disc list-inside">
            {recipe.extendedIngredients.map((ing, idx) => (
              <li key={idx}>
                {(ing.amount * ratio).toFixed(1)} {ing.unit} {ing.name}
              </li>
            ))}
          </ul>
        </div>

        {missingIngredients.length > 0 && (
          <div className="bg-amber-50 p-3 rounded-md mb-4 border border-amber-200">
            <div className="flex justify-between items-center mb-1">
              <h4 className="font-semibold text-amber-800 text-xs uppercase">Missing Ingredients:</h4>
              <button
                onClick={handleCopyToClipboard}
                className="text-[10px] bg-amber-200 px-2 py-0.5 rounded hover:bg-amber-300 text-amber-900"
              >
                Copy List
              </button>
            </div>
            <p className="text-xs text-amber-700">
              {missingIngredients.map(ing => ing.name).join(', ')}
            </p>
          </div>
        )}

        <div className="mt-4">
          <h4 className="font-semibold text-emerald-800 text-sm mb-1">Instructions:</h4>
          <div
            className="text-xs text-emerald-700 h-24 overflow-y-auto pr-2"
            dangerouslySetInnerHTML={{ __html: recipe.instructions || 'No instructions provided.' }}
          />
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
