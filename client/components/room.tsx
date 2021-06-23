import { Button, Container, TextField } from '@material-ui/core'
import styles from  '../styles/lodging.module.css'
import  FormControl  from "../components/select"
import React from 'react'

const room = ({number, employeeNumber, setRoomNumber, setNightlyRate, setCheckInDate, setCheckOutDate}) =>{
   
    const handleSave = (e) =>{
        e.preventDefault();
        console.log('You clicked submit.');
      }
    
    return (
          <div className={styles.roomDiv}>
      
                <h3 className={styles.h3}>Room&nbsp;{number}</h3>
                <input className={styles.filled} required placeholder="Room Number" onChange={(e) => setRoomNumber(e.target.value)} />
                <input className={styles.filled} required placeholder="Nightly Rate" onChange={(e) => setNightlyRate(e.target.value)} />
                  <label style={{color: 'grey', fontSize:'0.60rem', marginLeft:'10px'}}>Check-in Date</label>
                    <input
                        style={{color: 'grey', fontSize:'0.95rem', height:'46px'}}
                        className={styles.filled}
                        id="date"
                        type="date"
                        color="secondary"
                        onChange={(e) => setCheckInDate(e.target.value)}
                 />  
                    <label style={{color: 'grey', fontSize:'0.60rem', marginLeft:'10px'}}>Check-out Date</label>
                    <input
                        style={{color: 'grey', fontSize:'0.95rem', height:'46px'}}
                        className={styles.filled}
                        id="date"
                        type="date"
                        color="secondary"
                        onChange={(e) => setCheckOutDate(e.target.value)}
                 />
              <h3 className={styles.h3}>Employee&nbsp;{employeeNumber}</h3>
              <FormControl/>
              <FormControl/>
              <FormControl/>
              <FormControl/>
         </div>    
    )
}
export default room;
