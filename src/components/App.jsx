import { Component } from "react";
import Modal from "./Modal";

export default class App extends Component {
  state = {
    isOpened: false,
  };

  closeModal = () => {
    this.setState({ isOpened: false });
  };

  render = () => (
    <>
      <button
        onClick={() => this.setState({ isOpened: true })}
        className="px-4 py-2 rounded font-medium bg-lime-500 hover:text-black hover:bg-lime-400 focus:outline-none"
      >
        Open Modal
      </button>
      {this.state.isOpened && <Modal isOpened={this.state.isOpened} closeModal={this.closeModal} />}
    </>
  );
}