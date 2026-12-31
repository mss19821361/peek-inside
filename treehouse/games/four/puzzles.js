// Each puzzle is the list of columns played so far (0 is the left column, Sun starts). It is always Sun's turn.
// 'moves' is how many Sun moves the answer takes.
const FourPuzzles = [
  { id: 'win', name: 'Spot the win', ask: 'You have three suns with a gap. Find the spot that makes four.', moves: 1,
    list: ['455613505441', '31566043101664', '55304664134430', '4463334536', '45231324301114', '35405066465333'] },
  { id: 'block', name: 'Stop the moons', ask: 'Moon is about to make four. Where must you drop to stop it?', moves: 1,
    list: ['6520303250', '445463035004', '51614333611110', '22466104005311', '13446663623215'] },
  { id: 'gift', name: 'Don’t give a gift', ask: 'One column is a trap. If you drop there, Moon can win on top. Which column is it?', moves: 1,
    list: ['4504056660', '55366035332413', '1165465214451335', '2544260355120361', '1442542600366153', '3304356253526536'] },
  { id: 'trap', name: 'Two at once', ask: 'Moon can only block one spot. Find the move that lets you win on your next turn, whatever Moon does.', moves: 2,
    list: ['303022', '224040', '36403346', '36332665', '0006364464', '1450604253'] },
  { id: 'force', name: 'Three moves deep', ask: 'You can win in three moves. Which first move makes Moon answer where you want?', moves: 3,
    list: ['452554136632', '662241354365', '656330563666', '12620453144430', '03455324410124', '11102225343522'] }
];
if (typeof module !== 'undefined') module.exports = FourPuzzles;
