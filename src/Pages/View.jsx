import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import React, { useEffect, useState } from 'react'
import Table from '../Components/Table'
import FloatButton from '../Components/FloatButton'
import { toast } from 'react-toastify'
import axios from 'axios'
import { host } from '../Components/api'
import FloatingActionButtons from '../Components/FloatButton'

export default function View() {
  const[expense,setExpense]=useState([]);
  const fetchData=async()=>{
    try {
      const res=await axios.get(`${host}/View`);
      //console.log(res)
      // if(res.data.success){
        setExpense(res.data.data)
      // }
        
    } catch (error) {
      console.log(error)
      toast.error(res.data.message)
    }
  }
  console.log("this is data",expense)
  //useEffect
  useEffect(()=>{
    fetchData();
  },[])
  return (
    <div>
        <Typography sx={{textAlign:'center',fontWeight:"bold"}}>

        Expencess Tracker
        </Typography>
        <Box>
          <Table fetchedData={expense}/>
            <FloatingActionButtons/>
        </Box>
    </div>
  )
}
