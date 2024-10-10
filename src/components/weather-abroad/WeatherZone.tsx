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
import { SortableContainer, SortableElement, SortableHandle, SortableElementProps, SortableContainerProps } from 'react-sortable-hoc';
import DragButton from '../../../public/tools/dot-button.svg';
import { Autocomplete, Box, TextField } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import dayjs, { Dayjs } from 'dayjs';
import { useLazyGetWeatherForecastDataQuery, useWeatherSearchCityQuery } from '@/store/api/toolsApi';
import useDebounce from '@/utils/_debounce';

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
    weatherIcon: string;
}

interface WeatherForecast {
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
    weatherIcon: string;
}

interface WeatherResponse {
    data: WeatherForecast;
    isLoading: Boolean;
}

interface SortableCityCardProps extends SortableElementProps {
    city: City;
}
interface SortableCityListProps extends SortableContainerProps {
    cities: City[];
}

const DragHandle = SortableHandle(() => (
    <button>
        <Image src={DragButton} alt="drag button" width={64} height={64} />
    </button>
));

const SortableCityCard = SortableElement<SortableCityCardProps>(({ city }: { city: City }) => (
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
                    <p className="md:text-3xl text-sm  font-bold text-[#FFFFFF]">{city.time}</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <Image src={city.weatherIcon} width={120} height={120} alt="sky" className='lg:w-[120px] lg:h-[120px] sm:w-[64px] sm:h-[64px] w-[40px] h-[40px]' />
                    <p className="lg:text-lg text-sm text-[#3A3A3A] font-bold">{city.weather}</p>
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
                        <p className="text-[#3A3A3A] lg:text-5xl sm:text-3xl text-xl font-bold">{city.precipitation}</p>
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

const SortableCityList = SortableContainer<SortableCityListProps>(({ cities }: { cities: City[] }) => {
    return (
        <div className="w-full h-full overflow-scroll scroll-hide flex flex-col gap-4 mt-10">
            {cities.map((city: City, index: number) => (
                <SortableCityCard key={city.id} index={index} city={city} />
            ))}
        </div>
    );
});

const WeatherZone: FC = () => {
    const [selectedDateTime, setSelectedDateTime] = useState<Dayjs | null>(dayjs());
    const [selectedCity, setSelectedCity] = useState<any | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const debounceSearch = useDebounce({ inputValue: searchQuery, delay: 300 });
    const { data: searchData, isLoading } = useWeatherSearchCityQuery({ search: debounceSearch || undefined })
    const [addForeCastWeather, { data: forecastData, isLoading: addForecastLoading }] = useLazyGetWeatherForecastDataQuery<WeatherResponse>()
    const handleDateTimeChange = (newDateTime: Dayjs | null) => {
        setSelectedDateTime(newDateTime);
    };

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
                date: selectedDateTime?.format('YYYY-MM-DD') || undefined,
                time: selectedDateTime?.format('HH') || undefined,
            })

            if (res && res.data) {
                setCities((prev: any) => [...prev, res.data]);
            }
            setSelectedDateTime(dayjs());
        } catch (err) {
            console.error(err);
        }
    };
    return (
        <div className="flex flex-col  justify-center items-center lg:px-28 sm:px-12 px-8">
            <div className="w-full rounded-2xl  items-center" style={{ boxShadow: '0px 8px 32px 0px #00000029' }}>
                <div className="lg:flex lg:justify-between space-y-8 lg:space-y-0  items-center p-6  font-semibold">
                    <div className="flex justify-center items-center text-center xl:px-9 py-2 gap-1  sm:text-lg text-[#3A3A3A]   rounded-xl">
                        <Autocomplete
                            disablePortal
                            options={searchData?.data?.map((ele: any) => ({ ...ele, label: ele.name })) || []}
                            value={selectedCity}
                            onChange={handleCountryChange}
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
                    <div className="flex justify-center items-center text-center xl:px-9 py-2 gap-1 sm:text-lg text-[#3A3A3A]  rounded-xl">
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateTimePicker
                                label="Select Date & Hour"
                                value={selectedDateTime}
                                onChange={handleDateTimeChange}
                                ampm={true}
                                views={['year', 'month', 'day', 'hours']}
                                format="YYYY-MM-DD, h A"
                                className='w-full lg:w-64 xl:w-96'
                            />
                        </LocalizationProvider>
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

export default WeatherZone;
