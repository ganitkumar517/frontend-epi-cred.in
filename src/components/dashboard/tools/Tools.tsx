'use client'
import { toolCategory } from '@/constants/homeConstant'
import Image from 'next/image'
import { useRouter } from 'next/navigation';
import React from 'react'

export default function Tools() {

    const router = useRouter();
    const navigateTo = (toolName: string): void => {
        router.push(`/${toolName.split(' ').join('-').toLowerCase()}`);
    };
    return (
        <div className='mt-6 xl:pr-36 pb-6 '>
            <div className="container mx-auto px-4 py-8 lg:block flex justify-center items-center flex-col">
                {Object.entries(toolCategory).map(([categoryName, tools], index) => (
                    <div key={index} className="mb-9">
                        <h2 className="text-2xl font-bold mb-6">{categoryName}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
                            {Object.values(tools).map((tool, inx) => (
                                <div
                                    key={inx}
                                    className="rounded-xl p-4 flex flex-col items-center justify-between"
                                    style={{ maxWidth: '155px', height: '195px', boxShadow: "0px 16px 32px 0px #4479CE14", border: "1px solid #E5EDF9" }}
                                >
                                    <Image src={tool.icon} alt={tool.toolName} width={50} height={50} />
                                    <p className="text-center font-bold mt-4 text-xs">{tool.toolName}</p>
                                    <button className="bg-blue-500 text-white px-6 py-2 rounded-xl mt-4 text-xs bg-custom-effect font-bold" onClick={() => navigateTo(tool.toolName)}>Use Tool</button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
