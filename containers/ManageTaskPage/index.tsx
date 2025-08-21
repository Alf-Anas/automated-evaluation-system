"use client";

import {
    Box,
    Button,
    ButtonGroup,
    Card,
    Divider,
    Paper,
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
import { TaskType } from "@/types/task.interface";
import useAPI from "@/hooks/useAPI";
import { API } from "@/utils/api";
import EditDialog from "@/components/dialog/EditDialog";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SimpleDialog from "@/components/dialog/SimpleDialog";
import VisibilityIcon from "@mui/icons-material/Visibility";

function DeleteButton({ row }: { row: TaskType }) {
    const { setRefresh } = useContext(RefreshContext);

    function onClickDelete() {
        API.deleteTaskById(row.id)
            .then(() => {
                setRefresh();
                toast.success("Task deleted successfully!");
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            });
    }

    return (
        <SimpleDialog
            title="Delete Task?"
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
                Are you sure to delete task: <b>{row.title}</b>?
            </Typography>
        </SimpleDialog>
    );
}

function ActionButton({ row }: { row: TaskType }) {
    const [inputData, setInputData] = useState({
        title: row.title,
        description: row.description,
    });
    const { setRefresh } = useContext(RefreshContext);

    async function onUpdate() {
        API.putTask({ ...inputData, id: row.id })
            .then(() => {
                toast.success("Task updated successfully!");
                setRefresh();
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            });
    }

    return (
        <ButtonGroup size="small" variant="outlined">
            <EditDialog
                title="Edit Task"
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
                        label="Title"
                        variant="outlined"
                        fullWidth
                        value={inputData.title}
                        onChange={(e) =>
                            setInputData((oldState) => ({
                                ...oldState,
                                title: e.target.value,
                            }))
                        }
                    />
                    <TextField
                        label="Description"
                        multiline
                        rows={6}
                        fullWidth
                        value={inputData.description}
                        onChange={(e) =>
                            setInputData((oldState) => ({
                                ...oldState,
                                description: e.target.value,
                            }))
                        }
                    />
                </Stack>
            </EditDialog>
            <SimpleDialog
                title={row.title}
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
                    <TextField
                        label="Description"
                        multiline
                        fullWidth
                        value={row.description}
                        size="small"
                    />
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
                            <strong>Created By:</strong> {row.createdBy}
                        </Typography>
                        <Typography variant="body2" className="text-gray-600">
                            <strong>Updated By:</strong> {row.updatedBy}
                        </Typography>
                    </Box>
                </Box>
            </SimpleDialog>
            <DeleteButton row={row} />
        </ButtonGroup>
    );
}

const columns: GridColDef<TaskType>[] = [
    {
        field: "id",
        headerName: "Action",
        width: 150,
        sortable: false,
        renderCell: ({ row }) => {
            return <ActionButton row={row} />;
        },
    },
    {
        field: "title",
        headerName: "Title",
        width: 250,
    },
    {
        field: "description",
        headerName: "Description",
        width: 450,
    },
];

function AddTask() {
    const [inputData, setInputData] = useState({ title: "", description: "" });
    const [isLoading, setIsLoading] = useState(false);
    const { setRefresh } = useContext(RefreshContext);

    function onSaveNewTask() {
        API.postTask(inputData)
            .then(() => {
                toast.success("Task added successfully!");
                setRefresh();
                setInputData({ title: "", description: "" });
            })
            .catch((err) => {
                toast.error(errorResponse(err));
            })
            .finally(() => setIsLoading(false));
    }

    return (
        <EditDialog
            title="Add Task"
            triggerButton={
                <Button
                    startIcon={<AddIcon />}
                    variant="contained"
                    disabled={isLoading}
                >
                    Add Task
                </Button>
            }
            onSave={onSaveNewTask}
        >
            <Stack spacing={2} className="mt-2">
                <TextField
                    label="Title"
                    variant="outlined"
                    fullWidth
                    value={inputData.title}
                    onChange={(e) =>
                        setInputData((oldState) => ({
                            ...oldState,
                            title: e.target.value,
                        }))
                    }
                />
                <TextField
                    label="Description"
                    multiline
                    rows={6}
                    fullWidth
                    value={inputData.description}
                    onChange={(e) =>
                        setInputData((oldState) => ({
                            ...oldState,
                            description: e.target.value,
                        }))
                    }
                />
            </Stack>
        </EditDialog>
    );
}

export default function ManageTaskPage() {
    const [refresh, setRefresh] = useRefresh();
    const [pageModel, setPageModel] = useState({ page: 0, pageSize: 10 });

    const apiListTask = useAPI<{ data: TaskType[] }, undefined, TaskType[]>(
        API.getListTask,
        {
            callOnFirstRender: true,
            listkey: "data",
            onError: (err) => toast.error(errorResponse(err)),
        }
    );

    useEffect(() => {
        if (refresh) {
            apiListTask.call();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [refresh]);

    return (
        <MainLayout title={ROUTE.ADMIN.MANAGE_TASK.TITLE}>
            <RefreshContext.Provider value={{ refresh, setRefresh }}>
                <Paper className="p-4 pt-6 bg-transparent-25 mx-auto max-w-4xl">
                    <div className="text-end w-full mb-2">
                        <AddTask />
                    </div>
                    <Card
                        className="mt-4 max-w-sm md:max-w-full"
                        sx={{ overflowX: "scroll" }}
                    >
                        <DataGrid
                            rows={apiListTask.list || []}
                            columns={columns}
                            pageSizeOptions={[5, 10, 25, 50, 100]}
                            sx={{
                                border: 0,
                            }}
                            paginationMode="client"
                            loading={apiListTask.loading}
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
