import "tailwindcss";

export default function NewApplication() {
    return <>
    <div>
        <div>
            <label>Entreprise</label>
            <input className="ml-5 mt-3 border" type="text" name="company" placeholder="" />
        </div>
        <div>
            <label>Contact</label>
            <input className="ml-5 mt-3 border" type="text" name="contact" placeholder="" />
        </div>
        <div>
            <label>email</label>
            <input className="ml-5 mt-3 border" type="email" name="company" placeholder="" />
        </div>  
        <div>
            <label>Position</label>
            <input className="ml-5 mt-3 border" type="text" name="position" placeholder="" />
        </div>
        <div>
            <label>Ville</label>
            <input className="ml-5 mt-3 border" type="text" name="city" placeholder="" />
        </div>
    </div>     
    </>
}