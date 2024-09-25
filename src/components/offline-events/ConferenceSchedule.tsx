import React from 'react';

const ConferenceSchedule = () => {
  const eventDetails = [
    {
      time: '11:00 AM-01:00 PM',
      title: 'Event Registration',
      description:
        'All the participants will have to complete the formalities of registration. With their registration each participant will get free swags.',
    },
    {
      time: '01:00 PM-03:00 PM',
      title: 'Opening Ceremony',
      description:
        'The event will kick off with a grand opening ceremony including keynote speeches from industry leaders.',
    },
    {
      time: '03:00 PM-05:00 PM',
      title: 'Technical Sessions',
      description:
        'Participants will engage in various technical sessions, gaining insights into cutting-edge technologies.',
    },
    {
      time: '05:00 PM-07:00 PM',
      title: 'Networking Event',
      description:
        'An opportunity to connect with peers, experts, and leaders from the industry over light refreshments.',
    },
  ];

  return (
    <div className='flex flex-col justify-center items-center mt-16 px-4'>
      <h1 className='text-gradient font-bold text-4xl md:text-6xl py-3 text-center'>
        Conference Schedule
      </h1>
      <p className='text-md md:text-lg text-[#3A3A3A] text-center'>
        There is no entry after 11:30 AM so, make sure to be on time.
      </p>
      <div className='flex flex-col justify-center items-center text-center pt-8 md:pt-16'>
        <p className='text-xl md:text-3xl text-[#DA00FF]'>Friday, 10 August 2024</p>
      </div>
      <div className='flex flex-col gap-5 pt-8 md:pt-16 w-full max-w-5xl'>
        {eventDetails.map((event, index) => (
          <div
            key={index}
            className='bg-[#02347D] flex flex-col md:flex-row gap-5 text-white px-4 py-7 rounded-lg w-full'
          >
            <p className='font-semibold mt-2 md:mt-4 text-center md:text-left whitespace-nowrap'>
              {event.time}
            </p>
            <div className='px-0 md:px-5'>
              <p className='font-bold text-center md:text-left'>{event.title}</p>
              <p className='text-xs text-justify md:text-left'>{event.description}</p>
            </div>
          </div>
        ))}
      </div>
      <button className='shin bg-custom-effect p-2 w-[160px] md:w-[180px] rounded-full mt-10 md:mt-16 text-white font-bold hover:scale-105 transition-custom'>
        Register Now
      </button>
    </div>
  );
};

export default ConferenceSchedule;
