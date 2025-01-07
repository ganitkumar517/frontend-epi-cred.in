"use client";

import React from "react";
import { useGetJobsByIdQuery } from "@/store/api/homeApi"; // Import the API hook
import JobDetailBanner from "../../../components/career-page/JobDetailBanner";
import JobSummary from "../../../components/career-page/JobSummary";
import { useParams, useRouter } from "next/navigation";
import Nav from "@/components/common/Nav";
import Footer from "@/components/common/Footer";


const formatDescription = (htmlContent: string): JSX.Element => {
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlContent;

  const paragraphs = tempDiv.querySelectorAll('p');
  const formattedContent: JSX.Element[] = []; // Explicitly defining the type

  paragraphs.forEach((para) => {
    // Convert <h1> and <h2> headings to list items
    if (para.tagName === 'H1' || para.tagName === 'H2') {
      formattedContent.push(<li className="font-bold text-xl py-2">{para.textContent}</li>);
    } else if (para.tagName === 'P') {
      // Convert <p> tags to simple text
      formattedContent.push(<li className="text-base py-2">{para.textContent}</li>);
    }
  });

  return <ul className="list-decimal pl-8">{formattedContent}</ul>;
};


const JobDetail = () => {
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
        <div className="flex sm:flex-row flex-col justify-between lg:px-40 sm:px-12 px-6 pt-10">
          <div>
            <h1 className="sm:text-4xl text-2xl font-bold text-[#4479CE] pb-16">
              {job.jobTitle}
            </h1>
            <p className="text-black sm:text-3xl text-2xl  py-5">
            {formatDescription(job.description)}
            </p>

            <button
              className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10  w-[150px] lg:w-36 font-bold"
              onClick={() => router.push(`/career-page/apply-form?id=${Id}`)}
            >
              Apply Now
            </button>
          </div>
          <div>
            <div className="pt-12 sm:pt-0">
              <JobSummary job={job} />
            </div>
          </div>
        </div>
        <Footer />
      </Nav>
    </div>
  );
};

export default JobDetail;
