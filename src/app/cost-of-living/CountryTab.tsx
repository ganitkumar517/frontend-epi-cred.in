import React, { useEffect } from "react";
import { useState } from "react";
import { useGetCitiesQuery, useGetCountryQuery } from "../store/Api";

// Interfaces for Country and cities
interface Country {
  name: string;
  image: string;
}
interface City {
  name: string;
  image: string;
}

// Dummy data for cities and countries
// const countries = [
//   {
//     name: "United States",
//     image:
//       "https://upload.wikimedia.org/wikipedia/en/thumb/a/a4/Flag_of_the_United_States.svg/300px-Flag_of_the_United_States.svg.png",
//   },
//   {
//     name: "Canada",
//     image:
//       "https://upload.wikimedia.org/wikipedia/en/thumb/c/cf/Flag_of_Canada.svg/300px-Flag_of_Canada.svg.png",
//   },
//   {
//     name: "United Kingdom",
//     image:
//       "https://upload.wikimedia.org/wikipedia/en/thumb/a/ae/Flag_of_the_United_Kingdom.svg/300px-Flag_of_the_United_Kingdom.svg.png",
//   },
//   {
//     name: "Australia",
//     image:
//       "https://upload.wikimedia.org/wikipedia/en/thumb/b/b9/Flag_of_Australia.svg/300px-Flag_of_Australia.svg.png",
//   },
//   {
//     name: "Germany",
//     image:
//       "https://upload.wikimedia.org/wikipedia/en/thumb/b/ba/Flag_of_Germany.svg/300px-Flag_of_Germany.svg.png",
//   },
//   {
//     name: "France",
//     image:
//       "https://upload.wikimedia.org/wikipedia/en/thumb/c/c3/Flag_of_France.svg/300px-Flag_of_France.svg.png",
//   },
//   {
//     name: "Japan",
//     image:
//       "https://upload.wikimedia.org/wikipedia/en/thumb/9/9e/Flag_of_Japan.svg/300px-Flag_of_Japan.svg.png",
//   },
//   {
//     name: "China",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Flag_of_the_People%27s_Republic_of_China.svg/300px-Flag_of_the_People%27s_Republic_of_China.svg.png",
//   },
//   {
//     name: "India",
//     image:
//       "https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/300px-Flag_of_India.svg.png",
//   },
//   {
//     name: "Brazil",
//     image:
//       "https://upload.wikimedia.org/wikipedia/en/thumb/0/05/Flag_of_Brazil.svg/300px-Flag_of_Brazil.svg.png",
//   },
// ];
// const cities = [
//   {
//     name: "New York",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Above_Gotham.jpg/800px-Above_Gotham.jpg",
//   },
//   {
//     name: "London",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/London_Night_January_2015.jpg/800px-London_Night_January_2015.jpg",
//   },
//   {
//     name: "Paris",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_août_2014.jpg/800px-La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_août_2014.jpg",
//   },
//   {
//     name: "Tokyo",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Tokyo_Skyline_Roppongi_Hills_June_2008.jpg/800px-Tokyo_Skyline_Roppongi_Hills_June_2008.jpg",
//   },
//   {
//     name: "Sydney",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Sydney_Opera_House_and_harbour%2C_viewed_from_North_Sydney_%28evening%29%2C_2022.jpg/800px-Sydney_Opera_House_and_harbour%2C_viewed_from_North_Sydney_%28evening%29%2C_2022.jpg",
//   },
//   {
//     name: "Rio de Janeiro",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Rio_de_Janeiro_Skyline_2019.jpg/800px-Rio_de_Janeiro_Skyline_2019.jpg",
//   },
//   {
//     name: "Rome",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Basilica_San_Pietro_in_Vaticano_September_2015_panorama_2.jpg/800px-Basilica_San_Pietro_in_Vaticano_September_2015_panorama_2.jpg",
//   },
//   {
//     name: "Barcelona",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Panoramica_Barcelona_Tibidabo_2020.jpg/800px-Panoramica_Barcelona_Tibidabo_2020.jpg",
//   },
//   {
//     name: "Amsterdam",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/KeizersgrachtReguliersgrachtBinnenAmsterdamPanorama.jpg/800px-KeizersgrachtReguliersgrachtBinnenAmsterdamPanorama.jpg",
//   },
//   {
//     name: "Dubai",
//     image:
//       "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Dubai_skyline_at_night.jpg/800px-Dubai_skyline_at_night.jpg",
//   },
// ];

const CountryTab: React.FC<{
  setLocation: React.Dispatch<React.SetStateAction<any>>;
}> = ({ setLocation }) => {
  // State management for country and cities
  const { data: countries, isLoading: isCountryLoading } =
    useGetCountryQuery<any>(null);

  const [selectedCountry, setSelectedCountry] = useState<string>("");

  const {
    data: cities,
    isLoading: isCitiesLoading,
    refetch: refetchCities,
  } = isCountryLoading
    ? useGetCitiesQuery({})
    : useGetCitiesQuery({ country: selectedCountry });
  const [selectedCity, setSelectedCity] = useState<string>("");

  useEffect(() => {
    if (!isCountryLoading && countries && countries.length > 0) {
      setSelectedCountry(countries[0].name);
      setLocation((prev: any) => ({
        ...prev,
        countryName: countries[0].name,
      }));
    }
  }, [isCountryLoading, countries, setLocation]);

  useEffect(() => {
    if (!isCitiesLoading && cities && cities.length > 0) {
      setSelectedCity(cities[0].name);
      setLocation((prev: any) => ({
        ...prev,
        cityName: cities[0].name,
      }));
    }
  }, [isCitiesLoading, cities, setLocation]);

  const handleCountryClick = (countryName: string) => {
    setSelectedCountry(countryName);
    setLocation((prev: any) => ({
      ...prev,
      countryName: countryName,
      cityName: "",
    }));
    refetchCities();
  };
  const handleCityClick = (cityName: string) => {
    setSelectedCity(cityName);
    setLocation((prev: any) => ({
      ...prev,
      cityName: cityName,
    }));
  };

  if (isCountryLoading || isCitiesLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">Country</h5>
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl">Select a country of your choice</p>
          {/* component to render all countries  */}
          <div className="flex flex-nowrap gap-10 overflow-x-scroll no-scrollbar">
            {countries?.map((country: any, index: number) => (
              <div
                key={index}
                onClick={() => handleCountryClick(country?.name)}
                className={`border ${
                  selectedCountry === country?.name
                    ? "border-[#2B2B2B] border-2"
                    : "border-secondary-50"
                } rounded-10 p-2 w-52 h-52 text-center flex justify-between flex-col shrink-0 cursor-pointer hover:border-[#2B2B2B]`}
              >
                <img
                  src={country.flag}
                  alt={country.name}
                  width={202}
                  height={202}
                  className="rounded-10 h-[160px] w-[202px]"
                />
                <span className="font-semibold">{country?.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl">
            Select a city of your choice (Optional)
          </p>
          {/* component to render all cities  */}
          <div className="flex flex-nowrap gap-10 overflow-x-scroll no-scrollbar">
            {cities?.map((city: any, index: number) => (
              <div
                key={index}
                onClick={() => handleCityClick(city?.name)}
                className={`border ${
                  selectedCity === city?.name
                    ? "border-[#2B2B2B] border-2"
                    : "border-secondary-50"
                } rounded-10 p-2 w-52 h-52 text-center flex justify-between flex-col shrink-0 cursor-pointer hover:border-[#2B2B2B]`}
              >
                <img
                  src={city?.image}
                  alt={city?.name}
                  width={202}
                  height={202}
                  className="rounded-10 h-[160px] w-[202px]"
                />
                <span className="font-semibold">{city?.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryTab;
