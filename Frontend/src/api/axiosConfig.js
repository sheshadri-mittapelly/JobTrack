import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
    headers: {
        "Content-Type": "application/json",
    }
});
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("access");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config;
});
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config;

        if (error.response?.status === 401 && !original._retry) {
            original._retry = true;
            const refresh = localStorage.getItem("refresh");

            if (refresh) {
                try {
                    const res = await axios.post(
                        "htttp://127.0.0.1:8000/api/token/refresh/",
                        { refresh }
                    );
                    localStorage.setItem("access", res.data.access);
                    original.headersAuthorization = `Bearer ${res.data.access}`;
                    return api(original);
                } catch (e) {
                    // refresh token expired too
                }
            }
            localStorage.removeItem("access");
            localStorage.removeItem("refresh");
            window.location.reload(); // sends the user back to the Login screen
        }
    }
)

export default api;