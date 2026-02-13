import "tailwindcss";
import { useState } from "react";


export default function DetailCompany({setShowDetail, showDetail, applications, backend, setApplication}) {

    const app = applications.find(a => a.id === showDetail)

    const [notes, setNotes] = useState(app.notes)
    const [isSaved, setIsSaved] = useState("")
    const [isOtherSaved, setIsOtherSaved] = useState("")
    const [status, setStatus] = useState(app.status)
    const [nextActionDate, setNextActionDate] = useState(app.nextActionDate)

    function sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    function handleClick(e) {
        e.preventDefault()
        setShowDetail(null)
    }

    async function handleDate() {
        const updated = await backend.current.updateApplication(showDetail, { nextActionDate })
        setApplication(prev => prev.map(a => a.id === showDetail ? updated : a))
        setIsOtherSaved("Changements sauvegardés")
        await sleep(2000)
        setIsOtherSaved("")
    }

    async function handleStatus() {
        const updated = await backend.current.updateApplication(showDetail, { status })
        setApplication(prev => prev.map(a => a.id === showDetail ? updated : a))
        setIsOtherSaved("Changements sauvegardés")
        await sleep(2000)
        setIsOtherSaved("")
    }

    async function handleButton() {
        const updated = await backend.current.updateApplication(showDetail, { notes })
        setApplication(prev => prev.map(a => a.id === showDetail ? updated : a))
        setIsSaved("Notes sauvegardées")
        await sleep(2000)
        setIsSaved("")

    }

    return (
        <div className="flex flex-col items-center max-w-2xl mx-auto mt-4">
            <div className="self-start mb-6">
                <a className="text-blue-600 hover:text-blue-800 underline cursor-pointer transition-colors" href="" onClick={handleClick}>
                    ← Retour à la liste
                </a>
            </div>

            <div className="w-full bg-white shadow-md rounded-lg p-8">
                <h2 className="text-3xl font-bold mb-6">{app.company} <span className="text-gray-400">/</span> {app.position}</h2>

                <div className="mb-6">
                    <p className="text-lg font-medium">{app.contact}</p>
                    <a href={`mailto:${app.email}`} className="text-blue-600 underline">{app.email}</a>
                </div>

                <div className="mb-2">
                    <span className={`${app.status} inline-block px-3 py-1 rounded-full text-sm font-medium`}>
                        {app.status}
                    </span>
                </div>

                <div>
                    <span>
                    <select value={status} name="status" id="status" onChange={(e) => setStatus(e.target.value)}>
                        <option value="SENT">Envoyé</option>
                        <option value="INTERVIEW">Interview</option>
                        <option value="REJECTED">Rejeté</option>
                        <option value="TO_APPLY">A candidater</option>
                        <option value="NO_RESPONSE">Sans réponses</option>
                    </select>
                    <button onClick={handleStatus} className="ml-5  bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded cursor-pointer transition-colors">
                        Valider
                    </button>
                    </span>
                    <span>
                    <input onChange={(e) => setNextActionDate(e.target.value)} className="ml-5" type="date" value={nextActionDate} />
                    <button onClick={handleDate} className="ml-5  bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded cursor-pointer transition-colors">
                        Valider
                    </button>
                    </span>
                    <p className="mt-2 text-green-600">{isOtherSaved}</p>
                </div>

                <hr className="my-6 border-gray-200" />

                <div>
                    <label className="block text-lg font-medium mb-2">Notes</label>
                    <textarea
                        onChange={(e) => setNotes(e.target.value)}
                        value={notes}
                        className="w-full border border-gray-300 rounded-md p-3 min-h-24 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Ajouter des notes..."
                    />
                    <button
                        onClick={handleButton}
                        className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded cursor-pointer transition-colors"
                    >
                        Enregistrer
                    </button>
                    <p className="mt-2 text-green-600">{isSaved}</p>
                </div>
            </div>
        </div>
    )
}
