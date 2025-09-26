import React from "react";
import { Contact } from "./Contact/Contact";
import style from "./ContactList.module.scss";

export class ContactList extends React.Component {
  render() {
    return (
      <>
        {this.props.contacts[0] === undefined
          ? <p className={style.none}>No contacts!</p>
          : <ul className={style.contacts}>
            {this.props.contacts.filter(el => {
              if (this.props.filter !== "") {
                return el.name.toLowerCase().includes(this.props.filter.toLowerCase());
              } else {
                return true;
              }
            }).map((el, id) => (
              <Contact name={el.name} number={el.number} key={id} handleDelete={this.props.handleDelete} />
            ))}
          </ul>}
      </>
    )
  }
}
