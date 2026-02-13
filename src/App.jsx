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
    return <>
        <div>
            <h1 className="text-5xl mt-8 mb-6 underline">Suivi des Candidatures de Stage</h1>
        </div>
        <Suivi applications={application} setShowDetail={setShowDetail} />
        </>
    
    } else {
        return <>
        <div>
            <h1 className="text-5xl mt-8 mb-6 underline">Suivi des Candidatures de Stage</h1>
        </div>
        <DetailCompany backend={backendRef} setShowDetail={setShowDetail} showDetail={showDetail} applications={application} setApplication={setApplication} />
        </>
    
    }
    
}
