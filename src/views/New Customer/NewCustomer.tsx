import { useState } from 'react'
import AadhaarModal from './AadharModal'
import AadhaarOtpModal from './AadhaarOtpModal'
import PanModal from './PanModal'

export default function NewCustomerFlow({ open, onClose }: any) {
  const [showOtp, setShowOtp] = useState(false)
  const [showPan, setShowPan] = useState(false)

  if (!open && !showOtp && !showPan) return null

  return (
    <>
      {open && (
        <AadhaarModal
          onClose={onClose}
          onVerified={() => {
            onClose()
            setShowOtp(true)
          }}
        />
      )}

      {showOtp && (
        <AadhaarOtpModal
          onClose={() => setShowOtp(false)}
          onSuccess={() => {
            setShowOtp(false)
            setShowPan(true)
          }}
        />
      )}

      {showPan && (
        <PanModal
          onClose={() => {
            setShowPan(false)
            onClose()
          }}
        />
      )}
    </>
  )
}

