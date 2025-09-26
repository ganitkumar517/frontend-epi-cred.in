import React from 'react'
import Image from 'next/image'

const AvailEducation = ({ startReopenTimer }: any) => {
  return (
    <div
      className="rounded-[8px] border p-4 flex flex-col gap-8"
      style={{
        background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)',
        borderColor: 'var(--Primary-Blue, #02347D)'
      }}
    >
      <p className="text-center text-xl font-medium">
        Avail Education Loan For <span className="font-semibold">All Your Needs</span>?
      </p>

      <div className='w-full flex justify-center items-center'>
        <Image src="/calculator/avail.png" alt="Avail Education Loan" width={248} height={200} />
      </div>

      <button
        onClick={() => {
          localStorage.setItem("leadFormStatus", "pending"); // 👈 mark as pending
          window.location.href = "/education-loan#:~:text=Book%20a%20free%20counseling%20session";
          startReopenTimer(); // ⏳ reopen in 2 mins if not submitted
        }}
        type="button"
        className="w-full rounded-[8px] bg-[#02347D] text-white text-base py-4 font-semibold flex items-center justify-center gap-3"
      >
        Apply Now <span aria-hidden>→</span>
      </button>
    </div>
  )
}

export default AvailEducation
