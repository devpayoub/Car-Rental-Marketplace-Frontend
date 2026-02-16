// Keys
const ACCESS_TOKEN_KEY = 'accessToken';
// const REFRESH_TOKEN_KEY = 'refreshToken'; // If needed later

interface AuthTokens {
    access: string;
    refresh?: string;
}

export const authMiddleware = {
    // Store tokens
    setTokens: (tokens: AuthTokens) => {
        console.log("Setting auth tokens to localStorage:", { access: tokens.access ? 'Present' : 'Missing' });
        localStorage.setItem(ACCESS_TOKEN_KEY, tokens.access);
        // if (tokens.refresh) {
        //   localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh);
        // }
    },

    // Get access token
    getAccessToken: (): string | null => {
        const token = localStorage.getItem(ACCESS_TOKEN_KEY);
        // console.log("Retrieving access token from localStorage:", token ? "Found" : "Not Found");
        return token;
    },

    // Clear tokens (logout)
    clearTokens: () => {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        // localStorage.removeItem(REFRESH_TOKEN_KEY);
    },

    // Check if user is authenticated (has token)
    isAuthenticated: (): boolean => {
        return !!localStorage.getItem(ACCESS_TOKEN_KEY);
    }
};
