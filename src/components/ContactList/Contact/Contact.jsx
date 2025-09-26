import React from "react";
import style from "./Contact.module.scss";

export class Contact extends React.Component {
  render() {
    return (
      <li className={style.contacts__item} data-name={this.props.name}>
        <p className={style.contacts__info}>{this.props.name}: {this.props.number}</p>
        <button className={style.contacts__delete} onClick={this.props.handleDelete}>Delete</button>
      </li>
    )
  }
}
