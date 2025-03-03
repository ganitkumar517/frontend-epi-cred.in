import React, { useMemo, useState, useEffect } from "react";
import { useFormik } from "formik";
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  Autocomplete,
} from "@mui/material";
import * as Yup from "yup";
import {
  useStudyAbroadCountriesQuery,
  useLazyStudyAbroadUniversityListQuery,
} from "@/store/api/toolsApi";

const validationSchema = Yup.object({
  country: Yup.object()
    .shape({
      name: Yup.string().required("Country is required"),
    })
    .nullable()
    .required("Country is required"),
  university: Yup.object()
    .shape({
      universityName: Yup.string().required("Please select a university"),
    })
    .nullable()
    .required("Please select a university"),
  course: Yup.string().required("Course is required"),
  intake: Yup.string().required("Intake is required"),
  admissionStatus: Yup.string().required("Admission Status is required"),
});

interface AdmissionDetailsFormValues {
  country: { name: string; countryId: string };
  course: string;
  intake: string;
  university: { universityName: string };
  admissionStatus: string;
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const currentYear = new Date().getFullYear();
const years = [currentYear, currentYear + 1];

const generateIntakeOptions = () => {
  const options: string[] = [];
  years.forEach((year) => {
    months.forEach((month) => {
      options.push(`${month} ${year}`);
    });
  });
  return options;
};

interface Country {
  name: string;
  countryId: string; // Adjust the type as necessary
}

const AdmissionDetails = ({
  onNext,
  details,
  setDetails,
}: {
  onNext: () => void;
  details: any;
  setDetails: any;
}) => {
  const { data: countries, isLoading: countriesLoading } =
    useStudyAbroadCountriesQuery(null);
  const [getUniversityList, { data: universityData, isLoading: universityLoading }] =
    useLazyStudyAbroadUniversityListQuery();
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(
    details.country.countryId ? details.country.countryId : null
  );
  const [universities, setUniversities] = useState([]);

  const intakeOptions = generateIntakeOptions();

  useEffect(() => {
    if (selectedCountryId) {
      getUniversityList({ countryId: selectedCountryId });
    }
  }, [selectedCountryId]);

  useEffect(() => {
    if (universityData?.data) {
      setUniversities(universityData.data);
    }
  }, [universityData]);

  const initialValues = useMemo(
    () => ({
      country: details?.country || null,
      course: details?.course || "",
      intake: details?.intake || "",
      university: details?.university || null,
      admissionStatus: details?.admissionStatus || "",
    }),
    [details]
  );

  const formik = useFormik<AdmissionDetailsFormValues>({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted with values:", values);
      setDetails((prev: any) => ({ ...prev, ...values }));
      onNext();
    },
  });
  // console.log("Formik Errors:", formik.errors);
  // console.log("Formik Values:", details);

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="flex flex-col items-center w-full"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 lg:gap-40 w-full max-w-4xl">
        <div className="flex flex-col gap-6 py-4">
          {/* Country Selection with Autocomplete */}
          <FormControl fullWidth className="h-20">
            <label className="block mb-2 text-base font-regular text-[#02347D]">
              Target Country <span className='text-red-500'>*</span>
            </label>
            <Autocomplete
              id="country-autocomplete"
              options={countries || []}
              getOptionLabel={(option: any) => option?.name || ""}
              value={formik.values.country || null}
              loading={countriesLoading}
              loadingText="Loading countries..."
              onChange={(event, newValue: any) => {
                if (newValue) {
                  formik.setFieldValue("country", newValue);
                  setSelectedCountryId(newValue.countryId);
                  formik.setFieldValue("university", "");
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Select Country"
                  variant="outlined"
                  error={formik.touched.country && Boolean(formik.errors.country)}
                  helperText={formik.touched.country && formik.errors.country?.name} // Access nested errors
                />
              )}
            />
          </FormControl>

          <FormControl fullWidth className="h-20">
            <label className="block mb-2 text-base font-regular text-[#02347D]">
              Target University <span className='text-red-500'>*</span>
            </label>
            <Autocomplete
              id="university-autocomplete"
              options={universities || []}
              getOptionLabel={(option: any) => option?.universityName || ""}
              value={
                formik.values.university || null
              }
              loading={universityLoading}
              loadingText="Loading University..."
              onChange={(event, newValue) => {
                if (newValue) {
                  formik.setFieldValue("university", newValue); // Update Formik's university field
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  // label="Select University"
                  placeholder="Select University"
                  variant="outlined"
                  error={
                    formik.touched.university &&
                    Boolean(formik.errors.university)
                  }
                  helperText={formik.touched.university && formik.errors.university?.universityName} // Access nested errors

                />
              )}
              disabled={!formik.values.country} // Disable until country is selected
            />
            {!formik.values.country && (
              <p className="text-[#d32f2f] pl-4 text-xs">
                Please select a country first.
              </p>
            )}
          </FormControl>
        </div>

        <div className="flex flex-col gap-6 py-4">
          {/* Intake */}
          <FormControl fullWidth className="h-20">
            <label className="block mb-2 text-base font-regular text-[#02347D]">
              Target Intake <span className='text-red-500'>*</span>
            </label>
            <Select
              id="intake"
              name="intake"
              className="bg-gray-50 text-base rounded-lg w-full outline-none px-2"
              value={formik.values.intake}
              onChange={formik.handleChange}
              displayEmpty
              onBlur={formik.handleBlur}
              error={formik.touched.intake && Boolean(formik.errors.intake)}
            >
              <MenuItem value="" disabled>
                <em>Select Target Intake</em>
              </MenuItem>
              {intakeOptions.map((option, index) => (
                <MenuItem key={index} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.intake && formik.errors.intake && (
              <p className="text-[#d32f2f] pl-4 text-xs ">
                {formik.errors.intake}
              </p>
            )}
          </FormControl>

          {/* Admission Status */}
          <FormControl fullWidth className="h-20">
            <label className="block mb-2 text-base font-regular text-[#02347D]">
              Admission Status <span className='text-red-500'>*</span>
            </label>
            <Select
              id="admissionStatus"
              name="admissionStatus"
              className="bg-gray-50  text-base rounded-lg w-full outline-none px-2"
              value={formik.values.admissionStatus}
              onChange={formik.handleChange}
              displayEmpty
              onBlur={formik.handleBlur}
              error={
                formik.touched.admissionStatus &&
                Boolean(formik.errors.admissionStatus)
              }
            >
              <MenuItem value="" disabled>
                <em>Select Status</em>
              </MenuItem>
              <MenuItem value="yetapply">Yet to Apply</MenuItem>
              <MenuItem value="Awaiting Decision">Awaiting Decision</MenuItem>
              <MenuItem value="Received Admit">Received Admit</MenuItem>
              <MenuItem value="Waitlisted">Waitlisted</MenuItem>
              <MenuItem value="Already on Campus">Already on Campus</MenuItem>
            </Select>
            {formik.touched.admissionStatus &&
              formik.errors.admissionStatus && (
                <p className="text-[#d32f2f] pl-4 text-xs ">
                  {formik.errors.admissionStatus}
                </p>
              )}
          </FormControl>
          {/* Course */}
          <FormControl fullWidth className="h-20">
            <label className="block mb-2 text-base font-regular text-[#02347D]">Target Course <span className='text-red-500'>*</span></label>
            <Select
              id="course"
              name="course"
              className="bg-gray-50  text-base rounded-lg w-full outline-none px-2"
              value={formik.values.course}
              onChange={formik.handleChange}
              displayEmpty
              onBlur={formik.handleBlur}
              error={formik.touched.course && Boolean(formik.errors.course)}
            >
              <MenuItem value="" disabled>
                <em>Select Course</em>
              </MenuItem>
              <MenuItem value="UG Diploma">UG Diploma</MenuItem>
              <MenuItem value="Bachelor's program">Bachelor's program</MenuItem>
              <MenuItem value="PG Diploma">PG Diploma</MenuItem>
              <MenuItem value="Master's program">Master's program</MenuItem>
              <MenuItem value="Doctoral program">Doctoral program</MenuItem>
              <MenuItem value="Other Certifications">Other Certifications</MenuItem>
            </Select>
            {formik.touched.course && formik.errors.course && (
              <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.course}</p>
            )}
          </FormControl>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-custom-effect p-3 w-full max-w-md text-xl rounded-lg mt-8 text-white font-bold hover:scale-105 transition-transform"
      >
        Next
      </button>

      <style>{`
        .MuiInputBase-root.MuiOutlinedInput-root {
          border-radius: 8px;
        }
      `}</style>
    </form>
  );
};

export default AdmissionDetails;
