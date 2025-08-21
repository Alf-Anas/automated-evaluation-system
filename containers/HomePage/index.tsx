"use client";

import {
    Button,
    Container,
    Typography,
    Card,
    CardContent,
    Stack,
} from "@mui/material";
import { METADATA } from "@/app/metadata";
import { useRouter } from "next/navigation";
import { ROUTE } from "@/utils/constant";

export default function HomePage() {
    const router = useRouter();

    return (
        <main className="bg-gray-50 min-h-screen flex flex-col">
            <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16 bg-gradient-to-r from-blue-600 to-emerald-500 text-white">
                <Typography variant="h3" className="font-bold mb-4">
                    {METADATA.LONG_NAME}
                </Typography>
                <Typography variant="h6" className="max-w-2xl mb-6">
                    {METADATA.SHORT_DESCRIPTION}
                </Typography>
                <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    className="!mt-4"
                    onClick={() => router.push(ROUTE.LOGIN.URL)}
                >
                    Get Started
                </Button>
            </section>

            <Container className="py-16">
                <Typography
                    variant="h4"
                    align="center"
                    className="font-bold text-gray-900 mb-12"
                >
                    Key Features
                </Typography>
                <Stack spacing={4}>
                    <Card className="rounded-2xl shadow-md hover:shadow-lg transition">
                        <CardContent>
                            <Typography
                                variant="h6"
                                className="font-semibold text-blue-600 mb-2"
                            >
                                Applicant Portal
                            </Typography>
                            <Typography className="text-gray-700">
                                Applicants can easily access and complete tasks,
                                track submissions, and get updates in one place.
                            </Typography>
                        </CardContent>
                    </Card>
                    <Card className="rounded-2xl shadow-md hover:shadow-lg transition">
                        <CardContent>
                            <Typography
                                variant="h6"
                                className="font-semibold text-emerald-600 mb-2"
                            >
                                Admin Dashboard
                            </Typography>
                            <Typography className="text-gray-700">
                                Recruiters can create, assign, and evaluate
                                tasks efficiently with streamlined management
                                tools.
                            </Typography>
                        </CardContent>
                    </Card>
                </Stack>
            </Container>

            <footer className="bg-gray-100 py-6 text-center">
                <Typography variant="body2" className="text-gray-600">
                    © {new Date().getFullYear()} {METADATA.SHORT_NAME}
                </Typography>
            </footer>
        </main>
    );
}
