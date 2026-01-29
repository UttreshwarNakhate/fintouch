import { setCurrentPageTitle, useAppDispatch } from '@/store'
import React, { useEffect, useMemo, useState } from 'react'

type CustomerStatus = 'IN_PROGRESS' | 'APPROVED' | 'REJECTED'

interface Customer {
  id: number
  applicationId: string
  name: string
  phone: string
  status: CustomerStatus
}

//Static Data
const CUSTOMERS: Customer[] = [
  { id: 1, applicationId: '123458912', name: 'Nilesh Choudhary', phone: '+91 9845672345', status: 'IN_PROGRESS' },
  { id: 2, applicationId: '989458945', name: 'Navin Kumar', phone: '+91 8867590342', status: 'IN_PROGRESS' },
  { id: 3, applicationId: '345867867', name: 'Yogendra Shekhawat', phone: '+91 9745672347', status: 'APPROVED' },
  { id: 4, applicationId: '989054345', name: 'Dipak Khalate', phone: '+91 9895672343', status: 'IN_PROGRESS' },
  { id: 5, applicationId: '345376557', name: 'Sunny Patil', phone: '+91 9812672344', status: 'REJECTED' },
  { id: 6, applicationId: '234265678', name: 'Kalidas Deshpande', phone: '+91 7745672343', status: 'APPROVED' },
  { id: 7, applicationId: '577980022', name: 'Gurudas Kumar', phone: '+91 8795672345', status: 'APPROVED' },
  { id: 8, applicationId: '345867868', name: 'Yogesh Gaikwad', phone: '+91 7745672246', status: 'APPROVED' },
  { id: 9, applicationId: '989054349', name: 'Dipali Sonwane', phone: '+91 8795872345', status: 'IN_PROGRESS' },
  { id: 10, applicationId: '123458914', name: 'Nikhil Deshpande', phone: '+91 9995672340', status: 'IN_PROGRESS' },
  { id: 11, applicationId: '123458915', name: 'Rohini Rajput', phone: '+91 8995672345', status: 'IN_PROGRESS' },
  { id: 12, applicationId: '345376550', name: 'Suresh Patil', phone: '+91 8795678847', status: 'REJECTED' },
  { id: 13, applicationId: '123458918', name: 'Aasha Choudhary', phone: '+91 8895672346', status: 'IN_PROGRESS' },
  { id: 14, applicationId: '345376552', name: 'Rohit Deshmukh', phone: '+91 9795672342', status: 'REJECTED' },
  { id: 15, applicationId: '577980028', name: 'Uttreshwar Singh', phone: '+91 8995672341', status: 'APPROVED' }
]

const STATUS_CONFIG: Record<CustomerStatus,{ label: string; color: string; icon: string }> = {
  IN_PROGRESS: {
    label: 'In-Progress',
    color: 'text-[#DF8610] bg-orange-100',
    icon: 'img/figma/Inprogress.png',
  },
  APPROVED: {
    label: 'Approved',
    color: 'text-[#00C49D] bg-green-100',
    icon: 'img/figma/Approved.png',
  },
  REJECTED: {
    label: 'Rejected',
    color: 'text-[#FF2C2C] bg-red-100',
    icon: 'img/figma/Rejected1.png',
  },
}

const CustomerOnboarding: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ALL' | CustomerStatus>('ALL')
  const dispatch = useAppDispatch()

  const filteredCustomers = useMemo(() => {
    if (activeTab === 'ALL') return CUSTOMERS
    return CUSTOMERS.filter(c => c.status === activeTab)
  }, [activeTab])

  const TabButton = ({
    label,
    value
  }: {
    label: string
    value: 'ALL' | CustomerStatus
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

  useEffect(() => {
    dispatch(setCurrentPageTitle('Customer Onboarding'))
  }, [])

  return (
    <div className="h-full min-h-0 flex flex-col rounded-2xl font-Roboto">
      <div className="flex gap-3 mb-5 font-Roboto shrink-0">
        <TabButton label="All" value="ALL" />
        <TabButton label="In-Progress" value="IN_PROGRESS" />
        <TabButton label="Approved" value="APPROVED" />
        <TabButton label="Rejected" value="REJECTED" />
      </div>

      {/* Table */}
      <div className="flex-1 min-h-0 overflow-y-auto rounded-2xl border">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left text-sm text-gray-500 border-b font-normal">
              <th className="py-3 text-center">Sr.No.</th>
              <th className="py-3">Application ID</th>
              <th className="py-3">Customer Name</th>
              <th className="py-3">Contact Number</th>
              <th className="py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map((customer, index) => (
              <tr
                key={customer.id}
                className="border-b last:border-b-0  text-zinc-900 text-sm font-semibold hover:bg-gray-50"
              >
                <td className="py-3 text-center">{index + 1}</td>

                <td className="py-3 text-[#0238f8] font-semibold cursor-pointer">
                  {customer.applicationId}
                </td>

                <td className="py-3 text-zinc-900 text-sm font-semibold">{customer.name}</td>

                <td className="py-3 flex items-center gap-3  text-zinc-900 font-semibold ">
                  {customer.phone}
                  <button className="bg-[#00C49D] text-white text-xs px-3 py-1 rounded-md">
                    Call
                  </button>
                </td>

                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={STATUS_CONFIG[customer.status].icon}
                      alt={STATUS_CONFIG[customer.status].label}
                      className="w-6 h-6"
                    />
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_CONFIG[customer.status].color}`}>
                      {STATUS_CONFIG[customer.status].label}
                    </span>
                  </div>
                </td>
              </tr>
            ))}

            {filteredCustomers.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-10 text-gray-400">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CustomerOnboarding
