// import { useState } from 'react'
import './App.css';
import { act, useState } from 'react';

const activities: Record<string, number> = {
    "2026-08-20":2,
    "2026-05-20":3,
    "2026-01-20":2,
    "2026-01-01":2,
    "2026-01-02":2,
    "2026-01-03":2,
    "2026-01-04":2,
    "2026-01-05":2,
    "2026-01-06":2,
    "2026-01-07":2,
    "2026-01-08":3,
    "2026-01-09":2,
    "2026-01-10":2,
    "2026-01-11":2,
    "2026-08-30":2,
    
}


function App() {

    const today = new Date();

    const oneYearAgo = new Date(today);
    oneYearAgo.setFullYear(today.getFullYear()-1);

    function generateCalendar(){
      const dates = []
      const day = new Date(oneYearAgo);
      while(day<=today)
      {
      dates.push(new Date(day))
      day.setDate(day.getDate()+1)
      }
      return dates;
    }

    const dates = generateCalendar();
    const firstDay = oneYearAgo.getDay();

    return (
      <body>
      


    <div className="row">

    {Array.from({length:54}).map((_,i)=>(
    <div className="column" key={i}>
    {Array.from({length:7}).map((_,j)=>{

    const dateIndex = i*7+j-firstDay
    const date = dates[dateIndex]
    const key = date ? date.toISOString().split("T")[0] : 0;
    console.log(key);
    const activity = key in activities ? activities[key] : 0;

    return (
    <div className={`square-level-${activity}`} key={j}>{date?.getDate()}</div>
    )
    })}
    </div>
    ))}

    </div>

    </body>
  )
}

export default App;
