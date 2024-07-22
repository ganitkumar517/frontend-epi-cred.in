import React, { useState } from 'react';

export default function DragAndDropFileUpload({ onChange, type }) {
    const [isDragOver, setDragOver] = useState(false);

    const handleDragOver = (e: any) => {
        e.preventDefault();
        setDragOver(true);
    };

    const handleDragEnter = (e: any) => {
        e.preventDefault();
        setDragOver(true);
    };

    const handleDragLeave = (e: any) => {
        e.preventDefault();
        setDragOver(false);
    };

    const handleDrop = (e: any) => {
        e.preventDefault();
        setDragOver(false);

        const droppedFiles = e.dataTransfer?.files || e.target?.files;
        if (droppedFiles) {
            onChange({ target: { files: droppedFiles } });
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
                onChange={onChange}
            />
        </div>
    );
}
