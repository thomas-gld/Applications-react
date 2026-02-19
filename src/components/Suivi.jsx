import { useState } from "react";
import "tailwindcss";
import NewApplication from "./NewApplication";

export default function Suivi({setShowDetail, applications}) {
    function handleClick(id) {
        setShowDetail(id)
    }

    const [newApp, setNewApp] = useState(false)

    function handleNewApp() {
        setNewApp(!newApp)
    }

    const suiviTab = applications.map(c => {
        return (
            <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium">{c.company}</td>
                <td className="px-4 py-3">{c.contact}</td>
                <td className="px-4 py-3">{c.position}</td>
                <td className="px-4 py-3">
                    <span className={`${c.status} inline-block px-3 py-1 rounded-full text-sm font-medium`}>
                        {c.status}
                    </span>
                </td>
                <td className="px-4 py-3">{c.nextAction}</td>
                <td className="px-4 py-3">{c.nextActionDate}</td>
                <td className="px-4 py-3">{c.city}</td>
                <td className="px-4 py-3">
                    <button
                        onClick={() => handleClick(c.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-1.5 rounded cursor-pointer transition-colors"
                    >
                        Détails
                    </button>
                </td>
            </tr>
        )
    })

    return (<>
        <div className="bg-amber-50 shadow-lg/30 flex flex-col rounded-lg items-center">
            <table className="border-collapse shadow-md rounded-lg overflow-hidden">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="px-4 py-3 text-left text-lg font-bold">Entreprise</th>
                        <th className="px-4 py-3 text-left text-lg font-bold">Contact</th>
                        <th className="px-4 py-3 text-left text-lg font-bold">Poste</th>
                        <th className="px-4 py-3 text-left text-lg font-bold">Statut</th>
                        <th className="px-4 py-3 text-left text-lg font-bold">Prochaine action</th>
                        <th className="px-4 py-3 text-left text-lg font-bold">Échéance</th>
                        <th className="px-4 py-3 text-left text-lg font-bold">Ville</th>
                        <th className="px-4 py-3"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {suiviTab}
                </tbody>
            </table>
        </div>
        <div>
            <button onClick={handleNewApp} className="mt-10 bg-blue-600 text-shadow-lg/50 hover:bg-linear-to-r from-sky-800 via-emerald-600 to-yellow-600 text-white text-3xl rounded-2xl cursor-pointer px-5 py-3">Nouvelle Candidature</button>
        </div>
            {newApp ? <div className="bg-amber-50 mt-7 border-collapse shadow-md rounded-lg py-3 px-2"><NewApplication/></div> : <div></div>}
        </>
        
    )
}
