const sounds = [
  { id: 1, name: "Comedy Drumroll", file: "comedy-drumroll.mp3" },
  { id: 2, name: "Drumroll", file: "drumroll.mp3" },
  { id: 3, name: "Greasy Bad-Guy Theme", file: "intro-music.mp3" },
  { id: 4, name: "God/Build-up", file: "//youtube.com" },
  { id: 5, name: "Dream Chimes", file: "dream-chimes.mp3" },
  { id: 6, name: "Igniting torch", file: "igniting-torch.mp3" },
  { id: 7, name: "Slow Epic music", file: "slow-epic-music.mp3" }, //Something that is fitting to be behind God speaking
  { id: 8, name: "Burning Bush", file: "burning-bush.mp3" },
  { id: 9, name: "Cowboy Showdown", file: "//youtube.com" },
  { id: 10, name: "Battle Music", file: "battle-music(edit).mp3" }, // Clip and lower volume
  { id: 11, name: "Greasy Bad-Guy Theme", file: "intro-music.mp3" },
  { id: 12, name: "Hissing Serpent", file: "serpent.mp3" },
  { id: 13, name: "Hissing Serpents", file: "hissing-serpent.mp3" },
  { id: 14, name: "Greasy Bad-Guy Theme (Repeat)", file: "intro-music.mp3" }, // Repeat sound 11 (Evil bad guy theme). Either remove, replace, or duplicate it for convenience.
  { id: 15, name: "Comic book striking/punching", file: "comic-book-punch.mp3" }, //test both to see which fits the script better.
  { id: 16, name: "Stirring Sound", file: "stirring-sound.mp3" },
  { id: 17, name: "Inflating Balloon", file: "inflating-balloon.mp3" },
  { id: 18, name: "Frogs", file: "frogs(edit).mp3" }, // Clip
  { id: 19, name: "Cannons", file: "cannons(edit).mp3" }, // Clip
  { id: 20, name: "Crying", file: "crying.mp3" },
  { id: 21, name: "Evil Laugh", file: "evil-laugh.mp3" },
  { id: 22, name: "Buzzing Gnats", file: "buzzing-gnats.mp3" }, //Must be distinct from the other buzzing sound. This one is more of a gnats buzzing sound, while the other is more of a fly buzzing sound.
  { id: 23, name: "Comic book striking/punching (Repeat)", file: "comic-book-punch.mp3" }, // Repeat sound 14 cheesy comic book sound. Either remove, replace, or duplicate it for convenience.
  { id: 24, name: "Wheel of Fortune Waiting", file: "//youtube.com" },
  { id: 25, name: "Buzzing Flys", file: "buzzing-flys.mp3" },
  { id: 26, name: "Farm Animals", file: "farm-animals.mp3" },
  { id: 27, name: "Chicken", file: "chicken.mp3" },
  { id: 28, name: "Scratching", file: "scratching.mp3" },
  { id: 29, name: "Missile whistle", file: "missile-whistle(edit).mp3" }, //clip
  { id: 30, name: "Boing", file: "boing.mp3" },
  { id: 31, name: "Raspberry", file: "raspberry.mp3" },
  { id: 32, name: "Wah-wah-wah", file: "wah-wah-wah.mp3" },
  { id: 33, name: "Crickets", file: "crickets.mp3" },
  { id: 34, name: "Crickets #2", file: "jumping.mp3" },
  { id: 35, name: "Chewing Sound", file: "chewing.mp3" },
  { id: 36, name: "Power Down", files: ["power-down-click(edit).mp3", "power-down2(edit).mp3"] }, // Clip
  { id: 37, name: "placeholder36", file: "" },
  { id: 38, name: "placeholder37", file: "" },
  { id: 39, name: "placeholder38", file: "" },
  { id: 40, name: "placeholder39", file: "" },
  { id: 41, name: "placeholder40", file: "" },
  { id: 42, name: "placeholder41", file: "" },
  { id: 43, name: "placeholder42", file: "" }
];

export default sounds;