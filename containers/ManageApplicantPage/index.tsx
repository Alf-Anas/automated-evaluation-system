"use client";

import {
    Box,
    Button,
    ButtonGroup,
    Card,
    Chip,
    Divider,
    FormControl,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import MainLayout from "@/components/layout/MainLayout";
import { errorResponse } from "@/utils";
import { ROUTE } from "@/utils/constant";
import toast from "react-hot-toast";
import { useContext, useEffect, useState } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import useRefresh from "@/hooks/useRefresh";
import { RefreshContext } from "@/contexts/RefreshContext";
import { ApplicantType } from "@/types/applicant.interface";
import useAPI from "@/hooks/useAPI";
import { API } from "@/utils/api";
import EditDialog from "@/components/dialog/EditDialog";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SimpleDialog from "@/components/dialog/SimpleDialog";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { TaskType } from "@/types/task.interface";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { getBaseUrl } from "@/utils/helper";
import RateReviewIcon from "@mui/icons-material/RateReview";

let listTask: TaskType[] = [];

function DeleteButton({ row }: { row: ApplicantType }) {
    const { setRefresh } = useContext(RefreshContext);

    function onClickDelete() {
        API.deleteApplicantById(row.id)
            .then(() => {
                setRefresh();
                toast.success("Applicant deleted successfully!");
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            });
    }

    return (
        <SimpleDialog
            title="Delete Applicant?"
            triggerButton={
                <Button
                    size="small"
                    color="error"
                    variant="outlined"
                    sx={{ textTransform: "none" }}
                >
                    <DeleteIcon fontSize="small" />
                </Button>
            }
            okColor="error"
            okLabel="Delete"
            maxWidth="sm"
            onOk={onClickDelete}
        >
            <Typography variant="body1">
                Are you sure to delete the applicant: <b>{row.email}</b>?
            </Typography>
        </SimpleDialog>
    );
}

function ActionButton({ row }: { row: ApplicantType }) {
    const [inputData, setInputData] = useState({
        email: row.email,
        firstName: row.firstName,
        lastName: row.lastName,
        taskId: row.taskId,
    });
    const { setRefresh } = useContext(RefreshContext);

    async function onUpdate() {
        API.putApplicant({ ...inputData, id: row.id })
            .then(() => {
                toast.success("Applicant updated successfully!");
                setRefresh();
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            });
    }

    async function onClickCopy() {
        try {
            await navigator.clipboard.writeText(
                `${getBaseUrl()}${ROUTE.TASK.DETAIL.setURL(row.id)}`
            );
            toast.success("Link copied!");
        } catch (err) {
            toast.error(errorResponse(err));
        }
    }

    return (
        <ButtonGroup size="small" variant="outlined">
            <Button
                size="small"
                color="secondary"
                variant="outlined"
                sx={{ textTransform: "none" }}
                onClick={onClickCopy}
            >
                <ContentCopyIcon fontSize="small" />
            </Button>
            <Button
                size="small"
                color="secondary"
                variant="contained"
                sx={{ textTransform: "none" }}
                onClick={() =>
                    window.open(
                        ROUTE.ADMIN.MANAGE_APPLICANT.REVIEW.setURL(row.id),
                        "_blank"
                    )
                }
                disabled={row.status !== "Submitted"}
            >
                <RateReviewIcon fontSize="small" />
            </Button>
            <EditDialog
                title="Edit Applicant"
                triggerButton={
                    <Button
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{ textTransform: "none" }}
                    >
                        <EditIcon fontSize="small" />
                    </Button>
                }
                onSave={onUpdate}
            >
                <Stack spacing={2} className="mt-2">
                    <TextField
                        label="Email"
                        variant="outlined"
                        fullWidth
                        value={inputData.email}
                        onChange={(e) =>
                            setInputData((oldState) => ({
                                ...oldState,
                                email: e.target.value,
                            }))
                        }
                    />
                    <TextField
                        label="First Name"
                        variant="outlined"
                        fullWidth
                        value={inputData.firstName}
                        onChange={(e) =>
                            setInputData((oldState) => ({
                                ...oldState,
                                firstName: e.target.value,
                            }))
                        }
                    />
                    <TextField
                        label="Last Name"
                        variant="outlined"
                        fullWidth
                        value={inputData.lastName}
                        onChange={(e) =>
                            setInputData((oldState) => ({
                                ...oldState,
                                lastName: e.target.value,
                            }))
                        }
                    />
                    <FormControl fullWidth>
                        <InputLabel>Task</InputLabel>
                        <Select
                            value={inputData.taskId}
                            label="Task"
                            onChange={(e) =>
                                setInputData((oldState) => ({
                                    ...oldState,
                                    taskId: e.target.value,
                                }))
                            }
                        >
                            <MenuItem value="">--- Choose Task ---</MenuItem>
                            {listTask.map((it) => (
                                <MenuItem key={it.id} value={it.id}>
                                    {it.title}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Stack>
            </EditDialog>
            <SimpleDialog
                title={row.email}
                triggerButton={
                    <Button
                        size="small"
                        color="primary"
                        variant="contained"
                        sx={{ textTransform: "none" }}
                    >
                        <VisibilityIcon fontSize="small" />
                    </Button>
                }
                okLabel="OK"
                maxWidth="md"
                hideAction={true}
            >
                <Box minWidth="lg">
                    <Stack spacing={2}>
                        <TextField
                            label="Name"
                            variant="outlined"
                            fullWidth
                            value={`${row.firstName} ${row.lastName}`}
                            size="small"
                        />
                        <TextField
                            label="Task"
                            fullWidth
                            value={row.task?.title}
                            size="small"
                        />
                        <TextField
                            label="Task Description"
                            multiline
                            fullWidth
                            value={row.task?.description}
                            size="small"
                        />
                    </Stack>

                    <Divider />

                    <Box className="space-y-2 mt-2">
                        <Typography variant="body2" className="text-gray-600">
                            <strong>ID:</strong> {row.id}
                        </Typography>
                        <Typography variant="body2" className="text-gray-600">
                            <strong>Created At:</strong>{" "}
                            {new Date(row.createdAt).toLocaleString()}
                        </Typography>
                        <Typography variant="body2" className="text-gray-600">
                            <strong>Updated At:</strong>{" "}
                            {new Date(row.updatedAt).toLocaleString()}
                        </Typography>
                        <Typography variant="body2" className="text-gray-600">
                            <strong>Assigned By:</strong> {row.assignedBy}
                        </Typography>
                        <Box className="text-gray-600">
                            <strong>Status:</strong>{" "}
                            <Chip
                                size="small"
                                label={row.status}
                                color={
                                    row.status === "EmailSent"
                                        ? "warning"
                                        : row.status === "Submitted"
                                        ? "success"
                                        : "info"
                                }
                                variant="filled"
                            />
                        </Box>
                    </Box>
                </Box>
            </SimpleDialog>
            <DeleteButton row={row} />
        </ButtonGroup>
    );
}

const columns: GridColDef<ApplicantType>[] = [
    {
        field: "id",
        headerName: "Action",
        width: 200,
        sortable: false,
        renderCell: ({ row }) => {
            return <ActionButton row={row} />;
        },
    },
    {
        field: "email",
        headerName: "Email",
        width: 200,
    },
    {
        field: "name",
        headerName: "Name",
        width: 150,
        renderCell: ({ row }) => {
            return `${row.firstName} ${row.lastName}`;
        },
    },
    {
        field: "task",
        headerName: "Task",
        width: 200,
        renderCell: ({ row }) => {
            return row.task?.title;
        },
    },
    {
        field: "status",
        headerName: "Status",
        width: 150,
        renderCell: ({ row }) => {
            return (
                <Chip
                    size="small"
                    label={row.status}
                    color={
                        row.status === "EmailSent"
                            ? "warning"
                            : row.status === "Submitted"
                            ? "success"
                            : "info"
                    }
                    variant="filled"
                />
            );
        },
    },
];

function AddApplicant() {
    const [inputData, setInputData] = useState({
        email: "",
        firstName: "",
        lastName: "",
        taskId: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const { setRefresh } = useContext(RefreshContext);

    function onSaveNewApplicant() {
        API.postApplicant(inputData)
            .then(() => {
                toast.success("Applicant added successfully!");
                setRefresh();
                setInputData({
                    email: "",
                    firstName: "",
                    lastName: "",
                    taskId: "",
                });
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            })
            .finally(() => setIsLoading(false));
    }

    return (
        <EditDialog
            title="Add Applicant"
            triggerButton={
                <Button
                    startIcon={<AddIcon />}
                    variant="contained"
                    disabled={isLoading}
                >
                    Add Applicant
                </Button>
            }
            onSave={onSaveNewApplicant}
        >
            <Stack spacing={2} className="mt-2">
                <TextField
                    label="Email"
                    variant="outlined"
                    fullWidth
                    value={inputData.email}
                    onChange={(e) =>
                        setInputData((oldState) => ({
                            ...oldState,
                            email: e.target.value,
                        }))
                    }
                />
                <TextField
                    label="First Name"
                    variant="outlined"
                    fullWidth
                    value={inputData.firstName}
                    onChange={(e) =>
                        setInputData((oldState) => ({
                            ...oldState,
                            firstName: e.target.value,
                        }))
                    }
                />
                <TextField
                    label="Last Name"
                    variant="outlined"
                    fullWidth
                    value={inputData.lastName}
                    onChange={(e) =>
                        setInputData((oldState) => ({
                            ...oldState,
                            lastName: e.target.value,
                        }))
                    }
                />
                <FormControl fullWidth>
                    <InputLabel>Task</InputLabel>
                    <Select
                        value={inputData.taskId}
                        label="Task"
                        onChange={(e) =>
                            setInputData((oldState) => ({
                                ...oldState,
                                taskId: e.target.value,
                            }))
                        }
                    >
                        <MenuItem value="">--- Choose Task ---</MenuItem>
                        {listTask.map((it) => (
                            <MenuItem key={it.id} value={it.id}>
                                {it.title}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Stack>
        </EditDialog>
    );
}

export default function ManageApplicantPage() {
    const [refresh, setRefresh] = useRefresh();
    const [pageModel, setPageModel] = useState({ page: 0, pageSize: 10 });

    const apiListApplicant = useAPI<
        { data: ApplicantType[] },
        undefined,
        ApplicantType[]
    >(API.getListApplicant, {
        callOnFirstRender: true,
        listkey: "data",
        onError: (err) => toast.error(errorResponse(err)),
    });

    useEffect(() => {
        if (refresh) {
            apiListApplicant.call();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [refresh]);

    useEffect(() => {
        API.getListTask()
            .then((res) => {
                const eData = res.data.data;
                if (Array.isArray(eData)) {
                    listTask = eData;
                } else {
                    throw new Error("Failed to get list Task");
                }
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            });
    }, []);

    return (
        <MainLayout title={ROUTE.ADMIN.MANAGE_APPLICANT.TITLE}>
            <RefreshContext.Provider value={{ refresh, setRefresh }}>
                <Paper className="p-4 pt-6 bg-transparent-25 mx-auto max-w-4xl">
                    <div className="text-end w-full mb-2">
                        <AddApplicant />
                    </div>
                    <Card
                        className="mt-4 max-w-sm md:max-w-full"
                        sx={{ overflowX: "scroll" }}
                    >
                        <DataGrid
                            rows={apiListApplicant.list || []}
                            columns={columns}
                            pageSizeOptions={[5, 10, 25, 50, 100]}
                            sx={{
                                border: 0,
                            }}
                            paginationMode="client"
                            loading={apiListApplicant.loading}
                            onPaginationModelChange={(model) => {
                                setPageModel(model);
                            }}
                            paginationModel={{
                                page: pageModel.page,
                                pageSize: pageModel.pageSize,
                            }}
                            slotProps={{
                                pagination: {
                                    showLastButton: true,
                                    showFirstButton: true,
                                },
                            }}
                        />
                    </Card>
                </Paper>
            </RefreshContext.Provider>
        </MainLayout>
    );
}
