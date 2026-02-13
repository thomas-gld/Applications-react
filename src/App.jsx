import "tailwindcss";
import Suivi from "./components/Suivi";
import DetailCompany from "./components/DetailCompany";
import { useState, useRef, useEffect } from "react";
import { createFakeBackend } from "../fakeBackend";

export default function App() {
    const [showDetail, setShowDetail] = useState(null)
    const backendRef = useRef(createFakeBackend())
    const [application, setApplication] = useState([])

    useEffect(() => {
        async function loadApplications() {
            const data = await backendRef.current.listApplications();
            setApplication(data);
        }

        loadApplications();
    }, [])

    if (showDetail === null) {
    return <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4">
            <h1 className="text-4xl font-bold mt-10 mb-8 text-gray-800">Suivi des Candidatures de Stage</h1>
            <Suivi applications={application} setShowDetail={setShowDetail} />
        </div>

    } else {
        return <div className="min-h-screen bg-gray-50 px-4">
            <h1 className="text-4xl font-bold mt-10 mb-8 text-gray-800 text-center">Suivi des Candidatures de Stage</h1>
            <DetailCompany backend={backendRef} setShowDetail={setShowDetail} showDetail={showDetail} applications={application} setApplication={setApplication} />
        </div>

    }
    
}
