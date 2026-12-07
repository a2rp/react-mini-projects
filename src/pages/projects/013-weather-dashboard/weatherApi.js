import api from "../../../services/api";

const API_ROOT = "https://api.openweathermap.org";

export const findCityCoordinates = async (city, apiKey) => {
    const { data } = await api.get(`${API_ROOT}/geo/1.0/direct`, {
        params: { q: city, limit: 1, appid: apiKey },
    });

    return data[0] ?? null;
};

export const getReverseLocation = async (coordinates, apiKey) => {
    const { data } = await api.get(`${API_ROOT}/geo/1.0/reverse`, {
        params: { ...coordinates, limit: 1, appid: apiKey },
    });
    return data[0] ?? null;
};

export const getCurrentWeather = async (coordinates, apiKey, units) => {
    const { data } = await api.get(`${API_ROOT}/data/2.5/weather`, {
        params: { ...coordinates, appid: apiKey, units },
    });

    return data;
};

export const getFiveDayForecast = async (coordinates, apiKey, units) => {
    const { data } = await api.get(`${API_ROOT}/data/2.5/forecast`, {
        params: { ...coordinates, appid: apiKey, units },
    });

    return data;
};
