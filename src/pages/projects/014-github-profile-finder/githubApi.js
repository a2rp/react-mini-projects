import api from "../../../services/api";

const API_ROOT = "https://api.github.com";
const API_HEADERS = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2026-03-10",
};

export const getGitHubProfile = async (username) => {
    const { data } = await api.get(`${API_ROOT}/users/${encodeURIComponent(username)}`, {
        headers: API_HEADERS,
    });

    return data;
};

export const getTopRepositories = async (username) => {
    const { data } = await api.get(`${API_ROOT}/search/repositories`, {
        params: {
            q: `user:${username}`,
            sort: "stars",
            order: "desc",
            per_page: 6,
        },
        headers: API_HEADERS,
    });

    return data;
};