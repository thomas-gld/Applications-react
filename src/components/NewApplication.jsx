import { useState } from "react";
import "tailwindcss";

export default function NewApplication() {
    const [company, setCompany] = useState("")
    const [contact, setContact] = useState("")
    const [email, setEmail] = useState("")
    const [position, setPosition] = useState("")
    const [city, setCity] = useState("")
    const [payload, setPayload] = useState({})

    function handlePayload() {
        setPayload({
            "company": company,
            "contact": contact,
            "email": email,
            "position": position,
            "status": "SENT",
            "notes": "",
            "city": city
        })
        console.log(payload)
    }

    return <>
        <div>
            <label>Entreprise</label>
            <input onChange={(e) => {setCompany(e.target.value)}} className="ml-5 mt-3 border" value={company} type="text" name="company" placeholder="" />
        </div>
        <div>
            <label>Contact</label>
            <input onChange={(e) => {setContact(e.target.value);
            }} className="ml-5 mt-3 border" value={contact} type="text" name="contact" placeholder="" />
        </div>
        <div>
            <label>email</label>
            <input onChange={(e) => {setEmail(e.target.value)}} className="ml-5 mt-3 border" value={email} type="email" name="company" placeholder="" />
        </div>  
        <div>
            <label>Position</label>
            <input onChange={(e) => {setPosition(e.target.value)}} className="ml-5 mt-3 border" value={position} type="text" name="position" placeholder="" />
        </div>
        <div>
            <label>Ville</label>
            <input onChange={(e) => {setCity(e.target.value)}} className="ml-5 mt-3 border" value={city} type="text" name="city" placeholder="" />
        </div>
        <div>
            <button onClick={handlePayload} className="mt-5 ml-25 py-1 px-2 rounded-lg bg-blue-600 hover:bg-linear-to-r from-sky-800 via-emerald-600 to-yellow-600 hover:cursor-pointer text-white">
                Enregister
            </button>
        </div>
    </>
}