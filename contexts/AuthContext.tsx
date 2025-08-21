"use client";

import ShowLoading from "@/components/preview/ShowLoading";
import useRefresh from "@/hooks/useRefresh";
import { UserType } from "@/types/user.interface";
import { COOKIES, LOCAL_STORAGE, ROUTE } from "@/utils/constant";
import { deleteCookie, getCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";
import toast from "react-hot-toast";

type AuthType = "loading" | "authenticated" | "unauthenticated";

interface AuthContextProps {
    isAuthenticated: AuthType;
    setIsAuthenticated: (val: AuthType) => void;
    logout: () => void;
    profile?: UserType;
    refreshAuth: () => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export default function AuthProvider({ children }: { children: ReactNode }) {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState<AuthType>("loading");
    const [profile, setProfile] = useState<UserType>();
    const [refresh, setRefresh] = useRefresh();

    useEffect(() => {
        const token = getCookie(COOKIES.TOKEN);
        const eProfile = localStorage.getItem(LOCAL_STORAGE.PROFILE);
        if (token && typeof token === "string" && eProfile) {
            setProfile(JSON.parse(eProfile));
            setIsAuthenticated("authenticated");
        } else {
            setIsAuthenticated("unauthenticated");
        }
    }, [refresh]);

    const logout = () => {
        deleteCookie(COOKIES.TOKEN);
        localStorage.removeItem(LOCAL_STORAGE.PROFILE);
        toast.success("Logout successfull!");
        setIsAuthenticated("unauthenticated");
        setProfile(undefined);
        router.push(ROUTE.HOME.URL);
    };

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                setIsAuthenticated,
                logout,
                profile,
                refreshAuth: setRefresh,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuthContext = (): AuthContextProps => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuthContext must use inside AuthContext Provider");
    }
    return context;
};

export function AuthComponent({
    children,
    needAuth,
    hideOnAuth,
}: {
    children: ReactNode;
    needAuth?: boolean;
    hideOnAuth?: boolean;
}) {
    const { isAuthenticated } = useAuthContext();
    const router = useRouter();

    useEffect(() => {
        if (needAuth) {
            if (isAuthenticated === "unauthenticated") {
                router.push(ROUTE.LOGIN.URL);
            }
        }
        if (hideOnAuth) {
            if (isAuthenticated === "authenticated") {
                router.push(ROUTE.ADMIN.URL);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuthenticated, needAuth, hideOnAuth]);
    return (
        <>
            {needAuth ? (
                <>
                    {isAuthenticated === "loading" && <ShowLoading show />}
                    {isAuthenticated === "authenticated" && <>{children}</>}
                </>
            ) : (
                <>{children}</>
            )}
        </>
    );
}
