'use client'

import Image from 'next/image';
import React, { useState } from 'react';
import ProfilePic from '../../../../public/dashboard/profile-pic.svg';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import ProfileBanner from '../../../../public/dashboard/profile-banner.svg';
import DetailForm from './DetailForm';
import { useGetUserProfileDetailQuery, useEditProfilePicMutation } from '@/store/api/dashboardApi';
import { updateProfilePic } from '@/utils';
import toast from 'react-hot-toast';

export default function Profile() {
    const { data: profileData, isLoading } = useGetUserProfileDetailQuery(null);
    const [updateProfile, { isLoading: updateProfileLoading }] = useEditProfilePicMutation();

    // Handle image selection
    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {

            const formData = new FormData();
            formData.append('userPic', file);

            updateProfile(formData)
                .unwrap()
                .then((res) => {
                    updateProfilePic(res?.data?.profilePicUrl)
                    toast.success('Profile updated successfully');
                })
                .catch((error) => {
                    console.error('Error updating profile:', error);
                    toast.error('failed')
                });
        }
    };

    const handleIconClick = () => {
        document.getElementById('fileInput')?.click();
    };

    return (
        <div className='md:mt-6 mt-28 lg:pr-8 pb-6'>
            <div className="relative h-72 flex items-end">
                <div className='flex items-center justify-end md:justify-start text-center md:text-start w-full md:items-end flex-col md:flex-row gap-10 pl-0 md:pl-20'>
                    <div className='text-center'>
                        <div className='relative '  >
                            {/* Display selected image or fallback to default profile image */}
                            <div className='rounded-full w-[180px] h-[180px] flex justify-center items-center overflow-hidden  bg-white' style={{ border: '8px solid #02347D' }}>
                                <Image
                                    src={profileData?.profilePicUrl || ProfilePic}
                                    alt='profile-pic'
                                    width={180}
                                    height={180}
                                />
                            </div>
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
                        <p className='text-secondary-100 mt-4'>
                            {profileData?.role === 'User' ? 'Student' : 'Admin'}
                        </p>
                    </div>
                    <div className='pb-9'>
                        <p className='text-[#3A3A3A] text-2xl font-bold'>{profileData?.name}</p>
                        <p className='text-secondary-100'>{profileData?.email}</p>
                    </div>
                </div>
                <Image src={ProfileBanner} alt="banner-image" className="absolute top-0 -z-50 right-0 left-0 w-full hidden md:block" />
            </div>
            <div>
                <DetailForm profileData={profileData} personalInitialData={profileData?.personalDetails} academicInitialData={profileData?.acadmicDetails} />
            </div>
        </div>
    );
}
