import React, { useState, useEffect } from 'react';
import * as Yup from 'yup';
import { Dialog } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AvailEducation from '@/components/cta/AvailEducation';
type ClaimFormDialogProps = {
    isShow: boolean;
    onClose: (formSubmitted: boolean) => void;
    startReopenTimer: any
};


const EducationLoanDialog = ({
    isShow,
    onClose,
    startReopenTimer
}: ClaimFormDialogProps) => {



    const handleClose = (formSubmitted: boolean = false) => {
        onClose(formSubmitted);
    };


    return (
        <Dialog open={isShow} onClose={() => handleClose(false)} fullWidth maxWidth={"sm"} sx={{
            '& .MuiDialog-paper': {
                border: '1px solid #4479CE',
                borderRadius: '12px',
            },
        }} className="mt-10 z-[500001]">
            <div className='absolute md:right-2 lg:right-4 right-1 top-1 md:top-2' onClick={() => handleClose(false)}>
                <CloseIcon className='text-black cursor-pointer hover:scale-125' />
            </div>
            <AvailEducation  startReopenTimer={ startReopenTimer} />
        </Dialog >
    );
};

export default EducationLoanDialog;
