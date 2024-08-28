'use client'
import Image from 'next/image';
import React, { useState } from 'react';
import ProfilePic from '../../../../public/dashboard/profile-pic.jpeg';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import ProfileBanner from '../../../../public/dashboard/profile-banner.svg';
import DetailForm from './DetailForm';

export default function Profile() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // Handle image selection
    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setSelectedImage(imageUrl);
        }
    };

    // Trigger the file input click
    const handleIconClick = () => {
        document.getElementById('fileInput')?.click();
    };

    return (
        <div className='mt-6 pr-8 pb-6'>
            <div className="relative h-72 flex items-end">
                <div className='flex items-end gap-10 pl-20'>
                    <div className='text-center'>
                        <div className='relative'>
                            {/* Display selected image or fallback to default profile image */}
                            <Image
                                src={selectedImage || ProfilePic}
                                alt='profile-pic'
                                width={180}
                                height={180}
                                className='rounded-full'
                                style={{ border: '8px solid #02347D' }}
                            />
                            <div
                                className='bg-blue-500 h-10 w-10 rounded-full flex justify-center items-center absolute bottom-4 right-0 cursor-pointer'
                                onClick={handleIconClick}
                            >
                                <PhotoCameraIcon className='text-white' />
                            </div>
                            {/* Hidden file input for selecting an image */}
                            <input
                                type='file'
                                id='fileInput'
                                accept='image/*'
                                onChange={handleImageChange}
                                style={{ display: 'none' }}
                            />
                        </div>
                        <p className='text-secondary-100 mt-4'>Student</p>
                    </div>
                    <div className='pb-9'>
                        <p className='text-[#3A3A3A] text-2xl font-bold'>Rahul Sharma</p>
                        <p className='text-secondary-75'>rahulsharma12@gmail.com</p>
                    </div>
                </div>
                <Image src={ProfileBanner} alt="banner-image" className="absolute top-0 -z-50 right-0 left-0 w-full" />
            </div>
            <div>
                <DetailForm />
            </div>
        </div>
    );
}
