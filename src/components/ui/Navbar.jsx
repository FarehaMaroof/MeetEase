// components/Navbar.jsx
import React, { useRef, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axios from "axios";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MdLabelImportantOutline } from "react-icons/md";
import Card from "./Card";
import Count from "./Count";
import {
  fetchMeetings,
  toggleImportant,
  addMeetingLocal,
} from "../../redux/cardSlice";
import logo from '../../assets/logo.jpg'

const Navbar = () => {
  const dispatch = useDispatch();
  const { meetings } = useSelector((state) => state.card);

  const titleInput = useRef(null);
  const descInput = useRef(null);
  const [date, setDate] = useState(new Date());
  const [isImportant, setIsImportant] = useState(false);
   const url="https://frontend2-afaca-default-rtdb.asia-southeast1.firebasedatabase.app/meet.json";
  const handleSubmit = async () => {
    const newMeeting = {
      title: titleInput.current.value,
      desc: descInput.current.value,
      date: date.toISOString(),
      imp: isImportant ? "yes" : "no",
    };
    const res = await axios.post(
      "https://frontend2-afaca-default-rtdb.asia-southeast1.firebasedatabase.app/meet.json",
      newMeeting
    );
    dispatch(addMeetingLocal({ id: res.data.name, ...newMeeting }));
    titleInput.current.value = "";
    descInput.current.value = "";
    setIsImportant(false);
  };

  const handleToggleImportant = (id, currentStatus) => {
    dispatch(toggleImportant(id, currentStatus));
  };

  const importantMeetings = meetings.filter((m) => m.imp === "yes");

  const handleDelete = (id) => {
  axios.delete(`https://frontend2-afaca-default-rtdb.asia-southeast1.firebasedatabase.app//meet/${id}.json`)
    .then(() => {
      dispatch(fetchMeetings()); // refresh state post-delete
    })
    .catch(console.error);
};


  useEffect(() => {
    dispatch(fetchMeetings());
  }, [dispatch]);


  return (
    <div >
      <div className="border-0 shadow border-purple-950 bg-purple-200 py-3">
        <div className="mx-auto flex items-center justify-start">
           <div className="flex gap-2 justify-start items-center ml-3 ">
                 <img src={logo} className='w-[60px] border-amber-50 border-2 rounded-full object-cover' />
                 <h1 className='font-extrabold text-purple-950 '>MeetEase</h1>
                
                  </div>
        </div>
      </div>
      <div className="border-0 shadow border-purple-950 bg-purple-200 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* <Link to="/" className="font-bold text-purple-950">
           <Count />
            
          </Link> */}
          
          
          
          <div className="flex gap-4 items-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Important ({importantMeetings.length})
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-60 bg-white text-purple-950">
                <DropdownMenuLabel>Important Meetings</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {importantMeetings.length === 0 ? (
                  <DropdownMenuLabel className="text-xs">
                    No important meetings
                  </DropdownMenuLabel>
                ) : (
                  importantMeetings.map((item) => (
                    <DropdownMenuRadioItem
                      key={item.id}
                      className="text-sm flex justify-between"
                    >
                      {item.title}
                      <button
                        className="text-red-500"
                        onClick={() => handleToggleImportant(item.id, item.imp)}
                      >
                        ❌
                      </button>
                    </DropdownMenuRadioItem>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  className="font-bold text-purple-100 bg-purple-900 border-1"
                  variant="outline"
                >
                  Add Meeting
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-purple-200">
                <SheetHeader className="bg-purple-200">
                  <SheetTitle>Add New Meetings</SheetTitle>
                  <SheetDescription>
                    Create a new meeting. Click save when you're done.
                  </SheetDescription>
                </SheetHeader>
                <div className="grid flex-1 auto-rows-min gap-6 px-4">
                  <div className="grid gap-3">
                    <Label>Title</Label>
                    <Input
                      ref={titleInput}
                      className="bg-white border-neutral-900"
                      placeholder="Meeting Title"
                    />
                  </div>
                  <div className="grid gap-3">
                    <Label>Description</Label>
                    <Input
                      ref={descInput}
                      className="bg-white border-neutral-900"
                      placeholder="Description"
                    />
                  </div>
                  <div className="grid gap-3">
                    <Label>Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="bg-white w-[280px] justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? (
                            format(date, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-white">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="grid gap-3">
                    <Label>Mark as Important</Label>
                    <Button
                      onClick={() => setIsImportant(!isImportant)}
                      className={`bg-white w-6 rounded-2xl focus:bg-purple-400 ${
                        isImportant ? "bg-purple-400" : ""
                      }`}
                    >
                      <MdLabelImportantOutline />
                    </Button>
                  </div>
                </div>
                <SheetFooter className="bg-purple-200">
                  <Button
                    onClick={handleSubmit}
                    variant="outline"
                    className="bg-purple-400 text-white"
                  >
                    Add Meeting
                  </Button>
                  <SheetClose asChild>
                    <Button
                      className="bg-purple-950 text-white"
                      variant="outline"
                    >
                      Close
                    </Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
            
          </div>
          <Link to='/'><button className='py-2 px-5 border-neutral-700 bg-purple-950 cursor-pointer text-white rounded-2xl text-left'>Home </button></Link>
                    
        </div>
      </div>
     <div className="flex flex-wrap">
       {meetings.map((m) => (
        <Card
        handleDelete={handleDelete}
          key={m.id}
          id={m.id}
          title={m.title}
          desc={m.desc}
          imp={m.imp}
          date={m.date}
        />
      ))}
     </div>
    </div>
  );
};

export default Navbar;
