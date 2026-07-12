class Maze {
  _parentEl = document.querySelector(".maze");
  _generateMazeBtn = document.querySelector(".generate-btn");
  _findPathBtn = document.querySelector(".find-btn");
  _alg = document.querySelector(".algorithm");
  _startNode = [0, 0];
  _endNode = [1, 1];
  _data = [];
  _start = [];
  _end = [];

  renderErr(message) {
    alert(message);
  }
  render(data) {
    if (
      !Array.isArray(data.maze) ||
      (Array.isArray(data.maze) && data.maze.length === 0)
    )
      return;
    this._data = data;
    this._clear();
    const markup = this._generateMarkup();
    this._parentEl.insertAdjacentHTML("afterbegin", markup);
  }
  update(data) {
    this._data = data;
    const newMarkup = this._generateMarkup();
    const newDOM = document.createRange().createContextualFragment(newMarkup);
    const newELMTS = Array.from(newDOM.querySelectorAll("*"));
    const curELMTS = Array.from(this._parentEl.querySelectorAll("*"));
    newELMTS.forEach((newEL, i) => {
      const curEL = curELMTS[i];
      if (!newEL.isEqualNode(curEL)) {
        curEL.textContent = newEL.textContent;
        Array.from(newEL.attributes).forEach((att) =>
          curEL.setAttribute(att.name, att.value),
        );
      }
    });
  }
  _clear() {
    this._start = [];
    this._end = [];
    this._parentEl.innerHTML = "";
  }

  _generateMarkup() {
    this._parentEl.style.gridTemplateRows = `repeat(${this._data.rows},1fr)`;
    this._parentEl.style.gridTemplateColumns = `repeat(${this._data.cols},1fr)`;

    const maze = this._data.maze
      .map((row) =>
        row
          .map(
            (node) =>
              `<div class="path ${node.isPartOfFinalPath ? "PartOfFinalPath" : ""}  ${node.isWall ? "wall" : ""} ${node.start ? "start" : node.end ? "end" : ""} ${node.isVisited ? "isVisited" : ""} " data-row=${node.row} data-col=${node.col} data-type=${node.isWall ? "wall" : "path"}   > </div>`,
          )
          .join(""),
      )
      .join("");
    return maze;
  }
  addHandlerGenerateMaze(handler) {
    this._generateMazeBtn.addEventListener("click", handler);
  }
  addHandlerFindPath(handler) {
    this._findPathBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (this._alg.value === "BFS") {
        handler();
      }
    });
  }
  addHandlerClickOnMaze(handler) {
    this._parentEl.addEventListener("click", (e) => {
      if (this._start.length === 0 && e.target.dataset.type === "path") {
        this._start = [
          Number(e.target.dataset.row),
          Number(e.target.dataset.col),
        ];
        handler(this._start, true);
      } else if (this._end.length === 0 && e.target.dataset.type === "path") {
        if (
          toString(this._start[0]) === e.target.dataset.row &&
          toString(this._start[1]) === e.target.dataset.col
        )
          return;
        this._end = [
          Number(e.target.dataset.row),
          Number(e.target.dataset.col),
        ];

        handler(this._end, false);
        this._findPathBtn.style.display = "block";
      }
    });
  }
}

export default new Maze();
