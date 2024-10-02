"use client";

import React, { useState, FC } from 'react';
import AddIcon from '@mui/icons-material/Add';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ImportExportIcon from '@mui/icons-material/ImportExport';
import ClearSky from '../../../public/tools/clear-sky.svg';
import Cloudy from '../../../public/tools/cloudy.svg';
import OverCast from '../../../public/tools/overcast.svg';
import Temperature from '../../../public/tools/temperature.svg';
import Precipitation from '../../../public/tools/precipitation.svg';
import Humidity from '../../../public/tools/humidity.svg';
import Windspeed from '../../../public/tools/windspped.svg';
import Image from 'next/image';
import { SortableContainer, SortableElement, SortableHandle } from 'react-sortable-hoc';
import DragButton from '../../../public/tools/dot-button.svg';

interface City {
    id: number;
    name: string;
    country: string;
    time: string;
    gmt: string;
    weather: string;
    temperature: string;
    feelsLike: string;
    precipitation: string;
    humidity: string;
    windSpeed: string;
    bgGradient: string;
    boxShadow: string;
    weatherIcon: any;
}



const DragHandle = SortableHandle(() => (
    <button>
        <Image src={DragButton} alt="drag button" width={64} height={64} />
    </button>
));

const SortableCityCard = SortableElement(({ city }: { city: City }) => (
    <div
        className="w-full md:h-[300px] rounded-2xl  lg:mt-16 mt-8 "
        style={{
            background: city.bgGradient,
            boxShadow: city.boxShadow,
        }}
    >
        <div className="sm:p-6 p-4 flex flex-col justify-between h-full">
            <div className="flex justify-between items-start">
                <div>
                    <p className="md:text-3xl text-xl font-bold text-[#FFFFFF]">{city.name}</p>
                    <p className="md:text-xl text-sm text-[#E6E6E6]">{city.country}</p>
                </div>
                <div className="sm:flex md:gap-6 gap-3 items-end lg:pr-56">
                    <p className="md:text-3xl text-xl font-bold text-[#FFFFFF]">{city.time}</p>
                    <p className="md:text-xl text-sm text-[#E6E6E6]">{city.gmt}</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <Image src={city.weatherIcon} alt="sky" className='lg:w-[120px] lg:h-[120px] sm:w-[64px] sm:h-[64px] w-[40px] h-[40px]' />
                    <p className="lg:text-lg text-sm text-[#E6E6E6]">{city.weather}</p>
                </div>
            </div>
            <div className="flex justify-between items-end sm:items-end">
                <div className="flex md:flex-nowrap flex-wrap xl:gap-32 sm:gap-10 gap-6 lg:pl-2">
                    <div>
                        <p className="text-[#4479CE] lg:text-5xl sm:text-3xl text-xl font-bold">{city.temperature}</p>
                        <div className="flex lg:gap-2 items-center sm:py-2">
                            <p className="text-[#3A3A3A] lg:text-base sm:text-sm text-xs">{city.feelsLike}</p>
                            <Image src={Temperature} alt="temperature" width={32} height={32} />
                        </div>
                    </div>
                    <div>
                        <p className="text-[#FFB800] lg:text-5xl sm:text-3xl text-xl font-bold">{city.precipitation}</p>
                        <div className="flex lg:gap-2 gap-1 items-center sm:py-2">
                            <p className="text-[#3A3A3A] lg:text-base sm:text-sm text-xs">Precipitation</p>
                            <Image src={Precipitation} alt="precipitation" width={32} height={32} />
                        </div>
                    </div>
                    <div>
                        <p className="text-[#3ECF67] lg:text-5xl sm:text-3xl text-xl font-bold">{city.humidity}</p>
                        <div className="flex lg:gap-2 gap-1 items-center sm:py-2">
                            <p className="text-[#3A3A3A] lg:text-base sm:text-sm text-xs">Humidity</p>
                            <Image src={Humidity} alt="humidity" width={32} height={32} />
                        </div>
                    </div>
                    <div>
                        <p className="text-[#D210BF] lg:text-5xl sm:text-3xl text-xl font-bold">{city.windSpeed}</p>
                        <div className="flex lg:gap-2 gap-1 items-center sm:py-2">
                            <p className="text-[#3A3A3A] lg:text-base sm:text-sm text-xs">Windspeed</p>
                            <Image src={Windspeed} alt="windspeed" width={32} height={32} />
                        </div>
                    </div>
                </div>
                <div className="pt-10">
                    {/* Use DragHandle instead of a normal button */}
                    <DragHandle />
                </div>
            </div>
        </div>
    </div>
));

const SortableCityList = SortableContainer(({ cities }: { cities: City[] }) => {
    return (
        <div className="w-full h-full overflow-scroll scroll-hide flex flex-col gap-4 mt-10">
            {cities.map((city, index) => (
                <SortableCityCard key={city.id} index={index} city={city} />
            ))}
        </div>
    );
});

const TimeZone: FC = () => {
    const [cities, setCities] = useState<City[]>([
        {
            id: 1,
            name: "Delhi",
            country: "India",
            time: "5:00 pm",
            gmt: "+5:30 GMT",
            weather: "Clear Sky",
            temperature: "32° C",
            feelsLike: "Feels Like",
            precipitation: "36%",
            humidity: "71%",
            windSpeed: "20Km/h",
            bgGradient: 'linear-gradient(180deg, #8199BF 0%, #BEDDEE 100%)',
            boxShadow: '4px 4px 48px 0px #407BFF29',
            weatherIcon: ClearSky,
        },
        {
            id: 2,
            name: "Delhi",
            country: "India",
            time: "5:00 pm",
            gmt: "+5:30 GMT",
            weather: "Cloudy",
            temperature: "32° C",
            feelsLike: "Feels Like",
            precipitation: "36%",
            humidity: "71%",
            windSpeed: "20Km/h",
            bgGradient: 'linear-gradient(180deg, #E6CF90 0%, #505050 100%)',
            boxShadow: '4px 4px 48px 0px #407BFF29',
            weatherIcon: Cloudy,
        },
        {
            id: 3,
            name: "Delhi",
            country: "India",
            time: "5:00 pm",
            gmt: "+5:30 GMT",
            weather: "OverCast",
            temperature: "32° C",
            feelsLike: "Feels Like",
            precipitation: "36%",
            humidity: "71%",
            windSpeed: "20Km/h",
            bgGradient: 'linear-gradient(180deg, #494444 0%, #ABA7A7 100%)',
            boxShadow: '4px 4px 48px 0px #407BFF29',
            weatherIcon: OverCast,
        },
    ]);

    const onSortEnd = ({ oldIndex, newIndex }: { oldIndex: number; newIndex: number }) => {
        const updatedCities = [...cities];
        const [movedCity] = updatedCities.splice(oldIndex, 1);
        updatedCities.splice(newIndex, 0, movedCity);
        setCities(updatedCities);
    };

    return (
        <div className="flex flex-col  justify-center items-center lg:px-28 sm:px-12 px-8">
            <div className="w-full lg:h-[100px] rounded-2xl  items-center" style={{ boxShadow: '0px 8px 32px 0px #00000029' }}>
                <div className="lg:flex lg:justify-between space-y-8 lg:space-y-0  items-center p-6  font-semibold">
                    <div className="flex justify-center items-center text-center px-9 py-2 gap-1 border border-[#E6E6E6]  sm:text-lg text-[#3A3A3A]   rounded-xl">
                        <p >Add a City or Town</p>
                        <AddIcon />
                    </div>
                    <div className="flex justify-center items-center text-center px-9 py-2 gap-1 border border-[#E6E6E6] sm:text-lg text-[#3A3A3A]  rounded-xl">
                        <p>Select Date</p>
                        <CalendarTodayIcon />
                    </div>
                    <div className="flex justify-center items-center text-center px-9 py-2 gap-1 border border-[#E6E6E6] sm:text-lg text-[#3A3A3A]  rounded-xl">
                        <p>Compare</p>
                        <ImportExportIcon />
                    </div>
                </div>
            </div>
            <SortableCityList cities={cities} onSortEnd={onSortEnd} useDragHandle />
        </div>
    );
};

export default TimeZone;
