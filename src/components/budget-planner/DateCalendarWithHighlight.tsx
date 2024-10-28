import React, { useEffect, useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import dayjs from 'dayjs';

function getRandomNumber(min: number, max: number) {
  return Math.round(Math.random() * (max - min) + min);
}

const DateCalendarWithHighlight = () => {
  const [highlightedDays, setHighlightedDays] = useState<number[]>([1, 2, 15]);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    fetchHighlightedDays(currentMonth);
  }, [currentMonth]);

  const fetchHighlightedDays = (date: Date) => {
    const daysInMonth = dayjs(date).daysInMonth();
    const randomHighlightedDays = [1, 2, 3].map(() =>
      getRandomNumber(1, daysInMonth)
    );
    setHighlightedDays(randomHighlightedDays);
  };

  const handleMonthChange = (date: Date) => {
    setCurrentMonth(date);
    setHighlightedDays([]); // Reset highlighted days while loading
    fetchHighlightedDays(date);
  };

  const isHighlighted = (date: Date) => {
    return highlightedDays.includes(date.getDate());
  };

  return (
    <div className="calendar-container mt-7">
        <h1 className='text-[#02347D] text-2xl py-5 font-bold'>Calendar</h1>
      <Calendar
        onChange={handleMonthChange}
        value={currentMonth}
        tileContent={({ date, view }) =>
          view === 'month' && isHighlighted(date) ? (
            <span role="img" aria-label="highlight" style={{ color: 'red' }} className='text-xl mb-3'>
              •
            </span>
          ) : null
        }
      />
      <style jsx>{`
        .calendar-container {
          width: 100%;
          max-width: 500px;
          margin: auto;
           border: none;
        }
          .react-calendar {
         
          box-shadow: none;
        }
      `}</style>
    </div>
  );
};

export default DateCalendarWithHighlight;
