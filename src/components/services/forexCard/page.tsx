'use client'
import React from 'react'
import Banner from '../../../components/common/Banner';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import Nav from '@/components/common/Nav';
import History from '../common/History';
import FAQ from '@/components/home/FAQ';
import ForexChoose from './ForexChoose';
import ForexTable from './ForexTable';
import Services from '../common/Services';
import Review from '../common/Review';
import Footer from '@/components/common/Footer';

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

const page = () => {
    const [applyService, { isLoading }] = useApplyServicesMutation();

    const handleSubmitToggle = (values: FormValues) => {
        applyService({ ...values, service: 'forex-card', number: values.countryCode + values.number })
            .unwrap()
            .then(res => {

                toast.success('credit-card service apply successfully!', {
                    style: {
                        marginTop: '80px'
                    }
                }
                )
            })
            .catch(err => {
                toast.error(err?.data?.message, {
                    style: {
                        marginTop: '80px'
                    }
                })
            })
    }

    return (
        <div>
            <Nav>
                <div className='home-page'>
                    <Banner title={<>Forex Cards</>}
                        description={<>Understanding Forex Cards: Your Global Money Companion</>}
                        imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/v1/services/ydqknsubkmgryr7xnry2"
                    />
                    <History
                        heading="Compare and Get the Best Forex Card for Study Abroad"
                        highlight=""
                        description1="If you are going to study in another country, you will need money to pay for things like food, books, and transportation. But using your Indian bank card in another country can be expensive because of extra fees. That's where a Forex Card helps!"
                        description2="A Forex Card is a special card that lets you use Indian money in other countries. You can add money to it in India, and then use it when you're abroad, without paying high fees."
                    />
                    <ForexChoose />
                    <ForexTable />
                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Forex Card!" isLoading={isLoading} />
                    <Review />
                    <FAQ topic='services/forex-card' />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page
