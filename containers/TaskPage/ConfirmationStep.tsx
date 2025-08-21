"use client";

import { Box, Alert, Stack, TextField } from "@mui/material";
import { ApplicantType } from "@/types/applicant.interface";

export default function ConfirmationStep({
    applicantDetail,
}: {
    applicantDetail: ApplicantType;
}) {
    return (
        <Box sx={{ textAlign: "center", marginTop: 8 }}>
            <Alert variant="outlined" severity="success">
                You`ve successfully submitted your evaluation. We will notify
                you of the results via email.
            </Alert>

            <Stack spacing={2} className="mt-2">
                <TextField
                    label="Submission URL"
                    variant="outlined"
                    fullWidth
                    value={applicantDetail.session?.submissionUrl || ""}
                    disabled
                />
                <TextField
                    label="Notes"
                    multiline
                    fullWidth
                    value={applicantDetail.session?.notes || ""}
                    disabled
                />
            </Stack>
        </Box>
    );
}
