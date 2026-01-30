import { applies } from "../utils/Applies";
import "tailwindcss";


export default function Suivi({setShowDetail}) {
    function handleClick() {
        setShowDetail(true)
    }

    const suiviTab = applies.map(c => {
        return (
            <tr key={c.id}>
                <td>{c.company}</td>
                <td>{c.contact}</td>
                <td>{c.position}</td>
                <td className={c.status}>{c.status}</td>
                <td>{c.nextAction}</td>
                <td>{c.nextActionDate}</td>
                <td>{c.city}</td>
                <td><button onClick={handleClick}>Détails</button></td>
            </tr>
        )
    }
    )

    return <body>
        
    <div>
        <table class="table-auto border-separate border-spacing-2 border border-gray-400 dark:border-gray-500">
        <thead>
            <tr>
                <th class="text-3xl font-bold ">Entreprise</th>
                <th class="text-2xl font-bold ">Contact</th>
                <th class="text-2xl font-bold ">Poste</th>
                <th class="text-2xl font-bold ">Statut</th>
                <th class="text-2xl font-bold ">Prochaine action</th>
                <th class="text-2xl font-bold ">Echéance</th>
                <th class="text-2xl font-bold ">Ville</th>
                <th class="text-2xl font-bold "></th>
            </tr>
        </thead>
        <tbody>
            {suiviTab}
        </tbody>
    </table>
    </div>
    </body>
}