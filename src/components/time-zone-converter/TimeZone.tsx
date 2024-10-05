"use client";

import React, { useState, FC } from 'react';
import AddIcon from '@mui/icons-material/Add';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ImportExportIcon from '@mui/icons-material/ImportExport';
import ClearSky from '../../../public/tools/clear-sky.svg';
import Cloudy from '../../../public/tools/cloudy.svg';
import OverCast from '../../../public/tools/overcast.svg';
import Image from 'next/image';
import { SortableContainer, SortableElement, SortableHandle, SortableElementProps, SortableContainerProps } from 'react-sortable-hoc';
import DragButton from '../../../public/tools/dot-button.svg';
import { Autocomplete, Box, TextField } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import dayjs, { Dayjs } from 'dayjs';
import { useLazyGetWeatherForecastDataQuery, useWeatherSearchCityQuery, useLazyGetTimeZoneDataQuery } from '@/store/api/toolsApi';
import useDebounce from '@/utils/_debounce';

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
}
interface SortableCityListProps extends SortableContainerProps {
    cities: City[];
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

const SortableCityCard = SortableElement<SortableCityCardProps>(({ city, inx, index }: { city: City, inx: number, index: number }) => {
    // Use the index to select a gradient and a text color
    const gradient = gradients[inx % gradients.length];
    const textColor = textColors[inx % textColors.length];
    console.log(gradient, textColor, "this is")
    return (
        <div
            className="w-full md:h-full rounded-2xl lg:mt-16 mt-8 lg:px-20"
            style={{
                background: gradient,
                boxShadow: '4px 4px 48px 0px #407BFF29',
            }}
        >
            <div className={`sm:p-6 p-4 flex flex-col justify-between h-full ${textColor}`}>
                <div className="flex justify-between items-center">
                    <div>
                        <p className="md:text-3xl text-xl font-bold">{city.name}, {city.region}</p>
                        <p className="md:text-xl text-sm">{city.country}</p>
                    </div>
                    <div className="sm:flex flex-col md:gap-6 gap-3 items-end">
                        <p className="md:text-3xl text-sm font-bold">{city.tz_id}</p>
                        <p className="md:text-3xl text-sm font-bold">{city.localtime}</p>
                    </div>
                </div>
            </div>
        </div>
    );
});


const SortableCityList = SortableContainer<SortableCityListProps>(({ cities }: { cities: City[] }) => {
    return (
        <div className="w-full h-full overflow-scroll scroll-hide flex flex-col gap-4 mt-10">
            {cities.map((city: City, index: number) => (
                <SortableCityCard key={city.name} index={index} inx={index} city={city} />
            ))}
        </div>
    );
});

const TimeZone: FC = () => {
    const [selectedCity, setSelectedCity] = useState<any | null>(null);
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
    const handleCountryChange = (event: any, newValue: any) => {
        if (newValue) {
            setSelectedCity(newValue);
            setSearchQuery(newValue.name)
        }
    };
    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(event.target.value);
    };

    const handleAddWeather = async () => {
        try {
            const res = await addForeCastWeather({
                latitude: selectedCity?.lat || undefined,
                longitude: selectedCity?.lon || undefined,
            })
            console.log(res, "thi")
            if (res && res.data) {
                setCities((prev: any) => [...prev, res?.data?.location]);
            }
        } catch (err) {
            console.error(err);
        }
    };
    return (
        <div className="flex flex-col  justify-center items-center lg:px-28 sm:px-12 px-8">
            <div className="w-1/2 rounded-2xl  items-center" style={{ boxShadow: '0px 8px 32px 0px #00000029' }}>
                <div className="lg:flex lg:justify-center space-y-8 lg:space-y-0  items-center p-6  font-semibold">
                    <div className="flex justify-center items-center text-center xl:px-9 py-2 gap-1  sm:text-lg text-[#3A3A3A]   rounded-xl">
                        <Autocomplete
                            disablePortal
                            options={searchData?.data?.map((ele: any) => ({ ...ele, label: ele.name })) || []}
                            value={selectedCity}
                            onChange={handleCountryChange}
                            inputValue={searchQuery}
                            sx={{ width: 300 }}
                            // className='w-full'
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
                    <button className="shin flex items-center gap-2 bg-custom-effect p-3 lg:px-6 xl:px-9 md:px-9 rounded-10 mt-24 text-white font-bold" onClick={handleAddWeather}>
                        Add City
                        <AddIcon />
                    </button>
                </div>
            </div>
            <SortableCityList cities={cities} onSortEnd={onSortEnd} useDragHandle />
        </div>
    );
};

export default TimeZone;
