"use client";

import { Button, Typography, Box } from "@mui/material";
import { ApplicantType } from "@/types/applicant.interface";
import { API } from "@/utils/api";
import toast from "react-hot-toast";
import { errorResponse } from "@/utils";
import { useContext, useState } from "react";
import { RefreshContext } from "@/contexts/RefreshContext";
import Timer from "@/components/preview/TImer";

export default function TaskInstructionStep({
    applicantDetail,
}: {
    applicantDetail: ApplicantType;
}) {
    const [isLoading, setIsLoading] = useState(false);
    const { setRefresh } = useContext(RefreshContext);

    function onClickNext() {
        setIsLoading(true);
        API.putApplicantNext(applicantDetail.id)
            .then(() => {
                setRefresh();
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            })
            .finally(() => setIsLoading(false));
    }

    function onExpire() {
        setIsLoading(true);
        API.putApplicantExpire(applicantDetail.id)
            .then(() => {
                setRefresh();
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            })
            .finally(() => setIsLoading(false));
    }

    return (
        <Box sx={{ textAlign: "center", marginTop: 8 }}>
            <Box className="w-full text-end">
                <Timer
                    expiresAt={applicantDetail.session?.expiresAt || ""}
                    onExpire={onExpire}
                />
            </Box>
            <Typography variant="h5" gutterBottom>
                {applicantDetail.task?.title}
            </Typography>

            <Typography variant="body1" className="!my-8">
                {applicantDetail.task?.description}
            </Typography>

            <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={onClickNext}
                fullWidth
                disabled={isLoading}
            >
                Next
            </Button>
        </Box>
    );
}
