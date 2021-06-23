import React, { useState } from 'react';
import { Button, Container } from '@material-ui/core';
import  styles  from  '../styles/timesheet.module.css'

export default function BasicTable({setTimeStart, setTimeEnd, setTimeBreak, setTimeTotal}) {

  return (
     <Container>
        <div className={styles.addtimeInput}>
           <label>Ryan Smith</label>
           <input placeholder="Start" onChange={(e) => setTimeStart(e.target.value)}></input>    
           <input placeholder="End Time" onChange={(e) => setTimeEnd(e.target.value)}></input>
           <input placeholder="Break" onChange={(e) => setTimeBreak(e.target.value)}></input>
           <input placeholder="Total" onChange={(e) => setTimeTotal(e.target.value)}></input>
        </div> 
     </Container>
  );
}
