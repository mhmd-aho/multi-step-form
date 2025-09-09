import { useState, useEffect } from "react";

export default function StepFour(props) {
    const plan = props.plan;
    const addOns = props.addOns;
    const [planPrice,setPlanPrice] = useState(0);
    console.log(plan.duration)
    useEffect(()=>{
        if(plan.type === 'Arcade'){
            setPlanPrice(9);
        }else if(plan.type === 'Advanced'){
            setPlanPrice(12);
        }
        else if(plan.type === 'Pro'){
            setPlanPrice(15);
        }
    },[plan])
    return (
        <section className='relative sm:h-full h-2/3 sm:w-3/4 w-full bg-blue-100 sm:bg-white flex flex-col justify-baseline items-center gap-12 pt-12'>
        <div className="flex flex-col justify-center items-start gap-2 sm:w-3/5 w-11/12 absolute -top-24 sm:static bg-white sm:bg-transparent p-4 sm:p-0 rounded-t-lg">
              <h1 className="font-ubuntu-bold sm:text-4xl text-2xl text-blue-950 ">Finishing up</h1>
              <p className="text-gray-500 font-ubuntu-regular sm:text-xl text-lg">Double-check everything looks OK before confirming.</p> 
            </div>
        <div  className='flex flex-col justify-start items-baseline sm:gap-8 gap-3  sm:w-3/5 sm:h-3/4 h-3/5 w-11/12 absolute top-3 sm:static bg-white sm:bg-transparent p-4 sm:p-0 rounded-b-lg'>
            <div className="min-h-fit w-full bg-purple-200/25 rounded-lg flex flex-col justify-start items-start sm:p-6 p-3 gap-6">
                <div className="w-full flex justify-between items-center border-b border-gray-300 pb-4">
                    <div>
                       <p className="font-ubuntu-bold text-blue-950">{plan.type} ({plan.duration})</p>
                       <button onClick={()=>props.setCurrentStep(2)}  className="text-purple-600 underline font-ubuntu-regular">Change</button>
                    </div>
                    <p className="font-ubuntu-bold text-blue-950">{plan.duration === 'Monthly'?planPrice : planPrice*10 }{plan.duration === 'Monthly'? '/mo':'/yr'}</p>                      
                </div>
                <div className="w-full flex flex-col gap-4">
                    {
                        addOns.length === 0 ? <p className="text-gray-500 font-ubuntu-regular">No add-ons selected</p>:
                        addOns.map((addOn, index) => (
                            <div key={index} className="flex justify-between items-center w-full">
                                <p className="text-gray-500 font-ubuntu-regular text-sm sm:text-base">{addOn.name}</p>
                                <p className="text-blue-950 font-ubuntu-regular text-sm sm:text-base">+{plan.duration === 'Monthly'? addOn.price + '/mo' : addOn.price *10 + '/yr'}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
            <div className="w-full sm:p-6 p-4  flex justify-between items-center">
                <p className="text-gray-500 font-ubuntu-regular">Total (per {plan.duration === 'Monthly' ? 'month' : 'year'})</p>
                <p className="text-purple-600 font-ubuntu-bold sm:text-xl text-lg">+${plan.duration === 'Monthly' ? planPrice + addOns.reduce((acc,addOn)=> acc + addOn.price,0) : (planPrice*10) + addOns.reduce((acc,addOn)=> acc + (addOn.price*10),0) }/{plan.duration === 'Monthly' ? 'mo' : 'yr'}</p>
            </div>
            </div>
        <div className='sm:w-3/5 w-full h-14 absolute bottom-0 bg-white flex justify-between items-center p-2 sm:p-0 sm:static'>
           <button onClick={()=>props.setCurrentStep(3)} className='text-gray-500 font-ubuntu-medium sm:text-lg text-sm'>Go back</button>
           <button className="bg-blue-950 hover:brightness-150 transition-all duration-150 text-white text-sm sm:text-lg font-ubuntu-medium sm:py-3 py-2 sm:px-6 px-3 sm:rounded-md rounded-sm cursor-pointer" onClick={()=>props.setCurrentStep(5)}>Confirm</button>
        </div>
        </section>
    )
}