//import { createFakeBackend } from "../../fakeBackend";
import "tailwindcss";
//import { applies } from "../utils/Applies";


export default function Suivi({setShowDetail, applications}) {
    function handleClick(id) {
        setShowDetail(id)
    }

    const suiviTab = applications.map(c => {
        return (
            <tr key={c.id}>
                <td>{c.company}</td>
                <td>{c.contact}</td>
                <td>{c.position}</td>
                <td className={c.status}>{c.status}</td>
                <td>{c.nextAction}</td>
                <td>{c.nextActionDate}</td>
                <td>{c.city}</td>
                <td><button onClick={() => handleClick(c.id)}>Détails</button></td>
            </tr>
        )
    }
    )

    return <body>
        
    <div>
        <table className="table-auto border-separate border-spacing-2 border border-gray-400 dark:border-gray-500">
        <thead>
            <tr>
                <th className="text-3xl font-bold ">Entreprise</th>
                <th className="text-2xl font-bold ">Contact</th>
                <th className="text-2xl font-bold ">Poste</th>
                <th className="text-2xl font-bold ">Statut</th>
                <th className="text-2xl font-bold ">Prochaine action</th>
                <th className="text-2xl font-bold ">Echéance</th>
                <th className="text-2xl font-bold ">Ville</th>
                <th className="text-2xl font-bold "></th>
            </tr>
        </thead>
        <tbody>
            {suiviTab}
        </tbody>
    </table>
    </div>
    </body>
}