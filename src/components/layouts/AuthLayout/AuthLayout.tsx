import React from "react"
import View from '@/views'
import { useAppSelector } from '@/store'

const AuthLayout: React.FC = () => {
  const layoutType = useAppSelector((state) => state.theme.layout.type)

  return (
    <div 
      className="w-full h-screen flex items-center justify-center bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/img/figma/login_bg.png')" }}
    >
      
      <img
        src="/img/figma/map.png"
        className="absolute inset-0 w-screen h-screen object-contain opacity-[12%] pointer-events-none"
      />

      <img
        src="/img/figma/Waves.png"
        className="absolute inset-0 w-full h-screen object-cover pointer-events-none"
      />

      <div className="w-full h-full flex flex-col lg:flex-row z-10 relative overflow-y-auto lg:overflow-hidden">

        <div className="w-full lg:w-3/5 flex flex-col items-center lg:items-center justify-start lg:justify-end p-4 lg:p-8 shrink-0">

          {/* Welcome Text */}
          <div className="relative mt-6 lg:mt-0 lg:absolute lg:top-10 lg:mr-16 text-left">

            <div className="flex items-baseline">
              <span className="text-[#FFD083] text-center justify-start text-7xl font-bold font-['Inria_Serif'] italic leading-[55px] mt-3">
                FinTouch
              </span>
            </div>

            <div className="ml-[110px] mt-0">
              <span className="text-[#FFFFFF] text-[50px] text-5xl font-['Trebuchet_MS'] leading-[67px] italic">
                Doorstep Banking
              </span>
            </div>
          </div>
          <div>
            <img 
              src="/img/figma/Frame.png"
              alt="LoginFrame"
              className="w-100 h-100 object-contain mt-300"
            />
          </div>
        </div>

        <div className="w-full lg:w-2/5 flex flex-col justify-center items-center p-4 lg:p-0">
          <div className="w-full max-w-md lg:max-w-none">
            <View />
          </div>
        </div>

      </div>
    </div>
  );
}

export default AuthLayout