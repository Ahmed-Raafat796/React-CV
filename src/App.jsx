import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { FaPhone } from "react-icons/fa6";
import { GoMail } from "react-icons/go";
import { CiLocationOn } from "react-icons/ci";
import './App.css'



function App() { 

  const [showProfile, setShow] = useState(true);
  const [showSkills, setShowSkills] = useState(true);
  const [showEdu, setShowEdu] = useState(true);
  const [showProject, setShowProject] = useState(true);

  return (

    //Full-Screen
  <div className='grid w-screen h-screen bg-amber-950 lg:grid-cols-7 lg:overflow-y-hidden  overflow-x-hidden caret-transparent'>
     
     {/* sideBar*/}
    <div className='lg:col-span-2 col-span-7'>
      
      
      <div className='grid lg:grid-rows-20  bg-black h-full w-full p-auto '>




        {/* This is a div for img,name, and title*/}
        <div className=' row-span-8'>
        <div className='grid place-content-center m-auto '> 
          <img src="./images/img1.jpg" alt="my picture" className='rounded-full w-50 h-50 mt-10 ml-6 shadow-lg shadow-cyan-500/50'/>

          <div>
          <h2 className='text-center text-white text-4xl mt-1 '>Mariam Ahmed</h2>
          <p className='text-center text-white'>Frontend Developer</p>
          </div>

        </div></div>
        



        {/* Contact*/}
        <div className='grid pl-4 row-span-4'>
          <div className='pl-4 mt-5'>
          <h2 className='font-sans text-2xl text-white ml-8' > Contact</h2>
            <div className='grid grid-cols-2 h-5 w-5 mt-4'>
              
              <div><FaPhone className=' text-blue-300'/> </div>
              <div className='ml-4'>
               <p className='col-1 text-white text-center text-xl'>01116644251</p>
                </div>
            </div> </div>


            <div className='grid grid-cols-2 h-5 w-5 mt-4 pl-4'>
              <div><GoMail className=' text-blue-300'/> </div>
              <div className='ml-4'><p className='col-1 text-white text-center text-xl'>Mariamahmed@gmail.com</p></div>
            </div>


            <div className='grid grid-cols-2 h-5 w-5 mt-4 pl-4'>
              <div><CiLocationOn className=' text-blue-500'/> </div>
              <div className='ml-4'><p className='col-1 text-white text-center text-xl w-full'>Egypt</p></div>
            </div>
            <hr className='text-white mt-6'/>
            
        </div>
        




        {/* Certificate*/}
        <div className='pl-4 pt-4 row-span-4'>
          <h2 className='font-sans text-2xl text-white ml-8'> Certificates</h2>

          <h2 className='font-sans text-xl text-white pl-8 mt-4 font-bold'> Web Development Challenger Track </h2>
          <h2 className='font-sans text-xl text-white pl-8 mt-4 mb-6'> Udacity - FWD</h2>

          <hr className='text-white place-content-end'/>
        </div>






        {/* Familiar with*/}
        <div className='pl-8 pt-4 row-span-4 lg:mb-1 mb-4'>
          <h2 className='text-2xl text-white pl-4 mb-2'>Familiar with</h2>
           <h2 className='text-xl text-white pl-4 text-wrap mr-6'>MySQL - Android Studio - Microsoft Office</h2>
        </div>
        

      </div>
      
      </div>
    
    
      {/* sContent Area*/}
    <div className='lg:col-span-5 col-span-7'>
      <div className='grid grid-cols-4 bg-gray-300 w-full h-full'>
        <div className='grid grid-row col-span-4 '>



           {/* Profile*/}
          <div className='h-full w-full  text-black pl-10 pt-8'>
           <h2 className='text-black text-4xl w-25 btn'onClick={() => setShow(!showProfile)}>Profile</h2> <br /><hr />

            {showProfile && <h2 className='text-black text-2xl text-wrap pt-3 mr-6'>
              I am a business information system graduate with the experience in various fields in the domain. I 
              believe I will be valuable addition to any team I work with, contributing by applying my acquired 
              knowledge and skills to the business, <br /> <br />
              I am seeking an entry level position with aim of improving my experience, building a long career 
              in Web Development and bringing the best solution to the table
            </h2>}

          </div>



          {/* Skill*/}
          <div className='h-full w-full text-black pl-10 pt-4' >
             <h2 className='text-black text-4xl w-20 btn' onClick={() => setShowSkills(!showSkills)}>Skills</h2> <br /><hr />
            { showSkills &&
            <h2 className='text-black text-2xl text-wrap pt-4'>
              HML - CSS - PHP - JavaScript - BOOTSTRAP-5 - WORDPRESS - jQuery - React.js
            </h2>}
          </div>




          {/* Education*/}
          <div className='h-full w-full text-black pt-4 pl-10'>
            <h2 className='text-black text-4xl w-40 btn'onClick={() => setShowEdu(!showEdu)}>Education</h2> <br /><hr />
            { showEdu &&
            <p className='text-xl'>
              <p className='font-bold py-[10px]'>AAST University, GPA : 3.2 </p>
              2017 – 2021
              Bachelor of Business Information System</p> }
          </div>




          {/* Projects*/}
          <div className='h-full w-full  text-black pl-10 pt-4'>
            <h2 className='text-black text-4xl w-30 btn'onClick={() => setShowProject(!showProject)} >Project</h2> <br /><hr />
            { showProject &&
            <div>
            <h2 className='pt-4 text-2xl pt2'> BMX (Website)</h2>
            <p className='text-xl text-wrap pt-4 mr-6'>
               BMX is a website where the customer can search and buy bicycles , accessories for the bike, and customized parts
            </p>
            <p className='text-xl pt-3'>* HTML, CSS (Frontend) </p>
            <p className='text-xl pt-3 pb-2'>* PHP (Backend)</p> </div>}

            
          </div>

        </div>
      </div>
    </div>

   



  </div>
  )
}

export default App
