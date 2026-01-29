import { useState } from "react"
import { Modal } from "./Modal"
import StepIndicator from "./StepIndicator"
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

export default function AadhaarModal({ onClose, onVerified }: any) {
  const [aadhaar, setAadhaar] = useState('')

  const formatAadhaar = (v: string) =>
    v.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim()

  const AadhaarSchema = Yup.object({
    aadhaar: Yup.string()
      .required('Aadhaar number is required')
      .test('len', 'Aadhaar must be 12 digits', (val) =>
        val ? val.replace(/\s/g, '').length === 12 : false
      ),
  })

  return (
    <Modal title="Create New Customer" onClose={onClose} className="w-auto bg-white rounded-[30px] p-8">
      <div className="bg-[#F1F8FD] p-6 rounded-3xl mt-20">

        <StepIndicator step="AADHAAR" />

        <Formik
          initialValues={{ aadhaar: '' }}
          validationSchema={AadhaarSchema}
          onSubmit={(values) => {
            onVerified(values.aadhaar)
          }}
        >
          {({ values, setFieldValue, isValid }) => (
            <Form>

              <label className="text-zinc-800 text-xs font-normal font-Roboto">
                Aadhaar number <span className="text-red-600">*</span>
              </label>

              <div className="flex gap-3 mt-2">
                <Field
                  name="aadhaar"
                  render={({ field }: any) => (
                    <input
                      {...field}
                      maxLength={14}
                      placeholder="Enter here"
                      className="flex-1 px-4 py-3 border border-[#888888] rounded-lg bg-transparent w-80"
                      value={values.aadhaar}
                      onChange={(e) =>
                        setFieldValue('aadhaar', formatAadhaar(e.target.value))
                      }
                    />
                  )}
                />

                <button
                  type="submit"
                  disabled={values.aadhaar.replace(/\s/g, '').length !== 12}
                  className="px-5 border-2 border-indigo-700 text-indigo-700 font-semibold rounded-lg disabled:opacity-50"
                >
                  Verify with OTP
                </button>
              </div>

              <ErrorMessage
                name="aadhaar"
                component="div"
                className="text-red-500 text-xs mt-1"
              />

            </Form>
          )}
        </Formik>

      </div>
    </Modal>
  )
}
