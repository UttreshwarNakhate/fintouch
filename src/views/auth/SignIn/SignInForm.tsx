import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checkbox'
import { FormItem, FormContainer } from '@/components/ui/Form'
import Alert from '@/components/ui/Alert'
import PasswordInput from '@/components/shared/PasswordInput'
import ActionLink from '@/components/shared/ActionLink'
import useTimeOutMessage from '@/utils/hooks/useTimeOutMessage'
import useAuth from '@/utils/hooks/useAuth'
import { Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import type { CommonProps } from '@/@types/common'

interface SignInFormProps extends CommonProps {
    disableSubmit?: boolean
    forgotPasswordUrl?: string
    signUpUrl?: string
}

type SignInFormSchema = {
    email: string
    password: string
    rememberMe: boolean
}

const validationSchema = Yup.object().shape({
    email: Yup.string().required('Please enter your email'),
    password: Yup.string().required('Please enter your password'),
    rememberMe: Yup.bool(),
})

const SignInForm = (props: SignInFormProps) => {
    const {
        disableSubmit = false,
        className,
        forgotPasswordUrl = '/forgot-password',
        signUpUrl = '/sign-up',
    } = props

    const [message, setMessage] = useTimeOutMessage()

    const { signIn } = useAuth()

    const onSignIn = async (
        values: SignInFormSchema,
        setSubmitting: (isSubmitting: boolean) => void
    ) => {
        const { email, password } = values
        setSubmitting(true)

        const result = await signIn({ email, password })

        if (result?.status === 'failed') {
            setMessage(result.message)
        }

        setSubmitting(false)
    }

    return (
        <div className={className}>
            {message && (
                <Alert showIcon className="mb-4" type="danger">
                    <>{message}</>
                </Alert>
            )}
            <Formik
                initialValues={{
                    email: 'admin@example.com',
                    password: '123Qwe',
                    rememberMe: true,
                }}
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting }) => {
                    if (!disableSubmit) {
                        onSignIn(values, setSubmitting)
                    } else {
                        setSubmitting(false)
                    }
                }}
            >
                {({ touched, errors, isSubmitting }) => (
                    <Form>
                        {/* <FormContainer className='w-full'> */}
                            <FormItem
                                label="Email ID"
                                asterisk
                                invalid={
                                    (errors.email &&
                                        touched.email) as boolean
                                }
                                errorMessage={errors.email}                                
                                className="text-zinc-800 text-xs font-normal font-['Roboto']"
                                labelClass='font-medium text-zinc-600 mb-1'
                            >
                                <Field
                                    type="text"
                                    autoComplete="off"
                                    name="email"
                                    placeholder="Enter Email ID "
                                    component={Input}
                                    prefix={
                                        <div className="w-5 h-5 flex items-center justify-center">
                                            <img
                                                src="/img/figma/mail_icon.png"
                                                alt="user icon"
                                            />
                                        </div>
                                    }
                                    className="rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-500 text-base"
                                />
                            </FormItem>
                            <FormItem
                                label="Password"
                                asterisk
                                invalid={
                                    (errors.password &&
                                        touched.password) as boolean
                                }
                                errorMessage={errors.password}
                                className="text-zinc-800 text-xs font-normal font-['Roboto']"
                                labelClass='font-medium text-zinc-600 mb-1'
                            >
                                <Field
                                    autoComplete="off"
                                    name="password"
                                    placeholder="Enter Password"
                                    component={PasswordInput}
                                    prefix={
                                        <div className="w-5 h-5 flex items-center justify-center">
                                            <img
                                                src="/img/figma/key_icon.png"
                                                alt="key icon"
                                            />
                                        </div>
                                    }
                                    className='rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-500 text-base'
                                />
                            </FormItem>

                            <div className="flex justify-start">
                                <ActionLink className="text-sky-500 text-sm font-medium font-['Roboto']">
                                    Forgot Password?
                                </ActionLink>
                            </div>
                            <Button
                                block
                                loading={isSubmitting}
                                variant="solid"
                                type="submit"
                                className="bg-[linear-gradient(165deg,#3074D5,#B349A3)] !rounded-lg outline outline-1 outline-offset-[-1px] text-white text-sm font-bold font-['Roboto'] lg:mt-3"
                            >
                                {isSubmitting ? 'Logging in...' : 'Login'}
                            </Button>
                        {/* </FormContainer> */}
                    </Form>
                )}
            </Formik> 
        </div>
    )
}

export default SignInForm
