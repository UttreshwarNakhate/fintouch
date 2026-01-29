import SignInForm from './SignInForm'

const SignIn = () => {
    return (
        <>
            <div className='w-full max-w-[420px] mx-auto px-2 xs:px-6 sm:px-[30px] pt-4 lg:pt-10 bg-white rounded-[30px] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.25)] inline-flex flex-col justify-center items-center'>
                <img
                    src="/img/figma/Novillex.png"
                    alt="Novillex_logo"
                    className='pb-[40px]'
                />
                <div className="opacity-70 justify-start text-black text-xl font-normal font-['Roboto'] pb-5">
                    Welcome to Tab-Banking
                </div>
                <SignInForm disableSubmit={false} className='w-full max-w-[87%] lg:max-w-[280px]'/>
                <div className="border-t border-b border-neutral-300 inline-flex justify-center items-center gap-2.5 mt-10">
                    <div className="text-center justify-start"><span className="text-zinc-800 text-xs font-normal font-['Roboto'] leading-2">By Choosing to Login, you agree & accept all the applicable<br/></span><span className="text-blue-600 text-xs font-normal font-['Roboto'] leading-4">Term & Conditions Privacy Policy Security Tips</span></div>
                </div>
                <div className="pt-3 lg:pt-[20px] pb-[5px] justify-center items-center">
                    <div className='m-auto w-[70%] lg:w-full h-px border-zinc-300'></div>
                    <div className="w-96 flex justify-center items-center gap-1 py-2 ">
                        <div className="text-center justify-start text-neutral-500 text-xs font-normal font-['Roboto']">Powered by</div>
                        <div className="text-center justify-start text-zinc-800 text-xs font-normal font-['Roboto']">Novillex Technologies</div>
                    </div>
                </div>
            </div>
            
        </>
    )
}

export default SignIn