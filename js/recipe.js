// recipe.js

document.addEventListener('DOMContentLoaded', async function() {
    const recipeContainer = document.getElementById('recipe-container');
    if (!recipeContainer) return;

    // Get recipe ID from URL
    const recipeId = new URLSearchParams(window.location.search).get('id');
    if (!recipeId) {
        recipeContainer.innerHTML = 'No recipe ID provided.';
        return;
    }

    try {
        // Fetch the single recipe from server
        const res = await fetch(`/recipes/${recipeId}`);
        if (!res.ok) {
            recipeContainer.innerHTML = 'Recipe not found.';
            return;
        }

        const recipe = await res.json();

        // Inject recipe details into container
        recipeContainer.innerHTML = `
            <h4 class="center-align">${recipe.title}</h4>
            <div class="card">
                <div class="card-content">
                    <h5>Ingredients</h5>
                    <ul class="browser-default">
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                    <h5>Steps</h5>
                    <ol class="browser-default">
                        ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                </div>
            </div>
        `;
    } catch (err) {
        console.error(err);
        recipeContainer.innerHTML = 'Error loading recipe.';
    }
});

