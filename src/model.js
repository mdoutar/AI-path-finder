export const state = {
  maze: [],
  rows: 20,
  cols: 40,
  start: null,
  end: null,
  finalPath: null,
};

function reconstructPath(parentMap) {
  const path = [];
  let current = state.end;
  while (current !== undefined) {
    path.push(current);
    const key = `${current[0]},${current[1]}`;
    current = parentMap[key];
  }
  return path.reverse();
}
function markNode(dimension) {
  let node = state.maze[dimension[0]][dimension[1]];
  node.isVisited = true;
}
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

export function randomMaze() {
  state.maze = [];
  state.finalPath = null;
  for (let r = 0; r < state.rows; r++) {
    const curRow = [];
    for (let c = 0; c < state.cols; c++) {
      const isWall = Math.random() <= 0.3;
      const poid = Math.floor(Math.random() * 100);
      curRow.push({
        row: r,
        col: c,
        isWall,
        isVisited: false,
        parent: null,
        poid,
        start: false,
        end: false,
      });
    }
    state.maze.push(curRow);
  }
}
export function setStartEnd(dimension, start = true) {
  let node = state.maze[dimension[0]][dimension[1]];
  // markNode(dimension);

  if (start) {
    node.start = true;
    state.start = dimension;
  } else {
    node.end = true;
    state.end = dimension;
  }
}
export async function findShortPathBFS(onStep) {
  if (!state.start || !state.end)
    throw new Error("PLease select the start and the end first!");
  const direction = [
    [-1, 0], //up
    [1, 0], // down
    [0, -1], // left
    [0, 1], //right
  ];
  const queue = [state.start];
  const visisted = Array.from({ length: state.rows }, () =>
    Array(state.cols).fill(false),
  );
  const parentMap = {};
  visisted[state.start[0]][state.start[1]] = true;
  while (queue.length > 0) {
    const [r, c] = queue.shift();
    if (r === state.end[0] && c === state.end[1]) {
      state.finalPath = reconstructPath(parentMap);
      return;
    }
    for (const [dr, dc] of direction) {
      const newR = r + dr;
      const newC = c + dc;
      if (
        newR >= 0 &&
        newR < state.rows &&
        newC >= 0 &&
        newC < state.cols &&
        !state.maze[newR][newC].isWall &&
        !visisted[newR][newC]
      ) {
        markNode([newR, newC]);
        if (onStep) {
          onStep();
          await sleep(10);
        }
        queue.push([newR, newC]);
        visisted[newR][newC] = true;

        parentMap[`${newR},${newC}`] = [r, c];
      }
    }
  }
  state.finalPath = [];
  throw new Error(
    "No path found! The desitination is completely blocked by walls!",
  );
}
