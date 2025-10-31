import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const locations = [
    { name: "Artesh", address: "New Vaddem" },
    { name: "Diksha", address: "Cortalim." },
    { name: "Willita", address: "Old Goa." },
    { name: "Kirti", address: "Zuarinagar." },
    { name: "Prince", address: "Vaddem." },
    { name: "Mubeen", address: "Queenynagar." },
    { name: "Asif", address: "Zuarinagar." },
    { name: "Huzefa", address: "Sancoale." },
    { name: "Kartik", address: "Vasco." },
    { name: "Aditya", address: "Sada." },
    { name: "Sufiyaan", address: "Sada." },
  ]

  const [studentName, setStudentName] = useState("")
  const [studentAddress, setStudentAddress] = useState("")
  const [isNoAddressFound, setIsNoAddressFound] = useState(false)

  

  useEffect(() => {
    let location = locations.find((element) => element.name === studentName)
    if (location) {
      setStudentAddress(location.address)
      setIsNoAddressFound(false)
    } else {
      setStudentAddress("No address found")
      setIsNoAddressFound(true)
    }
  }, [studentName])

  return (
    <div style={{ height: "98vh", width: "98vw", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <h1>Student Address Finder</h1>
      <input onChange={(e) => setStudentName(e.target.value)} 
      style={{ 
        height: "30px", 
        borderRadius: "5px", 
        outline: "none", 
        border: `2px solid ${isNoAddressFound ? "red" : "green"}`, 
        padding: "0px 10px" 
      }} 
      
      placeholder='Enter your Address here..' />
      {
        studentName !== "" &&
        <p>{studentName}'s Address: {studentAddress}.</p>
      }
    </div>
  )
}

export default App
