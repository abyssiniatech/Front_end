import React from 'react'

const Chat = () => {
  return (
    <div className='bg-white    '>
           <ul className='text-indigo-950 flex   flex-col'>
                  <li className=' bg-blue-500 text-white w-[25%] rounded p-4' >What is your name?</li>
                  <li className='bg-teal-400 w-[25%] p-4 rounded  text-white mt-4 ml-10 flex justify-center'>My na,e is surafel  Mengist</li>
                  <li className=' bg-blue-500 text-white w-[25%] rounded p-4 ml-5 mt-2' >How do you do for live?</li>
                  <li className='bg-teal-400 w-[25%] p-4 rounded  text-white mt-4 ml-10'>I'm software engineer</li>
                  <li className=' bg-blue-500 text-white w-[25%] rounded p-4 ml-5 mt-2' >How many years do you work?</li>
                  <li className='bg-teal-400 w-[25%] p-4 rounded  text-white mt-4 ml-10'>I have over five years of work exeperiance</li>
                  
           </ul>
            {/* flex wrap and flex shirnk */}
             <section className=' border-2 border-pink-700 flex justify-between gap-12 overflow-auto '>
                 <div className=' '>
                <h1>the firs section </h1>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Autem, eaque natus molestias, modi non fuga voluptatum aut hic aspernatur eius aliquam vel itaque obcaecati, excepturi vero! Aspernatur, necessitatibus deleniti. Repellendus.</p>
                 </div>
                   <div>
                        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Necessitatibus dolore voluptates fugiat est officiis tempore nostrum obcaecati! Fuga eum quaerat corrupti ea iste aut perferendis? Error quaerat iure placeat itaque?</p>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci ullam reiciendis vero. Dicta culpa modi doloremque totam dolorum mollitia? Animi natus nesciunt repudiandae labore inventore aspernatur laudantium consequatur deserunt quae?</p>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum et, voluptate voluptatem dolore, eligendi laboriosam praesentium quidem, aperiam architecto in obcaecati. Rem mollitia unde nam iure. Dignissimos, illo? Dignissimos, eligendi?</p>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat reiciendis corporis architecto cumque. Aut veniam quisquam, maxime animi quae vero recusandae eligendi magni sequi repudiandae! Nulla earum quo dolorem minima.</p>
                   </div>
             </section>
               
    </div>
  )
}

export default Chat
