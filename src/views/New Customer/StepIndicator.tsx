type Step = 'AADHAAR' | 'PAN'

export default function StepIndicator({ step }: { step: Step }) {
  const isAadhaarDone = step === 'PAN'

  return (
    <div className="flex justify-center mb-10">
      <div className="flex items-center">

        {/* Aadhaar */}
        <div className="flex flex-col items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center
              ${isAadhaarDone ? 'bg-emerald-500' : step === 'AADHAAR'
                ? 'bg-blue-600'
                : 'bg-gray-200'}
            `}
          >
            {isAadhaarDone ? (
              <span className="text-white font-bold">✓</span>
            ) : (
              <span className={`font-semibold ${step === 'AADHAAR' ? 'text-white' : 'text-gray-500'}`}>
              </span>
            )}
          </div>

          <span
            className={`mt-2 text-sm
              ${step === 'AADHAAR' || isAadhaarDone
                ? 'text-blue-600 font-semibold'
                : 'text-gray-500'}
            `}
          >
            Aadhaar Number
          </span>
        </div>

        {/* Line */}
        <div className="w-20 h-0.5 bg-gray-300"></div>

        {/* PAN */}
        <div className="flex flex-col items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center
              ${step === 'PAN' ? 'bg-blue-600' : 'bg-gray-200'}
            `}
          >
            <span className={`font-semibold ${step === 'PAN' ? 'text-white' : 'text-gray-500'}`}>
            </span>
          </div>

          <span
            className={`mt-2 text-sm
              ${step === 'PAN'
                ? 'text-blue-600 font-semibold'
                : 'text-gray-500'}
            `}
          >
            PAN Card Number
          </span>
        </div>

      </div>
    </div>
  )
}
