import coupleCouchImg from '../assets/images/jeolee_couch_recreation_1797685043890.jpg';
import duetStarlightImg from '../assets/images/jeolee_duet_starlight_1797685036638.jpg';
import { CutsceneDef, LanguageBalance, MemoryDef } from '../types/game';

export const COUPLE_IMAGE_PATH = coupleCouchImg;
export const DUET_IMAGE_PATH = duetStarlightImg;

export const JEOLEE_SONG_TITLE = 'Ikaw at Ako (Sa Ilalim ng Bituin)';
export const JEOLEE_SONG_LYRICS = [
  '♪ "Kahit saan mapadpad, ikaw ang bituin ko..."',
  '♪ "Sa alon man o ulap, hahanapin pa rin kita..."',
  '♪ "Sabay tayong aawit—ikaw at ako, hanggang dulo." ♪',
];

export const CUTSCENES: Record<string, CutsceneDef> = {
  intro_ch1: {
    id: 'intro_ch1',
    title: 'Palawan Shores: An Unexpected Meeting',
    backdropLabel: 'Palawan Cove · Morning Sun',
    bgGradient: 'from-sky-400 via-teal-400 to-amber-200',
    musicMode: 'story',
    useCouplePhoto: true,
    lines: [
      {
        speaker: 'narrator',
        expression: 'happy',
        text: 'Sa isang maaraw na isla sa Palawan, nagsisimula ang kwento nina Jeo at Gehlee—isang makulit na island explorer at isang sweet na dreamer na pinagtagpo ng isang naputol na bag strap.',
        textEnglish: 'On a sunlit island in Palawan, Jeo and Gehlee’s story begins—a playful island explorer and a cheerful dreamer brought together by a snapped bag strap.',
      },
      {
        speaker: 'jeo',
        expression: 'happy',
        text: 'Haaay, ang presko dito sa Palawan! Tara [PLAYER], hanap tayo ng shiny crystals—promise hindi ako madadapa sa bato ngayon... sana!',
        textTagalog: 'Haaay, ang presko dito sa Palawan! Tara [PLAYER], hanap tayo ng crystals—promise hindi ako madadapa ngayon!',
        textEnglish: 'Whoa, the Palawan breeze is undefeated! Come on [PLAYER], let’s hunt for crystals—I promise I won’t trip over a coconut this time!',
      },
      {
        speaker: 'gehlee',
        expression: 'worried',
        text: 'Excuse me!! Wait—um, hi! I chased a pretty seashell, lost the main trail, AND my bag strap just gave up on me!',
        textTagalog: 'Excuse me!! Sandali—um, hi! Hinabol ko lang yung magandang shell, tapos naligaw ako at naputol pa strap ng bag ko!',
      },
      {
        speaker: 'jeo',
        expression: 'surprised',
        text: 'Uy, hala! Wait lang, chill—ako bahala! May paracord sa backpack ko. Haha, teka... bat parang nag-slow motion yung alon nung lumingon ka?!',
        textEnglish: 'Whoa, hold on! I got this—I have spare cord right here. Wait... why did the ocean waves suddenly go slow-motion?!',
      },
      {
        speaker: 'gehlee',
        expression: 'teasing',
        text: 'Excuse me?! Did you just drop a pickup line while tying a knot? Haha! Smooth, bandana boy—I’m Gehlee, by the way!',
      },
      {
        speaker: 'jeo',
        expression: 'shy',
        text: 'H-hoy hindi pickup line yun ah! Mainit lang talaga sa beach kaya namumula pisngi ko! Ako si Jeo—wait, gusto mo makita yung Secret Lagoon?',
        textEnglish: 'H-hey that wasn’t a pickup line! It’s just super sunny out here! I’m Jeo—want to see the Secret Lagoon?',
      },
      {
        speaker: 'gehlee',
        expression: 'happy',
        text: 'Haha! Okay, "mainit lang daw." Let’s go, Jeo—let’s see if your adventure skills match your jokes!',
      },
    ],
  },

  first_adv_ch1: {
    id: 'first_adv_ch1',
    title: 'Our Starlight Song by the Lagoon',
    backdropLabel: 'Palm Lagoon Pier · JeoLee Duet',
    bgGradient: 'from-indigo-700 via-teal-600 to-amber-400',
    musicMode: 'duet',
    useDuetPhoto: true,
    songTitle: JEOLEE_SONG_TITLE,
    songLyrics: JEOLEE_SONG_LYRICS,
    lines: [
      {
        speaker: 'gehlee',
        expression: 'happy',
        text: 'Wait, look at the lanterns glowing over the pier! Every time I’m by the sea, I feel like writing a chorus.',
      },
      {
        speaker: 'jeo',
        expression: 'teasing',
        text: 'Uy, singer pala kasama ko! Game—mag-beatbox ako gamit yung driftwood. Sample naman diyan, partner!',
        textEnglish: 'Wait, I’m adventuring with a star singer?! Let me tap a beat on this driftwood—give us a chorus, partner!',
      },
      {
        speaker: 'gehlee',
        expression: 'cheering',
        text: 'Only if you sing the harmony with me! Ready? ♪ "Kahit saan mapadpad, ikaw ang bituin ko... sabay tayong aawit, ikaw at ako!" ♪',
      },
      {
        speaker: 'jeo',
        expression: 'shy',
        text: '♪ "Sa alon man o ulap, hahanapin pa rin kita—" ♪ *ehem!* Hala pumiyok konti sa high note!! Haha!',
      },
      {
        speaker: 'gehlee',
        expression: 'teasing',
        text: 'HAHAHA! Did your voice just do a backflip?! Ang cute mo pala pag kinakabahan! Don’t worry, that’s officially our song now.',
      },
      {
        speaker: 'jeo',
        expression: 'happy',
        text: 'Remix yun, Palawan edition! Pero seryoso, Gehlee... kahit anong mangyari, tandaan mo tong kanta natin ha.',
      },
    ],
  },

  mid_ch1: {
    id: 'mid_ch1',
    title: 'White Slides & Kilig Shortcuts',
    backdropLabel: 'Coconut Grove · Golden Afternoon',
    bgGradient: 'from-amber-300 via-teal-400 to-emerald-500',
    musicMode: 'story',
    lines: [
      {
        speaker: 'gehlee',
        expression: 'teasing',
        text: 'Wait a second, Mr. Pro Explorer! You swore this shortcut had ZERO mud—now look at your white slides!!',
        textTagalog: 'Hoy Mr. Pro Explorer! Akala ko ba walang putik dito—tingnan mo yung white slides mo ngayon!!',
      },
      {
        speaker: 'jeo',
        expression: 'shy',
        text: 'Grabe ka naman! Custom sand-wash design tawag diyan! Tsaka aminin mo, mas nag-enjoy ka dahil kasama mo ’ko, diba?',
        textEnglish: 'Hey, that’s custom sand-wash fashion! Besides, admit it—getting lost with me is way more fun!',
      },
      {
        speaker: 'gehlee',
        expression: 'shy',
        text: '...Wait, why are you smiling like that? Ugh, ang corny mo Jeo! ...Okay fine, maybe it IS fun with you. Tara na before sunset!',
      },
      {
        speaker: 'jeo',
        expression: 'cheering',
        text: 'BOOM! Narinig mo yun, [PLAYER]?! Sabi niya fun daw ako kasama! Level up na lakas natin!',
      },
    ],
  },

  pre_boss_10: {
    id: 'pre_boss_10',
    title: 'The Broken Lagoon Bridge',
    backdropLabel: 'Lagoon Crossing · Sunset',
    bgGradient: 'from-orange-400 via-teal-500 to-cyan-700',
    musicMode: 'boss',
    lines: [
      {
        speaker: 'jeo',
        expression: 'determined',
        text: 'Hala, putol yung lumang tulay papuntang kabilang isla! Pero chill lang, Gehlee—pares lang tayo sa tabi ng Driftwood Planks at Ropes para makuha agad!',
        textEnglish: 'Whoa, the lagoon bridge snapped! Stay close, Gehlee—match tiles right next to the Planks and Ropes to rebuild it!',
      },
      {
        speaker: 'gehlee',
        expression: 'cheering',
        text: 'I’ll hold the lantern steady! Kaya natin ’to, Jeo—let’s build this bridge together!',
      },
    ],
  },

  post_boss_10: {
    id: 'post_boss_10',
    title: 'Separated in the Mist',
    backdropLabel: 'Beyond the Bridge · Twilight',
    bgGradient: 'from-slate-800 via-teal-900 to-amber-700',
    musicMode: 'story',
    lines: [
      {
        speaker: 'gehlee',
        expression: 'happy',
        text: 'We actually rebuilt the whole bridge! Grabe, ang galing mo talaga, Jeo! High five!',
      },
      {
        speaker: 'jeo',
        expression: 'shy',
        text: 'Basta para sa’yo—kahit sampung tulay pa! Wait lang, Gehlee... may gusto sana akong sabihin bago lumubog yung—',
      },
      {
        speaker: 'mysterious',
        speakerName: 'Cloaked Watchers',
        expression: 'worried',
        text: 'Enough. The Starlight Voice belongs in the Citadel beyond the ten realms. Step aside, islander!',
      },
      {
        speaker: 'gehlee',
        expression: 'surprised',
        text: 'Jeo!! Wait—who are they?! Keep singing our song—follow my voice!!',
      },
      {
        speaker: 'jeo',
        expression: 'determined',
        text: 'GEHLEE!! Uy, bitawan niyo siya!! Hindi pa tayo tapos dito! Kahit sampung kaharian pa pagitan natin, susundan ko yung kanta mo—pangako ’yan!',
        textEnglish: 'GEHLEE!! Hold on! No matter how many realms stand between us, I’ll follow your song and bring you home. I promise!',
      },
    ],
  },

  intro_ch2: {
    id: 'intro_ch2',
    title: 'Into the Enchanted Forest',
    backdropLabel: 'Whispering Canopy',
    bgGradient: 'from-emerald-600 via-teal-700 to-lime-500',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'determined',
        text: 'May naiwang orange ribbon at seashell hairclip si Gehlee sa pasukan ng gubat! [PLAYER], may naririnig akong mahinang melody mula sa loob—tara!',
        textEnglish: 'Gehlee left her ribbon at the forest edge! [PLAYER], I can hear a faint melody deeper inside—let’s move!',
      },
    ],
  },

  pre_boss_20: {
    id: 'pre_boss_20',
    title: 'The Forest Guardian Awakens',
    backdropLabel: 'Ancient Banyan Heart',
    bgGradient: 'from-emerald-700 via-green-800 to-amber-500',
    musicMode: 'boss',
    lines: [
      {
        speaker: 'jeo',
        expression: 'determined',
        text: 'Hala, nagsasalita yung higanteng puno! Kung ayaw niya tayong padaanin, gamitan natin ng 2×2 Box Star at 4-tile combos. Kaya natin ’to!',
      },
    ],
  },

  post_boss_20: {
    id: 'post_boss_20',
    title: 'Echo of Our Song',
    backdropLabel: 'Heart of the Canopy',
    bgGradient: 'from-emerald-500 via-teal-600 to-amber-300',
    musicMode: 'duet',
    lines: [
      {
        speaker: 'gehlee',
        expression: 'worried',
        text: '♪ "Kahit saan mapadpad, ikaw ang bituin ko..." ♪ Jeo! If you hear this through the forest wind, keep following Crystal Valley!',
      },
      {
        speaker: 'jeo',
        expression: 'cheering',
        text: 'Narinig mo yun, [PLAYER]?! Kinakanta niya yung kanta namin!! Hinding-hindi ako mawawala habang naririnig kita, Gehlee!',
      },
    ],
  },

  intro_ch3: {
    id: 'intro_ch3',
    title: 'Echoes of Crystal Valley',
    backdropLabel: 'Quartz Canyon',
    bgGradient: 'from-cyan-500 via-sky-600 to-teal-500',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'happy',
        text: 'Grabe, parang concert hall yung buong canyon—nagba-vibrate yung mga kristal sa tuwing may kumakanta! Tara, paspas na tayo sa pag-match!',
      },
    ],
  },

  post_boss_30: {
    id: 'post_boss_30',
    title: 'Across the Dangerous River',
    backdropLabel: 'Crystal Rapids',
    bgGradient: 'from-cyan-600 via-sky-700 to-teal-500',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'teasing',
        text: 'Basang-basa na naman slides ko—pag nakita ’to ni Gehlee, pagtatawanan na naman niya ako! Pero okay lang, kita ko na yung Waterfall Kingdom!',
      },
    ],
  },

  intro_ch4: {
    id: 'intro_ch4',
    title: 'Gates of the Waterfall Kingdom',
    backdropLabel: 'Jade Cascades',
    bgGradient: 'from-sky-500 via-teal-600 to-emerald-500',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'determined',
        text: 'May lumang kastilyo sa likod ng talon! Kailangan natin ng golden keys para mabuksan yung iron gate. Ready ka na, [PLAYER]?',
      },
    ],
  },

  post_boss_40: {
    id: 'post_boss_40',
    title: 'A Note Inside the Castle',
    backdropLabel: 'Waterfall Keep',
    bgGradient: 'from-sky-700 via-teal-800 to-amber-400',
    musicMode: 'story',
    lines: [
      {
        speaker: 'gehlee',
        expression: 'teasing',
        text: '(Written on a folded note) "Dear Jeo: If you’re reading this, you actually beat the Castle Guard! Proud of you—P.S. wash your muddy slides! Haha!"',
      },
      {
        speaker: 'jeo',
        expression: 'shy',
        text: 'Pati sa rescue mission, inaasar pa rin ako sa tsinelas ko!! Haha, pero grabe nakakakilig—alam niyang darating ako.',
      },
    ],
  },

  intro_ch5: {
    id: 'intro_ch5',
    title: 'Climbing the Forgotten Mountains',
    backdropLabel: 'Highland Switchbacks',
    bgGradient: 'from-amber-500 via-orange-600 to-stone-700',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'happy',
        text: 'Matarik dito sa Forgotten Mountains, pero sabi sa mapa, dito nakabaon yung Master Key papuntang Dark Forest!',
      },
    ],
  },

  post_boss_50: {
    id: 'post_boss_50',
    title: 'The Hidden Key Found',
    backdropLabel: 'Mountain Vault',
    bgGradient: 'from-amber-600 via-orange-700 to-slate-800',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'cheering',
        text: 'Boom!! Nakuha natin yung Master Key! Grabe, kalahati na ng journey natin, [PLAYER]. Kahit madilim sa Dark Forest, go lang nang go!',
      },
    ],
  },

  intro_ch6: {
    id: 'intro_ch6',
    title: 'Lanterns in the Dark Forest',
    backdropLabel: 'Shadow Woods',
    bgGradient: 'from-slate-800 via-slate-900 to-teal-900',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'worried',
        text: 'Whoa, medyo nakakatakot yung hamog dito... Pero pag hinuhum ko yung kanta namin ni Gehlee, parang hindi na nakakatakot. Kaya natin ’to!',
      },
    ],
  },

  post_boss_60: {
    id: 'post_boss_60',
    title: 'Light Through the Shadows',
    backdropLabel: 'Lantern Clearing',
    bgGradient: 'from-slate-800 via-teal-900 to-amber-500',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'happy',
        text: 'Natalo natin yung Shadow Warden! Kita na yung Ancient Castle towers sa unahan—hintay lang, Gehlee!',
      },
    ],
  },

  intro_ch7: {
    id: 'intro_ch7',
    title: 'The Ancient Castle Courtyards',
    backdropLabel: 'Ivy Battlements',
    bgGradient: 'from-orange-700 via-amber-800 to-slate-900',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'determined',
        text: 'Ang daming padlocks at yelo sa courtyard na ’to! Gamitin natin yung Seeker Stars at Bombs para mabasag lahat!',
      },
    ],
  },

  post_boss_70: {
    id: 'post_boss_70',
    title: 'Beyond the Frozen Gate',
    backdropLabel: 'Ancient Frost Keep',
    bgGradient: 'from-sky-600 via-blue-800 to-cyan-400',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'shy',
        text: 'Brrr—ginaw!! Mas sanay ako sa Palawan beach weather eh, pero kahit snowstorm pa ’yan, tutuloy ako para kay Gehlee!',
      },
    ],
  },

  intro_ch8: {
    id: 'intro_ch8',
    title: 'Crossing the Frozen Kingdom',
    backdropLabel: 'Glacier Archway',
    bgGradient: 'from-sky-400 via-blue-700 to-indigo-900',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'determined',
        text: 'Konting akyat na lang! Lampas nitong Frozen Kingdom, tanaw na natin yung mga ulap ng Sky Kingdom!',
      },
    ],
  },

  post_boss_80: {
    id: 'post_boss_80',
    title: 'Singing Across the Clouds',
    backdropLabel: 'Sky Kingdom Stair',
    bgGradient: 'from-sky-400 via-cyan-500 to-amber-300',
    musicMode: 'duet',
    lines: [
      {
        speaker: 'gehlee',
        expression: 'cheering',
        text: 'Jeo!! I can see your lantern sparks from the sky terrace! ♪ "Sabay tayong lalaban, ikaw at ako..." ♪ Almost there!!',
      },
      {
        speaker: 'jeo',
        expression: 'cheering',
        text: 'HINDI KO NA MAPIGIL NGITI KO, [PLAYER]!! Nakikita niya tayo—tara akyat na sa Sky Kingdom!',
      },
    ],
  },

  intro_ch9: {
    id: 'intro_ch9',
    title: 'Above the Clouds',
    backdropLabel: 'Sunbeam Archipelago',
    bgGradient: 'from-sky-300 via-teal-400 to-amber-300',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'happy',
        text: 'Nasa ibabaw na tayo ng mga ulap! Isang realm na lang, magkasama na kami ulit. Game face on!',
      },
    ],
  },

  post_boss_90: {
    id: 'post_boss_90',
    title: 'One Realm Remaining',
    backdropLabel: 'Gates of Dawn',
    bgGradient: 'from-amber-400 via-rose-400 to-teal-500',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'determined',
        text: 'Basag ang Sky Barrier! Ito na ang huling kabanata—Gehlee’s Hidden Kingdom. Kaya natin ’to, [PLAYER]!',
      },
    ],
  },

  intro_ch10: {
    id: 'intro_ch10',
    title: 'Gehlee’s Hidden Kingdom',
    backdropLabel: 'Citadel of Dawn',
    bgGradient: 'from-rose-400 via-amber-300 to-teal-400',
    musicMode: 'story',
    lines: [
      {
        speaker: 'jeo',
        expression: 'determined',
        text: 'Andito na tayo sa Citadel of Dawn. Sampung stages na lang—hinding-hindi ako uuwi nang hindi hawak ang kamay ni Gehlee!',
      },
    ],
  },

  pre_boss_100: {
    id: 'pre_boss_100',
    title: 'The Final Rescue',
    backdropLabel: 'Citadel of Dawn · Finale',
    bgGradient: 'from-rose-500 via-amber-400 to-teal-500',
    musicMode: 'boss',
    lines: [
      {
        speaker: 'gehlee',
        expression: 'determined',
        text: 'Jeo!! You actually crossed ten whole worlds just to rescue me?!',
      },
      {
        speaker: 'jeo',
        expression: 'determined',
        text: 'Sabi ko sa’yo hindi pa tayo tapos dito! One last puzzle, [PLAYER]—ibigay na natin yung pinaka-hype na combo!',
      },
    ],
  },

  post_boss_100: {
    id: 'post_boss_100',
    title: 'JeoLee Reunited: Starlight Encore',
    backdropLabel: 'Palawan Starlight Pier · Reunion',
    bgGradient: 'from-indigo-800 via-rose-500 to-amber-300',
    musicMode: 'duet',
    useDuetPhoto: true,
    songTitle: JEOLEE_SONG_TITLE,
    songLyrics: JEOLEE_SONG_LYRICS,
    lines: [
      {
        speaker: 'gehlee',
        expression: 'cheering',
        text: 'JEO!! You really did it!! Ten whole kingdoms—I knew you wouldn’t give up on me!',
      },
      {
        speaker: 'jeo',
        expression: 'shy',
        text: 'Grabe, hingal na hingal ako dun ah... pero pag nakita kita ulit na nakangiti, parang kaya ko pang tumakbo ng sampung isla ulit. Okay ka lang ba?',
        textEnglish: 'I’m totally out of breath... but seeing you smile again makes every step worth it. Are you okay?',
      },
      {
        speaker: 'gehlee',
        expression: 'shy',
        text: 'Uy, stop making me blush! Yes, I’m more than okay now that you’re right here. Thank you too, [PLAYER]!',
      },
      {
        speaker: 'jeo',
        expression: 'happy',
        text: 'Ngayong magkasama na tayo ulit... tapusin natin yung kanta natin na walang piyok this time! Ready, partner?',
      },
      {
        speaker: 'gehlee',
        expression: 'cheering',
        text: '♪ "Kahit saan mapadpad, ikaw ang bituin ko — sabay tayong aawit, ikaw at ako, hanggang dulo!" ♪',
      },
      {
        speaker: 'jeo',
        expression: 'teasing',
        text: 'Haha!! Nailed it!! Tara uwi na tayo sa Palawan—may utang ka pa sa’king coconut shake... at promise, wala nang muddy shortcuts!',
      },
    ],
  },
};

export function resolveDialogueLine(
  line: CutsceneDef['lines'][number],
  playerName: string,
  language: LanguageBalance
): string {
  const cleanName =
    playerName.trim() && playerName.trim() !== 'Bestie'
      ? playerName.trim()
      : 'Explorer';
  let chosen = line.text;
  if (language === 'more_tagalog' && line.textTagalog) {
    chosen = line.textTagalog;
  } else if (language === 'more_english' && line.textEnglish) {
    chosen = line.textEnglish;
  }
  return chosen.replaceAll('[PLAYER]', cleanName);
}

export const MEMORIES: MemoryDef[] = [
  {
    id: 'mem_first_meeting',
    title: 'First Meeting on the Yellow Couch',
    chapterId: 1,
    caption: 'Palawan Cove — Where a snapped bag strap and a shy smile started it all.',
    dialogueSnippet: '"Mainit lang sa beach kaya namumula pisngi ko!" — "Haha, smooth, bandana boy!"',
    useSentImage: true,
    sceneColor: 'from-amber-200 to-teal-200',
    unlockHint: 'Complete Level 1',
  },
  {
    id: 'mem_first_adventure',
    title: 'Our Starlight Duet',
    chapterId: 1,
    caption: 'Singing "Ikaw at Ako (Sa Ilalim ng Bituin)" together on the glowing pier.',
    dialogueSnippet: '"Did your voice just do a backflip?!" — "Remix yun, Palawan edition!"',
    useSentImage: true,
    sceneColor: 'from-indigo-300 to-amber-200',
    unlockHint: 'Open Chapter 1 Treasure Chest (Level 5)',
  },
  {
    id: 'mem_broken_bridge',
    title: 'The Broken Bridge',
    chapterId: 1,
    caption: 'Building the lagoon bridge side-by-side right before the Cloaked Watchers struck.',
    dialogueSnippet: '"Kahit sampung kaharian pa, susundan ko yung kanta mo!"',
    useSentImage: false,
    sceneColor: 'from-orange-200 to-amber-200',
    unlockHint: 'Complete Level 10 Boss',
  },
  {
    id: 'mem_funny_banter',
    title: 'Muddy White Slides',
    chapterId: 2,
    caption: 'Gehlee teasing Jeo relentlessly about his "100% mud-free" island shortcut.',
    dialogueSnippet: '"Zero mud daw!" — "Custom sand-wash fashion tawag diyan!"',
    useSentImage: true,
    sceneColor: 'from-emerald-200 to-lime-200',
    unlockHint: 'Open Chapter 2 Treasure Chest (Level 15)',
  },
  {
    id: 'mem_forest_guardian',
    title: 'Whispering Canopy',
    chapterId: 2,
    caption: 'Hearing Gehlee sing their chorus softly through the Enchanted Forest wind.',
    dialogueSnippet: '"Kahit saan mapadpad, ikaw ang bituin ko..."',
    useSentImage: false,
    sceneColor: 'from-emerald-300 to-teal-200',
    unlockHint: 'Complete Level 20 Boss',
  },
  {
    id: 'mem_first_picture',
    title: 'Couch Snapshot',
    chapterId: 4,
    caption: 'A cozy snapshot on the sunny yellow sofa before crossing the ten realms.',
    dialogueSnippet: '"Smile for the camera, Jeo!" — "Wait lang, hindi ako ready!"',
    useSentImage: true,
    sceneColor: 'from-yellow-200 to-amber-200',
    unlockHint: 'Open Chapter 4 Treasure Chest (Level 35)',
  },
  {
    id: 'mem_lost_map',
    title: 'The Lost Map',
    chapterId: 5,
    caption: 'Finding Gehlee’s teasing note tucked inside the Waterfall Keep.',
    dialogueSnippet: '"Proud of you—P.S. wash your muddy slides! Haha!"',
    useSentImage: false,
    sceneColor: 'from-amber-200 to-orange-300',
    unlockHint: 'Open Chapter 5 Treasure Chest (Level 45)',
  },
  {
    id: 'mem_hidden_key',
    title: 'The Hidden Key',
    chapterId: 5,
    caption: 'Unearthing the ancient mountain key buried beneath highland sandstone.',
    dialogueSnippet: '"Grabe, ang layo na ng narating natin."',
    useSentImage: false,
    sceneColor: 'from-stone-200 to-amber-200',
    unlockHint: 'Complete Level 50 Boss',
  },
  {
    id: 'mem_promise',
    title: 'A Promise Across the Clouds',
    chapterId: 9,
    caption: 'Hearing Gehlee sing from the Sky Kingdom terrace above the clouds.',
    dialogueSnippet: '"Don’t give up, Jeo. I know you can do it."',
    useSentImage: true,
    sceneColor: 'from-sky-200 to-amber-200',
    unlockHint: 'Open Chapter 9 Treasure Chest (Level 85)',
  },
  {
    id: 'mem_reunion',
    title: 'JeoLee Starlight Reunion',
    chapterId: 10,
    caption: 'Reunited at last, singing "Ikaw at Ako" together under the Palawan stars.',
    dialogueSnippet: '"Sabay tayong aawit—ikaw at ako, hanggang dulo!"',
    useSentImage: true,
    sceneColor: 'from-rose-200 to-amber-200',
    unlockHint: 'Complete Level 100 Final Rescue',
  },
];
