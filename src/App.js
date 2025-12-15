import logo from './logo.svg';
import './App.css';
import ContactForm  from './Components/ContactForm/ContactForm'
import ContactList from './Components/ContactList/ContactList'
import { useEffect, useState } from 'react';

function App() {
  const[contacts,setContacts]=useState([]);

  useEffect(()=>{
    console.log('Список контактов изменен',contacts);},[contacts]);

  const Addcontact=(contact)=>{
    setContacts((prev)=>[...contacts,contact]);
  }
  const deleteContact=(id)=>{
    setContacts((prev)=> contacts.filter((contact)=> contact.id!==id));
  }
  return(
    <div className='app'>
      <h1 className=' app-title'>Контакты</h1>
      <ContactForm onAdd={Addcontact}/>
      <ContactList contacts={contacts} onDelete={deleteContact}/>
    </div>
  )
  }

export default App;
