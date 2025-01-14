"use client";

import React from "react";
import { useGetJobsByIdQuery } from "@/store/api/homeApi"; // Import the API hook
import JobDetailBanner from "../../../components/career-page/JobDetailBanner";
import JobSummary from "../../../components/career-page/JobSummary";
import { useParams, useRouter } from "next/navigation";
import Nav from "@/components/common/Nav";
import Footer from "@/components/common/Footer";

interface JobDescriptionProps {
  job: {
    title: string;
    description: string;
  };
}

const JobDetail: React.FC<JobDescriptionProps> = () => {
  const router = useRouter();
  const { Id } = useParams();

  // Fetching job data using the query hook
  const { data, isLoading, isError } = useGetJobsByIdQuery({ JobId: Id });

  // Extract the job data from the nested response
  const job = data?.data;

  if (isLoading) {
    return <div>Loading job details...</div>;
  }

  if (isError || !job) {
    return <div>Job not found</div>;
  }

  return (
    <div>
      <Nav>
        <JobDetailBanner job={job} />
        <div className="flex sm:flex-row flex-col justify-between lg:px-12 sm:px-7 px-6 pt-10">
          <div className="sm:w-3/4 pr-5 sm:overflow-y-auto sm:h-[700px]">
            <h1 className="sm:text-4xl text-2xl font-bold text-[#4479CE] pb-8">
              {job.jobTitle}
            </h1>
            <div
              className="job-description text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: job.description }}
            />

            <style jsx global>{`
              .job-description h1 {
                font-weight: 600;
                font-size: 1.5rem;
                margin-bottom: 1rem;
              }

              .job-description p {
                font-weight: 400;
                font-size: 0.875rem;
                margin-bottom: 0.5rem;
              }

              .job-description ul {
                list-style-type: disc;
                margin-left: 1.25rem;
                margin-bottom: 1rem;
              }

              .job-description li {
                margin-bottom: 0.25rem;
              }
            `}</style>

          </div>
          <div>
            <div className="pt-12 sm:pt-0 sm:w-1/4">
              <div className=" sm:sticky top-20">
                <JobSummary job={job} />
              </div>
            </div>
          </div>
        </div>
        <div className='flex flex-col sm:justify-start sm:text-start sm:pl-10 justify-center text-center'>
            <button
              className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10 w-[150px] lg:w-36 font-bold"
              onClick={() => router.push(`/career/apply-form?id=${Id}`)}
            >
              Apply Now
            </button>

        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default JobDetail;

