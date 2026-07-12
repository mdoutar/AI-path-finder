import * as model from "./model.js";
import view from "./view.js";

if (module.hot) {
  module.hot.accept();
}

function generateMaze() {
  model.randomMaze();
  view.render(model.state);
}

async function findPath(alg = 0) {
  try {
    if (alg === 0) {
      await model.findShortPathBFS(() => {
        view.update(model.state);
      });
    }
    const path = model.state.finalPath;
    if (!path) return;
    path.forEach(([r, c]) => {
      model.state.maze[r][c].isPartOfFinalPath = true;
    });
    view.update(model.state);
  } catch (err) {
    console.error(err.message);
    view.renderErr(err.message);
  }
}
function getStartEnd(dimension, start) {
  model.setStartEnd(dimension, start);
  view.update(model.state);
}
const init = () => {
  view.addHandlerGenerateMaze(generateMaze);
  view.addHandlerFindPath(findPath);
  view.addHandlerClickOnMaze(getStartEnd);
};
init();
