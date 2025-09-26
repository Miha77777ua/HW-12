import React from "react";
import style from "./ContactForm.module.scss";

export class ContactForm extends React.Component {
  state = {
    name: "",
    number: "",
  }

  handleNameChange = (ev) => {
    this.setState({
      name: ev.target.value,
    });
  }

  handleNumberChange = (ev) => {
    this.setState({
      number: ev.target.value,
    });
  }

  clearState = () => {
    this.setState({
      name: "",
      number: "",
    });
  }

  render() {
    return (
      <form className={style.form} onSubmit={(ev) => this.props.handleSubmit(ev, this.clearState)}>
        <label htmlFor="name" className={style.form__label}>Name</label>
        {/* Регекс інпутів з опису дз не працюють :( */}
        <input
          type="text"
          name="name"
          title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
          required
          id="name"
          className={style.form__input}
          value={this.state.name}
          onChange={this.handleNameChange}
          maxLength={10}
        />
        <label htmlFor="number" className={style.form__label}>Number</label>
        {/* Регекс інпутів з опису дз не працюють :( */}
        <input
          type="tel"
          name="number"
          title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
          required
          id="number"
          className={style.form__input}
          value={this.state.number}
          onChange={this.handleNumberChange}
          maxLength={25}
        />
        <button className={style.form__submit} type="submit">Add contact</button>
      </form>
    )
  }
}
