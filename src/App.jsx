  import StepOne from '/src/stepOne';
  import sideBarBgDesktop from '/src/assets/images/bg-sidebar-desktop.svg';
  import siddeBarBgMobile from '/src/assets/images/bg-sidebar-mobile.svg';
  import StepTwo from '/src/stepTwo';
  import { useEffect, useState,Suspense } from 'react';
  import StepThree from '/src/stepThree';
  import StepFour from '/src/stepFour';
  import Greeting from '/src/greeting';
  import Loading from '/src/loading';
  function App() {
    const [currentStep,setCurrentStep] = useState(1);
    const [sideBarBg,setSideBarBg] = useState();
    useEffect(()=>{
      function handleResize() {
        if(window.innerWidth < 640) {
          setSideBarBg(siddeBarBgMobile);
        } else {
          setSideBarBg(sideBarBgDesktop);
        }
      }
      window.addEventListener('resize',handleResize);
      handleResize();
      return () => window.removeEventListener('resize',handleResize);
    },[])
    const [plan,setPlan] = useState({type:'Arcade',duration:'Monthly'});
    const[addOns,setAddOns] = useState([]);
    return (
      <main className="h-screen w-screen flex flex-col sm:flex-row justify-center items-center sm:p-4">
        <suspense fallback={<Loading />}>  
        <section style={{backgroundImage:`url("${sideBarBg}")`}} className="sm:h-full h-1/3  sm:w-1/4 w-full bg-cover bg-center sm:rounded-2xl flex sm:flex-col flex-row sm:justify-start justify-center items-baseline pt-12 sm:pl-12 gap-6 sm:gap-12" >
          <div className='sm:w-3/4 w-9 flex justify-baseline items-center gap-6 h-9'>
            <div className={`w-9 h-full rounded-full flex justify-center items-center border  font-ubuntu-bold ${currentStep === 1 ?'text-black bg-blue-300 border-blue-300' : 'text-white bg-transparent border-white'} `} >
              <p>1</p>
            </div>
            <div className='hidden sm:block'>
              <p className="font-ubuntu-regular text-purple-200 text-sm ">STEP 1</p>
              <p className="font-ubuntu-bold text-white">YOUR INFO</p>
            </div>
          </div>
          <div className='sm:w-3/4 w-9 flex justify-baseline items-center gap-6 h-9'>
            <div className={`w-9 h-full rounded-full flex justify-center items-center border  font-ubuntu-bold ${currentStep === 2?'text-black bg-blue-300 border-blue-300' : 'text-white bg-transparent border-white'} `} > 
              <p>2</p>
            </div>
            <div className='hidden sm:block'>
              <p className="font-ubuntu-regular text-purple-200 text-sm ">STEP 2</p>
              <p className="font-ubuntu-bold text-white">SELECT PLAN</p>
            </div>
          </div>
          <div className='sm:w-3/4 w-9 flex justify-baseline items-center gap-6 h-9'>
            <div className={`w-9 h-full rounded-full flex justify-center items-center border  font-ubuntu-bold ${currentStep === 3?'text-black bg-blue-300 border-blue-300' : 'text-white bg-transparent border-white'}`}>
              <p>3</p>
            </div>
            <div className='hidden sm:block'>
              <p className="font-ubuntu-regular text-purple-200 text-sm ">STEP 3</p>
              <p className="font-ubuntu-bold text-white">ADD-ONS</p>
            </div>
          </div>
          <div className='sm:w-3/4 w-9 flex justify-baseline items-center gap-6 h-9'>
            <div className={`w-9 h-full rounded-full flex justify-center items-center border  font-ubuntu-bold ${currentStep === 4?'text-black bg-blue-300 border-blue-300' : 'text-white bg-transparent border-white'} `}>
              <p>4</p>
            </div>
            <div className='hidden sm:block'>
              <p className="font-ubuntu-regular text-purple-200 text-sm ">STEP 4</p>
              <p className="font-ubuntu-bold text-white">SUMMARY</p>
            </div>  
          </div>
        </section>
        {currentStep === 1 && <StepOne setCurrentStep={setCurrentStep} /> }
        {currentStep === 2 && <StepTwo setCurrentStep={setCurrentStep} plan={plan} setPlan={setPlan} />}
        {currentStep === 3 && <StepThree setCurrentStep={setCurrentStep} duration={plan.duration} setAddOns={setAddOns} />}
        {currentStep === 4 && <StepFour plan={plan} addOns={addOns} setCurrentStep={setCurrentStep}/>}
        {currentStep === 5 && <Greeting />}
        </suspense>
      </main>
    )
  }

  export default App
