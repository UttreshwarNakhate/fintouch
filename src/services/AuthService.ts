import ApiService from './ApiService'
import type {
    SignInCredential,
    SignUpCredential,
    ForgotPassword,
    ResetPassword,
    SignInResponse,
    SignUpResponse,
} from '@/@types/auth'

// export async function apiSignIn(data: SignInCredential) {
//     return ApiService.fetchData<SignInResponse>({
//         url: '/sign-in',
//         method: 'post',
//         data,
//     })
// }

const HARDCODED_USER = {
    userName: 'admin',
    password: '123Qwe',
    email: 'admin@example.com',
    authority: ['ADMIN'],
    avatar: '',
};
 


// Mock API response delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
 
export async function apiSignIn(data: { email: string; password: string }) {
    // Simulate API delay
    await delay(500);
   
    if (data.email === HARDCODED_USER.email &&
        data.password === HARDCODED_USER.password) {
        return {
            data: {
                token: 'wVYrxaeNa9OxdnULvde1Au5m5w63', // A dummy token for auth state
                user: {
                    userName: HARDCODED_USER.userName,
                    email: HARDCODED_USER.email,
                    authority: HARDCODED_USER.authority,
                    avatar: HARDCODED_USER.avatar,
                }
            }
        };
    }
 
    throw new Error('Invalid email or password');
}


export async function apiSignUp(data: SignUpCredential) {
    return ApiService.fetchData<SignUpResponse>({
        url: '/sign-up',
        method: 'post',
        data,
    })
}

// export async function apiSignOut() {
//     return ApiService.fetchData({
//         url: '/sign-out',
//         method: 'post',
//     })
// }

export async function apiSignOut() {
    return { data: { success: true } };
}

export async function apiForgotPassword(data: ForgotPassword) {
    return ApiService.fetchData({
        url: '/forgot-password',
        method: 'post',
        data,
    })
}

export async function apiResetPassword(data: ResetPassword) {
    return ApiService.fetchData({
        url: '/reset-password',
        method: 'post',
        data,
    })
}
