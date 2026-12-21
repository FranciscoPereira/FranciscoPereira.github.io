// Every lesson on the site, in order. To add one, copy an entry to the end of
// the list. The README has the full steps.
//
// slug:    folder name inside lessons/
// title:   shown on the home page
// date:    shown on the home page
// summary: one sentence
// problem: optional. The home page shows the problem from the newest lesson
//          that has one. Points use board coordinates such as "A3" (no "I").
window.LESSONS = [
  {
    slug: 'first-game',
    title: 'Our first game',
    date: '21 December 2026',
    summary: 'A full 9×9 game review. Count liberties, spot atari and choose the urgent move.',
    problem: {
      size: 9,
      toPlay: 'black',
      black: ['D4', 'D7', 'F3', 'F8', 'F7', 'G6', 'H5', 'F6', 'B6', 'G2', 'E2', 'B4', 'C5', 'C2', 'D2', 'B1', 'C8', 'E8', 'F2', 'E3', 'D5', 'E6', 'E1', 'A2'],
      white: ['G7', 'G8', 'H6', 'G5', 'H4', 'H8', 'G3', 'H2', 'C3', 'C4', 'B3', 'D3', 'B2', 'H9', 'F9', 'G1', 'F4', 'E4', 'E5', 'F1', 'H1', 'C1'],
      title: 'Black to play',
      question: 'Five white stones have one liberty left. Capture them.',
      answer: 'A3',
      captures: ['B2', 'B3', 'C3', 'C4', 'D3'],
      right: 'Yes. A3 was their last liberty, so all five stones come off the board.',
      replies: { D1: 'D1 captures one stone, C1. The five stones are still there. Look again.' },
      wrong: 'The five stones are still on the board. Trace the group and find its last liberty.',
      move: 51
    }
  }
];
