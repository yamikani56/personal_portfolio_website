const playlist = [
  {
    title: "Eli Njuchi - Composure",
    fileName: "Eli-Njuchi-Composure.mp3",
    coverFileName: "Eli Njuchi - Composure.webp",
  },
  {
    title: "Victony - SLICK Remix (feat. Don Toliver & Summer Walker)",
    fileName: "Victony - SLICK Remix (feat. Don Toliver & Summer Walker).mp3",
  },
  { title: "Ayra Starr - Tornado", fileName: "Ayra Starr - Tornado.mp3" },
  {
    title: "Joyner Lucas ft. Ava Max - Tear Me Down",
    fileName: "Joyner Lucas ft. Ava Max - Tear Me Down.mp3",
  },
  {
    title: "Bebe Rexha - The Way I Are (Dance With Somebody) feat. Lil Wayne",
    fileName:
      "Bebe Rexha - The Way I Are (Dance With Somebody) feat. Lil Wayne.mp3",
  },
  {
    title: "LSD - Audio (ft. Sia, Diplo, Labrinth)",
    fileName: "LSD - Audio (ft. Sia, Diplo, Labrinth).mp3",
  },
  { title: "Maroon 5 - Wait", fileName: "Maroon 5 - Wait.mp3" },
  {
    title: "G-Eazy - Drifting (ft. Chris Brown, Tory Lanez)",
    fileName: "G-Eazy - Drifting (ft. Chris Brown, Tory Lanez).mp3",
  },
  {
    title: "SAINt JHN - THE BEST PART OF LIFE",
    fileName: "SAINt JHN - THE BEST PART OF LIFE.mp3",
  },
  {
    title: "Johnny Drille, Ayra Starr, Young Jonn - Colorado",
    fileName: "Johnny Drille, Ayra Starr, Young Jonn - Colorado.mp3",
  },
  {
    title: "Namadingo - Kufa Nkugona",
    fileName: "Namadingo - Kufa Nkugona.mp3",
  },
  { title: "Asake - Wa", fileName: "Asake - Wa.mp3" },
  {
    title: "Ayra Starr - All The Love",
    fileName: "Ayra Starr - All The Love.mp3",
  },
].map((song) => ({
  ...song,
  src: `/music/${encodeURI(song.fileName)}`,
  coverSrc: `/music/${encodeURI(song.coverFileName ?? song.fileName.replace(/\.mp3$/i, ".webp"))}`,
}));

export default playlist;
