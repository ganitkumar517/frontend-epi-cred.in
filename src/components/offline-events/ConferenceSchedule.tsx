import React from 'react'

const ConferenceSchedule = () => {

  const eventDetails = [
    {
      time: '11:00 AM-01:00 PM',
      title: 'Event Registration',
      description: 'All the participants will have to complete the formalities of registration. With their registration each participant will get free swags.',
    },
    {
      time: '01:00 PM-03:00 PM',
      title: 'Opening Ceremony',
      description: 'The event will kick off with a grand opening ceremony including keynote speeches from industry leaders.',
    },
    {
      time: '03:00 PM-05:00 PM',
      title: 'Technical Sessions',
      description: 'Participants will engage in various technical sessions, gaining insights into cutting-edge technologies.',
    },
    {
      time: '05:00 PM-07:00 PM',
      title: 'Networking Event',
      description: 'An opportunity to connect with peers, experts, and leaders from the industry over light refreshments.',
    },
  ];

  return (
    <div className='flex flex-col justify-center items-center mt-16' >
        <h1 className='text-gradient font-bold text-[64px]'>Conference Schedule</h1>
        <p className='text-[18px] text-[#3A3A3A]'>There is no entry after 11:30 AM so, make sure to be on time.</p>
        <div className='flex flex-col justify-center items-center text-center pt-20'>
          <p className='text-[30px] text-[#DA00FF]'>Friday, 10 August 2024</p>
          </div>
          <div className='flex flex-col gap-5 pt-16 '>
      {eventDetails.map((event, index) => (
        <div key={index} className='bg-[#02347D] w-[750px] flex gap-5 text-white px-4 py-7 rounded-lg '>
          <p className='whitespace-nowrap font-semibold mt-4'>{event.time}</p>
          <div className='px-5'>
            <p className='font-bold'>{event.title}</p>
            <p className='text-[12px]'>{event.description}</p>
          </div>
        </div>
      ))}
    </div>
    <button
            className="shin bg-custom-effect p-2 w-[180px] rounded-full mt-16 mr-8 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
            
          >
            Register Now
          </button>
      
    </div>
  )
}

export default ConferenceSchedule
