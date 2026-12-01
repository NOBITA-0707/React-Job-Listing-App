import React from 'react'
import { Bookmark } from 'lucide-react';
import jobs from './data';

const Card = () => {
  return (
    <>  
    {jobs.map((job) => (


    <div className='card'>
        <div className='logo'  key = {job.id}>
            <img src={job.logo} alt={job.company} />
            <Bookmark size = {20} />
        </div>

          
               <div className='content'>
                 <h2>{job.company}</h2>
                    <span className='date'>{job.date}</span>
           
               </div>
               <h1>{job.role}</h1>

              <div className='buttons'>
                 <button className='type1'>{job.type1}</button>
               <button className='type2'>{job.type2}</button>


              </div>

               <hr />

               <div className='footer'>
                        <h1 className='amount'>{job.amount}</h1>
                         <button className='apply-button'>Apply Now</button>
               </div>
                         <span className='location'>{job.location}</span>
    </div>

    ))}
    </>
    
  )
}

export default Card