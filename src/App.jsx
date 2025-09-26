import React from "react";
import { nanoid } from "nanoid";
import { ContactForm } from "./components/ContactForm/ContactForm";
import { ContactList } from "./components/ContactList/ContactList";
import { Filtration } from "./components/Filtration/Filtration";
import style from "./App.module.scss";

class App extends React.Component {
  state = {
    contacts: [],
    filter: "",
  }

  componentDidMount() {
    this.setState({
      contacts: JSON.parse(localStorage.getItem("contacts")) || [],
    })
  }

  componentDidUpdate() {
    localStorage.setItem("contacts", JSON.stringify(this.state.contacts));
  }


  handleSubmit = (ev, clearState) => {
    ev.preventDefault();

    if (
      this.state.contacts.find(el =>
        el.name === ev.target.elements.name.value || el.number === ev.target.elements.number.value)
    ) {
      alert("Can't add user with same contact data!");
      return;
    }

    this.setState((prev) => ({
      contacts: [...prev.contacts, { id: nanoid(), name: ev.target.elements.name.value, number: ev.target.elements.number.value }],
    }));

    clearState();
  }

  handleDelete = (ev) => {
    this.setState((prev) => ({
      contacts: prev.contacts.filter(el => el.name !== ev.target.parentElement.dataset.name),
    }));
  }

  handleFiltration = (ev) => {
    this.setState({
      filter: ev.target.value,
    });
  }

  render() {
    return (
      <>
        <h1 className={style.title}>Phonebook</h1>
        <ContactForm handleSubmit={this.handleSubmit} />
        <h2 className={style["contact-title"]}>Contacts</h2>
        <Filtration filter={this.state.filter} handleFiltration={this.handleFiltration} />
        <ContactList contacts={this.state.contacts} handleDelete={this.handleDelete} filter={this.state.filter} />
      </>
    )
  }
}

export default App;
