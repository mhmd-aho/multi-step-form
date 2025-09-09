import { useState } from "react";
export default function StepOne(props) {
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState(false);
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState(false);
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault()
        let valid = true;
        const digits = phone.replace(/\D/g, '');
        if(name.trim() === '') {
            setNameError(true);
            valid = false;
        }   else { 
            setNameError(false);
        }
        if(email.trim() === '' || !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
            setEmailError(true);
            valid = false;
        } else {
            setEmailError(false);
        }
        if(phone.trim === '' || digits.length< 7 || digits.length > 15) {
            setPhoneError(true)
            valid = false;
        } else {
            setPhoneError(false);
        }
        if(valid) {
            props.setCurrentStep(2);
        }
    }
    return (
    <form  onSubmit={handleSubmit}  className='relative sm:h-full h-2/3 sm:w-3/4 w-full bg-blue-100 sm:bg-white flex flex-col justify-baseline items-center gap-12 pt-12'>
        <div className="flex flex-col justify-center items-start gap-2 sm:w-3/5 w-11/12 absolute -top-24 sm:static bg-white sm:bg-transparent p-4 sm:p-0 rounded-t-lg">
           <h1 className="font-ubuntu-bold text-2xl sm:text-4xl text-blue-950 ">Personal info</h1>
           <p className="text-gray-500 font-ubuntu-regular sm:text-xl text-lg">Please provide your name, email address, and phone number.</p> 
        </div>
        <div  className='flex flex-col justify-start items-baseline sm:gap-8 gap-3  sm:w-3/5 sm:h-3/4 h-3/5 w-11/12 absolute top-3 sm:static bg-white sm:bg-transparent p-4 sm:p-0 rounded-b-lg'>
            <div className="relative flex flex-col justify-center items-start w-full sm:gap-1 gap-0.5">
                <label className="font-ubuntu-regular sm:text-lg text-md text-blue-950 " htmlFor="name">Name</label>
                <input className={`cursor-pointer ${nameError? 'border-red-500' : 'border-gray-500' }  border  w-full sm:h-14 h-10 p-3 font-ubuntu-medium rounded-md`} onChange={e=>setName(e.target.value)} type="text" name="name" id="name" placeholder="e.g. Stephen King" />
                {nameError &&
                <p className="absolute top-0 right-0 text-red-500 font-ubuntu-medium">This field is required</p>
                }
            </div>
            <div className="relative flex flex-col justify-center items-start w-full sm:gap-1 gap-0.5">
                <label className="font-ubuntu-regular sm:text-lg text-md text-blue-950" htmlFor="email">Email Address</label>
                <input onChange={e=>setEmail(e.target.value)}  className={`cursor-pointer ${emailError? 'border-red-500' :'border-gray-500' }  border w-full sm:h-14 h-10 p-3 font-ubuntu-medium rounded-md`} type="email" name="email" id="email" placeholder="e.g. StephenKing@lorem.com" />
                {emailError &&
                <p className="absolute top-0 right-0 text-red-500 font-ubuntu-medium">This field is required</p>
                }
            </div>
            <div className="relative flex flex-col justify-center items-start w-full sm:gap-1 gap-0.5">
                <label className="font-ubuntu-regular sm:text-lg text-md text-blue-950 " htmlFor="phone">Phone Number</label>
                <input className={`cursor-pointer ${phoneError? 'border-red-500' : 'border-gray-500'}  border  w-full sm:h-14 h-10 p-3 font-ubuntu-medium rounded-md`} onChange={e=>setPhone(e.target.value)} type="tel" name="phone" id="phone" placeholder="e.g. +1 234 567 890" />
                {phoneError &&
                <p className="absolute top-0 right-0 text-red-500 font-ubuntu-medium">This field is required</p>
                }
            </div>
        </div>
        <div className='sm:w-3/5 w-full h-20 absolute bottom-0 bg-white flex justify-end items-center p-2 sm:p-0 sm:static'>
           <input className="bg-blue-950 hover:brightness-150 transition-all duration-150 text-white text-sm sm:text-lg font-ubuntu-medium sm:py-3 py-2 sm:px-6 px-3 sm:rounded-md rounded-sm cursor-pointer" type="submit" value="Next Step" />
        </div>
    </form>
  ) 
}