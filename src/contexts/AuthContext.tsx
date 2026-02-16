import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile } from '../api/types';
import { authMiddleware } from '../lib/authMiddleware';
import { userService } from '../api/user/user.api';

interface AuthContextType {
    user: UserProfile | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (tokenData: { access: string; refresh: string }, userData?: UserProfile) => void;
    logout: () => void;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const refreshProfile = async () => {
        try {
            const response = await userService.getProfile();
            setUser(response.data);
        } catch (error) {
            console.error('Failed to fetch user profile:', error);
            // If profile fetch fails but token exists, it might be invalid
            // Optional: authMiddleware.clearTokens(); setUser(null);
        }
    };

    useEffect(() => {
        const initAuth = async () => {
            if (authMiddleware.isAuthenticated()) {
                await refreshProfile();
            }
            setIsLoading(false);
        };

        initAuth();
    }, []);

    const login = (tokenData: { access: string; refresh: string }, userData?: UserProfile) => {
        if (!tokenData || typeof tokenData.access !== 'string') {
            console.error("AuthContext.login called with invalid token data:", tokenData);
            return;
        }
        authMiddleware.setTokens(tokenData);
        if (userData) {
            setUser(userData);
        } else {
            refreshProfile();
        }
    };

    const logout = () => {
        authMiddleware.clearTokens();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            logout,
            refreshProfile
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
