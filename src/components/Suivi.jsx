import { applies } from "../utils/Applies";


export default function Suivi() {
    const suiviTab = applies.map(c => {
        return (
            <tr>
                <td>{c.company}</td>
                <td>{c.contact}</td>
                <td>{c.position}</td>
                <td>{c.status}</td>
                <td>{c.nextAction}</td>
                <td>{c.nextActionDate}</td>
                <td>{c.city}</td>
                <td><button>Détails</button></td>
            </tr>
        )
    }
    )

    return <table>
        <thead>
            <tr>
                <th>Entreprise</th>
                <th>Contact</th>
                <th>Poste</th>
                <th>Statut</th>
                <th>Prochaine action</th>
                <th>Echéance</th>
                <th>Ville</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            {suiviTab}
        </tbody>
    </table>
}