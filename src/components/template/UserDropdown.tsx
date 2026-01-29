import Avatar from '@/components/ui/Avatar'
import Dropdown from '@/components/ui/Dropdown'
import withHeaderItem from '@/utils/hoc/withHeaderItem'
import useAuth from '@/utils/hooks/useAuth'
import { useAppSelector } from '@/store'
import classNames from 'classnames'
import {
    HiOutlineLogout,
    HiOutlineUser,
    HiOutlineUserCircle,
    HiOutlineCog,
    HiChevronDown,
} from 'react-icons/hi'
import type { CommonProps } from '@/@types/common'

type DropdownList = {
    label: string
    path: string
    icon: JSX.Element
}

const dropdownItemList: DropdownList[] = []

const _UserDropdown = ({ className }: CommonProps) => {

    const { signOut } = useAuth()

    const { userName, email } = useAppSelector((state) => state.auth.user)

    const displayName = userName || 'User'
    const displayEmail = email || 'user@mail.com'

    const UserAvatar = (
        <div className={classNames(className, 'flex items-center gap-1')}>
            <Avatar size={35} shape="circle" icon={<HiOutlineUser />} />
            <HiChevronDown color='white' size={25}/>
        </div>
    )

    return (
        <div>
            <Dropdown
                renderTitle={UserAvatar}
                placement="bottom-end"
                menuClass='w-auto p-0 bg-[#FFFFFF] rounded-3xl shadow-md'
            >
                <Dropdown.Item variant="custom" className="p-0">
                    <div className="min-w-[240px] px-6 pt-10 pb-5">
                        <div className="flex flex-col items-center text-center">
                            <Avatar
                                    size={50}
                                    shape="circle"
                                    className="mb-4"
                                    icon={<HiOutlineUser className="text-3xl" />}
                                />
                            <div className='bg-[#F1F8FD] w-full p-4'>
                                <div className="text-black text-2xl font-normal font-Roboto mb-1">
                                    Hi {displayName}!
                                </div>
                                <div className="text-xs text-gray-400 mb-3">
                                    ID - 120038
                                </div>
                                <div className="p-1 mb-5 rounded-full border border-gray-200 text-xs text-gray-700 bg-transparent w-full truncate">
                                    {displayEmail}
                                </div>
                                <div className="w-full border-t border-gray-200 pt-4 space-y-3 text-left">
                                    <button className="flex items-center gap-3 text-sm text-gray-700 hover:text-indigo-600 w-full">
                                        <span className="flex items-center justify-center text-blue-950">
                                            <img src="/img/figma/Vector.png" alt="user" />
                                        </span>
                                        <span>My Profile</span>
                                    </button>
                                    <button className="flex items-center gap-3 text-sm text-gray-700 hover:text-indigo-600 w-full">
                                        <span className="flex items-center justify-center text-blue-950">
                                            <img src="/img/figma/settings(2).png"alt="Setting"/>
                                        </span>
                                        <span>Settings</span>
                                    </button>
                                </div>
                        </div>
                            <button
                                type="button"
                                onClick={signOut}
                                className="mt-6 w-full bg-[#524EAC] hover:bg-[#433c9c] text-white text-sm font-semibold py-2.5 rounded-xl"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </Dropdown.Item>
            </Dropdown>
        </div>
    )
}

const UserDropdown = withHeaderItem(_UserDropdown)

export default UserDropdown
