import "tailwindcss";
import { applies } from "../utils/Applies";

export default function DetailCompany({setShowDetail}) {
    const position = applies[0].position

    function handleClick() {
        setShowDetail(null)
    }

    return <><div>
        <h2>{position}</h2>
    </div>
    <div>
        <a href="" onClick={handleClick}>Retour à la liste</a>
    </div>
    </>
}