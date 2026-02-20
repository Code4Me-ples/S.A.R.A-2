const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com/recipes';
const LIMIT_KEY = 'sara_api_limit';

const checkApiLimit = () => {
  const now = Date.now();
  const limitData = JSON.parse(localStorage.getItem(LIMIT_KEY) || '{"count": 0, "startTime": 0}');

  // Reset if more than an hour has passed
  if (now - limitData.startTime > 3600000) {
    return { count: 0, startTime: now };
  }

  return limitData;
};

const updateApiLimit = (limitData) => {
  limitData.count += 1;
  localStorage.setItem(LIMIT_KEY, JSON.stringify(limitData));
};

export const fetchRecipes = async (ingredients) => {
  if (ingredients.length === 0) return [];

  const limitData = checkApiLimit();
  if (limitData.count >= 5) {
    throw new Error('API search limit reached (5 per hour). Please try again later.');
  }

  const ingredientList = ingredients.map(i => i.name).join(',');
  const response = await fetch(
    `${BASE_URL}/findByIngredients?ingredients=${ingredientList}&number=5&apiKey=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch recipes from Spoonacular');
  }

  const data = await response.json();
  updateApiLimit(limitData);

  // For each recipe, fetch detailed info (instructions, etc.)
  // Note: findByIngredients doesn't include instructions.
  // To keep it simple and within limits, we might want to fetch details only when needed,
  // but the requirement says "Show 'Cook Time' and 'Instructions' for every recipe."
  // This means we need another call per recipe or use a different endpoint.
  // Actually, searching by ingredients followed by bulk lookup might be better.

  const recipeIds = data.map(r => r.id).join(',');
  const detailsResponse = await fetch(
    `${BASE_URL}/informationBulk?ids=${recipeIds}&apiKey=${API_KEY}`
  );

  if (!detailsResponse.ok) {
    throw new Error('Failed to fetch recipe details');
  }

  return await detailsResponse.json();
};
