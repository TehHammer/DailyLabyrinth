var shortestPaths = [
  // Normal Entry Sections
  { layoutId: 1, roomName: "*", roomIndex: 1, doorIndex: 1 },
  // Normal Middle Sections
  { layoutId: 2, roomName: "*", roomIndex: 1, doorIndex: 2 },
  { layoutId: 3, roomName: "*", roomIndex: 1, doorIndex: 1 },
  // Normal End Sections
  { layoutId: 4, roomName: "*", roomIndex: 1, doorIndex: 2 },
  { layoutId: 4, roomName: "*", roomIndex: 3, doorIndex: 2 },
  { layoutId: 5, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 5, roomName: "*", roomIndex: 3, doorIndex: 2 },
  // Cruel Entry Sections
  { layoutId: 6, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 8, roomName: "*", roomIndex: 1, doorIndex: 2 },
  // Cruel Middle Sections
  { layoutId: 7, roomName: "Estate Walkways", roomIndex: 1, doorIndex: 1 },
  { layoutId: 7, roomName: "Domain Walkways", roomIndex: 1, doorIndex: 2 },
  { layoutId: 7, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 7, roomName: "*", roomIndex: 3, doorIndex: 2 },
  // Cruel End Sections
  { layoutId: 9, roomName: "*", roomIndex: 1, doorIndex: 2 },
  { layoutId: 9, roomName: "*", roomIndex: 3, doorIndex: 2 },
  { layoutId: 10, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 10, roomName: "*", roomIndex: 3, doorIndex: 2 },
  // Merciless Entry Sections
  { layoutId: 11, roomName: "*", roomIndex: 1, doorIndex: 2 },
  { layoutId: 11, roomName: "*", roomIndex: 3, doorIndex: 1 },
  { layoutId: 12, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 12, roomName: "*", roomIndex: 2, doorIndex: 1 },
  // Merciless Middle Sections
  { layoutId: 13, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 13, roomName: "*", roomIndex: 2, doorIndex: 2 },
  { layoutId: 14, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 14, roomName: "*", roomIndex: 2, doorIndex: 1 },
  // Merciless End Sections
  { layoutId: 15, roomName: "*", roomIndex: 1, doorIndex: 2 },
  { layoutId: 15, roomName: "*", roomIndex: 3, doorIndex: 2 },
  { layoutId: 16, roomName: "*", roomIndex: 1, doorIndex: 2 },
  { layoutId: 16, roomName: "*", roomIndex: 3, doorIndex: 2 },
  // Uber Entry Sections
  { layoutId: 17, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 17, roomName: "*", roomIndex: 1, doorIndex: 3 },
  { layoutId: 17, roomName: "*", roomIndex: 4, doorIndex: 1 },
  { layoutId: 18, roomName: "*", roomIndex: 1, doorIndex: 2 },
  { layoutId: 18, roomName: "*", roomIndex: 4, doorIndex: 2 },
  { layoutId: 19, roomName: "*", roomIndex: 1, doorIndex: 2 },
  { layoutId: 19, roomName: "*", roomIndex: 3, doorIndex: 1 },
  { layoutId: 20, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 20, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 20, roomName: "*", roomIndex: 2, doorIndex: 2 },
  { layoutId: 20, roomName: "*", roomIndex: 4, doorIndex: 1 },
  { layoutId: 21, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 21, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 21, roomName: "*", roomIndex: 2, doorIndex: 2 },
  { layoutId: 22, roomName: "*", roomIndex: 1, doorIndex: 2 },
  { layoutId: 22, roomName: "*", roomIndex: 3, doorIndex: 2 },
  { layoutId: 22, roomName: "*", roomIndex: 3, doorIndex: 3 },
  { layoutId: 23, roomName: "*", roomIndex: 1, doorIndex: 3 },
  { layoutId: 23, roomName: "*", roomIndex: 4, doorIndex: 2 },
  { layoutId: 24, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 24, roomName: "*", roomIndex: 2, doorIndex: 0 },
  { layoutId: 24, roomName: "*", roomIndex: 3, doorIndex: 0 },
  { layoutId: 24, roomName: "*", roomIndex: 3, doorIndex: 2 },
  { layoutId: 25, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 25, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 26, roomName: "*", roomIndex: 1, doorIndex: 1 },
  { layoutId: 26, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 26, roomName: "*", roomIndex: 3, doorIndex: 1 },
  // Uber Middle Sections
  { layoutId: 27, roomName: "*", roomIndex: 1, doorIndex: 1 }, // Middle_Dungeon
  { layoutId: 27, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 28, roomName: "*", roomIndex: 1, doorIndex: 1 }, // Middle_Trinket
  { layoutId: 28, roomName: "*", roomIndex: 2, doorIndex: 2 },
  { layoutId: 29, roomName: "*", roomIndex: 1, doorIndex: 1 }, // Middle_Blocked
  { layoutId: 29, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 29, roomName: "*", roomIndex: 2, doorIndex: 2 },
  { layoutId: 29, roomName: "*", roomIndex: 4, doorIndex: 1 },
  { layoutId: 30, roomName: "*", roomIndex: 1, doorIndex: 1 }, // Middle_Path
  { layoutId: 30, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 30, roomName: "*", roomIndex: 3, doorIndex: 2 },
  { layoutId: 31, roomName: "*", roomIndex: 1, doorIndex: 1 }, // Middle_Gated
  { layoutId: 31, roomName: "*", roomIndex: 1, doorIndex: 3 },
  { layoutId: 31, roomName: "*", roomIndex: 4, doorIndex: 2 },
  { layoutId: 32, roomName: "*", roomIndex: 1, doorIndex: 1 }, // Middle_Bauble
  { layoutId: 32, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 32, roomName: "*", roomIndex: 4, doorIndex: 1 },
  { layoutId: 33, roomName: "*", roomIndex: 1, doorIndex: 1 }, // Middle_Branched
  { layoutId: 33, roomName: "*", roomIndex: 4, doorIndex: 2 },
  { layoutId: 34, roomName: "*", roomIndex: 1, doorIndex: 1 }, // Middle_Fort
  { layoutId: 34, roomName: "*", roomIndex: 3, doorIndex: 1 },
  { layoutId: 34, roomName: "*", roomIndex: 3, doorIndex: 2 },
  { layoutId: 35, roomName: "*", roomIndex: 1, doorIndex: 1 }, // Middle_Heirloom
  { layoutId: 35, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 36, roomName: "*", roomIndex: 1, doorIndex: 2 }, // Middle_Warren
  { layoutId: 36, roomName: "*", roomIndex: 1, doorIndex: 3 },
  { layoutId: 36, roomName: "*", roomIndex: 4, doorIndex: 1 },
  // Uber End Sections
  { layoutId: 37, roomName: "*", roomIndex: 1, doorIndex: 1 }, // End_Key
  { layoutId: 37, roomName: "*", roomIndex: 3, doorIndex: 1 },
  { layoutId: 37, roomName: "*", roomIndex: 4, doorIndex: 2 },
  { layoutId: 38, roomName: "*", roomIndex: 1, doorIndex: 2 }, // End_Modal
  { layoutId: 38, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 38, roomName: "*", roomIndex: 3, doorIndex: 1 },
  { layoutId: 39, roomName: "*", roomIndex: 1, doorIndex: 1 }, // End_Chest
  { layoutId: 39, roomName: "*", roomIndex: 4, doorIndex: 2 },
  { layoutId: 40, roomName: "*", roomIndex: 1, doorIndex: 1 }, // End_Vaults
  { layoutId: 40, roomName: "*", roomIndex: 3, doorIndex: 1 },
  { layoutId: 40, roomName: "*", roomIndex: 4, doorIndex: 1 },
  { layoutId: 41, roomName: "*", roomIndex: 1, doorIndex: 1 }, // End_Snare
  { layoutId: 41, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 42, roomName: "*", roomIndex: 1, doorIndex: 3 }, // End_Loop
  { layoutId: 42, roomName: "*", roomIndex: 4, doorIndex: 1 },
  { layoutId: 42, roomName: "*", roomIndex: 5, doorIndex: 2 },
  { layoutId: 43, roomName: "*", roomIndex: 1, doorIndex: 2 }, // End_Split
  { layoutId: 43, roomName: "*", roomIndex: 4, doorIndex: 1 },
  { layoutId: 43, roomName: "*", roomIndex: 5, doorIndex: 1 },
  { layoutId: 44, roomName: "*", roomIndex: 1, doorIndex: 2 }, // End_Shortcut
  { layoutId: 44, roomName: "*", roomIndex: 3, doorIndex: 1 },
  { layoutId: 45, roomName: "*", roomIndex: 1, doorIndex: 1 }, // End_Manor
  { layoutId: 45, roomName: "*", roomIndex: 1, doorIndex: 2 },
  { layoutId: 45, roomName: "*", roomIndex: 3, doorIndex: 2 },
  { layoutId: 46, roomName: "*", roomIndex: 1, doorIndex: 1 }, // End_Zag
  { layoutId: 46, roomName: "*", roomIndex: 2, doorIndex: 1 },
  { layoutId: 46, roomName: "*", roomIndex: 4, doorIndex: 2 },
];
