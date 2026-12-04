
// SAFE DOM ELEMENT ACCESS
function getGameElement(id) {
    const element = document.getElementById(id);

    if (!element) {
        console.warn(`Game element not found: ${id}`);
        return null;
    }

    return element;
}

// SAFE BUTTON EVENT CONNECTION
function connectGameButton(id, callback) {
    const button = getGameElement(id);

    if (button) {
        button.addEventListener("click", callback);
    }
}
