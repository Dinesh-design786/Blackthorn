export const CHAPTERS = [
  {
    title: 'The Forest', place: 'BLACKTHORN RESERVE', kind: 'forest', icon: '♧', mood: 'Follow the trail. Question the voice.',
    intro: 'Your sister Mara vanished in Blackthorn three nights ago. At 2:17 a.m., her dead radio begins transmitting. You drive to the reserve. The road behind you is gone.',
    instruction: 'Follow the warm lanterns and inspect the three traces left along the trail. Keep your flashlight on the figure if it comes close.',
    radio: 'You came. Good. Find the ranger’s trail notes. And if something calls your name from the trees… do not answer.',
    rule: 'Stay near the trail. Hold your flashlight on anything that follows.',
    clueIntro: 'Find the ranger’s three traces along the lantern trail.',
    clues: [
      {name:'Ranger’s field note', type:'note', icon:'▤', x:-2.5,z:10,text:'The gate marks the safe passage: PINE, then MOON, then CROW. Ignore the voice that tells you otherwise.', radio:'A note? Keep it. Sometimes the dead leave better directions than the living.'},
      {name:'Mara’s brass compass', type:'compass',icon:'◈',x:3,z:-3,text:'The needle points toward the old service building. Mara scratched a warning into the lid: “It can borrow a voice. It cannot borrow a memory.”',radio:'That is her compass. The building is beyond the gate. Keep moving.'},
      {name:'Tomorrow’s cassette',type:'tape',icon:'▣',x:-2.5,z:-17,text:'A recording in your own voice: “Do not let me reach the transmitter.” The label carries tomorrow’s date.',radio:'Do not play that again. Some things are better left… unheard.'}
    ],
    puzzle:{kind:'sequence',title:'The trail gate',question:'Three weathered seals hold the gate shut. Turn them in the order written by the ranger.',options:['Pine','Moon','Crow'],answer:['Pine','Moon','Crow'],hint:'The field note gives the order: Pine → Moon → Crow.'},
    exit:{x:0,z:-29},twist:'The voice on the cassette is yours. The recording is dated tomorrow.',next:'A light flickers on inside the abandoned service building.'
  },
  {
    title:'The Building',place:'WARD C · SERVICE BUILDING',kind:'building',icon:'▥',mood:'Every room remembers you.',
    intro:'The service building has been empty for twenty years. Inside, a lift is still running. Every room bears the name of someone who disappeared in the forest. At the end of the hall is yours.',
    instruction:'Search the service hall for the fuse chart, visitor register, and voicemail. Restore the lift’s power. The figure retreats from a steady beam.',
    radio:'The lift can take you through. Restore its circuit. Whatever you hear behind the doors, leave them closed.',
    rule:'Aim your light at the figure. The open hall is safer than the dark corners.',
    clueIntro:'Recover the circuit instructions and two records.',
    clues:[
      {name:'Maintenance chart',type:'note',icon:'▤',x:-3.3,z:9,text:'Emergency circuit: AMBER first, BLUE second, WHITE last. Any other order trips the reserve supply.',radio:'The old circuit is temperamental. Follow the maintenance chart exactly.'},
      {name:'Visitor register',type:'book',icon:'▥',x:3.1,z:-4,text:'The final entry reads: “You — admitted 17 April, 1996.” Beneath it, in Mara’s handwriting: “You were never a visitor.”',radio:'Old paperwork. It means nothing. We are nearly through.'},
      {name:'Unsent voicemail',type:'tape',icon:'▣',x:-3.1,z:-17,text:'Mara’s voice: “I found your file. The radio is not me. It is learning to sound like me.” A second voice whispers beneath hers.',radio:'That message has been corrupted. Listen to me, not the recording.'}
    ],
    puzzle:{kind:'sequence',title:'Restore the lift',question:'Route the emergency power through the three fuse channels in the correct order.',options:['White','Amber','Blue'],answer:['Amber','Blue','White'],hint:'The chart says Amber → Blue → White.'},
    exit:{x:0,z:-28},twist:'Your name is in the register. You were admitted here thirty years ago.',next:'The lift opens directly onto the porch of your childhood home.'
  },
  {
    title:'The Bungalow',place:'17 WREN LANE',kind:'bungalow',icon:'⌂',mood:'You have been here before.',
    intro:'The bungalow should be a hundred miles away. Every chair is exactly where you remember it. A clock ticks backward. In the family portrait, one face has been carefully cut out.',
    instruction:'Search the house for three keepsakes. Use them to open the study safe. A reflection moves when you stop looking.',
    radio:'Home. You remember it, don’t you? Mara left something in the study. Find the watch. Remember the time.',
    rule:'Watch your composure. The figure cannot approach a steady flashlight beam.',
    clueIntro:'Find the keepsakes and uncover the study safe’s code.',
    clues:[
      {name:'Stopped pocket watch',type:'compass',icon:'◷',x:-3.4,z:10,text:'The hands are frozen at 04:17. On the back: “The hour we lost you.”',radio:'Four seventeen. You always did wake up before the rest of us.'},
      {name:'Family photograph',type:'photo',icon:'▧',x:3.4,z:-3,text:'Mara is standing beside the bungalow. The missing face belongs to you. A date on the back has been crossed out.',radio:'Do not look too closely. Photographs can remember the wrong things.'},
      {name:'Letter behind the mirror',type:'note',icon:'▤',x:-3.2,z:-17,text:'“The safe remembers the TIME, not the date. Four digits. I never stopped looking for you. — Mara.”',radio:'Open the safe. I want you to remember everything.'}
    ],
    puzzle:{kind:'code',title:'The study safe',question:'A four-digit lock. The letter says the safe remembers a time, not a date.',answer:'0417',hint:'The watch stopped at 04:17. Enter 0417.'},
    exit:{x:0,z:-28},twist:'Inside the safe is your death certificate. Mara did not disappear. She came here to find you.',next:'The back door opens onto a forest where none of the trees cast shadows.'
  },
  {
    title:'The Hollow Woods',place:'BEYOND THE TREE LINE',kind:'darkforest',icon:'♧',mood:'The forest listens.',
    intro:'You are back among the trees, but the path has changed. The lanterns burn blue. Your footsteps echo a moment before your feet touch the ground. Something is listening for you to run.',
    instruction:'Walk quietly and recover Mara’s trail markers. Running attracts the Listener. Your flashlight keeps it at a distance.',
    radio:'Run. Run as fast as you can. Do not stop for the notes. I can see the way out.',
    rule:'Do not run. Mara’s written notes are more trustworthy than the radio.',
    clueIntro:'Walk the trail and recover Mara’s three warnings.',
    clues:[
      {name:'Warning on the bark',type:'note',icon:'▤',x:-2.6,z:10,text:'“WALK. It hears you run. The radio wants you afraid. — M”',radio:'Why are you slowing down? I told you to run.'},
      {name:'Broken blue lantern',type:'lantern',icon:'♧',x:3.1,z:-4,text:'The blue flame has no heat. Beneath the base: “Every burning lantern leads back to it.”',radio:'The blue light will guide you. Trust me. You have always trusted me.'},
      {name:'Mara’s last trail marker',type:'note',icon:'▤',x:-2.6,z:-18,text:'“At the crossing, choose the UNLIT lantern. It cannot imitate darkness. I will wait where the signal began.”',radio:'The dark path is a dead end. Do not go there. Do you hear me?'}
    ],
    puzzle:{kind:'choice',title:'The false crossing',question:'Three lanterns. Only one path leads out. Which marker do you follow?',options:['The blue flame','The warm flame','The unlit lantern'],answer:'The unlit lantern',hint:'Mara’s final marker says: choose the UNLIT lantern.'},
    exit:{x:0,z:-29},twist:'The voice is not guiding you out. It has been bringing you back to itself.',next:'The trees part around an underground transmitter. It is broadcasting your heartbeat.'
  },
  {
    title:'The Last Signal',place:'BLACKTHORN TRANSMITTER',kind:'bunker',icon:'⌁',mood:'One voice. One final choice.',
    intro:'Under the forest, a transmitter has been holding your final moment on repeat. Mara has spent thirty years trying to release you. The thing on the radio has spent thirty years trying to become you.',
    instruction:'Find the original transmission, Mara’s final note, and the shutdown plan. At the console, decide how this story ends.',
    radio:'There you are. All this time, I only wanted to keep you alive. Answer me, and we can stay together.',
    rule:'Collect the truth before making your choice. Both endings are yours to discover.',
    clueIntro:'Find the three records. End the transmission.',
    clues:[
      {name:'Original transmission',type:'tape',icon:'▣',x:-3.3,z:10,text:'Your final call: “Mara, stay outside. I will shut it down.” The thing learned your voice from these seven seconds.',radio:'Those are just words. I gave you years. I gave you a world.'},
      {name:'Mara’s final note',type:'note',icon:'▤',x:3.2,z:-3,text:'“You do not have to come home. You only have to stop being trapped here. Break the transmitter, and let the morning come.”',radio:'She left you. I stayed. Does that mean nothing?'},
      {name:'Shutdown diagram',type:'book',icon:'▥',x:-3.1,z:-17,text:'Breaking the transmitter releases the trapped echo. Answering its call starts the recording again. There is no third circuit.',radio:'The choice is yours. It always has been. Please… answer me.'}
    ],
    puzzle:{kind:'ending',title:'The last signal',question:'Your hand rests on the console. The voice on the radio is now exactly your own.',options:['Break the transmitter','Answer the call'],hint:'Mara asks you to break it. The diagram says answering restarts the loop.'},
    exit:{x:0,z:-28},twist:'The forest was never a place. It was the last seven seconds of your life.',next:''
  }
];
export function answerIsCorrect(puzzle,value){if(puzzle.kind==='ending')return puzzle.options.includes(value);return Array.isArray(puzzle.answer)?Array.isArray(value)&&value.length===puzzle.answer.length&&value.every((v,i)=>v===puzzle.answer[i]):String(value).trim()===puzzle.answer;}
export function cleanSave(raw){if(!raw||raw.version!==1)return null;const chapter=Number.isInteger(raw.chapter)?Math.max(0,Math.min(4,raw.chapter)):0;return {version:1,chapter,unlocked:Math.max(chapter,Math.min(4,Number(raw.unlocked)||0)),found:Array.isArray(raw.found)?[...new Set(raw.found.filter(v=>Number.isInteger(v)&&v>=0&&v<3))]:[],revives:Math.max(0,Math.min(3,Number.isInteger(raw.revives)?raw.revives:3)),hints:Math.max(0,Math.min(3,Number.isInteger(raw.hints)?raw.hints:3)),endings:Array.isArray(raw.endings)?raw.endings.filter(v=>['release','loop'].includes(v)):[]};}
