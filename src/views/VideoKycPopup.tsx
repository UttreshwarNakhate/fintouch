import { useEffect, useState } from 'react'

type Props = {
  onClose: () => void
}

const VideoKycPopup = ({ onClose }: Props) => {
    const [seconds, setSeconds] = useState(10)

    // Countdown timer
    useEffect(() => {
      if (seconds === 0) {
        onClose()
        return
      }

      const timer = setTimeout(() => {
        setSeconds(prev => prev - 1)
      }, 1000)

      return () => clearTimeout(timer)
    }, [seconds, onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

      {/* Modal container */}
      <div className="relative w-[80%] h-[80%] flex flex-col justify-between rounded-xl bg-[#0A1119] shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="py-6 px-4 flex justify-between items-center bg-[#141D2B] text-white border-b border-white/10">
          <div>
            <p className="text-blue-500 text-3xl font-normal font-['Georgia']">
              Customer Onboarding
            </p>
            <p className="opacity-50 text-white text-sm font-normal font-Roboto">
              Welcome to Video KYC
            </p>
          </div>

          <div className="text-xs text-gray-300">
            ⏱ 00:{seconds.toString().padStart(2, '0')}
          </div>
        </div>

        {/* CENTER */}
        <div className="flex flex-col items-center justify-center flex-1 text-white">
          
          {seconds > 5 ? (
            <>
              <div className="w-14 h-14 rounded-full bg-teal-500 flex items-center justify-center mb-4">
                <img src="/img/figma/Icon_phone.png" alt="phone" />
              </div>

              <p className="text-sm font-medium">
                Connecting to agent...
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Please wait a moment
              </p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 rounded-full bg-teal-500 flex items-center justify-center mb-4">
                <img src="/img/figma/Icon_circle-check.png" alt="success" />
              </div>

              <p className="text-lg font-medium mb-1">
                Your V-KYC process is now complete
              </p>

              <p className="text-xs text-gray-400 text-center max-w-md mb-4">
                This call has been recorded for verification purposes and quality assurance.
              </p>

              <div className="bg-white/10 rounded-lg px-4 py-3 text-sm text-gray-300 flex flex-col gap-6">
                <div className="flex gap-10 justify-between">
                  <span className="opacity-60">Reference Number</span>
                  <span className="text-white font-medium">VKYC-95962</span>
                </div>
                <div className="flex gap-10 justify-between">
                  <span className="opacity-60">Estimated Disbursement</span>
                  <span className="text-teal-400 font-medium">Within 24 hours</span>
                </div>
              </div>

              <p className="text-xs text-gray-500 mt-4">
                You can end this call
              </p>
            </>
          )}

        </div>

        {/* FOOTER */}
        <div className="p-4 flex justify-center gap-4 bg-[#141D2B]">
          <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
            <img src="/img/figma/Icon_mic.png" alt="mic" />
          </div>
          <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
            <img src="/img/figma/Icon_video.png" alt="video" />
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center"
          >
            <img src="/img/figma/Icon_phone-off.png" alt="phone-off" />
          </button>
        </div>

      </div>
    </div>
  )
}

export default VideoKycPopup
