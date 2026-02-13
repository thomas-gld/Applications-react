import "tailwindcss";
import { useState } from "react";


export default function DetailCompany({setShowDetail, showDetail, backend, applications, setApplication}) {

    const app = applications.find(a => a.id === showDetail)

    const [notes, setNotes] = useState(app.notes)

    function handleClick() {
        setShowDetail(null)
    }

    async function handleButton() {
        const updated = await backend.current.updateApplication(showDetail, { notes })
        setApplication(prev => prev.map(a => a.id === showDetail ? updated : a))
    }

    return (
    <>
        <div>
            <a className="text-blue-900 mb-3 underline" href="" onClick={handleClick}>Retour à la liste</a>
        </div>
        <div>
            <h2 className="text-3xl">{app.company} / {app.position}</h2>
        </div>
        <div className="mt-12">
            <span>
                <p className="text-xl">{app.contact}</p>
                <p className="underline">{app.email}</p>
            </span>
        </div>
        <div>
            <p className="mt-12">
                Notes
            </p>
            <input onChange={(e) => setNotes(e.target.value)} value={notes} className="border-2 pl-30" type="text" />
            <button onClick={handleButton}>Enregistrer</button>
        </div>
        </>
    )
}