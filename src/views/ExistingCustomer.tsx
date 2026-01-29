
import { setCurrentPageTitle, useAppDispatch } from '@/store'
import React, { useEffect, useRef, useState } from 'react'

type CustomerStatus = 'Active' | 'In-active'

interface Customer {
  customerId: string
  crnNo: string
  accountNo: string
  name: string
  contactNo: string
  status: CustomerStatus
}

const CUSTOMER_DATA: Customer[] = [
  {
    customerId: '123458912',
    crnNo: '1234567890',
    accountNo: '867564345261',
    name: 'Nilesh Choudhary',
    contactNo: '+91 9845672345',
    status: 'Active',
  },
  {
    customerId: '123458913',
    crnNo: '2234567890',
    accountNo: '867567345261',
    name: 'Nilkanth Patil',
    contactNo: '+91 9983451111',
    status: 'Active',
  },
  {
    customerId: '123458914',
    crnNo: '3234567890',
    accountNo: '957564345261',
    name: 'Nilambri Nene',
    contactNo: '+91 8894562222',
    status: 'Active',
  },
  {
    customerId: '123458915',
    crnNo: '4234567890',
    accountNo: '123564345261',
    name: 'Nilambri Oberoi',
    contactNo: '+91 7785673333',
    status: 'Active',
  },
  {
    customerId: '123458916',
    crnNo: '5234567890',
    accountNo: '678943345612',
    name: 'Rohit Sharma',
    contactNo: '+91 9676784444',
    status: 'In-active',
  },
  {
    customerId: '123458917',
    crnNo: '6234567890',
    accountNo: '867574345261',
    name: 'Sneha Kulkarni',
    contactNo: '+91 8567895555',
    status: 'Active',
  },
  {
    customerId: '123458918',
    crnNo: '7234567890',
    accountNo: '457564345261',
    name: 'Amit Verma',
    contactNo: '+91 8458906666',
    status: 'Active',
  },
  {
    customerId: '123458919',
    crnNo: '8234567890',
    accountNo: '678675643452',
    name: 'Pooja Mehta',
    contactNo: '+91 9849017777',
    status: 'Active',
  },
  {
    customerId: '123458920',
    crnNo: '9234567890',
    accountNo: '867564345267',
    name: 'Kunal Shah',
    contactNo: '+91 9230128888',
    status: 'In-active',
  },
  {
    customerId: '123458921',
    crnNo: '1034567890',
    accountNo: '987667895432',
    name: 'Riya Joshi',
    contactNo: '+91 8821239999',
    status: 'Active',
  },
  {
    customerId: '123458922',
    crnNo: '1134567890',
    accountNo: '234554326789',
    name: 'Arjun Malhotra',
    contactNo: '+91 9982221111',
    status: 'Active',
  },
  {
    customerId: '123458923',
    crnNo: '1235567890',
    accountNo: '678954321896',
    name: 'Priya Singh',
    contactNo: '+91 8873332222',
    status: 'Active',
  },
  {
    customerId: '123458924',
    crnNo: '1334567890',
    accountNo: '878765654321',
    name: 'Suresh Iyer',
    contactNo: '+91 9764443333',
    status: 'In-active',
  },
  {
    customerId: '123458925',
    crnNo: '1434567890',
    accountNo: '997867342567',
    name: 'Anita Deshpande',
    contactNo: '+91 9655554444',
    status: 'Active',
  },
  {
    customerId: '123458926',
    crnNo: '1534567890',
    accountNo: '235678543234',
    name: 'Vikram Rao',
    contactNo: '+91 9546665555',
    status: 'Active',
  },
]

const ExistingCustomer: React.FC = () => {
  const [search, setSearch] = useState('')
  const [results, setResults] = useState<Customer[]>(CUSTOMER_DATA)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)

  const dispatch = useAppDispatch()

    useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
        ) {
        setOpenMenu(null)
        }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () =>
        document.removeEventListener('mousedown', handleClickOutside)
    }, [])

  useEffect(() => {
    if (!search.trim()) {
      setResults(CUSTOMER_DATA)
      return
    }

    const value = search.toLowerCase()
    const filtered = CUSTOMER_DATA.filter((c) =>
      c.name.toLowerCase().includes(value) ||
      c.contactNo.includes(value) ||
      c.customerId.includes(value) ||
      c.accountNo.toLowerCase().includes(value) ||
      c.crnNo.includes(value)
    )

    setResults(filtered)
  }, [search])

  useEffect(() => {
    dispatch(setCurrentPageTitle('Existing Customers'))
  }, [])

    const clearAll = () => {
    setSearch('')
    setResults([])
    setOpenMenu(null)
    }

  return (
    <>
    <div className="bg-white rounded-2xl p-6 shadow-sm pl-20 pr-20 font-roboto">

      {/* Search Bar */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Search by Customer name, Contact No., Customer ID, Account No., CRN No."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-12 rounded-full border border-blue-400 px-6 pr-20 text-sm focus:outline-none"
        />

        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-200 rounded-full p-1"
          >
            <img src="/img/figma/Icon_close2.png" alt="clear" className="w-8 h-8 gap-8" />
          </button>
        )}

        <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#427DB3] rounded-full p-2">
          <img src="/img/figma/Search icon.png" alt="search" className="w-6  h-6" />
        </button>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <p className="text-medium text-gray-800 text-lg">
          Recent 20 search result
        </p>
        <button
          onClick={clearAll}
          className="text-sm text-blue-600 font-semibold"
        >
          Clear All
        </button>
      </div>

      {/* Empty State */}
      {results.length === 0 && (
        <p className="text-center text-[#626262] mt-20">
          No Recent Search data available.
        </p>
      )}

      {/* Table */}
      {results.length > 0 && (
        <div className=" rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-zinc-600 font-roboto">
              <tr>
                <th className="px-4 py-3 text-left">Customer ID</th>
                <th className="px-4 py-3 text-left">CRN No</th>
                <th className="px-4 py-3 text-left">Customer Name</th>
                <th className="px-4 py-3 text-left">Contact Number</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>

            <tbody>
              {results.map((customer) => (
               
                <tr
                    key={customer.customerId + customer.accountNo}
                    className={`border-t ${
                        customer.status === 'In-active'
                        ? 'opacity-50 bg-gray-50'
                        : ''
                    }`}
                >
                  <td className="px-4 py-3 text-blue-600 font-semibold font-Roboto">
                    {customer.customerId}
                  </td>
                  <td className="px-4 py-3 text-zinc-900 font-semibold font-Roboto">{customer.crnNo}</td>
                  <td className="px-4 py-3 text-zinc-900 font-semibold font-Roboto">{customer.name}</td>
                  <td className="px-4 py-3 text-zinc-900 font-semibold font-Roboto">{customer.contactNo}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`font-semibold ${
                        customer.status === 'Active'
                          ? 'text-[#00C49D]'
                          : 'text-[#f50000]'
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  {/* Three Dots */}
                  <td className="px-4 py-3 relative">
                    <div ref={menuRef} className="relative inline-block">
                        <button
                        onClick={() =>
                            setOpenMenu(
                            openMenu === customer.customerId
                                ? null
                                : customer.customerId
                            )
                        }
                        >
                        <img
                            src="/img/figma/Icon More.png"
                            alt="menu"
                            className="w-7 h-7"
                        />
                        </button>

                        {openMenu === customer.customerId && (
                        <div className="absolute right-0 top-8 bg-white border rounded-lg shadow-lg w-40 z-10 text-[#132055]">
                            <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                            All Details
                            </button>
                            <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                            Customer Details
                            </button>
                            <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                            Banking Details
                            </button>
                        </div>
                        )}
                    </div>
                 </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    </>
  )
}

export default ExistingCustomer
