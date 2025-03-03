import React, { useEffect, useState } from "react";
import { Chip } from "@mui/material";
import { useGetBlogByTopicMutation } from "@/store/api/blogApi";

const Expertise = ({ data }: any) => {
    const [getTopicById, { isLoading }] = useGetBlogByTopicMutation();
    const [topicMap, setTopicMap] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        const fetchTopics = async () => {
            if (data?.expertise?.length) {
                const newTopicMap: { [key: string]: string } = {};

                await Promise.all(
                    data.expertise.map(async (topicId: string) => {
                        try {
                            const response = await getTopicById({ topicId }).unwrap();
                            if (response?.data?.topic) {
                                newTopicMap[topicId] = response.data.topic;
                            } else {
                                newTopicMap[topicId] = "Unknown Topic";
                            }
                        } catch (error) {
                            newTopicMap[topicId] = "Unknown Topic";
                        }
                    })
                );

                setTopicMap(newTopicMap);
            }
        };

        fetchTopics();
    }, [data?.expertise, getTopicById]);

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
                {isLoading ? (
                    <p>Loading topics...</p>
                ) : (
                    <div className="lg:grid-cols-4 sm:grid-cols-3 grid-cols-1 grid gap-6">
                        {data?.expertise?.map((topicId: string, index: number) => {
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
