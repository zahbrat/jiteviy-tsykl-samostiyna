import { Component } from "react";

export default class Modal extends Component {
  state = {
    seconds: 0,
  };

  interval = null;

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prev) => ({ seconds: prev.seconds + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };

  render = () => {
    const { closeModal } = this.props;

    return (
      <div className="flex fixed inset-0 z-50 items-center justify-center bg-black/50">
        <div className="relative z-10 mx-4 w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl transition-all">
          <div className="flex items-start justify-between gap-1">
            <button
              onClick={closeModal}
              className="ml-auto rounded-full p-2 hover:bg-slate-100 focus:outline-none"
              aria-label="Закрити модал"
            ></button>
          </div>

          <p className="text-lg text-slate-700">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
            aspernatur aut odit aut fugit, sed quia consequuntur magni dolores
            eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est,
            qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit,
            sed quia non numquam eius modi tempora incidunt ut labore et dolore
            magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis
            nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut
            aliquid ex ea commodi consequatur? Quis autem vel eum iure
            reprehenderit qui in ea voluptate velit esse quam nihil molestiae
            consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla
            pariatur?
          </p>

          <div className="mt-6 flex justify-between gap-3">
            <p className="text-3xl font-mono text-gray-600">
              {this.formatTime(this.state.seconds)}
            </p>
            <button
              onClick={closeModal}
              className="px-4 py-2 rounded font-medium bg-lime-500 text-black hover:bg-lime-400 focus:outline-none"
            >
              Закрити
            </button>
          </div>
        </div>
      </div>
    );
  };
}
