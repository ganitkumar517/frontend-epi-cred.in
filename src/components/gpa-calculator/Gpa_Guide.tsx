import React from 'react';
import Image from "next/image";
import ExampleTable1 from '../../components/gpa-calculator/ExampleTable1';
import { rows, rows2 } from './gapConstant';
import SelectBar from '@/utils/SelectBar';

const Gpa_Guide: React.FC = () => {
    return (
        <div className='flex flex-col gap-10 mt-20'>
            <div className='text-start'>
                <h2 className='font-semibold text-4xl'>GPA Calculator: How do we Calculate GPA?</h2>
                <p className='text-xl'>Let us take the example of a student who would have 2 semesters. Let me demonstrate how to calculate the GPA.</p>
            </div>
            <div className='flex flex-col xl:flex-row justify-between'>
                <div className='mb-5 lg:mb-0 lg:mr-5'>
                   <p className='text-2xl  font-bold py-2'>Semester 1</p>
                    <ExampleTable1 rows={rows} />
                </div>
                <div className='pt-4'>
                <p className='text-2xl  font-bold py-2'>Semester 2</p>
                    <ExampleTable1 rows={rows2} />
                </div>
            </div>
            <div className='text-start flex flex-col gap-5'>
                <div className='font-semibold text-lg'>CGPA Calculator: How to Check CGPA after Semester 2?</div>
                <div className='flex flex-col gap-2'>
                    <p>Calculate CGPA Formula: Total Semester Grade Point ÷ Total Credits</p>
                    <p>Total Grade Point = Semester 1 + Semester 2</p>
                    <p>= 208.5 + 216.5</p>
                    <p>= 425</p>
                    <p>Total Credit Score = Semester 1 + Semester 2</p>
                    <p>= 23.0 + 24.5</p>
                    <p>= 47.5</p>
                    <p><strong>How to Check CGPA</strong></p>
                    <p>= 425 ÷ 47.5</p>
                    <p>= 8.94736</p>
                    <h3>CGPA = 8.9474 at the end of Semester 2</h3>
                </div>
                <div className='font-bold text-2xl'>CGPA = 8.9474 at the end of Semester 2</div>
            </div>
        </div>
    );
};

export default Gpa_Guide;