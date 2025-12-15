import './ContactItem.css';


function ContactItem({contact,onDelete}){
    return(
        <li className="contact-item">
            <div className="contact-item-info">
                <p className="contact-item-name">{contact.name}</p>
                <p>{contact.phone}</p>
                <p>{contact.mail}</p>
            </div>


            <button className=" contact-item-delete" onClick={()=>onDelete(contact.id)}>Delete</button>
        </li>
    );
}
export default ContactItem;