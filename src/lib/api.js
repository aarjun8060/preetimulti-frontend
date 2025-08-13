import axios from "axios";

const BASE_URL = "http://localhost:8000"; // Test URL
// const BASE_URL = "https://api.preetimulti.com/"; // Live URL

const API = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request Interceptor - Attach Token to Headers
API.interceptors.request.use(
    (config) => {
        const adminToken = localStorage.getItem("adminToken");
        const userToken = localStorage.getItem("userToken");
        const vendorToken = localStorage.getItem("vendorToken");
        const forgotToken = localStorage.getItem("forgotToken");
        const updatedOtpToken = localStorage.getItem("updatedOtpToken");

        console.log("Interceptor: Request URL:", config.url);
        console.log("Stored Tokens:", { adminToken, userToken, vendorToken, forgotToken, updatedOtpToken });

        // Attach the appropriate token to the request headers
        if (config.url.includes("/admin") && adminToken) {
            config.headers.Authorization = `Bearer ${adminToken}`;
        } else if (config.url.includes("/user") && userToken) {
            config.headers.Authorization = `Bearer ${userToken}`;
        } else if (config.url.includes("/vendor") && vendorToken) {
            config.headers.Authorization = `Bearer ${vendorToken}`;
        } else if (config.url.includes("/user/otp-verify") && forgotToken) {
            config.headers.Authorization = `Bearer ${forgotToken}`;
            console.log("Interceptor: Adding forgotToken for OTP verification");
        } else if (config.url.includes("change-password") && updatedOtpToken) {
            config.headers.Authorization = `Bearer ${updatedOtpToken}`;
            console.log("Interceptor: Adding updatedOtpToken for password change");
        }

        console.log("Final Headers Sent:", config.headers);
        return config;
    },
    (error) => {
        console.error("Request Interceptor Error:", error);
        return Promise.reject(error);
    }
);

// Response Interceptor - Handle Errors & Remove OTP Token
API.interceptors.response.use(
    (response) => {
        console.log("Response Interceptor:", response.config.url, "Status:", response.status);

        if (response.config.url.endsWith("/user/otp-verify")) {
            console.log("Removing forgotToken after OTP verification");
            localStorage.removeItem("forgotToken");
        } else if (response.config.url.includes("change-password")) {
            console.log("Removing updatedOtpToken after password change");
            localStorage.removeItem("updatedOtpToken");
        }
        return response;
    },
    (error) => {
        console.error("Response Interceptor Error:", error.response?.status, error.response?.data);

        if (error.response?.status === 403) {
            localStorage.removeItem("isAuthenticated");
        
            let redirectUrl = ""; // Default redirection path
        
            if (error.config.url.includes("/admin")) {
                localStorage.removeItem("adminToken");
                redirectUrl = "/admin/login";
            } else if (error.config.url.includes("/user")) {
                localStorage.removeItem("userToken");
                redirectUrl = "/login"; // Default user login
            } else if (error.config.url.includes("/vendor")) {
                localStorage.removeItem("vendorToken");
                redirectUrl = "/vendor/login";
            }
        
            window.location.href = redirectUrl; // Redirect based on role
        }
        return Promise.reject(error);
    }
);

export default API;
