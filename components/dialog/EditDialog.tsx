/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

type Props = {
    title: string;
    description?: string;
    children: React.ReactNode;
    onCancel?: () => void;
    onSave: () => void;
    triggerButton?: React.ReactElement<any>;
};

export default function EditDialog({
    children,
    description,
    onCancel,
    onSave,
    title,
    triggerButton = (
        <IconButton size='small' color='secondary'>
            <EditIcon />
        </IconButton>
    ),
}: Props) {
    const [open, setOpen] = React.useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        if (onCancel) {
            onCancel();
        }
        setOpen(false);
    };

    const clonedButton = React.cloneElement(triggerButton, {
        onClick: handleClickOpen,
    });

    return (
        <React.Fragment>
            {clonedButton}
            <Dialog open={open} fullWidth maxWidth='md'>
                <DialogTitle>{title}</DialogTitle>
                <DialogContent>
                    <DialogContentText>{description}</DialogContentText>
                    {children}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button
                        onClick={() => {
                            onSave();
                            setOpen(false);
                        }}
                    >
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}
