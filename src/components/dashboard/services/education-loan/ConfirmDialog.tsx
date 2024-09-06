'use client';
import React, { useState } from 'react';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    FormControlLabel,
    Checkbox
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useSubmitLoanApplicationMutation } from '@/store/api/dashboardApi';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';



const ConfirmDialog = ({ isOpen, setConfirmDialogOpen }: { isOpen: boolean, setConfirmDialogOpen: any }) => {
    const [submitForm, { isLoading }] = useSubmitLoanApplicationMutation()
    const navigate = useRouter();
    const handleClickOpen = () => {
        submitForm({})
            .then((res) => {
                console.log(res)
                navigate.push(`?step=submitted`)
                toast.success("education loan apply successfully")
                handleClose()
            })
            .catch((err) => {
                toast.error("education loan apply failed")
            });
    };

    const handleClose = () => {
        setConfirmDialogOpen(false);
    };

    return (
        <div>
            <Dialog open={isOpen} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle>
                    <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Are you sure want to submit loan application?</span>
                        <IconButton edge="end" color="inherit" onClick={handleClose} aria-label="close">
                            <CloseIcon />
                        </IconButton>
                    </div>
                </DialogTitle>
                <DialogContent dividers>
                    <div className='flex flex-col gap-10 mb-2'>
                        <FormControlLabel
                            value="Collateral / Secured loan"
                            control={<Checkbox />}
                            label={
                                <span>I have uploaded all the documents correctly</span>
                            }
                        />
                        <div >
                            <strong>Disclaimer:</strong> Please ensure that all required documents are uploaded before submitting your application. Verify that each document is correctly uploaded to avoid any issues with your submission.
                        </div>
                        <hr className='-mx-6' />
                    </div>

                    <DialogActions>
                        <div className='flex justify-between w-full'>
                            <button type="button" className='border-gradient py-2 w-32 rounded-lg' onClick={handleClose}>
                                <div className='text-gradient font-bold'>
                                    Discard
                                </div>
                            </button>
                            <button type="submit" className='font-bold bg-custom-effect text-white py-2 w-32 rounded-lg' onClick={handleClickOpen}>
                                Submit
                            </button>
                        </div>
                    </DialogActions>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default ConfirmDialog;
