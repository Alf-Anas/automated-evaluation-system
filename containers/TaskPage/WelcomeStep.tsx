"use client";

import { Button, Typography, Box } from "@mui/material";
import { ApplicantType } from "@/types/applicant.interface";
import { API } from "@/utils/api";
import toast from "react-hot-toast";
import { errorResponse } from "@/utils";
import { useContext, useState } from "react";
import { RefreshContext } from "@/contexts/RefreshContext";

export default function WelcomeStep({
    applicantDetail,
}: {
    applicantDetail: ApplicantType;
}) {
    const [isLoading, setIsLoading] = useState(false);
    const { setRefresh } = useContext(RefreshContext);
    function onClickStart() {
        setIsLoading(true);
        API.putApplicantStart(applicantDetail.id)
            .then(() => {
                toast.success("Task started!");
                setRefresh();
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            })
            .finally(() => setIsLoading(false));
    }
    return (
        <Box sx={{ textAlign: "center", marginTop: 8 }}>
            <Typography variant="h5" gutterBottom>
                Welcome to the evaluation process of Handys company.
            </Typography>

            <Typography variant="h6" className="!my-8">
                {applicantDetail.firstName} {applicantDetail.lastName}
                <Typography variant="body2">{applicantDetail.email}</Typography>
            </Typography>

            <Typography
                variant="body1"
                color="text.secondary"
                className="!my-6"
            >
                You have <strong>8 hours</strong> for this test, with a possible{" "}
                <strong>+1 hour extension</strong> if needed.
            </Typography>

            <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={onClickStart}
                fullWidth
                disabled={isLoading}
            >
                Start Test
            </Button>
        </Box>
    );
}
