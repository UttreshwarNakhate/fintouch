import { lazy } from 'react'
import authRoute from './authRoute'
import type { Routes } from '@/@types/routes'

export const publicRoutes: Routes = [...authRoute]

export const protectedRoutes = [
    {
        key: 'dashboard',
        path: '/dashboard',
        component: lazy(() => import('@/views/Dashboard')),
        authority: [],
    },
    {
        key: 'customerOnboarding',
        path: '/customer-onboarding',
        component: lazy(() => import('@/views/CustomerOnboarding')),
        authority: [],
    },
    {
        key: 'existingCustomers',
        path: '/existing-customers',
        component: lazy(() => import('@/views/ExistingCustomer')),
        authority: [],
    },
    {
        key: 'create-customer-full',
        path: '/create-customer-full',
        component: lazy(() => import('@/views/CreateCustomerFull')),
        authority: [],
    },
]