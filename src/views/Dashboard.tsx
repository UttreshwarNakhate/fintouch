import { setCurrentPageTitle, useAppDispatch } from "@/store"
import { useEffect } from "react"

const Dashboard = () => {
    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(setCurrentPageTitle('Dashboard'))
    }, [])
    return <div>Dashboard</div>
}

export default Dashboard