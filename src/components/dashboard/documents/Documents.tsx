'use client'
import * as React from 'react';
import DocumentsTabs from './DocumentTabs'; // Adjust path as necessary
import { Box, FormControlLabel, Radio, RadioGroup, Button, Typography } from '@mui/material';
import { documentData } from './constant'
import CloseIcon from '@mui/icons-material/Close';
import DragAndDropFileUpload from '@/utils/DragAndDropFileUpload';

const Documents = () => {
    const categories = Object.keys(documentData)
    const [selectedCategory, setSelectedCategory] = React.useState<string>(categories[0]);
    const [selectedOption, setSelectedOption] = React.useState<string>(documentData[selectedCategory][0]);
    const [file, setFile] = React.useState<any>();
    const handleFileUpload = (e: any) => {
        setFile(e.target.files[0]);
    }

    console.log(file, "this is file")
    return (
        <Box sx={{ width: '100%', py: "44px", pr: "32px" }}>
            <DocumentsTabs
                categories={categories}
                onChangeTab={(index) => setSelectedCategory(categories[index])}
            />
            <Box sx={{ mt: 3 }}>
                <div className='!font-sarabun font-bold text-xl'>Select and upload document</div>
                <Box sx={{ display: 'flex', mt: 2 }}>
                    <Box sx={{ flex: 1 }}>
                        <RadioGroup onChange={(e: any) => setSelectedOption(e.target.value)} value={selectedOption}>
                            {documentData[selectedCategory].map((doc, index) => (
                                <FormControlLabel key={index} value={doc} className='!font-sarabun' control={<Radio />} label={doc} />
                            ))}
                        </RadioGroup>
                    </Box>
                    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-center', width: "590px" }}>
                        {!file ?
                            <DragAndDropFileUpload onChange={handleFileUpload} type={".xlsx"} name='document' />
                            : <div className='h-16 w-[590px] rounded-xl border border-neutral-200 mb-6 flex items-center justify-between px-4 text-[#3A3A3A]'>
                                {file.name}

                                <div onClick={() => setFile(null)}>
                                    <CloseIcon className='cursor-pointer' />
                                </div>
                            </div>
                        }
                        <Typography variant="body2" color="text.secondary" className='!font-sarabun'>
                            {selectedOption && selectedOption.includes("Photo") ? <>Supported file format: JPG, PNG, JPEG (file size less than 2 mb)</> : <>Supported file format: PDF, Doc (file size less than 2 mb)</>}
                        </Typography>
                    </Box>
                </Box>
            </Box>
            <style>{`
            .MuiTypography-root{
                font-family: Sarabun, sans-serif !important;
            }
            `}</style>
        </Box>
    );
};

export default Documents;
