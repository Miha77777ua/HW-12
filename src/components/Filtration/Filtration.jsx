import React from "react";
import style from "./Filtration.module.scss";

export class Filtration extends React.Component {
  render() {
    return (
      <div className={style.filtration}>
        <p className={style.filtration__desc}>Find contacts by name</p>
        <input type="text" className={style.filtration__input} value={this.props.filter} onChange={this.props.handleFiltration} />
      </div>
    )
  }
}
