import React from 'react'
import Navbar from './Navbar'
import { MdDeleteOutline } from "react-icons/md";
import { MdLabelImportantOutline } from "react-icons/md";
import { MdLabelImportant } from "react-icons/md";
import { useState } from 'react';


function Card({ title, desc, date, handleDelete, id, imp }) {
 let [deleteStatus, setDeleteStatus] = useState(false);

    function handleDeleteClick(){
        setDeleteStatus(true);
        handleDelete(id)
    }
    const formatted = new Date(date)
  .toLocaleString('en-IN', { 
    dateStyle: 'medium',
  });

  return (
    <>
      <div className=" flex-col shadow-xl border-2 rounded-lg p-2 mt-20 w-[300px] h-[150px] mx-auto border-purple-950 gap-2 bg-purple-300 ">
        <div className="text-purple-950 text-lg font-bold border-b-2 border-purple-950 ">
          {title}
        </div>
        <div className="text-purple-950 text-lg border-b-2  border-purple-950">
          {desc}
        </div>
        <div className="text-purple-950 text-lg ">{formatted}</div>

        <button
          onClick={handleDeleteClick}
          className="text-purple-900   hover:text-red-800 text-xl"
        >
          <MdDeleteOutline />
        </button>
        <button className="text-purple-900   hover:text-red-800 text-xl">
          {imp == "yes" ? <MdLabelImportantOutline /> : <MdLabelImportant />}
        </button>
      </div>
    </>
  );
}

export default Card;
