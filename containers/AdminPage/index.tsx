"use client";

import { Button, Paper, Stack, Typography } from "@mui/material";
import MainLayout from "@/components/layout/MainLayout";
import { METADATA } from "@/app/metadata";
import Img from "@/components/preview/Img";
import { useRouter } from "next/navigation";
import { ROUTE } from "@/utils/constant";

export default function AdminPage() {
    const router = useRouter();

    return (
        <MainLayout>
            <Paper className="p-4 bg-transparent-50 mx-auto max-w-4xl">
                <Stack spacing={2}>
                    <Typography variant="h6" gutterBottom>
                        Welcome to {METADATA.LONG_NAME}
                    </Typography>
                    <Typography
                        variant="body1"
                        gutterBottom
                        className="text-justify"
                    >
                        <b>{METADATA.LONG_NAME}</b>
                        {" - "}
                        {METADATA.LONG_DESCRIPTION}
                    </Typography>

                    <div className="flex items-center">
                        <Img
                            src="/img/logo.png"
                            height={120}
                            alt="logo"
                            className="rounded-sm"
                        />
                        <Stack spacing={2} className="w-full max-w-xs">
                            <Button
                                variant="contained"
                                color="primary"
                                onClick={() =>
                                    router.push(ROUTE.ADMIN.MANAGE_TASK.URL)
                                }
                            >
                                {ROUTE.ADMIN.MANAGE_TASK.TITLE}
                            </Button>
                            <Button
                                variant="outlined"
                                color="primary"
                                onClick={() =>
                                    router.push(
                                        ROUTE.ADMIN.MANAGE_APPLICANT.URL
                                    )
                                }
                            >
                                {ROUTE.ADMIN.MANAGE_APPLICANT.TITLE}
                            </Button>
                        </Stack>
                    </div>
                </Stack>
            </Paper>
        </MainLayout>
    );
}
