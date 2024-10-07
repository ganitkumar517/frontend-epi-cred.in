"use client";

import React, { useState, FC } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Image from 'next/image';
import { SortableContainer, SortableElement, SortableHandle, SortableElementProps, SortableContainerProps } from 'react-sortable-hoc';
import DragButton from '../../../public/tools/dot-button.svg';
import { Autocomplete, Box, Slider, TextField } from '@mui/material';
import { useWeatherSearchCityQuery, useLazyGetTimeZoneDataQuery } from '@/store/api/toolsApi';
import useDebounce from '@/utils/_debounce';
import { countryList } from './constant'
import dayjs from 'dayjs';

interface City {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    tz_id: string;
    localtime_epoch: number;
    localtime: string;
}

interface Location {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    tz_id: string;
    localtime_epoch: number;
    localtime: string;
}

interface WeatherResponse {
    data: Location;
    isLoading: Boolean;
}

interface SortableCityCardProps extends SortableElementProps {
    city: City;
    inx: number;
    timeAdjustment: number;
}
interface SortableCityListProps extends SortableContainerProps {
    cities: City[];
    timeAdjustment: number;
}

const DragHandle = SortableHandle(() => (
    <button>
        <Image src={DragButton} alt="drag button" width={64} height={64} />
    </button>
));

const gradients = [
    "linear-gradient(to right, #f8b500, #ffec61)",
    "linear-gradient(to right, #ff6a6a, #ffb5b5)",
    "linear-gradient(to right, #3a6073, #3a8f8f)",
    "linear-gradient(to right, #ff512f, #dd2476)",
    "linear-gradient(to right, #00c6ff, #0072ff)",
];

const textColors = [
    'text-white',
    'text-black',
    'text-gray-800',
    'text-yellow-300',
    'text-green-200',
    'text-red-300',
];

const SortableCityCard = SortableElement<SortableCityCardProps>(({ city, inx, index, timeAdjustment }: { city: City, inx: number, index: number, timeAdjustment: number }) => {
    // Use the index to select a gradient and a text color
    const gradient = gradients[inx % gradients.length];
    const textColor = textColors[inx % textColors.length];

    // Adjust the local time by the time adjustment value
    const adjustedLocalTime = dayjs(city.localtime).add(timeAdjustment, 'minute');

    return (
        <div
            className="w-full md:h-full rounded-2xl lg:mt-8 mt-8 lg:px-20"
            style={{
                background: gradient,
                boxShadow: '4px 4px 48px 0px #407BFF29',
            }}
        >
            <div className={`sm:p-6 p-4 flex flex-col justify-between h-full ${textColor}`}>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4 -ml-16">
                        <DragHandle />
                        <div>
                            <p className="md:text-3xl text-xl font-bold">{city.name}, {city.region}</p>
                            <p className="md:text-xl text-sm">{city.country}</p>
                        </div>
                    </div>
                    <div className="sm:flex flex-col md:gap-6 gap-3 items-end">
                        <p className="md:text-3xl text-sm font-bold">{adjustedLocalTime.format('ddd, DD MMM YYYY, HH:mm')}</p>
                    </div>
                </div>
            </div>
        </div>
    );
});



const SortableCityList = SortableContainer<SortableCityListProps>(({ cities, timeAdjustment }: { cities: City[], timeAdjustment: number }) => {
    return (
        <div className="w-full h-full overflow-scroll scroll-hide flex flex-col gap-4 mt-10">
            {cities.map((city: City, index: number) => (
                <SortableCityCard key={city.name} index={index} inx={index} city={city} timeAdjustment={timeAdjustment} />
            ))}
        </div>
    );
});


const TimeZone: FC = () => {
    const [selectedCity, setSelectedCity] = useState<any | null>(null);
    const [selectedCountry, setSelectedCountry] = useState<any | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const debounceSearch = useDebounce({ inputValue: searchQuery, delay: 300 });
    const { data: searchData, isLoading } = useWeatherSearchCityQuery({ search: debounceSearch || undefined })
    const [addForeCastWeather, { data: forecastData, isLoading: addForecastLoading }] = useLazyGetTimeZoneDataQuery<WeatherResponse>()

    const [cities, setCities] = useState<City[]>([]);

    const onSortEnd = ({ oldIndex, newIndex }: { oldIndex: number; newIndex: number }) => {
        const updatedCities = [...cities];
        const [movedCity] = updatedCities.splice(oldIndex, 1);
        updatedCities.splice(newIndex, 0, movedCity);
        setCities(updatedCities);
    };
    const handleCityChange = (event: any, newValue: any) => {
        if (newValue) {
            setSelectedCity(newValue);
            setSearchQuery(newValue.name)
        }
    };
    const handleCountryChange = (event: any, newValue: any) => {
        if (newValue) {
            setSelectedCountry(newValue);
        }
    };
    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(event.target.value);
    };

    const handleAddWeather = async () => {
        try {
            const res = await addForeCastWeather({
                q: `${selectedCountry?.label || selectedCity?.lat + "," + selectedCity?.lon}` || undefined,
            })
            if (res && res.data) {
                setCities((prev: any) => [...prev, res?.data?.location]);
                setSelectedCity(null)
                setSelectedCountry(null)
                setSearchQuery('')
            }
        } catch (err) {
            console.error(err);
        }
    };

    const [timeAdjustment, setTimeAdjustment] = useState(0);

    const handleTimeAdjustmentChange = (event: Event, newValue: any) => {
        if (typeof newValue === 'number') {
            setTimeAdjustment(newValue);
        }
    };

    return (
        <div className="flex flex-col  justify-center items-center lg:px-28 sm:px-12 px-8">
            <div className="w-full rounded-2xl  items-center" style={{ boxShadow: '0px 8px 32px 0px #00000029' }}>
                <div className="lg:flex lg:justify-center gap-6 space-y-8 lg:space-y-0  items-center p-6  font-semibold">
                    <div className="flex justify-center items-center text-center xl:px-9 py-2 gap-1  sm:text-lg text-[#3A3A3A]   rounded-xl">
                        <Autocomplete
                            disablePortal
                            options={searchData?.data?.map((ele: any) => ({ ...ele, label: ele.name })) || []}
                            value={selectedCity}
                            onChange={handleCityChange}
                            inputValue={searchQuery}
                            // sx={{ width: 300 }}
                            className='w-full lg:w-64 xl:w-96'
                            renderOption={(props, option) => (
                                <Box
                                    component="li"
                                    className="outline-none"
                                    sx={{
                                        "&": {
                                            flexShrink: 0,
                                            flexDirection: "column",
                                        },
                                    }}
                                    {...props}
                                >
                                    <div className="w-full p-2 text-start ">
                                        {option?.name + ", " + option?.region + ", " + option?.country}
                                    </div>
                                </Box>
                            )}
                            renderInput={(params) => <TextField {...params} label="Select City" onChange={handleSearchChange} />}
                        />
                    </div>
                    <div className='text-center'>Or</div>
                    <div className="flex justify-center items-center text-center xl:px-9 py-2 gap-1  sm:text-lg text-[#3A3A3A]   rounded-xl">
                        <Autocomplete
                            disablePortal
                            options={countryList?.map((ele: any) => ({
                                label: `${ele.country}`,
                                timezone: ele.timezone,
                            })) || []}
                            getOptionLabel={(option) => option?.label || ''}
                            value={selectedCountry}
                            onChange={handleCountryChange}
                            // sx={{ width: 300 }}
                            className='w-full lg:w-64 xl:w-96'
                            renderOption={(props, option) => (
                                <Box
                                    component="li"
                                    className="outline-none"
                                    sx={{
                                        "&": {
                                            flexShrink: 0,
                                            flexDirection: "column",
                                        },
                                    }}
                                    {...props}
                                >
                                    <div className="w-full p-2 text-start ">
                                        {option?.label + ", " + option?.timezone}
                                    </div>
                                </Box>
                            )}
                            renderInput={(params) => <TextField {...params} label="Select Country" />}
                        />
                    </div>
                    <button className="shin flex items-center gap-2 bg-custom-effect p-3 lg:px-6 xl:px-9 md:px-9 rounded-10 mt-24 text-white font-bold" onClick={handleAddWeather}>
                        Add City
                        <AddIcon />
                    </button>
                </div>
            </div>
            <div className='w-full flex mx-2 items-center justify-between text-nowrap pt-10'>
                <span className='mr-4'>00:00 hrs</span>
                <Slider
                    value={timeAdjustment}
                    onChange={handleTimeAdjustmentChange}
                    min={0} // 0 minutes
                    max={1439} // 23 hours and 59 minutes
                    step={1} // increment by 1 minute
                    valueLabelDisplay="auto"
                    valueLabelFormat={(value) => {
                        const hours = Math.floor(value / 60);
                        const minutes = value % 60;
                        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`; // Format as HH:mm
                    }}
                />
                <span className='ml-4'>23:59 hrs</span>
            </div>
            <SortableCityList cities={cities} onSortEnd={onSortEnd} useDragHandle timeAdjustment={timeAdjustment} />
        </div >
    );
};

export default TimeZone;
