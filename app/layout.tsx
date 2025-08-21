import type { Metadata, Viewport } from "next";
import "./globals.css";
import { METADATA } from "./metadata";
import theme, { COLOR } from "./theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import AuthProvider from "@/contexts/AuthContext";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
    applicationName: METADATA.TITLE,
    title: METADATA.TITLE,
    description: METADATA.SHORT_DESCRIPTION,
    icons: "/favicon.ico",
    appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: METADATA.TITLE,
    },
};

export const viewport: Viewport = {
    themeColor: COLOR.PRIMARY,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    <AuthProvider>{children}</AuthProvider>
                    <Toaster />
                </ThemeProvider>
            </body>
        </html>
    );
}
