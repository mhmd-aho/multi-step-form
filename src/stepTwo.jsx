import arcade from '/src/assets/images/icon-arcade.svg';
import advanced from '/src/assets/images/icon-advanced.svg';
import pro from '/src/assets/images/icon-pro.svg';
import { useState } from 'react';
export default function StepTwo(props) {
    const plan = props.plan;
    const setPlan = props.setPlan;
    const [checkbox,setCheckbox] = useState(false)
    const hadnleClick = type => {
        setPlan(prev=>({...prev, type}))
    }
    const handleSubmit = e => {
        e.preventDefault();
        if(checkbox){
            setPlan(prev=>({...prev, duration:'Yearly'}))
        }else{
            setPlan(prev=>({...prev, duration:'Monthly'}))
        }
        props.setCurrentStep(3);
    }
  return (
        <form  onSubmit={handleSubmit}  className='relative sm:h-full h-2/3 sm:w-3/4 w-full bg-blue-100 sm:bg-white flex flex-col justify-baseline items-center gap-12 pt-12'>
        <div className="flex flex-col justify-center items-start gap-2 sm:w-3/5  w-11/12 absolute -top-24 sm:static bg-white sm:bg-transparent p-4 sm:p-0 rounded-t-lg">
           <h1 className="font-ubuntu-bold text-2xl sm:text-4xl text-blue-950 ">Select your plan</h1>
           <p className="text-gray-500 font-ubuntu-regular sm:text-xl text-lg">You have the option of monthly or yearly billing.</p> 
        </div>
        <div  className='flex flex-col justify-start items-baseline sm:gap-8 gap-5  sm:w-3/5 sm:h-3/4 h-4/5 w-11/12 absolute top-5 sm:static bg-white sm:bg-transparent p-4 sm:p-0 rounded-b-lg' >
            <div className="flex sm:flex-row flex-col sm:justify-between justify-start items-center gap-3 sm:gap-0 sm:h-full max-h-4/5 w-full">
                <button type='button' onClick={()=>hadnleClick('Arcade')}  className={`flex sm:flex-col justify-start items-center gap-3 sm:gap-0 sm:justify-between sm:items-baseline ${checkbox?'sm:h-64 h-20': 'sm:h-60 h-18'} sm:w-48 w-full sm:p-6 p-3 sm:border-2 border border-gray-500 sm:rounded-xl rounded-lg hover:border-blue-950 ${plan.type === 'Arcade'?'bg-purple-200/25' : ''}`}>
                    <img src={arcade} alt="arcade icon" className='sm:w-16 w-10' />
                    <div className='sm:w-full w-3/4 flex flex-col sm:gap-1 justify-start items-baseline'>
                        <p className='font-ubuntu-bold sm:text-2xl text-lg'>Arcade</p>
                        {
                            checkbox?
                            <>
                                <p className='font-ubuntu-regular text-lg text-gray-500'>$90/yr</p>
                                <p className='font-ubuntu-medium text-sm text-blue-950 '>2 months free</p>
                            </>
                            :
                            <p className='font-ubuntu-regular text-lg text-gray-500 '>$9/mo</p>
                        }
                    </div>
                </button>
                <button onClick={()=>hadnleClick('Advanced')} type='button'  className={`flex sm:flex-col justify-start items-center gap-3 sm:gap-0 sm:justify-between sm:items-baseline ${checkbox?'sm:h-64 h-20': 'sm:h-60 h-18'} sm:w-48 w-full sm:p-6 p-3 sm:border-2 border border-gray-500 sm:rounded-xl rounded-lg hover:border-blue-950 ${plan.type === 'Advanced' ?'bg-purple-200/25' : ''}`}>
                    <img src={advanced} alt="advanced icon" className='sm:w-16 w-10' />
                    <div className='sm:w-full w-3/4 flex flex-col sm:gap-1 justify-start items-baseline'>
                        <p className='font-ubuntu-bold sm:text-2xl text-lg'>Advanced</p>
                                                {
                            checkbox?
                            <>
                                <p className='font-ubuntu-regular text-lg text-gray-500'>$120/yr</p>
                                <p className='font-ubuntu-medium text-sm text-blue-950 '>2 months free</p>
                            </>
                            :
                            <p className='font-ubuntu-regular text-lg text-gray-500 '>$12/mo</p>
                        }
                    </div>
                </button>
                <button onClick={()=>hadnleClick('Pro')} type='button'  className={`flex sm:flex-col justify-start items-center gap-3 sm:gap-0 sm:justify-between sm:items-baseline ${checkbox?'sm:h-64 h-20': 'sm:h-60 h-18'} sm:w-48 w-full sm:p-6 p-3 sm:border-2 border border-gray-500 sm:rounded-xl rounded-lg hover:border-blue-950 ${plan.type === 'Pro'?'bg-purple-200/25' : ''}`}>
                    <img src={pro} alt="pro icon" className='sm:w-16 w-10' />
                    <div className='sm:w-full w-3/4 flex flex-col sm:gap-1 justify-start items-baseline'>
                        <p className='font-ubuntu-bold sm:text-2xl text-lg'>Pro</p>
                        {
                            checkbox?
                            <>
                                <p className='font-ubuntu-regular text-lg text-gray-500'>$150/yr</p>
                                <p className='font-ubuntu-medium text-sm text-blue-950 '>2 months free</p>
                            </>
                            :
                            <p className='font-ubuntu-regular text-lg text-gray-500 '>$15/mo</p>
                        }

                    </div>
                </button>
            </div>
            <div className='bg-blue-50 rounded-lg w-full h-14 flex justify-center items-center gap-6'>
                <p className={`${checkbox?'text-gray-500 font-ubuntu-regular':'text-blue-950 font-ubuntu-medium'}`} >Monthly</p>
                <label htmlFor='plan'  className='flex items-center cursor-pointer'>
                    <input id='plan' onChange={()=>setCheckbox(prev=>!prev)} type="checkbox" className='sr-only' />
                    <div className='w-12 h-7 rounded-2xl bg-blue-950 relative ' > 
                      <span className={`absolute left-1 top-1 transition-transform duration-300  ${checkbox? 'translate-x-5 ' : ''} h-5 w-5 rounded-full bg-white`} />
                    </div>
                </label>  
                <p className={`${checkbox?'text-blue-950 font-ubuntu-medium':'text-gray-500 font-ubuntu-regular'}`} >Yearly</p>
            </div>
        </div>
        <div className='sm:w-3/5 w-full h-14 absolute bottom-0 bg-white flex justify-between items-center p-2 sm:p-0 sm:static'>
           <button onClick={()=>props.setCurrentStep(1)} className='text-gray-500 font-ubuntu-medium sm:text-lg text-sm'>Go back</button>
           <input className="bg-blue-950 hover:brightness-150 transition-all duration-150 text-white text-sm sm:text-lg font-ubuntu-medium sm:py-3 py-2 sm:px-6 px-3 sm:rounded-md rounded-sm cursor-pointer" type="submit" value="Next Step" />
        </div>
    </form>
    )
}