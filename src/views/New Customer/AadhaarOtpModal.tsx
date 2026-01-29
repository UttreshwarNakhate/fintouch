import { useRef, useState, useEffect } from 'react'
import { Modal } from './Modal'

export default function AadhaarOtpModal({ onClose, onSuccess }: any) {
  const [otp, setOtp] = useState(Array(6).fill(''))
  const [timeLeft, setTimeLeft] = useState(30)
  const refs = useRef<HTMLInputElement[]>([])

  useEffect(() => {
    if (!timeLeft) return
    const t = setInterval(() => setTimeLeft(t => t - 1), 1000)
    return () => clearInterval(t)
  }, [timeLeft])

  const handleChange = (v, i) => {
    if (!/^\d?$/.test(v)) return
    const copy = [...otp]
    copy[i] = v
    setOtp(copy)
    if (v) refs.current[i + 1]?.focus()
  }

  return (
    <Modal title="Aadhaar OTP Verification" onClose={onClose} className="w-auto bg-white rounded-[30px] px-8 pt-8">
      <div className='bg-[#F1F8FD] p-6 rounded-3xl'>
        <p className="text-[#2E63AE] text-xs font-normal font-Roboto text-center mt-2 mb-8">
          The OTP sent to your linked <span className='font-bold'>Phone</span> 1** **02
        </p>

        <div className="flex justify-center gap-5 mb-6">
          {otp.map((v, i) => (
            <input
              key={i}
              ref={el => refs.current[i] = el}
             
              maxLength={1}
              value={v}
              onChange={e => handleChange(e.target.value, i)}
              className="w-14 h-10 border border-[#D9D9D9] rounded-lg text-center"
            />
          ))}
        </div>

        <div className="flex justify-between text-sm mb-7">
          <button className="text-[#006AFF] font-bold">Resend OTP ?</button>
          <span className='text-zinc-800 text-sm font-normal font-Roboto leading-5'>Time Remaining: 00:{String(timeLeft).padStart(2, '0')}</span>
        </div>

        <button
          disabled={otp.join('').length !== 6}
          onClick={onSuccess}
          className="w-full py-3 bg-[#524EAC] text-white font-semibold rounded-lg"
        >
          Continue
        </button>
      </div>

    <div className='text-zinc-800 text-xs text-center font-normal font-Roboto leading-5 my-3'>
      Having trouble? Contact our support at{' '}
      <a href="#" className="text-blue-600 underline">
        support@fintab.com
      </a>
    </div>
      
    </Modal>
  )
}
