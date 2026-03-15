export const initialState = JSON.parse(localStorage.getItem('favorites')) || [];

export const favoritesReducer = (state, action) => {
    switch (action.type) {
        case 'TOGGLE_FAVORITE':
            const newState = state.includes(action.payload)
                ? state.filter((id) => id !== action.payload)
                : [...state, action.payload];
            localStorage.setItem('favorites', JSON.stringify(newState));
            return newState;
        default:
            return state;
    }
};
