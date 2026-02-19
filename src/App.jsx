import "tailwindcss";
import Suivi from "./components/Suivi";
import DetailCompany from "./components/DetailCompany";
import { useState, useRef, useEffect } from "react";
import { createFakeBackend } from "../fakeBackend";

export default function App() {
    const [showDetail, setShowDetail] = useState(null)
    const backendRef = useRef(createFakeBackend())
    const [application, setApplication] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        let isMounted = true;

        const loadApplications = async() => {
            const data = await backendRef.current.listApplications();
            if (isMounted) {
            setApplication(data);
            setIsLoading(false)
            }
        }

        loadApplications();

        return () => {
            isMounted = false
        }
    }, [])

    if (isLoading) {
        return <div><h1>Chargement ...</h1></div>
    }

    if (showDetail === null) {
        return <div className="bg-linear-to-b from-sky-400 via-emerald-300 to-yellow-500 min-h-screen flex flex-col items-center px-4">
            <h1 className="bg-yellow-300/90 text-red-800 text-shadow-lg/20 text-4xl rounded-lg tracking-widest p-5 font-bold mt-10 mb-8 underline">Suivi des Candidatures de Stage</h1>
            <Suivi applications={application} setShowDetail={setShowDetail} />
        </div>
    }
    
    
    else {
        return <div className="min-h-screen bg-gray-50 px-4">
            <h1 className="text-4xl font-bold mt-10 mb-8 text-gray-800 text-center">Suivi des Candidatures de Stage</h1>
            <DetailCompany backend={backendRef} setShowDetail={setShowDetail} showDetail={showDetail} applications={application} setApplication={setApplication}/>
        </div>

    }
    
}
