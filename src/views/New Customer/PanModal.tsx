import { useState } from 'react'
import { Modal } from './Modal'
import StepIndicator from './StepIndicator'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { useNavigate } from 'react-router-dom'

export default function PanModal({ onClose, onConfirm }: any) {
  const [verifiedData, setVerifiedData] = useState<any>(null)
  const navigate = useNavigate()

  const PanSchema = Yup.object({
    pan: Yup.string()
      .required('PAN number is required')
      .matches(
        /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
        'Invalid PAN format'
      ),
  })

  const handleVerifyPan = (pan: string) => {
    setVerifiedData({
      name: 'Ramesh Gopal Thorat',
      dob: '15/08/1998',
      gender: 'Male',
    })
  }


  const handleConfirm = () => {
    onConfirm?.()
    onClose()
    navigate('/create-customer-full')
  }

  return (
    <Modal title="Create New Customer" onClose={onClose} className="w-auto bg-white rounded-[30px] p-8">
      <div className="bg-[#F1F8FD] p-8 rounded-3xl mt-10">

        <StepIndicator step="PAN" />

        <Formik
          initialValues={{ pan: '' }}
          validationSchema={PanSchema}
          onSubmit={() => {}}
        >
          {({ values, setFieldValue, errors, touched, isValid }) => (
            <Form>

              {/* PAN INPUT */}
              <label className="text-zinc-800 text-xs font-normal font-Roboto">
                Pan card number <span className="text-red-600">*</span>
              </label>

              <div className="flex gap-3 mt-2 relative">
                <div className="relative flex-1">
                  <Field
                    name="pan"
                    render={({ field }: any) => (
                      <input
                        {...field}
                        maxLength={10}
                        placeholder="Enter here"
                        className="w-full px-4 py-3 border border-[#888888] rounded-lg bg-transparent uppercase pr-10"
                        value={values.pan}
                        onChange={(e) =>
                          setFieldValue('pan', e.target.value.toUpperCase())
                        }
                      />
                    )}
                  />

                  {values.pan && (
                    <button
                      type="button"
                      onClick={() => {
                        setFieldValue('pan', '')
                        setVerifiedData(null)
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-black text-xs font-bold border-2 border-black rounded-full px-1"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  disabled={!isValid}
                  onClick={() => handleVerifyPan(values.pan)}
                  className="px-5 border-2 border-indigo-700 text-indigo-700 font-semibold rounded-lg disabled:opacity-50"
                >
                  Verify Details
                </button>
              </div>

              <ErrorMessage
                name="pan"
                component="div"
                className="text-red-500 text-xs mt-1"
              />

              {/* VERIFIED DETAILS */}
              <div className="bg-transparent border border-zinc-300 rounded-xl text-zinc-800 text-sm font-normal font-Roboto p-3 mt-2">
                <p className="mb-2">
                  Details as per Pan card
                </p>

                <div className="grid grid-cols-4">

                  <div className="col-span-2 pr-6">
                    <p className="text-sm mb-1">Full name</p>
                    <p className="font-bold">
                      {verifiedData?.name || '--'}
                    </p>
                  </div>

                  <div className="px-6 border-l border-gray-300">
                    <p className="text-sm mb-1">Date of Birth</p>
                    <p className="font-bold">
                      {verifiedData?.dob || '--'}
                    </p>
                  </div>

                  <div className="pl-6 border-l border-gray-300">
                    <p className="text-sm mb-1">Gender</p>
                    <p className="font-bold">
                      {verifiedData?.gender || '--'}
                    </p>
                  </div>

                </div>

              </div>

              <button
                type="button"
                disabled={!verifiedData}
                onClick={handleConfirm}
                className={`w-full py-3 rounded-xl text-white font-semibold mt-6
                  ${verifiedData
                    ? 'bg-[#524EAC] hover:bg-violet-800'
                    : 'bg-indigo-300 cursor-not-allowed'
                  }`}
              >
                Confirm Pan card details
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </Modal>
  )
}
