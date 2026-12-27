// The 5 default stories.
// They are old folk tales (Aesop and Panchatantra), written again in simple words.
// Each story has: id, title, picture (SVG drawing) and text.
// An empty line in the text starts a new paragraph.

// Every picture uses the same frame, so we only write the shapes inside it.
function draw(shapes) {
  return `<svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${shapes}</svg>`;
}

const DEFAULT_STORIES = [
  {
    id: 'thirsty-crow',
    title: 'The Thirsty Crow',
    picture: draw(`
      <rect width="600" height="300" fill="#ffd9a0"/>
      <circle cx="470" cy="80" r="46" fill="#f0643c"/>
      <path d="M0 200Q150 150 320 195T600 175V300H0z" fill="#e9a860"/>
      <path d="M0 240Q220 205 600 235V300H0z" fill="#c97b42"/>
      <ellipse cx="335" cy="272" rx="95" ry="10" fill="#9c5a2d"/>
      <path d="M285 150Q235 195 262 248Q275 272 320 272T378 248Q405 195 355 150z" fill="#b5482f"/>
      <path d="M355 150Q405 195 378 248Q365 272 320 272Q372 235 335 150z" fill="#8c3322"/>
      <rect x="276" y="138" width="88" height="15" rx="7" fill="#cf6345"/>
      <ellipse cx="320" cy="141" rx="35" ry="5" fill="#4aa3b5"/>
      <path d="M150 178L95 214L160 200z" fill="#171c26"/>
      <path d="M140 190Q150 130 212 122Q222 88 250 92Q276 96 272 122Q262 190 200 204Q160 210 140 190z" fill="#262e3d"/>
      <path d="M158 180Q175 140 225 146Q215 190 158 180z" fill="#3f4b61"/>
      <path d="M268 104L306 122L268 122z" fill="#e8a02c"/>
      <circle cx="252" cy="110" r="6" fill="#fff"/><circle cx="254" cy="110" r="3" fill="#000"/>
      <path d="M195 204V262M218 200V262M184 262H206M207 262H229" stroke="#171c26" stroke-width="5" stroke-linecap="round"/>
      <circle cx="308" cy="126" r="8" fill="#7d7f86"/>
      <g fill="#7d7f86"><circle cx="425" cy="268" r="10"/><circle cx="446" cy="272" r="8"/><circle cx="436" cy="256" r="7"/></g>`),
    text: `It was a very hot summer day. A crow was flying over the fields, looking for water. He had not found a single drop since morning, and his throat was dry.

At last he saw a clay pot in a garden. He flew down quickly and looked inside. There was some water, but it was right at the bottom. The neck of the pot was narrow, and his beak could not reach the water.

He tried to push the pot over, but it was too heavy. "I must not give up," the crow told himself. "Let me think."

Then he saw some small stones lying on the ground. He picked up one stone and dropped it into the pot. The water came up a little. He dropped another stone, and then one more.

Stone by stone, the water kept rising. Finally it came right up to the top. The happy crow drank the cool water and flew away.

The lesson is simple. When a problem looks big, think calmly and keep trying.`
  },
  {
    id: 'lion-mouse',
    title: 'The Lion and the Mouse',
    picture: draw(`
      <rect width="600" height="300" fill="#bfe3d0"/>
      <path d="M0 150Q120 90 260 140T600 110V300H0z" fill="#7dbb8e"/>
      <path d="M0 235Q300 200 600 235V300H0z" fill="#3f8557"/>
      <rect x="505" y="40" width="34" height="205" fill="#75513a"/>
      <circle cx="522" cy="40" r="80" fill="#2f6e48"/><circle cx="462" cy="22" r="50" fill="#3f8557"/>
      <path d="M210 262Q190 180 280 172H380Q440 182 432 262z" fill="#e8a33d"/>
      <path d="M432 250Q490 250 480 205" fill="none" stroke="#e8a33d" stroke-width="11" stroke-linecap="round"/>
      <circle cx="481" cy="200" r="13" fill="#9a4a1f"/>
      <circle cx="245" cy="158" r="78" fill="#9a4a1f"/><circle cx="238" cy="154" r="66" fill="#b95d28"/>
      <circle cx="200" cy="108" r="15" fill="#e8a33d"/><circle cx="286" cy="108" r="15" fill="#e8a33d"/>
      <circle cx="242" cy="158" r="49" fill="#f3b955"/>
      <ellipse cx="242" cy="180" rx="25" ry="19" fill="#fbdfa5"/>
      <path d="M231 168H253L242 180z" fill="#4a2413"/><path d="M242 180Q234 194 225 187M242 180Q250 194 259 187" fill="none" stroke="#4a2413" stroke-width="3"/>
      <circle cx="224" cy="148" r="5" fill="#2a1409"/><circle cx="260" cy="148" r="5" fill="#2a1409"/>
      <rect x="205" y="244" width="70" height="24" rx="12" fill="#f3b955"/><rect x="300" y="244" width="70" height="24" rx="12" fill="#f3b955"/>
      <path d="M78 262Q48 268 44 240" fill="none" stroke="#d58b94" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="102" cy="250" rx="30" ry="20" fill="#6d6f7b"/>
      <circle cx="128" cy="236" r="16" fill="#80828f"/><circle cx="118" cy="220" r="11" fill="#6d6f7b"/><circle cx="118" cy="220" r="6" fill="#e8a9b0"/>
      <circle cx="133" cy="233" r="3" fill="#111"/><circle cx="145" cy="239" r="3.5" fill="#d58b94"/>`),
    text: `One afternoon a lion was sleeping under a tree. A little mouse was playing nearby, and she ran across his nose by mistake. The lion woke up and caught her under his big paw.

"Please let me go," cried the mouse. "One day I will help you."

The lion laughed loudly. "You are so small. How can you ever help me?" But he was in a good mood, so he lifted his paw and let her go.

Some days later, the lion walked into a hunter's net. He pulled and pushed, but the ropes only became tighter. He roared with all his strength, and the whole forest heard him.

The little mouse knew that roar. She ran to him at once. "Please stay still," she said. Then she began to cut the ropes with her sharp teeth. One rope broke, then another, and soon the lion was free.

"I laughed at you that day," said the lion softly. "Today you saved my life. Thank you, my friend."

Even a small friend can give big help. Kindness always comes back.`
  },
  {
    id: 'tortoise-hare',
    title: 'The Tortoise and the Hare',
    picture: draw(`
      <rect width="600" height="300" fill="#a9dcee"/>
      <circle cx="90" cy="65" r="34" fill="#fff3b8"/>
      <g fill="#fff"><ellipse cx="260" cy="60" rx="50" ry="16"/><ellipse cx="290" cy="48" rx="32" ry="18"/></g>
      <path d="M0 175Q160 100 330 165T600 130V300H0z" fill="#8cc46a"/>
      <path d="M0 215Q300 180 600 210V300H0z" fill="#5f9f48"/>
      <path d="M0 250Q300 225 600 245V288Q300 270 0 294z" fill="#edcf95"/>
      <rect x="518" y="105" width="7" height="142" fill="#6b4a33"/><path d="M525 107H584L568 127L584 147H525z" fill="#d23c35"/>
      <path d="M345 258Q332 262 326 250L352 238z" fill="#a4b355"/>
      <rect x="362" y="240" width="22" height="26" rx="9" fill="#8a9a43"/><rect x="425" y="240" width="22" height="26" rx="9" fill="#8a9a43"/>
      <path d="M445 240Q470 240 470 212" fill="none" stroke="#a4b355" stroke-width="22" stroke-linecap="round"/>
      <circle cx="474" cy="205" r="18" fill="#a4b355"/><circle cx="481" cy="201" r="3.5" fill="#1c1c1c"/>
      <path d="M476 213Q484 216 489 210" fill="none" stroke="#4e5a22" stroke-width="2.5"/>
      <path d="M340 246Q345 178 402 176T464 246z" fill="#7a5230"/>
      <path d="M402 176Q458 178 464 246H425Q440 205 402 176z" fill="#5d3d22"/>
      <g fill="#a87845"><path d="M388 194H416L426 214L402 228L378 214z"/><path d="M358 220L372 218L386 232L380 242H352z"/><path d="M446 220L432 218L418 232L424 242H452z"/></g>
      <rect x="80" y="150" width="20" height="90" fill="#6b4a33"/><circle cx="90" cy="125" r="52" fill="#3e7d3a"/><circle cx="60" cy="140" r="34" fill="#4c9046"/>
      <ellipse cx="165" cy="238" rx="54" ry="21" fill="#c9b8a6"/><circle cx="112" cy="238" r="10" fill="#fff"/>
      <circle cx="217" cy="228" r="21" fill="#d9cabb"/>
      <path d="M212 212Q180 182 164 196Q176 216 206 220zM222 210Q206 174 188 176Q192 200 214 216z" fill="#c9b8a6"/>
      <path d="M220 226Q226 231 232 226" fill="none" stroke="#4b3b30" stroke-width="2.5"/><circle cx="238" cy="231" r="3" fill="#d77f86"/>`),
    text: `A hare was very proud of his speed. Every day he teased the tortoise. "How slow you are! Do you ever reach anywhere?"

The tortoise smiled. "Let us have a race," she said. All the animals came to watch, and the fox shouted, "Ready, steady, go!"

The hare ran like the wind. Soon he looked back, and the tortoise was far behind. "I have so much time," he thought. "Let me take a small nap under this tree." In one minute he was fast asleep.

The tortoise did not stop. She walked slowly, step by step. She passed the sleeping hare quietly and kept going.

In the evening the hare woke up with a jump. He ran as fast as he could, but it was too late. The tortoise had already crossed the finishing line, and all the animals were clapping for her.

Slow and steady work wins the race. Being clever or fast is not enough if we stop halfway.`
  },
  {
    id: 'monkey-crocodile',
    title: 'The Monkey and the Crocodile',
    picture: draw(`
      <rect width="600" height="300" fill="#fbc7b5"/>
      <circle cx="400" cy="90" r="40" fill="#fff0d0"/>
      <path d="M200 160Q330 105 460 150T600 140V210H200z" fill="#c58a94"/>
      <rect y="185" width="600" height="115" fill="#2f8896"/>
      <path d="M340 205H460M365 222H435M480 285H570M260 280H330" stroke="#7fc3c9" stroke-width="5" stroke-linecap="round"/>
      <path d="M0 195Q110 185 185 300H0z" fill="#54773a"/>
      <path d="M45 225Q75 130 50 0H100Q105 130 110 235z" fill="#6d4630"/>
      <path d="M85 85Q160 85 260 62" fill="none" stroke="#6d4630" stroke-width="16" stroke-linecap="round"/>
      <g fill="#2f6b3c"><circle cx="40" cy="20" r="60"/><circle cx="135" cy="10" r="50"/><circle cx="225" cy="14" r="44"/></g>
      <g fill="#5a2a66"><circle cx="150" cy="58" r="8"/><circle cx="165" cy="52" r="8"/><circle cx="245" cy="54" r="8"/><circle cx="30" cy="76" r="8"/><circle cx="110" cy="56" r="8"/></g>
      <path d="M182 142Q150 160 160 182T182 190" fill="none" stroke="#85512f" stroke-width="7" stroke-linecap="round"/>
      <path d="M190 128Q178 100 190 78M222 126Q250 134 262 158" fill="none" stroke="#85512f" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="205" cy="138" rx="24" ry="28" fill="#85512f"/><ellipse cx="209" cy="142" rx="14" ry="18" fill="#dba77a"/>
      <circle cx="190" cy="100" r="9" fill="#dba77a"/><circle cx="236" cy="100" r="9" fill="#dba77a"/>
      <circle cx="213" cy="100" r="23" fill="#85512f"/><ellipse cx="215" cy="105" rx="17" ry="15" fill="#f0c79d"/>
      <circle cx="209" cy="99" r="3" fill="#1d120b"/><circle cx="222" cy="99" r="3" fill="#1d120b"/><path d="M208 110Q216 117 224 109" fill="none" stroke="#1d120b" stroke-width="2.5"/>
      <circle cx="264" cy="164" r="9" fill="#5a2a66"/>
      <path d="M590 258Q520 205 440 222L405 222L290 240Q276 250 292 260H590z" fill="#5f8f3c"/>
      <path d="M292 260Q276 250 290 247L400 248Q470 250 590 258V262z" fill="#a9c46a"/>
      <path d="M300 247l7 8 7-8 7 8 7-8 7 8 7-8 7 8 7-8 7 8 7-8" fill="#fff"/>
      <path d="M455 220l10-13 10 15 12-12 9 18 13-8 7 18 14-4 5 14z" fill="#44702a"/>
      <circle cx="412" cy="217" r="13" fill="#5f8f3c"/><circle cx="410" cy="215" r="7" fill="#fff"/><circle cx="408" cy="215" r="3.5" fill="#111"/>
      <path d="M250 263H600" stroke="#7fc3c9" stroke-width="6" stroke-linecap="round"/>`),
    text: `A clever monkey lived on a jamun tree beside a river. One day a tired crocodile came to rest under the tree. The monkey threw him some sweet jamuns, and the two became good friends.

The crocodile took some fruit home for his wife. She liked it very much. "If the monkey eats such sweet fruit every day, his heart must be sweeter," she said. "Bring me his heart."

The crocodile felt bad, but he agreed. Next day he told the monkey, "Come to my home for lunch. Sit on my back." The happy monkey jumped on.

In the middle of the river, the crocodile told him the truth. The monkey was afraid, but he did not show it. "Why did you not tell me before?" he said calmly. "I keep my heart safe in the tree. Take me back and I will get it."

The foolish crocodile turned around. As soon as they reached the bank, the monkey jumped up to the highest branch. "Nobody keeps a heart in a tree!" he called. "You broke my trust. Now go home."

The crocodile went away in shame. In a difficult time, a calm mind is your best friend.`
  },
  {
    id: 'honest-woodcutter',
    title: 'The Honest Woodcutter',
    picture: draw(`
      <rect width="600" height="300" fill="#cfe6b8"/>
      <g fill="#97c088"><rect x="30" width="26" height="200"/><rect x="230" width="20" height="200"/><rect x="330" width="24" height="200"/><rect x="455" width="20" height="200"/></g>
      <path d="M0 0H600V48Q540 82 480 50T360 56T240 50T120 60T0 48z" fill="#4d8b57"/>
      <path d="M0 190Q200 165 600 190V300H0z" fill="#6ba35a"/>
      <path d="M250 300Q270 215 420 212T600 230V300z" fill="#3b93a8"/>
      <path d="M300 280H350M500 262H570M480 285H530" stroke="#9ad3da" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="425" cy="245" rx="72" ry="10" fill="#9ad3da"/>
      <path d="M375 245Q385 160 425 150Q465 160 475 245z" fill="#f4f1ff"/><path d="M425 150Q465 160 475 245H440Q450 190 425 150z" fill="#cfc8ec"/>
      <path d="M398 122Q396 86 426 84Q456 86 454 124Q462 160 448 172H404Q390 160 398 122z" fill="#3d2a3a"/>
      <circle cx="425" cy="120" r="22" fill="#b9794f"/><path d="M404 106L412 90L425 101L438 90L446 106z" fill="#f2b632"/>
      <circle cx="417" cy="119" r="2.8" fill="#22120b"/><circle cx="432" cy="119" r="2.8" fill="#22120b"/><path d="M417 129Q424 135 431 129" fill="none" stroke="#22120b" stroke-width="2.5"/>
      <path d="M398 180Q365 180 348 160M452 180Q480 180 496 160" fill="none" stroke="#b9794f" stroke-width="10" stroke-linecap="round"/>
      <path d="M346 185V95M498 185V95" stroke="#7b5236" stroke-width="7" stroke-linecap="round"/>
      <path d="M342 98H350V126H342Q326 134 314 128Q322 112 314 96Q326 90 342 98z" fill="#f2b632"/>
      <path d="M494 98H502Q518 90 530 96Q522 112 530 128Q518 134 502 126H494z" fill="#dfe5ec"/>
      <path d="M118 215L112 268M150 215L156 268" stroke="#6b3d27" stroke-width="13" stroke-linecap="round"/>
      <path d="M102 195H166L162 236H106z" fill="#fff"/><path d="M104 140Q134 128 164 140L168 200H100z" fill="#d6473c"/><path d="M146 134L164 140L168 200H144z" fill="#a9332b"/>
      <path d="M160 150Q190 165 214 150M108 150Q86 172 96 196" fill="none" stroke="#8a5233" stroke-width="11" stroke-linecap="round"/>
      <circle cx="135" cy="108" r="24" fill="#8a5233"/><path d="M109 104Q108 76 136 76T161 104Q136 92 109 104z" fill="#f3e3c0"/>
      <circle cx="143" cy="109" r="3" fill="#1c0f08"/><path d="M138 120Q145 124 151 119" fill="none" stroke="#1c0f08" stroke-width="2.5"/>
      <rect x="28" y="222" width="52" height="42" fill="#7b5236"/><ellipse cx="54" cy="222" rx="26" ry="9" fill="#d9ae7a"/><ellipse cx="54" cy="222" rx="13" ry="4" fill="#b98a56"/>`),
    text: `A poor woodcutter was cutting a tree beside a river. His hands slipped, and his iron axe fell into the deep water. He sat down and cried. "Without my axe, how will I feed my family?"

The river goddess heard him and came out of the water. She went down and brought up a shining axe made of gold. "Is this yours?" she asked.

"No, Mother," said the woodcutter. "That is not mine."

She went down again and brought a silver axe. "Is this one yours?" Again he shook his head. "No, Mother. My axe is an ordinary one."

The third time, she brought up an old iron axe. The woodcutter jumped with joy. "Yes! That is my axe. Thank you!"

The goddess was very pleased. "You are poor, but you did not tell a lie," she said. "Take all three axes. The gold one and the silver one are my gift to you."

The woodcutter went home happily, and his family never went hungry again. Honesty is worth more than gold.`
  }
];

// Picture for the stories that the user adds: an open book on a hill.
const OWN_PICTURE = draw(`
  <rect width="600" height="300" fill="#e48a9b"/>
  <circle cx="300" cy="150" r="125" fill="#f3b1bb"/>
  <path d="M0 230Q300 175 600 230V300H0z" fill="#8f3350"/>
  <ellipse cx="300" cy="248" rx="150" ry="12" fill="#6d2139"/>
  <path d="M150 112L300 130L450 112V232L300 250L150 232z" fill="#0f5c63"/>
  <path d="M300 128Q230 90 162 106V222Q235 208 300 240z" fill="#fff"/>
  <path d="M300 128Q370 90 438 106V222Q365 208 300 240z" fill="#e9eef0"/>
  <path d="M184 132Q235 124 280 146M184 156Q235 148 280 170M184 180Q235 172 280 194M320 146Q365 124 416 132M320 170Q365 148 416 156M320 194Q365 172 416 180" fill="none" stroke="#9fb3b5" stroke-width="5" stroke-linecap="round"/>`);
