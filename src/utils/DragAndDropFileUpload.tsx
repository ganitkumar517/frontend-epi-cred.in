import React, { useState } from 'react';

interface DragAndDropFileUploadProps {
    onChange: (event: React.ChangeEvent<HTMLInputElement> | React.DragEvent<HTMLDivElement>) => void;
    type?: string; // Accept MIME types, e.g., 'image/*'
    name?: string;
}

const DragAndDropFileUpload: React.FC<DragAndDropFileUploadProps> = ({ onChange, type, name }) => {
    const [isDragOver, setDragOver] = useState(false);

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragOver(true);
    };

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragOver(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragOver(false);

        const droppedFiles = e.dataTransfer?.files;
        if (droppedFiles) {
            onChange({ target: { files: droppedFiles } } as React.ChangeEvent<HTMLInputElement>);
        }
    };

    return (
        <div
            className={`w-full rounded-xl mb-6 border-dashed border-neutral-400 h-16 flex justify-center items-center border 
            ${isDragOver ? 'border-primary-500' : ''}
            `}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <label className="flex text-neutral-500">
                Drop files here or
                <label
                    htmlFor="fileInput"
                    className="ml-1 underline font-bold cursor-pointer text-primary-800"
                >
                    Browse Files
                </label>
            </label>
            <input
                type="file"
                accept={type}
                id="fileInput"
                className="hidden"
                name={name}
                onChange={onChange}
            />
        </div>
    );
};

export default DragAndDropFileUpload;
