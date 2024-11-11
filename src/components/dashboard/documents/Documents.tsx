'use client';
import * as React from 'react';
import DocumentsTabs from './DocumentTabs'; // Adjust path as necessary
import { Box, FormControlLabel, Radio, RadioGroup, Button, Typography } from '@mui/material';
import { documentData, documentExample } from './constant';
import CloseIcon from '@mui/icons-material/Close';
import DragAndDropFileUpload from '@/utils/DragAndDropFileUpload';
import { useGetAllDocumentQuery, useUploadDocumentMutation } from '@/store/api/dashboardApi';
import toast from 'react-hot-toast';
import Image from 'next/image';

const Documents = () => {
    const categories = Object.keys(documentData);
    const [selectedCategory, setSelectedCategory] = React.useState<string>(categories[0]);
    const [selectedOption, setSelectedOption] = React.useState<string>(documentData[selectedCategory][0]);
    const [uploadFile, { isLoading: uploadLoading }] = useUploadDocumentMutation();
    const { data, isLoading } = useGetAllDocumentQuery(null);
    const [file, setFile] = React.useState<any>();

    const handleFileUpload = (e: any) => {
        setFile(e.target.files[0]);
        const formData = new FormData();
        formData.append('file', e.target.files[0]);
        formData.append('category', selectedCategory.split(' ').join(''));
        formData.append('documentName', selectedOption);

        uploadFile(formData).unwrap()
            .then((res) => {
                toast.success('file upload successfully')
            })
            .catch((err) => {
                setFile(null);
                toast.error('file upload failed');
            });
    };

    React.useEffect(() => {
        setSelectedOption(documentData[selectedCategory][0]);
    }, [selectedCategory]);

    React.useEffect(() => {
        if (!data || !data.data) return;

        const selectedCategoryData = data?.data[selectedCategory.split(' ').join('')] || [];
        const foundDocument = selectedCategoryData.find(
            (ele: any) => ele?.documentName === selectedOption
        );
        setFile(foundDocument || null);
    }, [selectedCategory, selectedOption, data]);

    return (
        <Box sx={{ width: '100%' }} className="py-11 lg:pr-8">
            <DocumentsTabs
                categories={categories}
                onChangeTab={(index) => setSelectedCategory(categories[index])}
            />
            <Box sx={{ mt: 3, px: 2 }}>
                <Typography variant="h6" className="!font-sarabun font-bold text-xl">
                    Select and upload document
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, mt: 2 }}>
                    {/* Radio Buttons for Document Options */}
                    <Box sx={{ flex: 1, mb: { xs: 2, lg: 0 } }}>
                        <RadioGroup
                            onChange={(e: any) => setSelectedOption(e.target.value)}
                            value={selectedOption}
                        >
                            {documentData[selectedCategory].map((doc, index) => (
                                <FormControlLabel
                                    key={index}
                                    value={doc}
                                    className='!font-sarabun'
                                    control={<Radio />}
                                    label={doc}
                                />
                            ))}
                        </RadioGroup>
                    </Box>

                    {/* File Upload or Uploaded File Preview */}
                    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: { xs: '100%', lg: '590px' } }}>
                        {!file ? (
                            <DragAndDropFileUpload
                                onChange={handleFileUpload}
                                type={selectedOption && selectedOption.includes('Photo') ? ".jpg,.jpeg,.png" : ".pdf,.doc,.docx"}
                                name='document'
                            />
                        ) : (
                            <div className='h-16 w-full lg:w-[590px] rounded-xl border border-neutral-200 mb-6 flex items-center justify-between px-4 text-[#3A3A3A]'>
                                <a href={file.documentUrl} target="_blank" rel="noopener noreferrer">
                                    {file.name || file.documentName}
                                </a>
                                <div onClick={() => setFile(null)}>
                                    <CloseIcon className='cursor-pointer' />
                                </div>
                            </div>
                        )}
                        <Typography variant="body2" color="text.secondary" className='!font-sarabun'>
                            {selectedOption && selectedOption.includes('Photo')
                                ? <>Supported file format: JPG, PNG, JPEG (file size less than 2 mb)</>
                                : <>Supported file format: PDF, Doc (file size less than 2 mb)</>}
                        </Typography>

                        <div className='py-10 text-center flex flex-col gap-4'>
                            <div className='font-bold'>Sample Document</div>
                            <div>
                                <Image
                                    src={documentExample[selectedOption]}
                                    alt={documentExample[selectedOption]}
                                    width={200}
                                    height={280}
                                />
                            </div>
                        </div>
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
