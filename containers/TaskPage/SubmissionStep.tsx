"use client";

import { Button, Box, Stack, TextField } from "@mui/material";
import { ApplicantType } from "@/types/applicant.interface";
import { API } from "@/utils/api";
import toast from "react-hot-toast";
import { errorResponse } from "@/utils";
import { useContext, useState } from "react";
import { RefreshContext } from "@/contexts/RefreshContext";
import Timer from "@/components/preview/TImer";

export default function SubmissionStep({
    applicantDetail,
}: {
    applicantDetail: ApplicantType;
}) {
    const [isLoading, setIsLoading] = useState(false);
    const [inputData, setInputData] = useState({ url: "", notes: "" });
    const { setRefresh } = useContext(RefreshContext);

    function onClickPrev() {
        setIsLoading(true);
        API.putApplicantPrev(applicantDetail.id)
            .then(() => {
                setRefresh();
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            })
            .finally(() => setIsLoading(false));
    }
    function onClickSubmit() {
        setIsLoading(true);
        API.putApplicantSubmit({
            id: applicantDetail.id,
            notes: inputData.notes,
            submissionUrl: inputData.url,
        })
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
                    onExpire={onClickSubmit}
                />
            </Box>
            <Stack spacing={2} className="my-2">
                <TextField
                    label="Submission URL"
                    variant="outlined"
                    fullWidth
                    value={inputData.url}
                    onChange={(e) =>
                        setInputData((oldState) => ({
                            ...oldState,
                            url: e.target.value,
                        }))
                    }
                />
                <TextField
                    label="Notes"
                    multiline
                    rows={4}
                    fullWidth
                    value={inputData.notes}
                    onChange={(e) =>
                        setInputData((oldState) => ({
                            ...oldState,
                            notes: e.target.value,
                        }))
                    }
                />
            </Stack>

            <Box display="flex" gap={4} justifyContent="space-between">
                <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    onClick={onClickPrev}
                    fullWidth
                    disabled={isLoading}
                >
                    Previous
                </Button>
                <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    onClick={onClickSubmit}
                    fullWidth
                    disabled={isLoading}
                >
                    Submit
                </Button>
            </Box>
        </Box>
    );
}
