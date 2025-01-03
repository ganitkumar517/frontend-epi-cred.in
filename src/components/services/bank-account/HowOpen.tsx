'use client'
import React from 'react'
import RegisterLink from '../../../../public/services/registration-link.svg'
import Information from '../../../../public/services/information-image.svg'
import Documentation from '../../../../public/services/doc-file.svg'
import Login from '../../../../public/services/login-image.svg'
import SubmitForm from '../../../../public/services/submit-form.svg'
import Passport from '../../../../public/services/passport.svg'
import UploadDocument from '../../../../public/services/document-image.svg'
import Agree from '../../../../public/services/terms.svg'
import StepGuide from '../common/StepGuide'


export default function HowOpen() {

    const cardData = [
        {
            title: '1. Registration Link',
            imageSrc: RegisterLink,
            description: 'Click on the ICICI Bank Registration Link',
            backgroundColor: '#F0F5CC',
        },
        {
            title: '2. Fill in Your Details',
            imageSrc: Documentation,
            description: 'Write your email and create a password.',
            backgroundColor: '#DEFFD3',
        },
        {
            title: '3. Submit Your Form',
            imageSrc: SubmitForm,
            description: 'Check your email and click the link to verify it.',
            backgroundColor: '#CBE8FF',
        },
        {
            title: '4. Login',
            imageSrc: Login,
            description: 'Use your email and password to log in.',
            backgroundColor: '#E9E7FF',
        },
        {
            title: '5. Enter Your Information',
            imageSrc: Information,
            description: 'Write your name, date of birth, and nationality.',
            backgroundColor: '#FBD2D4',
        },
        {
            title: '6. Fill in Passport Details',
            imageSrc: Passport,
            description: 'Provide your passport information.',
            backgroundColor: '#FBD2D4',
        },
        {
            title: '7. Upload Your Documents',
            imageSrc: UploadDocument,
            description: 'Scan and upload your passport and selfie.',
            backgroundColor: '#E9E7FF',
        },
        {
            title: '8. Agree to the Terms',
            imageSrc: Agree,
            description: 'Read and accept the rules.',
            backgroundColor: '#FBD2D4',
        }
    ]

    return (
        <div className='flex flex-col justify-center items-center'>
            <StepGuide
                heading="How to Open Your Account in  "
                highlight="Easy Steps?"
                description1="Quick and Simple Process for Students Abroad"
                cardData={cardData} />
        </div>
    )
}
