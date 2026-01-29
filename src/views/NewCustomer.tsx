import React, { useRef, useState } from 'react'
import toast from '@/components/ui/toast'
import Notification from '@/components/template/Notification'
import { useNavigate } from 'react-router-dom'

type StepType = 'AADHAAR' | 'PAN'

export default function NewCustomer() {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState<StepType>('AADHAAR')
  const [aadhaar, setAadhaar] = useState('')
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''))
  const [showOtp, setShowOtp] = useState(false)
  const [pan, setPan] = useState('')
  const [timeLeft, setTimeLeft] = useState(30)
  const [customerData, setCustomerData] = useState<any>(null)
  const otpRefs = useRef<(HTMLInputElement | null)[]>([])

  // Timer for OTP
  React.useEffect(() => {
    let timer: NodeJS.Timeout
    if (showOtp && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [showOtp, timeLeft])

  const showSuccess = (msg: string) => {
    toast.push(<Notification type="success">{msg}</Notification>, {
      placement: 'bottom-center',
    })
  }

  const handleOtpChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return
    const updated = [...otp]
    updated[index] = value
    setOtp(updated)
    if (value && index < 5) otpRefs.current[index + 1]?.focus()
  }

  const resendOtp = () => {
    setOtp(Array(6).fill(''))
    setTimeLeft(30)
    otpRefs.current[0]?.focus()
  }

  const verifyOtp = () => {
    if (otp.join('').length !== 6) return
    showSuccess('Aadhaar verified successfully')
    setStep('PAN')
    // Mock customer data
    setCustomerData({
      name: 'Ramesh Gopal Thorat',
      dob: '15/08/1998',
      gender: 'Male'
    })
  }

  const verifyPan = () => {
    if (!pan) return
    showSuccess('PAN verified successfully')
    setIsOpen(false)
    resetForm()
  }

  const resetForm = () => {
    setStep('AADHAAR')
    setAadhaar('')
    setOtp(Array(6).fill(''))
    setShowOtp(false)
    setPan('')
    setTimeLeft(30)
    setCustomerData(null)
  }

  const formatAadhaar = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length <= 4) return cleaned
    if (cleaned.length <= 8) return `${cleaned.slice(0, 4)} ${cleaned.slice(4)}`
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 8)} ${cleaned.slice(8, 12)}`
  }

  const handleAadhaarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatAadhaar(e.target.value)
    setAadhaar(formatted)
  }
  const navigate = useNavigate();
  const handleConfirmation = () => {
    showSuccess('PAN details confirmed successfully');
    resetForm();
    navigate('/create-customer-full');
  };

  return (
    <div className="flex justify-center items-center h-screen  bg-gray-100">
      <div>
        <button
          onClick={() => setIsOpen(true)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg"
        >
          New Customer
        </button>
      </div>
      
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="w-[480px] bg-white rounded-[30px] p-8">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-sky-800 text-2xl font-Poppins font-normal">
                Create New Customer
              </h2>
              <button
                className="text-black-900 bg-[#dce9fc] w-8 h-8 rounded-2xl hover:text-gray-700"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* Steps with icons and titles at bottom */}
            <div className="flex justify-center mb-10">
              <div className="flex items-center">
                {/* Aadhaar Step */}
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'AADHAAR' ? 'bg-blue-600' : 'bg-gray-200'}`}>
                    <span className={`font-semibold ${step === 'AADHAAR' ? 'text-white' : 'text-gray-500'}`}></span>
                  </div>
                  <span className={`mt-2 text-sm ${step === 'AADHAAR' ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>Aadhaar Number</span>
                </div>
                
                {/* Connecting line */}
                <div className="w-20 h-0.5 mx-4 bg-gray-300"></div>
                
                {/* PAN Step */}
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'PAN' ? 'bg-blue-600' : 'bg-gray-200'}`}>
                    <span className={`font-semibold ${step === 'PAN' ? 'text-white' : 'text-gray-500'}`}></span>
                  </div>
                  <span className={`mt-2 text-sm ${step === 'PAN' ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>PAN Card Number</span>
                </div>
              </div>
            </div>

            {/* Aadhaar Step */}
            {step === 'AADHAAR' && (
              <div className="space-y-3 font-roboto">
                <div className="bg-sky-50 p-2  rounded-xl">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="block text-sm text-gray-600 mb-2">
                        Aadhaar Number
                      </label>
                      <input
                        value={aadhaar}
                        maxLength={14}
                        onChange={handleAadhaarChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        placeholder="Enter here"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        onClick={() => setShowOtp(true)}
                        disabled={aadhaar.replace(/\s/g, '').length !== 12}
                        className={`w-full py-3 border rounded-lg ${aadhaar.replace(/\s/g, '').length === 12 ? 'border-indigo-600 text-indigo-600' : ' text-[#5955B3] border-indigo-600 cursor-not-allowed'}`}
                      >
                        Verify with OTP
                      </button>
                    </div>
                  </div>
                </div>
                {showOtp && (
                  <div className="bg-white border border-gray-200 rounded-xl p-6 ">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className= "text-sky-800 text-2xl font-Poppins font-normal">Aadhaar OTP Verification</h3>
                        <p className="text-sm text-[#2E63AE] mt-4">
                          The OTP sent to your linked Phone 1** **02
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 justify-center mb-4">
                      {otp.map((v, i) => (
                        <input
                          key={i}
                          ref={(el) => (otpRefs.current[i] = el)}
                          maxLength={1}
                          value={v}
                          onChange={(e) => handleOtpChange(e.target.value, i)}
                          className="w-10 h-10 text-center text-lg border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                      ))}
                    </div>

                    <div className="flex justify-between items-center mb-6">
                      <button
                        onClick={resendOtp}
                        className="text-blue-600 text-sm hover:text-blue-700"
                      >
                        Resend OTP ?
                      </button>
                      <div className="text-sm text-[#333333]">
                        Time Remaining: <span className="font-mono">00:{timeLeft.toString().padStart(2, '0')}</span>
                      </div>
                    </div>

                    <button
                      onClick={verifyOtp}
                      disabled={otp.join('').length !== 6}
                      className={`w-full py-3 rounded-lg ${otp.join('').length === 6 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-100 text-black cursor-not-allowed'}`}
                    >
                      Continue
                    </button>

                    <p className="text-sm text-gray-500 text-center mt-4">
                      Having trouble? Contact our support at support@finlab.com
                    </p>
                  </div>
                )}
              </div>
            )}
            
            {/* PAN Step */}
            {step === 'PAN' && (
              <div className="space-y-6 font-roboto">
                <div className="bg-sky-50 p-2 ml-10 mr-10 rounded-xl">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2">
                      <label className="block text-sm text-gray-600 mb-2">
                        Pan card number
                      </label>
                      <input
                        value={pan}
                        onChange={(e) => setPan(e.target.value.toUpperCase())}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        placeholder="Enter PAN Card Number"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        onClick={verifyPan}
                        disabled={pan.length < 10}
                        className={`w-full py-3 border rounded-lg ${pan.length >= 10 ? 'border-indigo-500 text-[#00C49D] hover:bg-indigo-50' : 'border-gray-300 text-[#00C49D] cursor-not-allowed'}`}
                      >
                        Verify Details
                      </button>
                    </div>
                  </div>
                </div>

                {customerData && (
                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <div className="mb-4">
                      <h3 className="text-green-600 font-medium mb-2">Verified Details</h3>
                      <p className="text-sm text-gray-600 mb-4">Details as per Pan card</p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                          <p className="text-sm text-gray-500">Full name:</p>
                          <p className="font-medium">{customerData.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Date of Birth:</p>
                          <p className="font-medium">{customerData.dob}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Gender:</p>
                          <p className="font-medium">{customerData.gender}</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <h4 className="font-medium text-gray-800">Confirm Pan card details</h4>
                        <button onClick={handleConfirmation} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                          Confirm
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}