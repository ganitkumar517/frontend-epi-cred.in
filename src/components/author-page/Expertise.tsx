'use client'

import React, { useEffect, useState } from "react";
import { Chip } from "@mui/material";
import { useGetBlogByTopicMutation } from "@/store/api/blogApi";

interface AuthorData {
  expertise?: string[];
}

interface ExpertiseProps {
  data?: AuthorData[];
}

const Expertise = ({ data }: ExpertiseProps) => {
  const [getTopicById, { isLoading, error }] = useGetBlogByTopicMutation();
  const [topicMap, setTopicMap] = useState<{ [key: string]: string }>({});

  // Access the first element of the data array
  const authorData = data?.[0];

  useEffect(() => {
    console.log('Expertise data:', data); // Debug: Log incoming data
    console.log('Expertise authorData:', authorData); // Debug: Log processed authorData

    const fetchTopics = async () => {
      if (!authorData?.expertise?.length) {
        console.log('No expertise data available'); // Debug: Log if expertise is empty
        return;
      }

      const newTopicMap: { [key: string]: string } = {};

      try {
        await Promise.all(
          authorData.expertise.map(async (topicId: string) => {
            try {
              console.log(`Fetching topic for ID: ${topicId}`); // Debug: Log topic ID
              const response = await getTopicById({ topicId }).unwrap();
              console.log(`Topic response for ${topicId}:`, response); // Debug: Log response
              newTopicMap[topicId] = response?.data?.topic || "Unknown Topic";
            } catch (err) {
              console.error(`Error fetching topic ${topicId}:`, err); // Debug: Log error
              newTopicMap[topicId] = "Unknown Topic";
            }
          })
        );
        setTopicMap(newTopicMap);
        console.log('Updated topicMap:', newTopicMap); // Debug: Log final topicMap
      } catch (err) {
        console.error('Error in fetchTopics:', err); // Debug: Log any Promise.all errors
      }
    };

    fetchTopics();
  }, [authorData?.expertise, getTopicById]);

  const colors = [
    { text: "#91450f", background: "#F0D8C4" },
    { text: "#2E7D32", background: "#C8E6C9" },
    { text: "#0D47A1", background: "#BBDEFB" },
    { text: "#6A1B9A", background: "#E1BEE7" },
    { text: "#FBC02D", background: "#FFF9C4" },
    { text: "#0288D1", background: "#B3E5FC" },
    { text: "#E65100", background: "#FFCCBC" },
    { text: "#33691E", background: "#DCEDC8" },
  ];

  return (
    <div className="lg:px-14 sm:px-10 px-5">
      <h1 className="font-bold text-2xl py-5">Expertise</h1>
      <div className="bg-[#F5F6F7] p-8 rounded-3xl">
        {error ? (
          <p>Error loading topics: {JSON.stringify(error)}</p>
        ) : isLoading ? (
          <p>Loading topics...</p>
        ) : !authorData?.expertise?.length ? (
          <p>No expertise topics available.</p>
        ) : (
          <div className="lg:grid-cols-4 sm:grid-cols-3 grid-cols-1 grid gap-6">
            {authorData.expertise.map((topicId: string, index: number) => {
              const topicName = topicMap[topicId] || "Loading...";
              const { text, background } = colors[index % colors.length];

              return (
                <Chip
                  key={topicId}
                  label={
                    <div className="flex items-center justify-between text-center">
                      <span className="w-[220px] overflow-hidden text-ellipsis whitespace-nowrap">
                        {topicName}
                      </span>
                    </div>
                  }
                  style={{
                    color: text,
                    backgroundColor: background,
                    fontWeight: 600,
                  }}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Expertise;