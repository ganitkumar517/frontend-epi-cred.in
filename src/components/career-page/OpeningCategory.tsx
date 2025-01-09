"use client";
import { useState } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useRouter } from "next/navigation";
import { useGetAllJobsQuery } from "@/store/api/homeApi";

interface Job {
  _id: string;
  jobTitle: string;
  experience: string;
  location: string;
  branch: string;
}

export default function JobList() {
  const router = useRouter();
  const { data, isLoading, isError } = useGetAllJobsQuery(null);

  // Assuming jobs are inside the 'data' array
  const jobs: Job[] = data?.data || [];

  // State for the selected branch
  const [selectedBranch, setSelectedBranch] = useState<string>("All");

  // Get unique branches from the job list
  const branches: string[] = [
    "All",
    ...Array.from(new Set(jobs.map((job: any) => job.branch))),
  ];

  // Filter jobs by selected branch
  const filteredJobs =
    selectedBranch === "All"
      ? jobs
      : jobs.filter((job: any) => job.branch === selectedBranch);

  return (
    <div className="p-6 flex flex-col items-center w-full">
      {/* Branch Filter */}
      <div className="mb-6 w-full sm:w-[700px] lg:w-[800px]">
        <label
          htmlFor="branch"
          className="block text-sm font-medium text-gray-700"
        >
          Filter by Branch
        </label>
        <select
          id="branch"
          className="mt-2 block w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          value={selectedBranch}
          onChange={(e) => setSelectedBranch(e.target.value)}
        >
          {branches.map((branch: string, index: number) => (
            <option key={index} value={branch}>
              {branch}
            </option>
          ))}
        </select>
      </div>

      {/* Job List */}
      {isLoading && <p>Loading jobs...</p>}
      {!isLoading && !isError && filteredJobs.length > 0
        ? filteredJobs.map((job: any) => (
            <div
              key={job._id}
              className="bg-white w-full sm:w-[700px] lg:w-[800px] font-sarabun p-6 mb-4 rounded-full shadow-md flex justify-between items-center"
            >
              {/* Job Details */}
              <div className="flex flex-row justify-between w-full items-center">
                <h3 className="sm:text-lg xs:text-sm text-[10px] font-semibold text-blue-600 w-1/3">
                  {job.jobTitle}
                </h3>
                <div className=" w-1/3 sm:text-sm xs:text-xs text-[8px] text-[#969696] text-center">
                  <p className=" ">Experience</p>
                  <p className=" ">{job.experience} months</p>
                </div>
                <div className=" w-1/3 sm:text-sm xs:text-xs text-[8px] text-[#969696] text-center">
                  <p className=" ">Location</p>
                  <p className=" ">{job.location}</p>
                </div>
              </div>

              {/* Action Button */}
              <div className="ml-6">
                <span
                  className="text-[#DA00FF] text-2xl cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => router.push(`/career-page/${job._id}`)}
                >
                  <ArrowForwardIcon />
                </span>
              </div>
            </div>
          ))
        : !isLoading && (
            <div className="text-center w-[800px]">
              <img
                src="/career-page/not-hiring.svg"
                alt="Currently not hiring"
                className="w-[400px] h-[450px] mx-auto"
              />
              <p className="text-[#2B2B2B] text-lg font-bold mt-">
                Currently not hiring
              </p>
              <p className="text-[#6B6B6B] text-sm font-bold mt-4">
                Check again after a few days.
              </p>
            </div>
          )}
    </div>
  );
}
