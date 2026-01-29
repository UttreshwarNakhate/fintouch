import Header from '@/components/template/Header'
import UserDropdown from '@/components/template/UserDropdown'
import SideNavToggle from '@/components/template/SideNavToggle'
import MobileNav from '@/components/template/MobileNav'
import SideNav from '@/components/template/SideNav'
import View from '@/views'
import { Button } from '../ui'
import { useAppSelector } from '@/store'
import { useState } from 'react'
import NewCustomerFlow from '@/views/New Customer/NewCustomer'

const HeaderActionsStart = () => {
    const currentPageTitle = useAppSelector(
        (state) => state.base.common.currentPageTitle
    )
    return (
        <>
            <MobileNav />
            {/* <SideNavToggle /> */}
            <div className="text-white text-2xl font-normal font-Poppins">{currentPageTitle || ''}</div>
        </>
    )
}

const HeaderActionsEnd = ({ onNewCustomer }: any) => {
    return (
        <>
            <div className='flex gap-3 px-2'>
                <button
                    type='button'
                    className="px-3 py-2 bg-transparent !rounded-lg text-white outline outline-1 outline-offset-[-1px] outline-white/30 text-sm font-semibold font-Roboto"
                >
                    Existing Customer
                </button>
                <button
                    type='button'
                    onClick={onNewCustomer}
                    className="px-3 py-2.5 !bg-[#524EAC] !rounded-lg text-white text-sm font-semibold font-Roboto"
                >
                    New Customer
                </button>
            </div>

            <div className="block w-px h-5 bg-zinc-300 mr-1 ml-2"></div>
            
            <UserDropdown hoverable={false} />
        </>
    )
}

const ModernLayout = () => {
    const [openNewCustomer, setOpenNewCustomer] = useState(false)
    return (
        <div className="app-layout-modern flex flex-col h-dvh overflow-hidden">
            <div className="flex flex-auto min-w-0 bg-gradient-to-b from-sky-700 to-indigo-900 relative overflow-hidden">
                <img
                    src="/img/figma/Waves.png"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <SideNav />
                <div className="flex flex-col flex-auto min-h-0 min-w-0 relative w-full py-4 pr-4">
                    <Header
                        className="border-b border-gray-200 dark:border-gray-700 rounded-t-2xl bg-sky-400/30"
                        headerEnd={<HeaderActionsEnd onNewCustomer={() => setOpenNewCustomer(true)}/>}
                        headerStart={<HeaderActionsStart />}
                    />
                    <NewCustomerFlow
                        open={openNewCustomer}
                        onClose={() => setOpenNewCustomer(false)}
                    />
                    <div className="h-full flex flex-auto flex-col min-h-0 overflow-hidden">
                        <View />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ModernLayout
