import React from 'react'

const Index = () => {
    // types of variable in js
    // there are three types of varible declartion such as var,let and const
    var age=23 //is function scope
   let name="surafel mengist" //block scope  and reasigned
   const email="surafel@gmail.com" //block scope in can not reassigned
     function it(){
      console.log("hi function")
     }
   return (
    <div className='h-screen flex justify-center items-center bg-red-50 text-gray-700  '>
            <h1  id='header'>Javascript fundamental</h1>
           <ul>
            <li>{it}</li>
            <li> {age}</li>
            <li>{name}</li>
            <li>{email}</li>
           </ul>
    </div>
  )
}

export default Index
