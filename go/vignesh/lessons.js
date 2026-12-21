// Every lesson on the site, in order. To add one, copy an entry to the end of
// the list. The README has the full steps.
//
// slug:    folder name inside lessons/
// title:   shown on the home page
// date:    shown on the home page
// summary: one sentence
// problem: optional. The home page shows the problem from the newest lesson
//          that has one. Points use board coordinates such as "A3" (no "I").
//          answer can list several points. lastMove puts a ring on a stone.
window.LESSONS = [
  {
    slug: 'first-game',
    title: 'Our first game',
    date: '21 December 2026',
    summary: 'A full 9×9 game review. Count liberties, spot atari and choose the urgent move.',
    problem: {
      size: 9,
      toPlay: 'black',
      lastMove: 'C3',
      black: ['D4', 'D7', 'F3', 'F8', 'F7', 'G6', 'H5', 'F6', 'G9', 'B6', 'G2', 'E2'],
      white: ['G7', 'G8', 'H6', 'G5', 'H4', 'H8', 'G3', 'H2', 'C3'],
      title: 'Black to play',
      question: 'White just played C3, inside your area. Where is your best move?',
      answer: ['F4', 'F5', 'H1'],
      right: 'Yes. C3 cannot make a living shape here, so it needs no answer yet. Use your turn where the border is still open.',
      replies: {
        B4: 'B4 is safe, but C3 was not a threat yet. Can White really live there? If not, play somewhere bigger.',
        G1: 'Good idea to play elsewhere. There is an even bigger move. Look again.'
      },
      wrong: 'Not the biggest move. First ask if C3 can live. Then ask where the border is still open.',
      move: 24
    }
  }
];
