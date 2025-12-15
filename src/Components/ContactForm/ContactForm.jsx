import { use, useState } from "react";
import './ContactForm.css'

function ContactForm({onAdd}){
    const[name,setName]=useState("")
    const[phone,setPhone]=useState("")
    const[mail,setMail]=useState("")
    const handleSubmit=(e)=>{
        e.preventDefault();
        onAdd({
            id:Date.now(),
            name,
            phone,
            mail,
        });
        setName("");
        setPhone("");
        setMail("");
    };
    return(
        <form className="contact-form" onSubmit={handleSubmit}>
            <input className="contact-form-input"
             
             placeholder="Name"
             value={name}
             onChange={(e)=>setName(e.target.value)}
             required
             />

             <input className="contact-form-input"
             
             placeholder="Phone"
             value={phone}
             onChange={(e)=>setPhone(e.target.value)}
             required
             />

             <input className="contact-form-input"
             
             placeholder="mail"
             value={mail}
             onChange={(e)=>setMail(e.target.value)}
             required
             />
             <button className="contact-form-button">Add</button>
        </form>
    );
    
}
export default ContactForm;