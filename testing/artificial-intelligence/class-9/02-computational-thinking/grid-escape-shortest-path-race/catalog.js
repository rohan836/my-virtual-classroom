/* Student-editable maze data for Grid Escape.
   Python reads the JSON between DATA_START and DATA_END.
   . means open cell; # means wall; S is start; G is goal.
*/
window.GRID_DATA = /*DATA_START*/
{
  "map": [
    "S..#......",
    ".#.#.##...",
    ".#....#.#.",
    ".###..#.#.",
    "...#..#...",
    "##.#.###..",
    ".....#...G"
  ],
  "movement": "four-directional",
  "move_cost": 1
}
/*DATA_END*/;
