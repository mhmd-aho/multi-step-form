import checkIcon from '/src/assets/images/icon-thank-you.svg';
export default function Greeting() {
    return (
        <section className='relative sm:h-full h-2/3 sm:w-3/4 w-full bg-blue-100 sm:bg-white flex flex-col justify-baseline items-center gap-12 pt-12'>
        <div  className='flex flex-col justify-center items-center sm:gap-8 gap-3  sm:w-3/5 sm:h-3/4 h-4/5 w-11/12 absolute  -top-24  sm:static bg-white sm:bg-transparent p-4 sm:p-0 rounded-lg' >
            <div className='w-full h-fit flex flex-col justify-center items-center sm:gap-8 gap-5'>
                <img src={checkIcon} alt="check icon" className='w-14 sm:w-auto'/>
               <h1 className='sm:text-4xl text-2xl font-ubuntu-bold text-blue-950' >Thank you!</h1> 
            </div>
            <p className='w-full h-fit  text-center text-gray-500 font-ubuntu-regular text-lg sm:text-xl'>
                Thanks for confirming your subscription! We hope you have fun 
                using our platform. If you ever need support, please feel free 
                to email us at support@loremgaming.com.
            </p>
        </div>
        </section>
    );
}