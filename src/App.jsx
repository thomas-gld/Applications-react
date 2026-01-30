import "tailwindcss";
import Suivi from "./components/Suivi";
import DetailCompany from "./components/DetailCompany";
import { useState } from "react";

export default function App() {
    const [showDetail, setShowDetail] = useState(null)

    if (showDetail === null) {
    return <>
        <div>
            <h1 class="text-5xl">Suivi des Candidatures de Stage</h1>
        </div>
        <Suivi setShowDetail={setShowDetail} />
        </>
    
    } else {
        return <>
        <div>
            <h1 class="text-5xl">Suivi des Candidatures de Stage</h1>
        </div>
        <DetailCompany setShowDetail={setShowDetail} />
        </>
    
    }
    
}
