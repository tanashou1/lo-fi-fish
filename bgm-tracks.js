'use strict';
const tracks = [
  {
    "id": "study-and-relax",
    "title": "Study And Relax",
    "artist": "Kevin MacLeod",
    "genre": "Lo-Fi",
    "source": "https://commons.wikimedia.org/wiki/File:Study_And_Relax_by_Kevin_MacLeod.ogg",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "licenseName": "CC BY 4.0"
  },
  {
    "id": "laxin",
    "title": "’laxin",
    "artist": "Kuromaru feat. .hereafter",
    "genre": "Lo-Fi",
    "source": "https://commons.wikimedia.org/wiki/File:Kuromaru_ft_.hereafter_-_%E2%80%99laxin_(Lo_Fi_Background_Music).ogg",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0"
  },
  {
    "id": "lofi-hip-hop-upbeat",
    "title": "Lofi Hip Hop Upbeat",
    "artist": "raspberrymusic",
    "genre": "Lo-Fi",
    "source": "https://commons.wikimedia.org/wiki/File:Raspberrymusic_-_Lofi_Hip_Hop_Upbeat.ogg",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "licenseName": "CC BY 4.0"
  },
  {
    "id": "la-douceur",
    "title": "la douceur",
    "artist": "Patricia Taxxon",
    "genre": "アンビエント",
    "source": "https://commons.wikimedia.org/wiki/File:Ten_Skies_-_la_douceur.ogg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "licenseName": "CC BY-SA 4.0"
  },
  {
    "id": "lonely-blue-holy-blue",
    "title": "lonely blue, holy blue",
    "artist": "Patricia Taxxon",
    "genre": "アンビエント",
    "source": "https://commons.wikimedia.org/wiki/File:Ten_Skies_-_lonely_blue,_holy_blue.ogg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "licenseName": "CC BY-SA 4.0"
  },
  {
    "id": "dreams-become-real",
    "title": "Dreams Become Real",
    "artist": "Kevin MacLeod",
    "genre": "アンビエント",
    "source": "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1500027",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "licenseName": "CC BY 4.0"
  },
  {
    "id": "ishikari-lore",
    "title": "Ishikari Lore",
    "artist": "Kevin MacLeod",
    "genre": "和風",
    "source": "https://commons.wikimedia.org/wiki/File:Ishikari_Lore_(ISRC_USUAN1100192).mp3",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0"
  },
  {
    "id": "ripples",
    "title": "Ripples",
    "artist": "Kevin MacLeod",
    "genre": "和風",
    "source": "https://commons.wikimedia.org/wiki/File:Ripples_(ISRC_USUAN1100691).mp3",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0"
  },
  {
    "id": "neon-koto",
    "title": "Neon Koto",
    "artist": "Ian Alex Mac",
    "genre": "和風",
    "source": "https://commons.wikimedia.org/wiki/File:Ian_Alex_Mac_-_08_-_Neon_Koto.ogg",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "licenseName": "CC BY 4.0"
  },
  {
    "id": "casa-bossa-nova",
    "title": "Casa Bossa Nova",
    "artist": "Kevin MacLeod",
    "genre": "ボサノバ",
    "source": "https://commons.wikimedia.org/wiki/File:Casa_Bossa_Nova_(ISRC_USUAN1600012).mp3",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0"
  },
  {
    "id": "bossa-antigua",
    "title": "Bossa Antigua",
    "artist": "Kevin MacLeod",
    "genre": "ボサノバ",
    "source": "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700069",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "licenseName": "CC BY 4.0"
  },
  {
    "id": "bossa-background-music",
    "title": "Background Music",
    "artist": "Migfus20",
    "genre": "ボサノバ",
    "source": "https://commons.wikimedia.org/wiki/File:609562_migfus20_background-music.ogg",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "licenseName": "CC BY 4.0"
  },
  {
    "id": "lagoon-drift",
    "title": "Lagoon Drift",
    "artist": "Lo-fi Fish",
    "genre": "オリジナル",
    "file": "audio/0.wav"
  },
  {
    "id": "moonlit-tides",
    "title": "Moonlit Tides",
    "artist": "Lo-fi Fish",
    "genre": "オリジナル",
    "file": "audio/1.wav"
  },
  {
    "id": "coral-breeze",
    "title": "Coral Breeze",
    "artist": "Lo-fi Fish",
    "genre": "オリジナル",
    "file": "audio/2.wav"
  }
];
