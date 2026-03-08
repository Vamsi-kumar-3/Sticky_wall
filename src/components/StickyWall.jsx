import React, { useState } from 'react'

const StickyWall = () => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [notesList, setNotesList] = useState([])
 
  const handleClick=(e)=>{
    e.preventDefault()
    console.log("Clicking");
    if (title.trim() === "" || description.trim() === "") {
    alert("Please fill both fields")
    return
  }
    setNotesList([...notesList,{title,description}])
    setTitle("")
    setDescription("")
    
  }
  const handleTitle=(e)=>{
    setTitle(e.target.value)
    
  }
  const handleDescription=(e)=>{
    setDescription(e.target.value)
    
  }


  return (
    <div className=' m-7 flex flex-col   gap-3 '>
     <div >
      <form >
        <div className='flex flex-col p-2'>
        <h1 className='mb-2 font-bold text-xl'>Title</h1>
        <input onChange={handleTitle} value={title} className="w-1/2 border mb-3 border-zinc-500 text-2xl " type="text" placeholder='Enter the title' />
        <h1 className='mb-2 font-bold text-xl'>Description</h1>

        <input onChange={handleDescription} value={description} className="w-1/2 border border-zinc-500 text-2xl " type="text" placeholder='Enter Description' />
        
        </div>
        <button className='p-2 ml-2 mt-2 bg-red-500 rounded-lg' onClick={handleClick}>Submit</button>
      </form>
     </div> 
     <div className='flex overflow-x-auto  no-scrollbar'>
      {notesList.length > 0 ? (
  notesList.map((note, index) => (
    <div
      key={index}
      className="ml-4 mt-4 rounded-lg p-4 bg-yellow-200 shrink-0 h-60 w-[35%]"
    >
      <h1 className="text-black text-3xl font-bold flex justify-center">
        {note.title}
      </h1>

      <p className="text-black break-words">
        {note.description}
      </p>
    </div>
  ))
) : null}
      
     </div>
     
     
        
      
      
     
      
      
    
    </div>
  )
}

export default StickyWall
