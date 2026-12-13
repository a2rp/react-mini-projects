import api from "../../../services/api";

export const searchRecipes = async (query, signal) => {
    const { data } = await api.get("https://dummyjson.com/recipes/search", {
        params: { q: query, limit: 7 },
        signal,
    });

    return data.recipes ?? [];
};