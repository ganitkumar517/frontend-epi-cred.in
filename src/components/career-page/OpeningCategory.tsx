"use client";
import { useState } from "react";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useRouter } from "next/navigation";


const categories = [
  { name: "HT & Admin", id: "admin" },
  { name: "Engineering (20)", id: "engineering" },
  { name: "Support", id: "support" },
  { name: "Design", id: "design" },
  { name: "Digital Marketing", id: "marketing" },
];

const cardsData: Record<string, { title: string; experience: string; deadline: string; id:string }[]> = {
  engineering: [
    { id: "wordpress-developer", title: "WordPress Developer", experience: "2 Years", deadline: "08-12-2024" },
    { id: "JavaScript-developer", title: "JavaScript Developer", experience: "1 Year", deadline: "08-12-2024" },
    { id: "software-engineer", title: "Software Engineer", experience: "3 Years", deadline: "08-12-2024" }
  ],
  support: [
    {id:'technical', title: "Technical Support", experience: "1 Year", deadline: "10-12-2024" },
  ],
  design: [
    {id:'designer', title: "UI/UX Designer", experience: "2 Years", deadline: "12-12-2024" },
  ],
  marketing: [
    { id:'seo',title: "SEO Specialist", experience: "3 Years", deadline: "15-12-2024" },
  ],
};

export default function OpeningCategory() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>("engineering");

  const jobs = cardsData[selectedCategory] || [];

  return (
    <div className="flex jsutify-center items-center gap-8">
      {/* Sidebar */}
      <div className="p-4">
        <ul>
          {categories.map((category) => (
            <li
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-2 cursor-pointer ${
                selectedCategory === category.id
                  ? "text-[#DA00FF] font-bold"
                  : "text-[#02347D] hover:text-[#DA00FF] font-bold"
              }`}
            >
              {category.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Cards Section */}
      <div className="p-6 flex flex-col items-center w-full">
        {jobs.length > 0 ? (
          jobs.map((card, index) => (
            <div
              key={index}
              className="bg-white w-[800px] font-sarabun p-4 px-8 mb-4 rounded-full shadow-md flex justify-between items-center"
            >
              <h3 className="text-base w-[230px] text-left font-semibold text-blue-600">{card.title}</h3>
              <div className="text-left">
                <p className="text-[#969696] text-base">Experience</p>
                <p className="text-[#3A3A3A] text-base">{card.experience}</p>
              </div>
              <div className="text-left">
                <p className="text-[#969696] text-base">Deadline</p>
                <p className="text-[#3A3A3A] text-base">{card.deadline}</p>
              </div>
              <div>
                <span
                  className="text-[#DA00FF] text-xl cursor-pointer"
                  onClick={() => router.push(`/career-page/${card.id}`)}
                >
                  <ArrowForwardIcon />
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center  w-[800px]">
            <img
              src="/career-page/not-hiring.svg" 
              alt="Currently not hiring"
              className="w-[400px] h-[450px] mx-auto"
            />
            <p className="text-[#2B2B2B] text-lg font-bold mt-">Currently not hiring</p>
            <p className="text-[#6B6B6B] text-sm font-bold mt-4">Check Again after few days </p>
          </div>
        )}
      </div>
    </div>
  );
}
