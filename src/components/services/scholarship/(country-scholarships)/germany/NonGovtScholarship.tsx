import React from 'react'
import BlueAccordion from '../common/BlueAccordion'
import Description from '../common/Description'
import PurpleAccordion from '../common/PurpleAccordion'
import TitleToDescription from '../common/TitleToDescription'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

export default function NonGovtScholarship() {

    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Private ' description=' Scholarships' />
            <BlueAccordion title={`1. Heinrich Boll Foundation Scholarships`} description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`Targeting students with a strong interest in environmental and social issues, this foundation offers scholarships to master's and Ph.D. students.`} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Outstanding academic performance <br />
                                → Demonstrated commitment to environmental/social issues
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → Tuition fees waiver. <br />
                                → Additional € 861/month allowance
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                Heinrich Böll Foundation Website - {" "}
                                <a
                                    href="https://www.boell.de/en/scholarships"
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    HB Foundation Scholarships
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. Konrad-Adenauer-Stiftung Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`Aimed at students who have demonstrated political or social commitment, these scholarships support master's and doctoral studies, providing monthly stipends and additional allowances.`} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Proven leadership and political awareness <br />
                                → Above-average academic results
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → €992 to €1400 /month stipend <br />
                                → Health insurance, travel expenses, language courses
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                KAS Scholarship Page, {" "}
                                <a
                                    href="https://www.kas.de/en/web/begabtenfoerderung-und-kultur/auslaenderfoerderung"
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Click here
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
            <BlueAccordion title='3. Friedrich Ebert Stiftung Scholarships' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Overview:</p>
                        <Description description={`This foundation supports students who exhibit social and political engagement, offering financial assistance for various degree programs. `} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>Eligibility:</p>
                            <div className='font-light'>
                                → Social and political commitment <br />
                                → Consideration of socioeconomic background
                            </div>
                        </div>
                        <div>
                            <p className='md:text-sm text-xs font-bold'>What it offers: </p>
                            <div className='font-light'>
                                → Up to €1,000/month for UG – will be awarded €650 per month and for PG – €1000 per month respectively. <br />
                                → Health insurance <br />
                                → Family and child allowances
                            </div>
                        </div>
                        <div>
                            <p className="md:text-sm text-xs font-bold">
                                FES Scholarships, {" "}
                                <a
                                    href="https://india.fes.de/about/fes-scholarship-programme.html"
                                    className="text-[#4479CE] hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    click here
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            } />
        </div>
    )
}
