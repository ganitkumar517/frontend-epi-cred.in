export const formatDate = (dateString: string) => {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    throw new Error("Invalid date string");
  }

  const day = date.getDate().toString().padStart(2, "0");
  const monthName = date.toLocaleString("en-US", { month: "long" });
  const year = date.getFullYear();

  return `${day} ${monthName} ${year}`;
};
