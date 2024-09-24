'use client'

import React, { useState } from 'react';
import SharePage from './SharePage';

const Invite = () => {
  const [dialogueState, setDialogueState] = useState<boolean>(false);

  const shareClickHandler = () => {
    setDialogueState(true);
  };

  return (
    <>
      {dialogueState ? (
        <SharePage open={dialogueState} onClose={setDialogueState} />
      ) : (
        <div className="flex flex-col justify-center items-center text-center space-y-4 px-4 lg:px-20">
          <h1 className="text-3xl font-bold">
            Invite Your <span className="text-gradient">Friends</span>
          </h1>
          <p className="text-xl text-justify">
            We work with you to identify areas for improvement, develop effective communication
            strategies, and provide ongoing support and guidance.
          </p>
          <div className="py-12">
            <button
              className="shin bg-custom-effect p-3 w-[200px] rounded-full text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
              onClick={shareClickHandler}
            >
              Share about the event
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Invite;
