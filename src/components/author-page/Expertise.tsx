'use client'

import React from "react";
import { Chip } from "@mui/material";

interface ExpertiseItem {
  _id: string;
  topic: string;
  // other fields can be present, but we only care about _id and topic
}

interface AuthorData {
  expertise?: ExpertiseItem[];
}

interface ExpertiseProps {
  data?: AuthorData[];
}

const Expertise = ({ data }: any) => {
  // Access the first element of the data array
  const authorData = data?.[0];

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
        {!authorData?.expertise?.length ? (
          <p>No expertise topics available.</p>
        ) : (
          <div className="lg:grid-cols-4 sm:grid-cols-3 grid-cols-1 grid gap-6">
            {authorData.expertise.map((item: ExpertiseItem, index: number) => {
              const topicName = item.topic || "Unknown Topic";
              const { text, background } = colors[index % colors.length];

              return (
                <Chip
                  key={item._id}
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