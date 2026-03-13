import React, { Component } from 'react'
import Monitor from "./Monitor.svg"
import Telefon from "./Telefon.svg"

 class Header extends Component {
  render() {
    return (
      <header>
        <span> WIX </span>
        <div className="box">
          <img src={Monitor} alt="monitor" />
          <img src={Telefon} alt="telefon" />
        </div>
        <span>Нажмите «Редактировать», чтобы создать свой сайт</span>
        <a href="#">Подробнее</a>
        <button>Редактировать </button>
      </header>
    )
  }
}
export default Header;