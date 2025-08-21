"use client";

import { Paper, Box, Stepper, Step, StepLabel } from "@mui/material";
import { useParams } from "next/navigation";
import useAPI from "@/hooks/useAPI";
import { ApplicantType, EvaluationStep } from "@/types/applicant.interface";
import { API } from "@/utils/api";
import toast from "react-hot-toast";
import { errorResponse } from "@/utils";
import { useEffect, useState } from "react";
import WelcomeStep from "./WelcomeStep";
import useRefresh from "@/hooks/useRefresh";
import { RefreshContext } from "@/contexts/RefreshContext";
import TaskInstructionStep from "./TaskIntstructionStep";
import SubmissionStep from "./SubmissionStep";
import ConfirmationStep from "./ConfirmationStep";

const steps: { id: EvaluationStep; title: string }[] = [
    {
        id: "WELCOME",
        title: "Welcome",
    },
    {
        id: "INSTRUCTIONS",
        title: "Task Instructions",
    },
    {
        id: "SUBMISSION",
        title: "Submission",
    },
    {
        id: "CONFIRMATION",
        title: "Submission Confirmation",
    },
];

export default function TaskPage() {
    const { id } = useParams();
    const [activeStep, setActiveStep] = useState(0);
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

    useEffect(() => {
        switch (applicantDetail?.session?.step) {
            case "INSTRUCTIONS":
                setActiveStep(1);
                break;
            case "SUBMISSION":
                setActiveStep(2);
                break;
            case "CONFIRMATION":
                setActiveStep(3);
                break;
            default:
                setActiveStep(0);
                break;
        }
    }, [applicantDetail]);

    useEffect(() => {
        if (refresh) {
            apiApplicantDetail.call(String(id));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [refresh, id]);

    return (
        <Paper className="m-4 p-4 bg-transparent-50 mx-auto max-w-4xl">
            <RefreshContext.Provider value={{ refresh, setRefresh }}>
                <Box sx={{ width: "100%" }}>
                    <Stepper activeStep={activeStep} alternativeLabel>
                        {steps.map((step) => (
                            <Step key={step.id}>
                                <StepLabel>{step.title}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </Box>
                <Box className="mt-8">
                    {activeStep === 0 && applicantDetail && (
                        <WelcomeStep applicantDetail={applicantDetail} />
                    )}
                    {activeStep === 1 && applicantDetail && (
                        <TaskInstructionStep
                            applicantDetail={applicantDetail}
                        />
                    )}
                    {activeStep === 2 && applicantDetail && (
                        <SubmissionStep applicantDetail={applicantDetail} />
                    )}
                    {activeStep === 3 && applicantDetail && (
                        <ConfirmationStep applicantDetail={applicantDetail} />
                    )}
                </Box>
            </RefreshContext.Provider>
        </Paper>
    );
}
