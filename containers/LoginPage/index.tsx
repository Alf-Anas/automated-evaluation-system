"use client";

import * as React from "react";
import {
    Button,
    Divider,
    FormControl,
    FormLabel,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import Card from "@mui/material/Card";
import {
    COOKIES,
    DEFAULT_COOKIE_BEHAVIOUR,
    LOCAL_STORAGE,
    ROUTE,
} from "@/utils/constant";
import toast from "react-hot-toast";
import { API } from "@/utils/api";
import { errorResponse, getValObject } from "@/utils";
import { useRouter } from "next/navigation";
import { setCookie } from "cookies-next/client";
import { useAuthContext } from "@/contexts/AuthContext";
import { METADATA } from "@/app/metadata";

export default function LoginPage() {
    const { setIsAuthenticated, refreshAuth } = useAuthContext();
    const router = useRouter();
    const [inData, setInData] = React.useState({
        email: "admin@mail.com",
        password: "abcd1234",
    });
    const [isLoading, setIsLoading] = React.useState(false);

    const onClickLogin = () => {
        if (!inData.email || !inData.password) {
            toast.error("Email and password must not empty!");
            return;
        }
        setIsLoading(true);
        API.postLogin({
            email: inData.email,
            password: inData.password,
        })
            .then((res) => {
                const accessToken = getValObject(res, "data.data.token", "");
                const eData = getValObject(res, "data.data", null);

                if (accessToken && eData) {
                    setCookie(
                        COOKIES.TOKEN,
                        accessToken,
                        DEFAULT_COOKIE_BEHAVIOUR
                    );
                    localStorage.setItem(
                        LOCAL_STORAGE.PROFILE,
                        JSON.stringify(eData)
                    );
                    toast.success("Login successfull!");
                    setIsAuthenticated("authenticated");
                    router.push(ROUTE.ADMIN.URL);
                    refreshAuth();
                } else {
                    throw new Error("Login failed!");
                }
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            })
            .finally(() => setIsLoading(false));
    };

    return (
        <div className="p-4 w-full items-center">
            <Card
                className="max-w-md mx-auto mt-[15vh] px-4 py-6 bg-transparent-75 rounded-lg"
                elevation={10}
            >
                <Stack spacing={2}>
                    <Typography
                        component="h1"
                        variant="h4"
                        sx={{
                            width: "100%",
                            textAlign: "center",
                        }}
                    >
                        {METADATA.SHORT_NAME}
                    </Typography>
                    <Divider />
                    <Stack spacing={1}>
                        <FormControl>
                            <FormLabel htmlFor="email">Email</FormLabel>
                            <TextField
                                value={inData.email}
                                id="email"
                                type="email"
                                name="email"
                                autoFocus
                                required
                                fullWidth
                                variant="outlined"
                                onChange={(e) => {
                                    const eVal = e.target.value;
                                    setInData({ ...inData, email: eVal });
                                }}
                            />
                        </FormControl>
                        <FormControl>
                            <FormLabel htmlFor="password">Password</FormLabel>
                            <TextField
                                value={inData.password}
                                name="password"
                                type="password"
                                id="password"
                                autoComplete="current-password"
                                required
                                fullWidth
                                variant="outlined"
                                onChange={(e) => {
                                    const eVal = e.target.value;
                                    setInData({
                                        ...inData,
                                        password: eVal,
                                    });
                                }}
                            />
                        </FormControl>
                    </Stack>
                    <Button
                        fullWidth
                        variant="contained"
                        onClick={onClickLogin}
                        disabled={isLoading}
                    >
                        Login
                    </Button>
                </Stack>
            </Card>
        </div>
    );
}
