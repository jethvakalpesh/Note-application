import React, { useState } from "react";

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task];

    copyTask.push({title,details})

    setTask(copyTask)  
    setTitle('')
    setDetails('')

  };

  const deleteNote = (idx) =>{

    const copyTask = [...task];  

    copyTask.splice(idx,1)

    setTask(copyTask)
  }

  return (
    <>
      <div className="lg:flex ">
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="bg-blue-100 lg:w-1/2 flex flex-col gap-6 p-6 "
        >
          <h1 className="text-2xl font-bold text-blue-950">Add Notes :</h1>

          <input
            type="text"
            placeholder="Enter Note Heading"
            className="p-2 outline-none  border border-blue-900 rounded text-blue-900 font-medium"
            value={title}
            onChange={(e) =>{
              setTitle(e.target.value)
            }}
          />
          <textarea
            type="text"
            placeholder="Write Details"
            className="p-2 border border-blue-900 text-blue-900 font-medium outline-none rounded"
            value={details}
            onChange={(e) =>{
              setDetails(e.target.value)
            }}
          ></textarea>
          <button className="bg-blue-900 hover:bg-blue-500 rounded p-2 text-white font-semibold">
            Add Notes
          </button>
        </form>
        <div className="lg:w-1/2 bg-blue-900 p-6 ">
          <h1 className="text-2xl font-bold text-white">Recent Notes :</h1>
          <div className="flex flex-wrap mt-4 gap-6 overflow-auto">
            {task.map(function(elem,idx){
              return <div key={idx} className="flex flex-col justify-between h-52 w-40 p-3 bg-cover text-blue-900 rounded-xl bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
                <div>
                <h3 className="font-semibold text-lg pt-2">{elem.title}</h3>
                <p className="text-md">{elem.details}</p>
                </div>
                <button onClick={() =>{
                  deleteNote(idx)
                }} className="p-1 bg-red-500 rounded text-white font-semibold cursor-pointer hover:bg-red-800" >Delete</button>
              </div>
              })}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
