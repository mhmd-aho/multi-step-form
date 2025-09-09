import { useState } from 'react';
import checkmark from '/src/assets/images/icon-checkmark.svg';
export default function StepThree(props) { 
    const [isOnline,setIsOnline] = useState(false);
    const [isStorage,setIsStorage] = useState(false);
    const [isProfile,setIsProfile] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault();
        const selectedAddOns = [];
        if(isOnline) selectedAddOns.push({name:'Online service',price:1});
        if(isStorage) selectedAddOns.push({name:'Larger storage',price:2});
        if(isProfile) selectedAddOns.push({name:'Customizable profile',price:2});
        props.setAddOns(selectedAddOns);
        props.setCurrentStep(4);
    }
    return (
    <form  onSubmit={handleSubmit}  className='relative sm:h-full h-2/3 sm:w-3/4 w-full bg-blue-100 sm:bg-white flex flex-col justify-baseline items-center gap-12 pt-12'>
        <div className="flex flex-col justify-center items-start gap-2 sm:w-3/5 w-11/12 absolute -top-24 sm:static bg-white sm:bg-transparent p-4 sm:p-0 rounded-t-lg">
           <h1 className="font-ubuntu-bold sm:text-4xl text-2xl text-blue-950 ">Pick add-ons</h1>
              <p className="text-gray-500 font-ubuntu-regular sm:text-xl text-lg">Add-ons help enhance your gaming experience.</p> 
        </div>
        <div  className='flex flex-col justify-start items-baseline sm:gap-8 gap-3  sm:w-3/5 sm:h-3/4 h-3/5 w-11/12 absolute top-3 sm:static bg-white sm:bg-transparent p-4 sm:p-0 rounded-b-lg'>
            <div className={`flex justify-between items-center w-full sm:h-24 h-16 border  rounded-lg p-5  ${isOnline? 'bg-purple-200/25 border-blue-950' : 'border-purple-200'} `}>
                <div className='sm:w-1/2 w-4/5 flex justify-start items-center sm:gap-8 gap-4'>
                    <label htmlFor="online">
                        <input onChange={()=>setIsOnline(prev=>!prev)} type="checkbox" name="online" id="online" className="peer hidden" />
                        <div className="w-5 h-5 rounded border-2 border-gray-400 peer-checked:bg-purple-600 peer-checked:border-blue-600 flex items-center justify-center">
                            <img src={checkmark} alt="checkmark" />
                        </div>
                    </label>
                    <div>
                      <p className="font-ubuntu-medium text-blue-950">Online service</p>
                      <p className="text-gray-500 font-ubuntu-regular text-sm sm:text-base">Access to multiplayer games</p>
                     </div>
                </div>
                {
                    props.duration === 'Monthly'?
                    <p className="text-purple-600 font-ubuntu-regular text-sm sm:text-base">+$1/mo</p>:<p className="text-purple-600 font-ubuntu-regular text-sm sm:text-base">+$10/yr</p>
                }
            </div>
            <div className={`flex justify-between items-center w-full sm:h-24 h-16 border  rounded-lg p-5  ${isStorage? 'bg-purple-200/25 border-blue-950' : 'border-purple-200'} `}>
                <div className='sm:w-1/2 w-4/5 flex justify-start items-center sm:gap-8 gap-4'>
                    <label htmlFor="storage">
                        <input onChange={()=>setIsStorage(prev=>!prev)} type="checkbox" name="storage" id="storage" className="peer hidden" />
                        <div className="w-5 h-5 rounded border-2 border-gray-400 peer-checked:bg-purple-600 peer-checked:border-blue-600 flex items-center justify-center">
                            <img src={checkmark} alt="checkmark" />
                        </div>
                    </label>
                    <div>
                      <p className="font-ubuntu-medium text-blue-950">Larger storage</p>
                      <p className="text-gray-500 font-ubuntu-regular text-sm sm:text-base">Extra 1TB of cloud save</p>
                     </div>
                </div>
                {
                    props.duration === 'Monthly'?
                    <p className="text-purple-600 font-ubuntu-regular text-sm sm:text-base">+$2/mo</p>:<p className="text-purple-600 font-ubuntu-regular text-sm sm:text-base">+$20/yr</p>
                }
            </div>
            <div className= {`flex justify-between items-center w-full sm:h-24 h-16 border  rounded-lg p-5  ${isProfile? 'bg-purple-200/25 border-blue-950' : 'border-purple-200'} `}>
                <div className='sm:w-1/2 w-4/5 flex justify-start items-center sm:gap-8 gap-4'>
                    <label htmlFor="profile">
                        <input onChange={()=>setIsProfile(prev=>!prev)} type="checkbox" name="profile" id="profile" className="peer hidden" />
                        <div className="w-5 h-5 rounded border-2 border-gray-400 peer-checked:bg-purple-600 peer-checked:border-blue-600 flex items-center justify-center">
                            <img src={checkmark} alt="checkmark" />
                        </div>
                    </label>
                    <div>
                      <p className="font-ubuntu-medium text-blue-950">Customizable profile</p>
                      <p className="text-gray-500 font-ubuntu-regular text-sm sm:text-base">Custom theme on your profile</p>
                     </div>
                </div>
                {
                    props.duration === 'Monthly'?
                    <p className="text-purple-600 font-ubuntu-regular text-sm sm:text-base">+$2/mo</p>:<p className="text-purple-600 font-ubuntu-regular text-sm sm:text-base">+$20/yr</p>
                }
            </div>
        </div>
        <div className='sm:w-3/5 w-full h-14 absolute bottom-0 bg-white flex justify-between items-center p-2 sm:p-0 sm:static'>
           <button onClick={()=>props.setCurrentStep(2)} className='text-gray-500 font-ubuntu-medium sm:text-lg text-sm'>Go back</button>
           <input className="bg-blue-950 hover:brightness-150 transition-all duration-150 text-white text-sm sm:text-lg font-ubuntu-medium sm:py-3 py-2 sm:px-6 px-3 sm:rounded-md rounded-sm cursor-pointer" type="submit" value="Next Step" />
        </div>
        </form>
    )
}   