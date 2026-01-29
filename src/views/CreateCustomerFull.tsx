import { useDocumentUpload } from '@/utils/hooks/useDocumentUpload';
import React, { useState } from 'react';
import VideoKycPopup from './VideoKycPopup';
import { useNavigate } from 'react-router-dom'

type StepType ='PersonalInfo'| 'EmploymentDetails'| 'NomineeDetails'| 'ValueAddedServices'| 'Preview'| 'KYC'| 'ApplicationStatus';
type EmploymentType = 'Salaried' | 'Self-Employed'

const CreateCustomerFull: React.FC = () => {
  const [maritalStatus, setMaritalStatus] = useState<string>('');
  const [motherName, setMothername] = useState<string>('');
  const [fatherName, setFathername] = useState<string>('');
  const [qualification, setQualification] = useState<string>('');
  const [occupation, setOccupation] = useState<string>('');
  const [branch, setBranch] = useState<string>('');
  const [orgName, setOrgname] = useState<string>('');
  const [orgType, setOrgtype] = useState<string>('');
  const [medCouncil, setMedcouncil] = useState<string>('');
  const [regYear, setRegyear] = useState<string>('');
  const [gstin, setGstin] = useState<string>('');
  const [industry, setIndustry] = useState<string>('');
  const [step, setStep] = useState<StepType>('PersonalInfo')
  const [showNomineeModal, setShowNomineeModal] = useState(false)
  const [editIndex, setEditIndex] = useState<number | null>(null)
  const [openMenuIndex, setOpenMenuIndex] = useState<number | null>(null)
  const [isSameAddress, setIsSameAddress] = useState<boolean | null>(true)
  const [showCompletedPopup, setShowCompletedPopup] = useState(false)
  const [vkycPopup, setVkycPopup] = useState(false)
  const [warningPopup, setWarningPopup] = useState(false)
  const [startVideoKyc, setStartVideoKyc] = useState<boolean | null>(false)
  type Nominee = {
    name: string
    gender: string
    type: string
    percent: string
    contact: string
    relationship: string
    docName: string
    docNumber: string
    }

    const [nominees, setNominees] = useState<Nominee[]>([])
    const [nomineeForm, setNomineeForm] = useState<Nominee>({
    name: '',
    gender: '',
    type: '',
    percent: '',
    contact: '',
    relationship: '',
    docName: '',
    docNumber: '',
    })
    const [commAddress, setCommAddress] = useState({
        addressLine: '',
        pinCode: '',
        town: '',
        city: '',
        state: '',
        country: '',
        })
    const [documentCategory, setDocumentCategory] = useState('')
    const [documentNumber, setDocumentNumber] = useState('')
    const stepsOrder: StepType[] = [
        'PersonalInfo',
        'EmploymentDetails',
        'NomineeDetails',
        'ValueAddedServices',
        'Preview',
        'KYC',
        'ApplicationStatus',
    ]
    const goNext = () => {
    const currentIndex = stepsOrder.indexOf(step)
    if (currentIndex < stepsOrder.length - 1) {
        setStep(stepsOrder[currentIndex + 1])
    }
    }

    const goBack = () => {
    const currentIndex = stepsOrder.indexOf(step)
    if (currentIndex > 0) {
        setStep(stepsOrder[currentIndex - 1])
    }
    }
    const isCompleted = (s: StepType) =>
        stepsOrder.indexOf(s) < stepsOrder.indexOf(step)

    const [activeTab, setActiveTab] = useState<EmploymentType>('Salaried')
    const TabButton = ({
        label,
        value
    }: {
        label: string
        value: EmploymentType
    }) => (
        <button
        onClick={() => setActiveTab(value)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition
            ${
            activeTab === value
                ? 'bg-blue-500 text-white font-Roboto'
                : 'bg-blue-100 text-zinc-800 font-Roboto outline outline-1 outline-offset-[-1px] outline-blue-200 hover:bg-blue-100 '
            }`}
        >
        {label}
        </button>
    )
    
    const [services, setServices] = useState({
    eStatement: true,
    debitCard: true,
    chequeBook: true,
    smsService: true,
    mobileBanking: true,
    netBanking: true,

    whatsappBanking: true,
    whatsappExpanded: true,
    
     whatsappOptions: {
        transactionAlerts: true,
        paymentReminders: true,
        accountUpdates: true,
        promotionalOffers: false,
        securityAlerts: true,
    },
    })
    const selectedCount = Object.values(services.whatsappOptions).filter(Boolean).length

    const whatsappServices = [
    {
        key: 'transactionAlerts',
        title: 'Transaction Alerts',
        description: 'Get notified for all debit and credit transactions.',
        icon: '/img/figma/Icon phone.png',
    },
    {
        key: 'paymentReminders',
        title: 'Payment Reminders',
        description: 'Receive reminders for upcoming payments.',
        icon: '/img/figma/Icon phone.png',
    },
    {
        key: 'accountUpdates',
        title: 'Account Updates',
        description: 'Get important account related updates.',
        icon: '/img/figma/Icon phone.png',
    },
    {
        key: 'promotionalOffers',
        title: 'Promotional Offers',
        description: 'Receive promotional and marketing messages.',
        icon: '/img/figma/Icon phone.png',
    },
    {
        key: 'securityAlerts',
        title: 'Security Alerts',
        description: 'Get alerts related to account security.',
        icon: '/img/figma/Icon phone.png',
    },
    ]
    const Toggle = ({
    checked,
    onChange,
    }: {
    checked: boolean
    onChange: () => void
    }) => (
    <button
        onClick={onChange}
        className={`w-10 h-5 flex items-center rounded-full px-1 transition ${
        checked ? 'bg-[#00C49D] justify-end' : 'bg-gray-300 justify-start'
        }`}
    >
        <div className="w-4 h-4 bg-white rounded-full shadow" />
    </button>
    )
    const ServiceRow = ({
        icon,
        title,
        description,
        checked,
        onToggle,
        children,
        rightContent,
    }: any) => (
        <div className="border-b last:border-b-0 py-4">
            <div className="flex items-center justify-between">
                <div className="flex gap-3">
                    <img src={icon} className="w-6 h-6" />
                    <div>
                        <p className="font-bold text-sm text-[#333333]">{title}</p>
                        <p className="text-xs text-gray-500">{description}</p>
                    </div>
                </div>

                {rightContent ? (
                    rightContent
                ) : (
                    <div className="flex items-center gap-2 text-xs">
                        <span>No</span>
                        <Toggle checked={checked} onChange={onToggle} />
                        <span>Yes</span>
                    </div>
                )}
            </div>

            {children && <div className="mt-3 ml-9">{children}</div>}
        </div>
    )
    const [kycMethod, setKycMethod] = useState<'OFFLINE' | 'VIDEO'>('OFFLINE')
    const [showOtp, setShowOtp] = useState(false)
    const [otp, setOtp] = useState<string[]>(['', '', '', '', '', ''])
    const otpRefs = React.useRef<(HTMLInputElement | null)[]>([])
    const [timeLeft, setTimeLeft] = useState(30)
    const [verifiedFields, setVerifiedFields] = useState<{
    orgEmail?: boolean
    regNumber?: boolean
    }>({})
    const [currentVerifyField, setCurrentVerifyField] =
    useState<'orgEmail' | 'regNumber' | null>(null)

    const openOtpPopup = (field: 'orgEmail' | 'regNumber') => {
    setCurrentVerifyField(field)
    setShowOtp(true)
    setOtp(['', '', '', '', '', ''])
    setTimeLeft(30)
    }

    const closeOtpPopup = () => {
    setShowOtp(false)
    }

    const handleOtpChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    if (value && index < 5) {
        otpRefs.current[index + 1]?.focus()
    }
    }

    const resendOtp = () => {
    setTimeLeft(30)
    }

    const verifyOtp = () => {
    if (currentVerifyField) {
        setVerifiedFields((prev) => ({
        ...prev,
        [currentVerifyField]: true,
        }))
    }

    setShowOtp(false)
    setCurrentVerifyField(null)
    }

    React.useEffect(() => {
    if (!showOtp || timeLeft === 0) return

    const timer = setInterval(() => {
        setTimeLeft((t) => t - 1)
    }, 1000)

    return () => clearInterval(timer)
    }, [showOtp, timeLeft])

    const navigate = useNavigate()

    const [offlineDocs, setOfflineDocs] = useState({
    aadhaarFront: null as File | null,
    aadhaarBack: null as File | null,
    panFront: null as File | null,
    })

    const { docs: uploadedDocs, upload, remove, preview } = useDocumentUpload()
    const isOfflineKycComplete =
    !!uploadedDocs.aadhaarFront &&
    !!uploadedDocs.aadhaarBack &&
    !!uploadedDocs.panFront

    const handleFileUpload = (
    key: 'aadhaarFront' | 'aadhaarBack' | 'panFront' | 'document',
    file: File
    ) => {
    setOfflineDocs((prev) => ({
        ...prev,
        [key]: file,
    }))
    }
    const now = new Date()
    const formattedDateTime = now.toLocaleDateString('en-GB') + ' ' +
    now.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
    })

    type Props = {
        label?: string
        docKey: 'aadhaarFront' | 'aadhaarBack' | 'panFront' | 'document'
        file: File | null
        onUpload: (file: File) => void
        onPreview: () => void
        onDelete: () => void
    }

    const OfflineDocUpload = ({
        label,
        file,
        onUpload,
        onPreview,
        onDelete,
        }: Props) => {
        return (
            <div>
            {/* Title */}
            { label && <div className="flex gap-2">
                <p className="text-zinc-800 text-xs font-normal font-Roboto">
                {label}<span className="text-red-500">*</span>
                </p>
                <p className="text-[10px] text-gray-500">
                (PDF, JPG, PNG max 2MB)
                </p>
            </div>}

            {/* BEFORE UPLOAD (Image 2) */}
            {!file && (
                <div className="flex gap-2 my-2">
                <label className="flex items-center gap-2 px-3 py-2 border rounded-lg cursor-pointer text-sm text-blue-600">
                    <img src="/img/figma/Icon_Download.png" className="w-5 h-5" />
                    Tap to upload
                    <input
                    type="file"
                    hidden
                    accept=".pdf,.jpg,.png"
                    onChange={(e) =>
                        e.target.files && onUpload(e.target.files[0])
                    }
                    />
                </label>

                <button className="flex items-center gap-2 px-3 py-2 border rounded-lg text-sm text-blue-600">
                    <img src="/img/figma/Icon_Camera.png" className="w-5 h-5" />
                    Tap to scan
                </button>
                </div>
            )}

            {/* AFTER UPLOAD (Image 1) */}
            {file && (
                <div className="flex items-center justify-between border border-zinc-300 rounded-lg px-3 py-2 mt-2">
                <div className="flex">
                    <p className="text-zinc-800 text-sm font-normal font-Roboto">{file.name}</p>
                </div>

                <div className="flex items-center gap-3">
                    <p className="text-xs text-gray-500 border-r border-slate-700/30 pr-3">
                        {(file.size / 1024).toFixed(1)} KB
                    </p>
                    <button onClick={onPreview}>
                    <img src="/img/figma/Icon_Preview.png" className="w-5 h-5" />
                    </button>
                    <button onClick={onDelete}>
                    <img src="/img/figma/Icon_trash.png" className="w-5 h-5" />
                    </button>
                </div>
                </div>
            )}
            </div>
        )
    }

  return (
    <div className="bg-gray-50 font-roboto overflow-y-auto">
      <div className="mx-auto bg-white rounded-lg shadow-md p-6">
        
        {/* Aadhar & Pan Card Section */}
        <div className="mb-2">
          <div className="flex items-start mb-4 gap-8">
            <div className="w-30 pr-2 flex flex-inline gap-5">
              <div className="text-gray-700 font-medium">Aadhar card</div>
              <div className="text-gray-900 font-medium bg-gray-100">
                XXXX XXXX 4534
              </div>
            </div>
            <div className="w-30 pl-2 flex flex-inline gap-5">
              <div className="text-gray-700 font-medium">Pan card</div>
              <div className="text-gray-900 font-mono bg-gray-100">
                XXXXXX1234
              </div>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-4">
            {[
              { id: 'PersonalInfo', label: 'Personal Information' },
              { id: 'EmploymentDetails', label: 'Employment Details' },
              { id: 'NomineeDetails', label: 'Nominee Details' },
              { id: 'ValueAddedServices', label: 'Value Added Services' },
              { id: 'Preview', label: 'Preview' },
              { id: 'KYC', label: 'KYC' },
              { id: 'ApplicationStatus', label: 'Application Status' },
            ].map((item, index, arr) => {
              const completed = isCompleted(item.id as StepType)
              const active = step === item.id

              return (
                <React.Fragment key={item.id}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center
                        ${completed
                          ? 'bg-emerald-500'
                          : active
                            ? 'bg-blue-600'
                            : 'bg-gray-200'}
                      `}
                    >
                      {completed ? (
                        <span className="text-white font-bold">✓</span>
                      ) : (
                        <span
                          className={`font-semibold ${
                            active ? 'text-white' : 'text-gray-500'
                          }`}
                        >
                          {/* {index + 1} */}
                        </span>
                      )}
                    </div>

                    <span
                      className={`mt-2 text-xs text-center
                        ${active || completed
                          ? 'text-blue-600 font-semibold'
                          : 'text-gray-500'}
                      `}
                    >
                      {item.label}
                    </span>
                  </div>

                  {index < arr.length - 1 && (
                    <div className="w-14 h-0.5 bg-gray-300" />
                  )}
                </React.Fragment>
              )
            })}
          </div>
        </div>
        {step === 'PersonalInfo' && (
        <>
            <h2 className="text-xl font-normal text-[#1B86E9] mb-5">
                    Personal Information
            </h2>

            <div className='border border-gray-300 ml-50 mr-50 p-3 rounded-2xl'>
                <div className="mb-2">
                    <p className="text-[#2E63AE] text-sm mt-1">
                        <strong>Note:</strong> Following information taken from Aadhar and PAN card.
                    </p>
                </div>
                <div className="mb-2 p-2">
                    <div className="grid grid-cols-3 gap-x-1 gap-y-1 mb-2">
                        <div className='flex flex-inline gap-2'>
                            <div className="text-gray-700 font-medium">Name:</div>
                            <div className="text-[#000000] font-semibold">Ramesh Gopal Thorat</div>
                        </div>
                        <div className='flex flex-inline gap-2'>
                            <div className="text-gray-700 font-medium">DOB:</div>
                            <div className="text-[#000000] font-semibold">12/08/1990</div>
                        </div>
                        <div className='flex flex-inline gap-2'>
                            <div className="text-gray-700 font-medium">Gender:</div>
                            <div className="text-[#000000] font-semibold">Male</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-x-1 gap-y-1">
                        <div className='flex flex-inline gap-2'>
                            <div className="text-gray-700 font-medium">Email:</div>
                            <div className="text-[#000000] font-semibold">rthorat@gmail.com</div>
                        </div>
                        <div className='flex flex-inline gap-2'>
                            <div className="text-gray-700 font-medium">Phone:</div>
                            <div className="text-[#000000] font-semibold">+91 9834567890</div>
                        </div>
                        <div className='flex flex-inline gap-2'>
                            <div className="text-gray-700 font-medium">Address:</div>
                            <div className="text-[#000000] font-semibold">
                                Plot 12/A, Chandribhaga Colony, Near twin tower, Ravet, Dehu road, Pune 411 023
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className='ml-50 mr-50 p-3 rounded-2xl font-roboto'>
                {/* Personal Details Section */}
                <div className="mt-1">
                    <h2 className="text-base font-normal text-gray-800 mb-3">
                        Personal Details<span className="text-red-500">*</span>
                    </h2>

                    <div>
                        <div className="grid grid-cols-3 gap-x-1 gap-y-1 mb-2">
                            {/* Marital Status */}
                            <div className="mb-3 pr-5">
                                <div className="text-gray-700 font-medium">
                                    Marital status<span className="text-red-500">*</span>
                                </div>
                                <select
                                    value={maritalStatus}
                                    onChange={(e) => setMaritalStatus(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
                                >
                                    <option value="">Select</option>
                                    <option value="married">Married</option>
                                    <option value="single">Single</option>
                                    <option value="divorced">Divorced</option>
                                </select>
                            </div>
                            {/* Mothers's Name */}
                            <div className="mb-3 pr-5">
                                <div className="text-gray-700 font-medium">Mothers's Name<span className="text-red-500">*</span></div>
                                <input
                                    type="text"
                                    value={motherName}
                                    onChange={(e) => setMothername(e.target.value)}
                                    placeholder="Enter Mother Name"
                                    className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                />
                            </div>
                            {/* Father's Name */}
                            <div className="mb-3 pr-5">
                                <div className="text-gray-700 font-medium ">Father's Name<span className="text-red-500">*</span></div>
                                <input
                                    type="text"
                                    value={fatherName}
                                    onChange={(e) => setFathername(e.target.value)}
                                    placeholder="Enter Father Name"
                                    className="w-full p-1.5 border border-gray-300 rounded-lg  bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-x-1 gap-y-1">
                            {/* Qualification */}
                            <div className="mb-8 pr-5">
                                <div className="text-gray-700 font-medium">Qualification<span className="text-red-500">*</span></div>
                                <select
                                    value={qualification}
                                    onChange={(e) => setQualification(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
                                >
                                    <option value="">Select</option>
                                    <option value="tenth">10th</option>
                                    <option value="twelfth">12th</option>
                                    <option value="graduation">Graduatation</option>
                                    <option value="postgraduate">Post Graduation</option>
                                    <option value="bachelors">Bachelors</option>
                                    <option value="mba">MBA, BBA, Any Management Course</option>
                                    <option value="na">NA</option>
                                </select>
                            </div>
                            {/* Occupation */}
                            <div className="mb-8 pr-5">
                                <div className="text-gray-700 font-medium">Occupation<span className="text-red-500">*</span></div>
                                <select
                                    value={occupation}
                                    onChange={(e) => setOccupation(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
                                >
                                    <option value="">Select</option>
                                    <option value="service">Service</option>
                                    <option value="business">Business</option>
                                    <option value="self-employed">Self-Employed</option>
                                    <option value="retired">Retired</option>
                                    <option value="student">Student</option>
                                </select>
                            </div>
                            {/* Religion */}
                            <div className="mb-8 pr-5">
                                <div className="text-gray-700 font-medium">Religion<span className="text-red-500">*</span></div>
                                <select
                                    className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
                                >
                                    <option value="">Select</option>
                                    <option value="hindu">Hindu</option>
                                    <option value="muslim">Muslim</option>
                                    <option value="christian">Christian</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    {/* Communication Address */}
                    <div className="font-roboto">
                        <div className="text-base font-normal text-gray-800 mb-3">
                            Communication Address<span className="text-red-500">*</span>
                        </div>
                        <div className="mb-4">
                            <div className="text-gray-700 mb-2">
                            Is your Communication address same as Permanent address?
                            </div>

                            <div className="flex items-center space-x-6">
                            <label className="flex items-center">
                                <input
                                type="radio"
                                name="sameAddress"
                                checked={isSameAddress === true}
                                onChange={() => setIsSameAddress(true)}
                                className="h-4 w-4 text-blue-600"
                                />
                                <span className="ml-2 text-gray-700">Yes</span>
                            </label>

                            <label className="flex items-center">
                                <input
                                type="radio"
                                name="sameAddress"
                                checked={isSameAddress === false}
                                onChange={() => setIsSameAddress(false)}
                                className="h-4 w-4 text-blue-600"
                                />
                                <span className="ml-2 text-gray-700">No</span>
                            </label>
                            </div>
                        </div>

                        {/* SHOW ONLY WHEN NO */}
                        {isSameAddress === false && (
                        <div className="bg-white rounded-xl p-5   mt-4 font-roboto">
                            {/* Add Communication Address */}
                            <div className="mb-6">
                                <div className="text-lg font-medium text-gray-800 mb-3">
                                Add Communication Address<span className="text-red-500">*</span>
                                </div>

                                <div className="mb-4">
                                <label className="block text-gray-700 mb-1">
                                    Address Line<span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={commAddress.addressLine}
                                    onChange={(e) =>
                                    setCommAddress({ ...commAddress, addressLine: e.target.value })
                                    }
                                    placeholder="Enter here"
                                    className="w-full p-2 border rounded-lg bg-gray-50"
                                />
                                </div>

                                <div className="grid grid-cols-5 gap-4">
                                {['pinCode', 'town', 'city', 'state', 'country'].map((field) => (
                                    <div key={field}>
                                    <label className="block text-gray-700 mb-1 capitalize">
                                        {field === 'pinCode' ? 'Pin Code' : field}
                                    </label>
                                    <input
                                        type="text"
                                        value={(commAddress as any)[field]}
                                        onChange={(e) =>
                                        setCommAddress({ ...commAddress, [field]: e.target.value })
                                        }
                                        placeholder="Enter here"
                                        className="w-full p-2 border rounded-lg bg-gray-50"
                                    />
                                    </div>
                                ))}
                                </div>
                            </div>

                            {/* Upload Documents */}
                            <div>
                                <div className="text-lg font-medium text-gray-800 mb-2">
                                Upload Documents<span className="text-red-500">*</span>
                                </div>
                                <p className="text-sm text-gray-700 mb-4">
                                Any two government authorized documents that includes the address is required.
                                </p>

                                <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-gray-700 mb-1">
                                    Document Category<span className="text-red-500">*</span>
                                    </label>
                                    <select
                                    value={documentCategory}
                                    onChange={(e) => setDocumentCategory(e.target.value)}
                                    className="w-full p-2 border rounded-lg bg-gray-50"
                                    >
                                    <option value="">Select any</option>
                                    <option value="aadhaar">Aadhaar</option>
                                    <option value="passport">Passport</option>
                                    <option value="voter">Voter ID</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-gray-700 mb-1">
                                    Document Number<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                    type="text"
                                    value={documentNumber}
                                    onChange={(e) => setDocumentNumber(e.target.value)}
                                    placeholder="Enter here"
                                    className="w-full p-2 border rounded-lg bg-gray-50"
                                    />
                                </div>
                                </div>
                                <label className="block text-gray-700 mb-1">
                                    Upload Document<span className="text-red-500">*</span><span className="text-gray-500 text-[11px]"> (PDF, JPG, PNG. max 2 MB)</span>
                                    </label>
                                <div className='w-1/2'>
                                    <OfflineDocUpload
                                        docKey="document"
                                        file={uploadedDocs.document}
                                        onUpload={(f) => upload('document', f)}
                                        onPreview={() => preview('document')}
                                        onDelete={() => remove('document')}
                                    />
                                </div>
                                
                            </div>
                        </div>
                        )}
                    </div>

                    {/* Preferred Branch */}
                    <div className='font-roboto'>
                        <div className="text-base font-normal text-gray-800 mb-3">Preferred Branch<span className="text-red-500">*</span></div>
                        <div className="mb-4">
                            <div className="text-gray-700 mb-2">
                                Select any option for nearest branch.
                            </div>
                            <div className="mb-3 pr-5">
                                <div className="text-gray-700 font-medium mb-2">
                                    Branch<span className="text-red-500">*</span>
                                </div>
                                <select
                                    value={branch}
                                    onChange={(e) => setBranch(e.target.value)}
                                    className="w-[300px] p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Select</option>
                                    <option value="gajanan">Gajanan</option>
                                    <option value="devgiri">DevGiri</option>
                                    <option value="novillex">Novillex</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='border-b  border-gray-300 mb-5'></div>
                    <div className='flex flex-inline'>
                        <button
                            onClick={() => setWarningPopup(true)}
                            className="px-3 py-2 text-sm font-bold text-[#204FF7] bg-sky-50 rounded-lg ml-10 border border-[#AFAFAF]"
                            >Back
                        </button>
                        <button
                            className="px-3 py-2 text-sm font-bold text-[#204FF7] bg-sky-50 rounded-lg ml-[550px] border border-[#AFAFAF]"
                            >
                            Save as draft
                        </button>
                        <button
                            onClick={goNext}
                            className="px-3 py-2 text-sm font-bold bg-[#524EAC] text-white rounded-lg ml-[20px]"
                            >
                            Save and Continue
                        </button>

                    </div>
                </div>
            </div>
        </>
        )}
        {step === 'EmploymentDetails' && (
        <>
            <h2 className="text-xl font-normal text-[#1B86E9] mb-5">
            Employment Details
            </h2>

            <div className='ml-50 mr-50 p-3 rounded-2xl font-roboto'>
                <div className="mt-1">
                    {/* Toggle */}
                    <div className="flex gap-3 mb-5 font-Roboto">
                        <TabButton label="Salaried" value="Salaried" />
                        <TabButton label="Self Employed" value="Self-Employed" />
                    </div>
                    {activeTab === 'Salaried' && (
                    <>
                        <div className="text-base font-normal text-gray-800 mb-3">
                            Organization Address<span className="text-red-500">*</span>
                        </div>

                        {/* Organization Address Card */}
                        <div className="border rounded-2xl p-5">
                            <div className="grid grid-cols-3 gap-4">
                                <div className="text-gray-700 font-medium">Organization's Name<span className="text-red-500">*</span>
                                    <input
                                        type="text"
                                        value={orgName}
                                        onChange={(e) => setOrgname(e.target.value)}
                                        placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium">Organization Type <span className="text-red-500">*</span>
                                    <select
                                        value={orgType}
                                        onChange={(e) => setOrgtype(e.target.value)}
                                        className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
                                    >
                                        <option value="">Select</option>
                                        <option value="private">Private Sector</option>
                                        <option value="public">Public Sector</option>
                                        <option value="educational">Educational Institution</option>
                                        <option value="cooperative">Co-operative Society</option>
                                    </select>
                                </div>
                                <div className="text-gray-700 font-medium">Industry<span className="text-red-500">*</span>
                                    <select
                                        value={industry}
                                        onChange={(e) => setIndustry(e.target.value)}
                                        className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
                                    >
                                        <option value="">Select</option>
                                        <option value="technology">Technology </option>
                                        <option value="business">Business</option>
                                        <option value="manufacturing">Manufacturing</option>
                                        <option value="digital">Digital</option>
                                    </select>
                                </div>
                            </div>

                            <div className="text-gray-700 font-medium mt-3">Address Line<span className="text-red-500">*</span>
                                <input type="text" placeholder="Enter here"
                                    className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                />
                            </div>

                            <div className="grid grid-cols-5 gap-4 mt-3">
                                <div className="text-gray-700 font-medium ">Pin Code<span className="text-red-500">*</span>
                                    <input type="text" placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium ">Town
                                    <input type="text" placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium ">City
                                    <input type="text" placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium ">State
                                    <input type="text" placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium ">Country
                                    <input type="text" placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                            </div>

                            <div className="text-gray-700 font-medium mt-3">Organization Email ID<span className="text-red-500">*</span>
                                <div className='flex flex-inline gap-2'>
                                    <input type="text" placeholder="Enter here"
                                        className="w-[200px] p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                    <button
                                        onClick={() => openOtpPopup('orgEmail')}
                                        disabled={verifiedFields.orgEmail}
                                        className={`w-[80px] border rounded-lg text-sm
                                        ${
                                        verifiedFields.orgEmail
                                            ? 'border-green-600 text-green-600 cursor-default'
                                            : 'border-[#5955B3] text-[#5955B3]'
                                        }`}
                                    >
                                    {verifiedFields.orgEmail ? 'Verified' : 'Verify'}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="text-base font-normal text-gray-800 mb-3 mt-3">
                            Monthly Income Details<span className="text-red-500">*</span>
                        </div>

                        <div className="border rounded-2xl p-5">
                            <div className="grid grid-cols-3 gap-4">
                                <div className="text-gray-700 font-medium">Gross Income<span className="text-red-500">*</span>
                                    <input
                                        type="text"
                                        placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium">Net Income<span className="text-red-500">*</span>
                                    <input
                                        type="text"
                                        placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                
                            </div>
                        </div>

                    </>
                    )}
                    {activeTab === 'Self-Employed' && (
                    <>
                        <div className="text-base font-normal text-gray-800 mb-3">
                            Organization Address<span className="text-red-500">*</span>
                        </div>

                        {/* Organization Address Card */}
                        <div className="border rounded-2xl p-5">
                            <div className="grid grid-cols-3 gap-4">
                                <div className="text-gray-700 font-medium">Organization Type <span className="text-red-500">*</span>
                                    <select
                                        value={orgType}
                                        onChange={(e) => setOrgtype(e.target.value)}
                                        className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
                                    >
                                        <option value="">Select</option>
                                        <option value="private">Private Sector</option>
                                        <option value="public">Public Sector</option>
                                        <option value="educational">Educational Institution</option>
                                        <option value="cooperative">Co-operative Society</option>
                                    </select>
                                </div>
                                <div className="text-gray-700 font-medium">Medical Council<span className="text-red-500">*</span>
                                    <select
                                        value={medCouncil}
                                        onChange={(e) => setMedcouncil(e.target.value)}
                                        className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
                                    >
                                        <option value="">Select</option>
                                        <option value="mmc">Maharashtra Medical Council</option>
                                        <option value="dmc">Delhi Medical Council</option>
                                        <option value="pmc">Pune Medical Council</option>
                                    </select>
                                </div>
                                <div className="text-gray-700 font-medium">Registration Year<span className="text-red-500">*</span>
                                    <select
                                        value={regYear}
                                        onChange={(e) => setRegyear(e.target.value)}
                                        className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
                                    >
                                        <option value="">Select</option>
                                        <option value="2021">2021 </option>
                                        <option value="2022">2022</option>
                                        <option value="2023">2023</option>
                                        <option value="2024">2024</option>
                                        <option value="2025">2025</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="text-gray-700 font-medium mt-3">Registration Number<span className="text-red-500">*</span>
                                    <div className='flex flex-inline gap-2'>
                                        <input type="text" placeholder="Enter here"
                                            className="w-[200px] p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                        />
                                        <button
                                            onClick={() => openOtpPopup('regNumber')}
                                            disabled={verifiedFields.regNumber}
                                            className={`w-[80px] border rounded-lg text-sm
                                            ${
                                            verifiedFields.regNumber
                                                ? 'border-green-600 text-green-600 cursor-default'
                                                : 'border-[#5955B3] text-[#5955B3]'
                                            }`}
                                        >
                                        {verifiedFields.regNumber ? 'Verified' : 'Verify'}
                                        </button>
                                    </div>
                                </div>
                                <div className="text-gray-700 font-medium mt-3">GSTIN<span className="text-red-500">*</span>
                                    <select
                                        value={gstin}
                                        onChange={(e) => setGstin(e.target.value)}
                                        className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
                                    >
                                        <option value="">Select GSTIN</option>
                                        <option value="mah">27AAAPA1234A1Z5 </option>
                                        <option value="kar">29AAACC1206D2ZB</option>
                                        <option value="del">07AAXXX1234A1Z5 </option>
                                    </select>
                                </div>
                                
                            </div>

                            <div className="text-gray-700 font-medium mt-3">Address Line<span className="text-red-500">*</span>
                                <input type="text" placeholder="Enter here"
                                    className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                />
                            </div>

                            <div className="grid grid-cols-5 gap-4 mt-3">
                                <div className="text-gray-700 font-medium ">Pin Code<span className="text-red-500">*</span>
                                    <input type="text" placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium ">Town
                                    <input type="text" placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium ">City
                                    <input type="text" placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium ">State
                                    <input type="text" placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium ">Country
                                    <input type="text" placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                            </div>

                            <div className="text-gray-700 font-medium mt-3">Organization Email ID<span className="text-red-500">*</span>
                                <div className='flex flex-inline gap-2'>
                                    <input type="text" placeholder="Enter here"
                                        className="w-[200px] p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                    <button
                                        onClick={() => openOtpPopup('orgEmail')}
                                        disabled={verifiedFields.orgEmail}
                                        className={`w-[80px] border rounded-lg text-sm
                                        ${
                                        verifiedFields.orgEmail
                                            ? 'border-green-600 text-green-600 cursor-default'
                                            : 'border-[#5955B3] text-[#5955B3]'
                                        }`}
                                    >
                                    {verifiedFields.orgEmail ? 'Verified' : 'Verify'}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="text-base font-normal text-gray-800 mb-3 mt-3">
                            Monthly Income / Expences Details<span className="text-red-500">*</span>
                        </div>

                        <div className="border rounded-2xl p-5">
                            <div className="grid grid-cols-3 gap-4">
                                <div className="text-gray-700 font-medium">Gross Income<span className="text-red-500">*</span>
                                    <input
                                        type="text"
                                        placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium">Net Income<span className="text-red-500">*</span>
                                    <input
                                        type="text"
                                        placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                                <div className="text-gray-700 font-medium">Total Existing EMI's<span className="text-red-500">*</span>
                                    <input
                                        type="text"
                                        placeholder="Enter here"
                                        className="w-full p-1.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                                    />
                                </div>
                            </div>
                        </div>

                    </>
                    )}

                    <div className='border-b  border-gray-300 mb-5'></div>
                    <div className='flex flex-inline'>
                        <button
                            onClick={goBack}
                            className="px-3 py-2 text-sm font-bold text-[#204FF7] bg-sky-50 rounded-lg ml-10 border border-[#AFAFAF]"
                            >Back
                        </button>
                        <button
                            className="px-3 py-2 text-sm font-bold text-[#204FF7] bg-sky-50 rounded-lg ml-[550px] border border-[#AFAFAF]"
                            >
                            Save as draft
                        </button>
                        <button
                            onClick={goNext}
                            className="px-3 py-2 text-sm font-bold bg-[#524EAC] text-white rounded-lg ml-[20px]"
                            >
                            Save and Continue
                        </button>

                    </div>
                </div>
            </div>
        </>
        )}
        {step === 'NomineeDetails' && (
            <>
            <h2 className="text-xl font-normal text-[#1B86E9] mb-5">
            Nominee Details
            </h2>
            {nominees.length > 0 && (
            <div className="bg-white rounded-xl border mb-6">
                <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600">
                    <tr>
                    <th className="p-3 text-left">Sr No.</th>
                    <th className="p-3 text-left">Nominee Name</th>
                    <th className="p-3 text-left">Gender</th>
                    <th className="p-3 text-left">Type</th>
                    <th className="p-3 text-left">Percent (%)</th>
                    <th className="p-3 text-left">Contact No.</th>
                    <th className="p-3 text-left">Relationship</th>
                    <th className="p-3 text-left">Doc Name</th>
                    <th className="p-3 text-left">Document No.</th>
                    <th className="p-3 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {nominees.map((n, index) => (
                    <tr key={index} className="border-t">
                        <td className="p-3">{index + 1}</td>
                        <td className="p-3">{n.name}</td>
                        <td className="p-3">{n.gender}</td>
                        <td className="p-3">{n.type}</td>
                        <td className="p-3">{n.percent}%</td>
                        <td className="p-3">{n.contact}</td>
                        <td className="p-3">{n.relationship}</td>
                        <td className="p-3">{n.docName}</td>
                        <td className="p-3">{n.docNumber}</td>
                        <td className="p-3 text-center relative">
                        <button
                        onClick={() =>
                            setOpenMenuIndex(openMenuIndex === index ? null : index)
                        }
                        className="text-xl"
                        >
                        ⋮
                        </button>

                        {openMenuIndex === index && (
                        <div className="absolute right-4 top-8 bg-white border rounded-lg shadow-md w-32 z-10">
                            {/* EDIT */}
                            <button
                            onClick={() => {
                                setNomineeForm(n)
                                setEditIndex(index)
                                setShowNomineeModal(true)
                                setOpenMenuIndex(null)
                            }}
                            className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-left"
                            >
                            <img
                                src="/img/figma/Icon_pencil.png"
                                alt="add"
                                className="w-5 h-"
                            /><span>Edit</span>
                            </button>

                            {/* DELETE */}
                            <button
                            onClick={() => {
                                setNominees(nominees.filter((_, i) => i !== index))
                                setOpenMenuIndex(null)
                            }}
                            className="flex items-center gap-2 px-3 py-2 hover:bg-red-50 text-red-600 w-full text-left"
                            >
                                <img
                                src="/img/figma/Icon_trash.png"
                                alt="delete"
                                className="w-5 h-5"
                            /><span>Delete</span>
                            </button>
                        </div>
                        )}
                    </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
            )}

        
            <div className="flex flex-col items-center justify-center text-center font-roboto">
                {/* Add Nominee Button */}
                <button
                    onClick={() => setShowNomineeModal(true)}
                    className="flex items-center gap-2 mb-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
                    >
                    <img
                        src="/img/figma/Icon_Add.png"
                        alt="add"
                        className="w-6 h-6"
                    />
                    <span className="text-[#333333] font-medium">
                        Add Nominee
                    </span>
                </button>
                <p className="text-[#2E63AE] text-sm font-normal">
                    <strong>Note:</strong>You can Add Nominee with total share of 100% only.
                </p>
            </div>

            {showNomineeModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                <div className="bg-white rounded-2xl w-[900px] p-6 relative">

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-medium text-[#1B86E9]">
                    Add Nominee Details
                    </h2>
                    <button
                    onClick={() => setShowNomineeModal(false)}
                    className="text-gray-500 hover:text-gray-700 "
                    >
                    ✕
                    </button>
                </div>

                {/* Form */}
                <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                        <label>Name</label>
                        <input
                            value={nomineeForm.name}
                            onChange={(e) =>
                                setNomineeForm({ ...nomineeForm, name: e.target.value })
                            }
                            className="w-full p-2 border rounded-lg"
                            placeholder="Enter here"
                        />
                    </div>

                    <div>
                        <label>Gender</label>
                        <select className="w-full p-2 border rounded-lg"
                            value={nomineeForm.gender}
                            onChange={(e) =>
                                    setNomineeForm({ ...nomineeForm, gender: e.target.value })
                                }>
                            <option>Select any</option>
                            <option value="female">Female</option>
                            <option value="male">Male</option>
                        </select>
                    </div>

                    <div>
                    <label>Type</label>
                    <select className="w-full p-2 border rounded-lg"
                        value={nomineeForm.type}
                        onChange={(e) =>
                                setNomineeForm({ ...nomineeForm, type: e.target.value })
                            }>
                        <option>Select any</option>
                        <option value="adult">Adult</option>
                        <option value="child">Child</option>
                    </select>
                    </div>

                    <div>
                    <label>Allocate percentage</label>
                    <input
                            value={nomineeForm.percent}
                            onChange={(e) =>
                                setNomineeForm({ ...nomineeForm, percent: e.target.value })
                            }
                            className="w-full p-2 border rounded-lg"
                            placeholder="Enter here"
                        />
                    </div>

                    <div>
                    <label>Contact Number</label>
                    <input
                            value={nomineeForm.contact}
                            onChange={(e) =>
                                setNomineeForm({ ...nomineeForm, contact: e.target.value })
                            }
                            className="w-full p-2 border rounded-lg"
                            placeholder="Enter here"
                        />
                    </div>

                    <div>
                    <label>Relationship with Nominee</label>
                    <select className="w-full p-2 border rounded-lg"
                        value={nomineeForm.relationship}
                        onChange={(e) =>
                                setNomineeForm({ ...nomineeForm, relationship: e.target.value })
                            }>
                        <option>Select any</option>
                        <option value="spouse">Spouse</option>
                        <option value="parent">Parent</option>
                        <option value="son">Son</option>
                        <option value="daughter">Daughter</option>
                        <option value="sibling">Sibling</option>
                        <option value="other">Other</option>
                    </select>
                    </div>

                    <div>
                    <label>Document Name</label>
                    <select className="w-full p-2 border rounded-lg"
                        value={nomineeForm.docName}
                        onChange={(e) =>
                                setNomineeForm({ ...nomineeForm, docName: e.target.value })
                            }>
                        <option>Select any</option>
                        <option value="aadhaar">Aadhaar</option>
                        <option value="passport">Passport</option>
                        <option value="voter">Voter ID</option>
                    </select>
                    </div>

                    <div>
                    <label>Document Number</label>
                    <input
                            value={nomineeForm.docNumber}
                            onChange={(e) =>
                                setNomineeForm({ ...nomineeForm, docNumber: e.target.value })
                            }
                            className="w-full p-2 border rounded-lg"
                            placeholder="Enter here"
                        />
                    </div>

                    <div>
                    <label className="block text-gray-700 mb-1">
                        Upload Document<span className="text-red-500">*</span><span className="text-gray-500 text-[11px]"> (PDF, JPG, PNG. max 2 MB)</span>
                    </label>
                    <div className='w-full'>
                        <OfflineDocUpload
                            docKey="document"
                            file={uploadedDocs.document}
                            onUpload={(f) => upload('document', f)}
                            onPreview={() => preview('document')}
                            onDelete={() => remove('document')}
                        />
                    </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 mt-8">
                    <button
                    onClick={() => setShowNomineeModal(false)}
                    className="px-4 py-2 border rounded-lg text-blue-600"
                    >
                    Cancel
                    </button>
                    <button
                        onClick={() => {
                            if (editIndex !== null) {
                            const updated = [...nominees]
                            updated[editIndex] = nomineeForm
                            setNominees(updated)
                            setEditIndex(null)
                            } else {
                            setNominees([...nominees, nomineeForm])
                            }

                            setNomineeForm({
                            name: '',
                            gender: '',
                            type: '',
                            percent: '',
                            contact: '',
                            relationship: '',
                            docName: '',
                            docNumber: '',
                            })

                            setShowNomineeModal(false)
                        }}
                        className="px-4 py-2 bg-[#524EAC] text-white rounded-lg"
                        >
                        {editIndex !== null ? 'Update Nominee' : 'Add Nominee'}
                        </button>
                </div>
                </div>
            </div>
            )}
            <div className='border-b  border-gray-300 mb-5 mt-[150px]'></div>
            <div className='flex flex-inline'>
                <button
                    onClick={goBack}
                    className="px-3 py-2 text-sm font-bold text-[#204FF7] bg-sky-50 rounded-lg ml-10 border border-[#AFAFAF]"
                    >Back
                </button>
                <button
                    className="px-3 py-2 text-sm font-bold text-[#204FF7] bg-sky-50 rounded-lg ml-[550px] border border-[#AFAFAF]"
                    >
                    Save as draft
                </button>
                <button
                    onClick={goNext}
                    className="px-3 py-2 text-sm font-bold bg-[#524EAC] text-white rounded-lg ml-[20px]"
                    >
                    Save and Continue
                </button>
            </div>
        </>
        )}

        {step === 'ValueAddedServices' && (
            <>
            <h2 className="text-xl font-normal text-[#1B86E9] mb-5">
            Value Added Services
            </h2>
            <div className='ml-50 mr-50 p-3 rounded-2xl font-roboto'>
                <div className="mt-1">
                    <p className="text-[#2E63AE] text-sm font-normal">
                        <strong>Note:</strong>All services are pre-selected with the recommended options, you can customize based on the requirements.
                    </p>
                    <p className="text-[#2E63AE] text-sm font-normal mt-6">
                        Select additional banking services for the customer
                    </p>
                    <div className='ml-10 mr-10'>
                    {/* SERVICES */}
                    <ServiceRow
                        icon="/img/figma/Icon-eStatement.png"
                        title="e-Statement"
                        description="Receive monthly account statement electronically."
                        checked={services.eStatement}
                        onToggle={() =>
                        setServices({ ...services, eStatement: !services.eStatement })
                        }
                    />

                    <ServiceRow
                        icon="/img/figma/Icon-Card.png"
                        title="Debit card"
                        description="Use debit card for ATM and merchant transactions."
                        checked={services.debitCard}
                        onToggle={() =>
                        setServices({ ...services, debitCard: !services.debitCard })
                        }
                    />

                    <ServiceRow
                        icon="/img/figma/Icon_Cheque.png"
                        title="Cheque Book"
                        description="Request cheque book facility."
                        checked={services.chequeBook}
                        onToggle={() =>
                        setServices({ ...services, chequeBook: !services.chequeBook })
                        }
                    />

                    <ServiceRow
                        icon="/img/figma/Icon SMS.png"
                        title="SMS Service"
                        description="Receive SMS alerts for account activity."
                        checked={services.smsService}
                        onToggle={() =>
                        setServices({ ...services, smsService: !services.smsService })
                        }
                    />

                    <ServiceRow
                        icon="/img/figma/Icon phone.png"
                        title="Mobile Banking"
                        description="Access banking through mobile app."
                        checked={services.mobileBanking}
                        onToggle={() =>
                        setServices({ ...services, mobileBanking: !services.mobileBanking })
                        }
                    />

                    <ServiceRow
                        icon="/img/figma/Icon net banking.png"
                        title="Net Banking"
                        description="Net banking through mobile app."
                        checked={services.netBanking}
                        onToggle={() =>
                        setServices({ ...services, netBanking: !services.netBanking })
                        }
                    />

                    {/* WHATSAPP BANKING */}
                    {/* <ServiceRow
                        icon="/img/figma/Icon phone.png"
                        title="WhatsApp Banking"
                        description="Select the types of alerts the customer wishes to receive."
                        checked={services.whatsappBanking}
                        onToggle={() =>
                        setServices({ ...services, whatsappBanking: !services.whatsappBanking })
                        }
                    >
                        <button
                        onClick={() =>
                            setServices({
                            ...services,
                            whatsappExpanded: !services.whatsappExpanded,
                            })
                        }
                        className="text-xs text-blue-600 mb-2"
                        ><p className="text-xs text-blue-600 mt-1">
                            (Selected {selectedCount}/5)
                        </p>
                        </button>

                        {services.whatsappExpanded && services.whatsappBanking && (
                        <div className="mt-4 ml-6 border-l pl-4">
                            {whatsappServices.map((item) => (
                            <ServiceRow
                                key={item.key}
                                icon={item.icon}
                                title={item.title}
                                description={item.description}
                                checked={services.whatsappOptions[item.key]}
                                onToggle={() =>
                                setServices({
                                    ...services,
                                    whatsappOptions: {
                                    ...services.whatsappOptions,
                                    [item.key]: !services.whatsappOptions[item.key],
                                    },
                                })
                                }
                            />
                            ))}
                        </div>
                        )}
                    </ServiceRow> */}
                    <ServiceRow
                        icon="/img/figma/Icon phone.png"
                        title="WhatsApp Banking"
                        description="Select the types of alerts the customer wishes to receive."
                        rightContent={
                            <div
                                className="flex items-center gap-2 cursor-pointer"
                                onClick={() =>
                                    setServices({
                                        ...services,
                                        whatsappExpanded: !services.whatsappExpanded,
                                    })
                                }
                            >
                                    <span className="text-sm text-[#333333] mr-20">
                                    (Selected {selectedCount}/5)
                                </span>

                                <svg
                                    className={`w-6 h-6 mr-5 transition-transform ${
                                        services.whatsappExpanded ? 'rotate-180' : ''
                                    }`}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        }
                    >
                        {services.whatsappExpanded && (
                            <div className="mt-4 ml-6 border-l pl-4">
                                {whatsappServices.map((item) => (
                                    <ServiceRow
                                        key={item.key}
                                        icon={item.icon}
                                        title={item.title}
                                        description={item.description}
                                        checked={services.whatsappOptions[item.key]}
                                        onToggle={() =>
                                            setServices({
                                                ...services,
                                                whatsappOptions: {
                                                    ...services.whatsappOptions,
                                                    [item.key]: !services.whatsappOptions[item.key],
                                                },
                                            })
                                        }
                                    />
                                ))}
                            </div>
                        )}
                    </ServiceRow>

                    </div>
                </div>
            </div>
            

            <div className='border-b  border-gray-300 mb-5'></div>
            <div className='flex flex-inline'>
                <button
                    onClick={goBack}
                    className="px-3 py-2 text-sm font-bold text-[#204FF7] bg-sky-50 rounded-lg ml-10 border border-[#AFAFAF]"
                    >Back
                </button>
                <button
                    className="px-3 py-2 text-sm font-bold text-[#204FF7] bg-sky-50 rounded-lg ml-[550px] border border-[#AFAFAF]"
                    >
                    Save as draft
                </button>
                <button
                    onClick={goNext}
                    className="px-3 py-2 text-sm font-bold bg-[#524EAC] text-white rounded-lg ml-[20px]"
                    >
                    Save and Continue
                </button>
            </div>
        </>
        )} 
        {step === 'Preview' && (
            <>
            <h2 className="text-xl font-normal text-[#1B86E9] mb-5">
            Preview
            </h2>
            <div className='ml-50 mr-50 p-3 rounded-2xl font-roboto'>
                <div className="mt-1">
                    <p className="text-[#2E63AE] text-sm font-normal">
                        Please review and edit the details, if needed, before submission.
                    </p>
                </div>
                {/* Personal Information */}
                <div className='border border-gray-300 ml-50 mr-50 p-5 rounded-2xl mt-5'>
                    <div className="mb-4 flex flex-inline">
                        <p className="text-base font-normal text-[#333333]">
                            Personal Information
                        </p>
                        <img
                            src="/img/figma/Icon_pencil.png"
                            alt="add"
                            className="w-5 h-5 ml-[750px]"
                        />
                    </div>
                    <div className="grid grid-cols-3">
                        <div className='flex flex-inline gap-2'>
                            <div className="text-[#333333] text-xs font-normal">Aadhar Card</div>
                            <div className="text-[#333333] text-xs font-bold">: 1234 3456 4567</div>
                        </div>
                        <div className='flex flex-inline gap-5'>
                            <div className="text-[#333333] text-xs font-normal">PAN Card</div>
                            <div className="text-[#333333] text-xs font-bold">: ASBD9876W</div>
                        </div>
                    </div>
                    <div className='border-b  border-gray-300 mt-2 mb-2'></div>
                    <div className='grid grid-rows-4 gap-y-2'>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-11'>
                                <div className="text-[#333333] text-xs font-normal">Name</div>
                                <div className="text-[#333333] text-xs font-bold">: Ramesh Gopal Thorat</div>
                            </div>
                            <div className='flex flex-inline gap-12'>
                                <div className="text-[#333333] text-xs font-normal">DOB </div>
                                <div className="text-[#333333] text-xs font-bold">: 12/08/1990</div>
                            </div>
                            <div className='flex flex-inline gap-6'>
                                <div className="text-[#333333] text-xs font-normal">Gender</div>
                                <div className="text-[#333333] text-xs font-bold">: Male</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-12'>
                                <div className="text-[#333333] text-xs font-normal">Email</div>
                                <div className="text-[#333333] text-xs font-bold">: rthorat@gmail.com</div>
                            </div>
                            <div className='flex flex-inline gap-10'>
                                <div className="text-[#333333] text-xs font-normal">Phone </div>
                                <div className="text-[#333333] text-xs font-bold">: +91 1234567890</div>
                            </div>
                            <div className='flex flex-inline gap-5'>
                                <div className="text-[#333333] text-xs font-normal">Religion</div>
                                <div className="text-[#333333] text-xs font-bold">: Hindu</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">Mother Name </div>
                                <div className="text-[#333333] text-xs font-bold">: Anuradha Gopal Thorat</div>
                            </div>
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">Father Name</div>
                                <div className="text-[#333333] text-xs font-bold">: Gopal K. Thorat</div>
                            </div>
                        </div>
                        <div className="grid grid-col-1">
                            <div className='flex flex-inline gap-8'>
                                <div className="text-[#333333] text-xs font-normal">Address</div>
                                <div className="text-[#333333] text-xs font-bold">: Plot 12/A, Chandrbhaga Coloney, Near twin tower, Ravet, Dehu road, Pune 411 023</div>
                            </div>
                        </div>
                    </div>
                    <div className='border-b  border-gray-300 mt-2 mb-2'></div>
                    <div className="grid grid-cols-3">
                        <div className='flex flex-inline gap-2'>
                            <div className="text-[#333333] text-xs font-normal">Marital status</div>
                            <div className="text-[#333333] text-xs font-bold">: Married</div>
                        </div>
                        <div className='flex flex-inline gap-2'>
                            <div className="text-[#333333] text-xs font-normal">Qualification </div>
                            <div className="text-[#333333] text-xs font-bold">: Graduation</div>
                        </div>
                        <div className='flex flex-inline gap-1'>
                            <div className="text-[#333333] text-xs font-normal">Occupation</div>
                            <div className="text-[#333333] text-xs font-bold">: Self Employed</div>
                        </div>
                    </div>
                    <div className='border-b  border-gray-300 mt-2 mb-2'></div>
                    <div className="grid grid-cols-2">
                        <div className='flex flex-inline gap-8'>
                            <div className="text-[#333333] text-xs font-normal">Comm. Address</div>
                            <div className="text-[#333333] text-xs font-bold">: Plot 12/A, Chandrbhaga Coloney, Near twin tower, Ravet, Dehu road, Pune 411 023</div>
                        </div>
                        <div className='flex flex-inline gap-1 ml-40'>
                            <div className="text-[#333333] text-xs font-normal">Doc. Uploaded</div>
                            <div className="text-[#333333] text-xs font-bold">: Voter ID No. ######## </div>
                        </div>
                    </div>
                    <div className='border-b  border-gray-300 mt-2 mb-2'></div>
                    <div className="grid grid-cols-1">
                        <div className='flex flex-inline gap-2'>
                            <div className="text-[#333333] text-xs font-normal">Preferred branch</div>
                            <div className="text-[#333333] text-xs font-bold">: Devgiri</div>
                        </div>
                    </div>
                </div>
                {/* Employment Details */}
                <div className='border border-gray-300 ml-50 mr-50 p-5 rounded-2xl mt-5'>
                    <div className="mb-4 flex flex-inline">
                        <p className="text-base font-normal text-[#333333]">
                            Employment Details
                        </p>
                        <img
                            src="/img/figma/Icon_pencil.png"
                            alt="add"
                            className="w-5 h-5 ml-[750px]"
                        />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-[#333333] mb-2">
                            Self Employed
                        </p>
                    </div>
                    <div className='grid grid-rows-2 gap-y-2'>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-5'>
                                <div className="text-[#333333] text-xs font-normal">Org. Type</div>
                                <div className="text-[#333333] text-xs font-bold">: Public Sector</div>
                            </div>
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">Med. Council</div>
                                <div className="text-[#333333] text-xs font-bold">: Maharashtra</div>
                            </div>
                            <div className='flex flex-inline gap-2'>
                                <div className="text-[#333333] text-xs font-normal">Reg. Year</div>
                                <div className="text-[#333333] text-xs font-bold">: 2024</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-7'>
                                <div className="text-[#333333] text-xs font-normal">Reg. No.</div>
                                <div className="text-[#333333] text-xs font-bold">: 1234</div>
                            </div>
                            <div className='flex flex-inline gap-10'>
                                <div className="text-[#333333] text-xs font-normal">GSTIN</div>
                                <div className="text-[#333333] text-xs font-bold">: 27AAAPA1234A1Z5</div>
                            </div>
                        </div>
                    </div>
                    <div className='border-b  border-gray-300 mt-2 mb-2'></div>
                    <div className='grid grid-rows-2 gap-y-2'>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">Address Line</div>
                                <div className="text-[#333333] text-xs font-bold">: Narayan Peth</div>
                            </div>
                            <div className='flex flex-inline gap-7'>
                                <div className="text-[#333333] text-xs font-normal">Pin Code</div>
                                <div className="text-[#333333] text-xs font-bold">: 411030</div>
                            </div>
                            <div className='flex flex-inline gap-8'>
                                <div className="text-[#333333] text-xs font-normal">Town</div>
                                <div className="text-[#333333] text-xs font-bold">: Pune</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-14'>
                                <div className="text-[#333333] text-xs font-normal">City</div>
                                <div className="text-[#333333] text-xs font-bold">: Pune</div>
                            </div>
                            <div className='flex flex-inline gap-12'>
                                <div className="text-[#333333] text-xs font-normal">State</div>
                                <div className="text-[#333333] text-xs font-bold">: Maharashtra</div>
                            </div>
                            <div className='flex flex-inline gap-4'>
                                <div className="text-[#333333] text-xs font-normal">Country</div>
                                <div className="text-[#333333] text-xs font-bold">: India</div>
                            </div>
                        </div>
                    </div>
                    <div className='border-b  border-gray-300 mt-2 mb-2'></div>
                    <div className='grid grid-rows-2 gap-y-2'>
                        <div className="grid grid-cols-1">
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">Org. Email ID</div>
                                <div className="text-[#333333] text-xs font-bold">: org@gmail.com</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">Gross Income</div>
                                <div className="text-[#333333] text-xs font-bold">: #####</div>
                            </div>
                            <div className='flex flex-inline gap-5'>
                                <div className="text-[#333333] text-xs font-normal">Net Income</div>
                                <div className="text-[#333333] text-xs font-bold">: #####</div>
                            </div>
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">Total Existing EMI's</div>
                                <div className="text-[#333333] text-xs font-bold">: 3</div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Nominee Details */}
                <div className='border border-gray-300 ml-50 mr-50 p-5 rounded-2xl mt-5'>
                    <div className="mb-4 flex flex-inline">
                        <p className="text-base font-normal text-[#333333]">
                            Nominee Details
                        </p>
                        <img
                            src="/img/figma/Icon_pencil.png"
                            alt="add"
                            className="w-5 h-5 ml-[750px]"
                        />
                    </div>
                    <div className='grid grid-rows-3 gap-y-2'>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">Nominee Name</div>
                                <div className="text-[#333333] text-xs font-bold">: Shilpa Raj Kundra</div>
                            </div>
                            <div className='flex flex-inline gap-14'>
                                <div className="text-[#333333] text-xs font-normal">Gender</div>
                                <div className="text-[#333333] text-xs font-bold">: Female</div>
                            </div>
                            <div className='flex flex-inline gap-14'>
                                <div className="text-[#333333] text-xs font-normal">Type</div>
                                <div className="text-[#333333] text-xs font-bold">: Adult</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-12'>
                                <div className="text-[#333333] text-xs font-normal">Percent</div>
                                <div className="text-[#333333] text-xs font-bold">: 80%</div>
                            </div>
                            <div className='flex flex-inline gap-8'>
                                <div className="text-[#333333] text-xs font-normal">Contact No.</div>
                                <div className="text-[#333333] text-xs font-bold">: +91 9234567890</div>
                            </div>
                            <div className='flex flex-inline gap-5'>
                                <div className="text-[#333333] text-xs font-normal">Relationship</div>
                                <div className="text-[#333333] text-xs font-bold">: Wife</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-3'>
                                <div className="text-[#333333] text-xs font-normal">Document No.</div>
                                <div className="text-[#333333] text-xs font-bold">: 1234 1234 1234</div>
                            </div>
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">Document Name</div>
                                <div className="text-[#333333] text-xs font-bold">: Aadhar</div>
                            </div>
                            <div className='flex flex-inline gap-1 '>
                                <div className="text-[#333333] text-xs font-normal">Doc. Uploaded</div>
                                <div className="text-[#333333] text-xs font-bold">: Aadhar ID No. ######## </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Value Added Services */}
                <div className='border border-gray-300 ml-50 mr-50 p-5 rounded-2xl mt-5'>
                    <div className="mb-4 flex flex-inline">
                        <p className="text-base font-normal text-[#333333]">
                            Value Added Services
                        </p>
                        <img
                            src="/img/figma/Icon_pencil.png"
                            alt="add"
                            className="w-5 h-5 ml-[750px]"
                        />
                    </div>
                    <div className='grid grid-rows-2 gap-y-2'>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-11'>
                                <div className="text-[#333333] text-xs font-normal">eStatement</div>
                                <div className="text-[#333333] text-xs font-bold">: Yes</div>
                            </div>
                            <div className='flex flex-inline gap-12'>
                                <div className="text-[#333333] text-xs font-normal">Debit Card</div>
                                <div className="text-[#333333] text-xs font-bold">: Yes</div>
                            </div>
                            <div className='flex flex-inline gap-6'>
                                <div className="text-[#333333] text-xs font-normal">Cheque Book</div>
                                <div className="text-[#333333] text-xs font-bold">: Yes</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-9'>
                                <div className="text-[#333333] text-xs font-normal">SMS Service</div>
                                <div className="text-[#333333] text-xs font-bold">: Yes</div>
                            </div>
                            <div className='flex flex-inline gap-8'>
                                <div className="text-[#333333] text-xs font-normal">Mob. Banking</div>
                                <div className="text-[#333333] text-xs font-bold">: Yes</div>
                            </div>
                            <div className='flex flex-inline gap-8'>
                                <div className="text-[#333333] text-xs font-normal">Net Bnaking</div>
                                <div className="text-[#333333] text-xs font-bold">: Yes</div>
                            </div>
                        </div>
                    </div>
                    <div className='border-b  border-gray-300 mt-2 mb-2'></div>
                    <div className='grid grid-rows-3 gap-y-2'>
                        <div className="grid grid-cols-1">
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">WhatsApp Banking</div>
                                <div className="text-[#333333] text-xs font-bold">: 4/5 Selected</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-6'>
                                <div className="text-[#333333] text-xs font-normal">Transction Alert</div>
                                <div className="text-[#333333] text-xs font-bold">: Yes</div>
                            </div>
                            <div className='flex flex-inline gap-1'>
                                <div className="text-[#333333] text-xs font-normal">Payment Reminder</div>
                                <div className="text-[#333333] text-xs font-bold">: Yes</div>
                            </div>
                            <div className='flex flex-inline gap-2'>
                                <div className="text-[#333333] text-xs font-normal">Account Updates</div>
                                <div className="text-[#333333] text-xs font-bold">: Yes</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3">
                            <div className='flex flex-inline gap-2'>
                                <div className="text-[#333333] text-xs font-normal">Promotional Offers</div>
                                <div className="text-[#333333] text-xs font-bold">: No</div>
                            </div>
                            <div className='flex flex-inline gap-9'>
                                <div className="text-[#333333] text-xs font-normal">Security Alert</div>
                                <div className="text-[#333333] text-xs font-bold">: Yes</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className='border-b  border-gray-300 mb-5'></div>
            <div className='flex flex-inline'>
                <button
                    onClick={goBack}
                    className="px-3 py-2 text-sm font-bold text-[#204FF7] bg-sky-50 rounded-lg ml-10 border border-[#AFAFAF]"
                    >Back
                </button>
                <button
                    className="px-3 py-2 text-sm font-bold text-[#204FF7] bg-sky-50 rounded-lg ml-[550px] border border-[#AFAFAF]"
                    >
                    Save as draft
                </button>
                <button
                    onClick={goNext}
                    className="px-3 py-2 text-sm font-bold bg-[#524EAC] text-white rounded-lg ml-[20px]"
                    >
                    Save and Continue
                </button>

            </div>
        </>
        )}

        {step === 'KYC' && (
        <>
            <h2 className="text-xl font-normal text-[#1B86E9] mb-5">
            KYC
            </h2>
            <div className='ml-50 mr-50 p-3 rounded-2xl font-roboto'>
                <div className="mt-1">
                    <p className="text-[#2E63AE] text-sm font-normal w-[600px]">
                        <strong>Note:</strong> KYC (Know Your Customer) is a mandatory process to verify the identity of the applicant. 
                        This ensures compliance with regulatory requirements and prevents fraud.
                    </p>

                    <h2 className="text-xl font-normal text-gray-800 mt-5 mb-5">
                        Choose KYC Method<span className="text-red-500">*</span>
                    </h2>
                    <p className="text-[#2E63AE] text-sm font-normal w-[600px]">
                        Select your preferred method for document verification
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
  
                        {/* OFFLINE KYC */}
                        <div
                            onClick={() => setKycMethod('OFFLINE')}
                            className={`cursor-pointer rounded-xl border p-4 flex gap-3 w-[300px] 
                            ${kycMethod === 'OFFLINE' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}
                            `}
                        >
                            <input
                            type="radio"
                            checked={kycMethod === 'OFFLINE'}
                            readOnly
                            className="mt-1"
                            />
                            <div>
                            <p className="text-sm font-bold text-[#333333]">Offline KYC</p>
                            <p className="text-xs text-gray-600 mt-1">
                                Upload documents as Aadhaar, PAN etc. for verification.
                            </p>
                            </div>
                        </div>

                        {/* VIDEO KYC */}
                        <div
                            onClick={() => setKycMethod('VIDEO')}
                            className={`cursor-pointer rounded-xl border p-4 flex gap-3 w-[300px]  
                            ${kycMethod === 'VIDEO' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}
                            `}
                        >
                            <input
                            type="radio"
                            checked={kycMethod === 'VIDEO'}
                            readOnly
                            className="mt-1"
                            />
                            <div>
                            <p className="text-sm font-bold text-[#333333]">Video KYC</p>
                            <p className="text-xs text-gray-600 mt-1">
                                Complete verification through live video call with a verification agent.
                            </p>
                            </div>
                        </div>

                    </div>
                    {kycMethod === 'OFFLINE' && (
                    <div className="mt-6 rounded-xl border border-gray-300 p-4">

                        {/* HEADER */}
                        <p className="text-zinc-800 text-base font-normal font-Roboto">Offline KYC</p>

                        <p className="text-sm text-blue-600 mb-4 mt-4">
                        Upload clear images or scanned copies of your identification documents.
                        </p>

                        <div className='border rounded-lg p-4'>
                            <div className="mb-4">
                                <div className='flex flex-inline gap-3'>
                                    <img
                                    src="/img/figma/Icon_id-card.png"
                                    alt="aadhar"
                                    className="w-6 h-6">
                                    </img>
                                    <p className="text-zinc-800 text-sm font-normal font-Roboto mb-3">
                                        Aadhaar Card
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-9">
                                    <OfflineDocUpload
                                        label="Front Side"
                                        docKey="aadhaarFront"
                                        file={uploadedDocs.aadhaarFront}
                                        onUpload={(f) => upload('aadhaarFront', f)}
                                        onPreview={() => preview('aadhaarFront')}
                                        onDelete={() => remove('aadhaarFront')}
                                    />

                                    <OfflineDocUpload
                                        label="Back Side"
                                        docKey="aadhaarBack"
                                        file={uploadedDocs.aadhaarBack}
                                        onUpload={(f) => upload('aadhaarBack', f)}
                                        onPreview={() => preview('aadhaarBack')}
                                        onDelete={() => remove('aadhaarBack')}
                                    />
                                </div>
                            </div>
                            
                        
                            <div className="border-t pt-4">
                                <div className='flex flex-inline gap-3'>
                                    <img
                                    src="/img/figma/Icon_id-card.png"
                                    alt="pan"
                                    className="w-6 h-6">
                                    </img>
                                    <p className="text-zinc-800 text-sm font-normal font-Roboto mb-3">
                                        PAN Card
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-9">
                                    <OfflineDocUpload
                                        label="Front Side"
                                        docKey="panFront"
                                        file={uploadedDocs.panFront}
                                        onUpload={(f) => upload('panFront', f)}
                                        onPreview={() => preview('panFront')}
                                        onDelete={() => remove('panFront')}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    )}
                    {kycMethod === 'VIDEO' && (
                    <div className="mt-6 rounded-xl border border-gray-300 p-4">

                        {/* HEADER */}
                        <p className="text-sm font-bold text-[#333333]">Video KYC</p>

                        <p className="text-sm text-blue-600 mb-4 mt-4">
                        Complete verification through a live video call with a verification agent
                        </p>
                        <div className="border rounded-lg p-4 mb-4 font-roboto">
                            <p className="text-sm font-bold text-gray-800 mb-3 font-roboto">
                                Before you begin...
                            </p>
                            <div 
                                className="w-100 justify-start text-black text-sm font-normal font-roboto leading-6"
                                >1. Ensure you have a stable internet connection.<br/>
                                2. Keep your original Aadhar card and Pan card ready for verification.<br/>
                                3. Ensure you are in a well-lit area with minimal background noise.<br/>
                                4. The process may take approximately 5-10 minutes to complete.
                            </div>
                        </div>
                        {startVideoKyc && (
                            <VideoKycPopup
                                onClose={() => {
                                    setStartVideoKyc(false)
                                    setVkycPopup(true)
                                }}
                            />
                        )}
                    </div>
                    )}
                </div>
            </div>

            <div className='border-b  border-gray-300 mb-5'></div>
            <div className="flex flex-inline items-center">
            <button
                onClick={goBack}
                className="px-3 py-2 text-[#204FF7] text-sm font-bold bg-sky-50 rounded-lg ml-10 border border-[#AFAFAF]"
            >
                Back
            </button>
            <button
                onClick={() => {
                // draft save logic (API / localStorage later)
                console.log('Saved as draft')
                }}
                className="px-4 py-2 text-sm font-bold rounded-lg text-[#204FF7] ml-[550px] bg-gray-100 border border-gray-300"
            >
                Save as Draft
            </button>

            {/* CONDITIONAL THIRD BUTTON */}
            {kycMethod === 'OFFLINE' ? (
                <button
                onClick={goNext}
                disabled={!isOfflineKycComplete}
                className={`px-8 py-2 text-sm font-bold rounded-lg text-white ml-5
                    ${
                    isOfflineKycComplete
                        ? 'bg-[#524EAC]'
                        : 'bg-gray-300 cursor-not-allowed'
                    }
                `}
                >
                Proceed
                </button>
            ) : (
                <button
                onClick={() => setStartVideoKyc(true)}
                className="py-2 px-2 text-sm font-bold rounded-lg text-white bg-[#524EAC] ml-5"
                >
                Start Video KYC Process
                </button>
            )}
            </div>

        </>
        )}
        {step === 'ApplicationStatus' && (
        <>
            <h2 className="text-xl font-normal text-[#1B86E9] mb-5">
            Application Status
            </h2>
            <div className='ml-50 mr-50 p-3 rounded-2xl font-roboto'>
                <div className="mt-1"> 
                    <div className="flex items-center mb-6">
                        <p className="text-[#2E63AE] text-xs font-normal w-[550px]">
                            Track your application progress and status
                        </p>
                        <p className="text-[#333333] text-sm font-normal border border-gray-300 rounded-2xl p-2">
                            Last updated Date & Time{' '}
                            <span className="text-sm font-bold text-[#333333] ml-3">{formattedDateTime}</span>
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mt-10">

                        {/* CARD 1 – KYC STATUS */}
                        <div className="rounded-xl border p-4 flex flex-col gap-3 bg-[#F1F8FD]">
                            <div className='outline outline-[#204FF7] rounded-full w-fit p-1 ml-10 mb-3'>
                                <img
                                src="/img/figma/KYC Success.png"
                                alt="KYC Status"
                                className="w-3 h-3"
                                />
                            </div>
                            <div>
                            <p className="text-sm font-normal text-[#333333]">KYC Status</p>
                                <p className="text-sm font-bold text-[#333333]">Completed</p>
                            </div>
                        </div>
            
                        {/* CARD 2 – APPLICATION ID */}
                        <div className="rounded-xl border p-4 flex flex-col gap-3 bg-[#F1F8FD]">
                            <div className='ml-10 '>
                                <img
                                src="/img/figma/User Details.png"
                                alt="Application ID"
                                className="w-8 h-8"
                                />
                            </div>
                            <div>
                            <p className="text-sm font-normal text-[#333333]">Application ID</p>
                            <p className="text-sm font-bold text-[#333333]">XXXXXXX</p>
                            </div>
                        </div>

                        {/* CARD 3 – DSA AGENT */}
                        <div className="rounded-xl border p-4 flex flex-col gap-3 bg-[#F1F8FD]">
                            <div className='ml-10 '>
                                <img
                                src="/img/figma/User Onboarding.png"
                                alt="DSA Agent"
                                className="w-8 h-8"
                                />
                            </div>
                            <div>
                            <p className="text-sm font-normal text-[#333333]">DSA Agent name</p>
                            <p className="text-sm font-bold text-[#333333]">Navin Kumar</p>
                            </div>
                        </div>

                        {/* CARD 4 – KYC TIME */}
                        <div className="rounded-xl border p-4 flex flex-col gap-3 bg-[#F1F8FD] w-[350px]" >
                            <div className='ml-10'>
                                <img
                                src="/img/figma/Icon_Date.png"
                                alt="KYC Time"
                                className="w-10 h-10"
                                />
                            </div>
                            <div className='flex flex-inline '>
                                <div>
                                    <p className="text-sm font-normal text-[#333333]">KYC Created on</p>
                                    <p className="text-sm font-bold text-[#333333]">
                                        {formattedDateTime}
                                    </p>
                                </div>
                                <div className="w-7 h-0 origin-top-left rotate-90 outline outline-1 outline-offset-[-0.50px] outline-zinc-300 ml-4"></div>
                                <div>
                                    <p className="text-sm font-normal text-[#333333]">KYC Completed on</p>
                                    <p className="text-sm font-bold text-[#333333]">
                                        {formattedDateTime}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='border-b  border-gray-300 mb-5 mt-[100px]'></div>
            <div className='flex flex-inline'>
                <button
                    onClick={goBack}
                        className="px-3 py-2 text-[#204FF7] text-sm font-bold bg-sky-50 rounded-lg ml-10 border border-[#AFAFAF]"
                    >Back
                </button>
                <button
                    className="px-3 py-2 text-[#204FF7] text-sm font-bold bg-sky-50 rounded-lg ml-[550px] border border-[#AFAFAF]"
                    >
                    Save as draft
                </button>
                <button
                    onClick={() => setShowCompletedPopup(true)}
                    className="px-3 py-2 bg-[#524EAC] text-sm font-bold text-white rounded-lg ml-[20px]"
                    >
                    Submit
                </button>

            </div>
        </>
        )}
        
      </div>
        {/*onClick for verify button for OTP */}
        {showOtp && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white border border-gray-200 rounded-xl p-6 w-[420px]">
            <div className="flex justify-between mb-4">
                <div>
                <h3 className="text-sky-800 text-2xl font-Poppins font-normal">
                    OTP Verification
                </h3>
                <p className="text-sm text-[#2E63AE] mt-2">
                    The OTP sent to your registered contact
                </p>
                </div>
                <button onClick={closeOtpPopup} className="text-gray-500">✕</button>
            </div>

            <div className="flex gap-2 justify-center mb-4">
                {otp.map((v, i) => (
                <input
                    key={i}
                    ref={(el) => (otpRefs.current[i] = el)}
                    maxLength={1}
                    value={v}
                    onChange={(e) => handleOtpChange(e.target.value, i)}
                    className="w-10 h-10 text-center text-lg border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500"
                />
                ))}
            </div>

            <div className="flex justify-between mb-4">
                <button onClick={resendOtp} className="text-blue-600 text-sm">
                Resend OTP?
                </button>
                <span className="text-sm">
                00:{timeLeft.toString().padStart(2, '0')}
                </span>
            </div>

            <button
                onClick={verifyOtp}
                disabled={otp.join('').length !== 6}
                className={`w-full py-3 rounded-lg ${
                otp.join('').length === 6
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-100 cursor-not-allowed'
                }`}
            >
                Continue
            </button>
            </div>
        </div>
        )}
         {/*onClick for submit button when form complete */}
        {showCompletedPopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-[#F3FAFF] rounded-[30px] p-[20px] w-[900px] relative">
            {/* HEADER */}
            <div className="flex flex-col items-center mb-3">
                <img
                src="/img/figma/Icon_Success1.png"
                alt="Success"
                className="w-12 h-12 mb-3"
                />
                <h2 className="text-2xl font-normal text-[#105399]">
                Onboarding Process Completed
                </h2>
                <p className="text-xs text-gray-600 mt-1 text-center">
                Your onboarding process has been successfully completed.
                The details have been sent to the checker.
                </p>
            </div>

            {/* CUSTOMER CARD */}
            <div className="bg-white rounded-2xl border p-5 mb-6 ml-10 mr-10 h-[400px] overflow-y-auto">

                {/* USER INFO */}
                <div className="flex items-center gap-4 mb-4">
                    <img
                        src="/img/figma/CusPhoto.png"
                        className="w-28 h-28 rounded-full"
                    />
                    <div>
                        <p className="font-bold text-[#333333] text-xl">
                        Ramesh Gopal Thorat
                        </p>
                        <p className="text-xs text-[#333333] font-normal mt-2">
                        User Name : <span className='text-xs text-[#333333] font-bold'>Ramesh Thorat</span>
                        </p>
                        <div className="w-[500px] flex flex-inline bg-gray-200 h-2 rounded-full mt-5">
                          <div className="bg-[#00CAB3] h-2 rounded-full w-[95%] " />
                            <div className="text-[12px]  text-gray-500 mt-2">
                                95% Profile Completed
                            </div>
                        </div>
                    </div>
                </div>

                {/* CONTACT DETAILS */}
                <div className="mb-1 mt-5 flex flex-inline">
                    <p className="text-base font-normal text-[#333333] mb-1">
                        Contact Details
                    </p>
                    <img
                        src="/img/figma/Icon_pencil.png"
                        alt="add"
                        className="w-5 h-5 ml-[550px]"
                    />
                </div>
                <div className="grid grid-cols-2 gap-x-1 gap-y-1">
                    <div className='flex flex-inline gap-10'>
                        <div className="text-[#333333] text-xs font-normal">Email</div>
                        <div className="text-[#333333] text-xs font-bold">: rthorat@gmail.com</div>
                    </div>
                    <div className='flex flex-inline gap-10'>
                        <div className="text-[#333333] text-xs font-normal">Phone</div>
                        <div className="text-[#333333] text-xs font-bold">: +91 9834567890</div>
                    </div>
                    
                </div>
                <div className='flex flex-inline gap-6 mt-1'>
                        <div className="text-[#333333] text-xs font-normal">Address</div>
                        <div className="text-[#333333] text-xs font-bold">
                            : Plot 12/A, Chandribhaga Colony, Near twin tower, Ravet, Dehu road, Pune 411 023
                        </div>
                    </div>
                <div className='border-b  border-gray-300 mb-2 mt-2 '></div>

                {/* PERSONAL DETAILS */}
                <div className="mb-1 flex flex-inline">
                    <p className="text-base font-normal text-[#333333] mb-1">
                        Personal Details
                    </p>
                    <img
                        src="/img/figma/Icon_pencil.png"
                        alt="add"
                        className="w-5 h-5 ml-[540px]"
                    />
                </div>
                <div className="grid grid-cols-2 gap-x-1 gap-y-1">
                    <div className='flex flex-inline gap-14'>
                        <div className="text-[#333333] text-xs font-normal">DOB</div>
                        <div className="text-[#333333] text-xs font-bold">: 12/08/1990</div>
                    </div>
                    <div className='flex flex-inline gap-7'>
                        <div className="text-[#333333] text-xs font-normal">Marital status</div>
                        <div className="text-[#333333] text-xs font-bold">: Married</div>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-x-1 gap-y-1 mt-1">
                    <div className='flex flex-inline gap-4'>
                        <div className="text-[#333333] text-xs font-normal">Qualification</div>
                        <div className="text-[#333333] text-xs font-bold">: BCom</div>
                    </div>
                    <div className='flex flex-inline gap-10'>
                        <div className="text-[#333333] text-xs font-normal">Occupation</div>
                        <div className="text-[#333333] text-xs font-bold">: Self Employed</div>
                    </div>
                </div>
                <div className='flex flex-inline gap-2 mt-1'>
                        <div className="text-[#333333] text-xs font-normal">Home Branch</div>
                        <div className="text-[#333333] text-xs font-bold">
                            : Plot 12/A, Chandribhaga Colony, Near twin tower, Ravet, Dehu road, Pune 411 023
                        </div>
                    </div>
                <div className='border-b  border-gray-300 mb-2 mt-2'></div>

                {/* Documentation */}
                <div className="mb-1 flex flex-inline">
                    <p className="text-base font-normal text-[#333333] mb-1">
                        Documentation
                    </p>
                    <img
                        src="/img/figma/Icon_pencil.png"
                        alt="add"
                        className="w-5 h-5 ml-[550px]"
                    />
                </div>
                <div className="grid grid-cols-3 gap-x-1 gap-y-1">
                    <div className='flex flex-inline gap-2'>
                        <div className="text-[#333333] text-xs font-normal">Aadhar Card</div>
                        <div className="text-[#333333] text-xs font-bold">: XXXX XXXX 1234</div>
                    </div>
                    <div className='flex flex-inline gap-2'>
                        <div className="text-[#333333] text-xs font-normal">PAN Card</div>
                        <div className="text-[#333333] text-xs font-bold">: XXXXXX1234</div>
                    </div>
                    <div className='flex flex-inline gap-2'>
                        <div className="text-[#333333] text-xs font-normal">KYC</div>
                        <div className="text-[#333333] text-xs font-bold">: <span className='text-[#00CAB3]'>Completed </span>(Online)</div>
                    </div>
                </div>
                <div className='border-b  border-gray-300 mb-2 mt-2'></div>

                {/* Family Details */}
                <div className="mb-1 flex flex-inline">
                    <p className="text-base font-normal text-[#333333] mb-1">
                        Family Details
                    </p>
                    <img
                        src="/img/figma/Icon_pencil.png"
                        alt="add"
                        className="w-5 h-5 ml-[560px]"
                    />
                </div>
                <div className="grid grid-cols-3 gap-x-1 gap-y-1">
                    <div className='flex flex-inline gap-2'>
                        <div className="text-[#333333] text-xs font-normal">Annual Income</div>
                        <div className="text-[#333333] text-xs font-bold">: 20 Lakh to 25 Lakh</div>
                    </div>
                    <div className='flex flex-inline gap-2'>
                        <div className="text-[#333333] text-xs font-normal">Mother Name</div>
                        <div className="text-[#333333] text-xs font-bold">: Radha</div>
                    </div>
                    <div className='flex flex-inline gap-2'>
                        <div className="text-[#333333] text-xs font-normal">Father Name</div>
                        <div className="text-[#333333] text-xs font-bold">: Gopal</div>
                    </div>
                </div>
            </div>
            

            {/* FOOTER */}
            <div className="text-center text-xs text-[#333333] mb-4">
                Do You want to continue with any activity with this Customer?
                <br />
                If Yes, Tap on <span className='text-sm font-semibold'>‘Proceed to Activity’</span>. Or Tap on <span className='text-sm font-semibold'>‘Close’</span> to back to Main screen.
            </div>

            <div className="flex justify-center gap-7">
                <button
                    onClick={() => {
                        setShowCompletedPopup(false)
                        navigate('/existing-customers')
                    }}
                    className="px-6 py-2 border border-[#AFAFAF] rounded-lg text-sm font-bold text-[#204FF7] bg-sky-50"
                    >
                    Proceed to Activity
                </button>
                <button
                onClick={() => setShowCompletedPopup(false)}
                className="px-6 py-2 bg-[#524EAC] text-white rounded-lg"
                >
                Close
                </button>
            </div>
            </div>
        </div>
        )}
        {/* Need to give onClick for button when VKYC complete */}
        {vkycPopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-[#F3FAFF] rounded-[30px] p-[20px] w-[500px] h-[450px]relative">
            {/* HEADER */}
            <div className="flex flex-col items-center mb-3">
                <img
                src="/img/figma/Icon_Success1.png"
                alt="Success"
                className="w-10 h-10 mb-3"
                />
                <h2 className="text-2xl font-normal text-[#204FF7]">
                V-KYC Completed
                </h2>
                <p className="text-sm text-gray-600 mt-1 text-center">
                Your Video KYC has been successfully completed, The verification details have been sent to the checker.
                </p>
            </div>
            <div className="flex flex-col mt-10">
                <div className='flex flex-inline gap-20 ml-[50px]'>
                    <div className="text-gray-700 font-medium">Reference Number</div>
                    <div className="text-[#000000] font-bold">VKYC 969692</div>
                </div>
                <div className='border-b  border-gray-300 mb-2 mt-2'></div>
                <div className='flex flex-inline gap-10 ml-[50px]'>
                    <div className="text-gray-700 font-medium">Estimated Disbursement</div>
                    <div className="text-[#00CAB3] font-semibold">Within 24 hours</div>
                </div>
            </div>
            <div className="flex justify-center gap-7 mt-20">
                <button
                onClick={() => {
                setVkycPopup(false)
                goNext()
                }}
                className="px-6 py-2 bg-[#524EAC] text-white rounded-lg"
                >
                Close
                </button>
            </div>
            </div>
        </div>
        )}
        {/*onClick for button back on personal information step  */}
        {warningPopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-[#F3FAFF] rounded-[30px] p-[20px] w-[450px] h-[315px] relative">
            {/* HEADER */}
            <div className="flex flex-col items-center mb-3">
                <img
                src="/img/figma/Warning_Icon.png"
                alt="Success"
                className="w-10 h-10 mb-3"
                />
                <h2 className="text-2xl font-normal text-[#105399] mb-8">
                Are you sure...
                </h2>
                <p className="text-sm text-gray-600 mt-1 text-center font-semibold">
                You want to Go Back to main Customer Onboarding Page?
                <br />
                <br />
                On tap ‘Yes’ you may loos the data that you have updated.
                <br />
                Or, to Save data tap on ‘Save as Draft’.
                </p>
            </div>
            <div className='flex flex-inline gap-5 mt-10'>
                <button
                    onClick={() => {
                        setWarningPopup(false)
                        navigate('/customer-onboarding')
                    }}
                    className="px-3 py-2 ml-10 text-[#204FF7] bg-sky-50 rounded-lg border border-[#AFAFAF]"
                    >
                    Yes
                </button>
                <button
                    onClick={() => {
                        console.log('Draft saved')
                        navigate('/customer-onboarding')
                    }}
                    className="px-3 py-2 ml-10 text-[#204FF7] bg-sky-50 rounded-lg border border-[#AFAFAF]"
                    >
                    Save as draft
                </button>
                <button
                    onClick={() => setWarningPopup(false)}
                    className="px-3 py-2 ml-10 bg-[#524EAC] text-white rounded-lg"
                    >
                    Close
                </button>
            </div>
            </div>
        </div>
        )}
    </div>
  );
};
export default CreateCustomerFull;