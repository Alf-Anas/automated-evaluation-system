"use client";

import { Box, Chip, Paper, Stack, TextField, Typography } from "@mui/material";
import MainLayout from "@/components/layout/MainLayout";
import { errorResponse } from "@/utils";
import { ROUTE } from "@/utils/constant";
import toast from "react-hot-toast";
import useRefresh from "@/hooks/useRefresh";
import { RefreshContext } from "@/contexts/RefreshContext";
import { ApplicantType } from "@/types/applicant.interface";
import useAPI from "@/hooks/useAPI";
import { API } from "@/utils/api";
import { useParams } from "next/navigation";

export default function ReviewApplicantPage() {
    const { id } = useParams();
    const [refresh, setRefresh] = useRefresh();

    const apiApplicantDetail = useAPI<{ data: ApplicantType }, string>(
        API.getApplicantById,
        {
            callOnFirstRender: true,
            callOnFirstRenderParams: String(id),
            onError: (err) => toast.error(errorResponse(err)),
        }
    );

    const applicantDetail = apiApplicantDetail.data?.data;

    return (
        <MainLayout title={ROUTE.ADMIN.MANAGE_APPLICANT.REVIEW.TITLE}>
            <Paper className="m-4 p-4 bg-transparent-50 mx-auto max-w-4xl">
                <RefreshContext.Provider value={{ refresh, setRefresh }}>
                    <Box className="mt-8">
                        <Typography variant="h5" gutterBottom>
                            {applicantDetail?.task?.title}
                        </Typography>

                        <Typography variant="body1" className="!my-8">
                            {applicantDetail?.task?.description}
                        </Typography>

                        <Stack spacing={2} className="mt-2">
                            <TextField
                                label="Submission URL"
                                variant="outlined"
                                fullWidth
                                value={
                                    applicantDetail?.session?.submissionUrl ||
                                    ""
                                }
                                disabled
                            />
                            <TextField
                                label="Notes"
                                multiline
                                fullWidth
                                value={applicantDetail?.session?.notes || ""}
                                disabled
                            />
                        </Stack>

                        <Box className="space-y-2 mt-2">
                            <Typography
                                variant="body2"
                                className="text-gray-600"
                            >
                                <strong>ID:</strong> {applicantDetail?.id}
                            </Typography>
                            <Typography
                                variant="body2"
                                className="text-gray-600"
                            >
                                <strong>Started At:</strong>{" "}
                                {new Date(
                                    applicantDetail?.session?.startedAt || ""
                                ).toLocaleString()}
                            </Typography>
                            <Typography
                                variant="body2"
                                className="text-gray-600"
                            >
                                <strong>Submitted At:</strong>{" "}
                                {new Date(
                                    applicantDetail?.session?.submittedAt || ""
                                ).toLocaleString()}
                            </Typography>

                            <Box className="text-gray-600">
                                <strong>Status:</strong>{" "}
                                <Chip
                                    size="small"
                                    label={applicantDetail?.status}
                                    color={
                                        applicantDetail?.status === "EmailSent"
                                            ? "warning"
                                            : applicantDetail?.status ===
                                              "Submitted"
                                            ? "success"
                                            : "info"
                                    }
                                    variant="filled"
                                />
                            </Box>
                        </Box>
                    </Box>
                </RefreshContext.Provider>
            </Paper>
        </MainLayout>
    );
}
