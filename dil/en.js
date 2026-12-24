/* Yedi Gök 0.9.3.6 · en dil paketi (dil.js DILURL ile yüklenir) */
/* Yedi Gök V0.8 — daily reading variants (English). Second and third phrasings of texts that come round in cycles
   (Moon's house, Moon phase, tara, personal day, Nine Star Ki, BaZi day character, weekday, topic summaries, "In short").
   The main text is in lang_en.js; here there are two more options for each. Same keys and order as cesit_tr.js. */
var CESIT_EN=(function(){
const cap=s=>{s=String(s);return s.charAt(0).toUpperCase()+s.slice(1)},low=s=>String(s).toLowerCase();
const MH=[
 ["Your feelings are open and direct today. It's easy to look after yourself, freshen up your look or make a small start; people notice your energy straight away.","Today the stage is a little bit yours. Saying what you want and taking the first step comes easier than usual; just don't let impatience carry you off."],
 ["Today your sense of security is tied to your pocket and your comfort. Put off a purchase, settle a bill or treat yourself to something you love.","A day to think about your values and resources. Look at what you spend your money and time on; a little order will put your mind at ease."],
 ["A day of calls, messages and short trips. Answering a reply that's been waiting, ringing someone or going for a short walk clears your mind.","Your curiosity is high and the words come easily. Good for learning, taking notes and chatting with the people around you; just don't hop from one task to the next."],
 ["Roots and home come first. Tidy a corner of your home, call your family or rest somewhere you feel safe.","Today you'd rather look inward than outward. Listening to your feelings and planning a quiet evening at home gathers your energy."],
 ["A day to enjoy life. The energy is good for time with someone you love, losing yourself in a hobby or simply having fun.","Your creativity and playfulness are high. Listen a little more to your heart; a small surprise or a bit of flirting brightens the day."],
 ["Today is for order and getting things done. Finishing small tasks, clearing your desk and caring for your body gives you a sense of control.","You want to be useful today. Shortening a list, a healthy meal and a short walk bring the day into balance."],
 ["Relationships come forward today. A talk, an agreement or a meeting may settle at the centre of your day; finding common ground is easy.","The person in front of you shows who they are today. Meeting halfway, deciding together and being kind all pay off."],
 ["A day to look beneath the surface. Your feelings run deep and your instincts are sharp. Be careful with shared money and trust, and don't take big risks.","What moves through you today runs deep. Listen without opening up too much, and rest; if there's a hard subject, wait for a calmer moment."],
 ["Today you want to see the big picture. Learning something, planning a trip or hearing a different point of view brings inspiration.","Routine feels a bit tight today. Reading, looking into something or talking to someone far away lets fresh air into your mind."],
 ["Today your effort shows. A good day for steps to do with your work, your goals and your reputation; being serious and prepared gets noticed.","A day to move one step closer to your goals. Talking to someone senior, finishing a file or taking on responsibility earns you credit."],
 ["Your circle does you good today. A lovely day to meet friends, join a shared effort or dream a little about the future.","Team spirit and hope come forward. Supporting someone or being part of a group gives you energy too."],
 ["Today you're allowed to pull back. Talk less, go to bed early, and quietly finish the small things left undone.","A day for closing and rest. Empty your mind and listen to your dreams and instincts; you'll start tomorrow lighter."]];
const PHT=[
 ["A quiet start for a new intention; plant a small seed.","Time to think about and plan something that can't be seen yet."],
 ["Add small, steady steps to what you've just begun.","Strength is gathering; don't lose heart, keep going."],
 ["Obstacles test you; making a decision moves you forward.","A moment to act; take the step you've been putting off."],
 ["As you near the result, fine-tune the details.","Make the last touches patiently; don't rush."],
 ["Feelings are at their peak; see what has ripened.","The result of something becomes visible; give thanks and celebrate."],
 ["Time to share what you've learned and be grateful.","Sharing what you have with others feels good."],
 ["Time to let go of what no longer serves you.","Review, sort out, simplify."],
 ["Slow down; rest and gather yourself before the new cycle.","A time of closing; do little and rest well."]];
const TARAT=[
 ["Your birth star's day: your feelings are tender and your body tires easily. Look after yourself and handle important things at a calm pace.","A day for turning inward in the Vedic calendar. Strong feelings are normal; choose rest and simplicity over big steps."],
 ["The star of abundance: supported for money, shopping and new ventures. Ask for something you're owed, or sort out a small money matter you've put off.","A day of gain and plenty. Good for asking to be paid for your effort, making an offer or going shopping."],
 ["The star of obstacles: things may get stuck. Put off important signatures, journeys and decisions; if something goes wrong, let it be without forcing it.","In Vedic tradition, a day when things may not run smoothly. Keep your plan simple, have a backup ready and leave big tasks for tomorrow."],
 ["The star of peace: a day for recovery and care. Good for resting, putting your home in order and doing something kind for yourself.","A day of healing and trust. Let your body and mind rest; a good day to take care of small health matters."],
 ["The star of resistance: people may be stubborn. Don't get drawn into arguments; carry on with your work quietly.","A day open to friction. Even if you're right, don't push it; staying calm and minding your own work pays off."],
 ["The star of success: goal-focused work brings results. A strong day to finish something or make an important start.","A day when your effort is rewarded. You can put an important meeting or delivery on today."],
 ["The heavy star: your energy is low, so take care of what you have. Don't start anything new or take risks; look after yourself and do someone a kindness.","A day for care in the Vedic calendar. Stay calm, keep away from tiring tasks and fill the day with small kindnesses."],
 ["The star of friends: help and good relations. Good for a meeting, working together or making up.","People are warm towards you today. A lovely day to ask for support or to lend someone a hand."],
 ["The best friend star: harmony and luck. One of the best days for an important step, an offer or a favour you want to ask.","An auspicious day in the Vedic calendar. Use it to start something big or to ask for something that matters."]];
const NUM1={1:["Clear your own path; take the first step to bring an idea to life.","Today the lead is yours; don't wait, start."],
 2:["Move together; today teamwork gets you further than going it alone.","Be calm and tactful; listening is your strongest move today."],
 3:["Express yourself; a chat, some writing or a creative task brings the day to life.","A day of joy and sharing; connect with people."],
 4:["Lay foundations and build order; small but solid work is precious today.","Stick to your plan; discipline brings ease today."],
 5:["Be open to change; trying something new refreshes your energy.","A day of movement and freedom; break your routine a little, but keep your balance."],
 6:["Look after your loved ones; a kind act or a small touch at home brings peace.","A day of responsibility and care; support someone."],
 7:["Turn inward, look into things, reflect; the answers are hidden in the quiet.","Time alone does you good today; don't rush, go deeper."],
 8:["Stand strong; make your work and money decisions clear.","A day for results; negotiate and ask for what's yours."],
 9:["A day for endings; finish what needs to end and make room.","Let go and forgive; clear space for a new page."],
 11:["Your intuition is strong today; listen to your inner voice.","A day of inspiration; note down an idea, then let it grow."],
 22:["Take a solid step towards a long-term plan.","Lay the foundation of a big goal today."],
 33:["Share what you know; guiding someone does you good too.","Teach with kindness; what you give today comes back."]};
const KRT={gen:["The day's star is on your side: things flow and doors open easily. You can put an important step on today.","A day of support: help comes from where you least expect it. Good for asking a favour or getting something started."],
 same:["The day's star speaks your language: an easy, familiar day. Move forward at your own pace.","A harmonious day: when you act like yourself without forcing anything, things fall into place."],
 drain:["Today you're the one who gives: helping and putting in effort come first. Don't forget to protect your own energy too.","A day of service and effort: know your limits while you support others, and rest when you're tired."],
 ctrlByMe:["Today you're in charge: you can steer things, but it takes a lot of effort. Use your strength with care.","Your reach is wide but the day is tiring. Choose your priorities and don't take everything on alone."],
 ctrlMe:["The day's star pushes you a little: stepping back today is wise. Put off big tasks.","You may feel some pressure today. Go carefully, stay out of arguments and don't wear yourself out."]};
const TGT=[["Stand on your own feet today; making your own decisions and sticking together with your peers does you good.","A day to trust yourself; just don't let stubbornness and rivalry grow."],
 ["A day of sharing and rivalry; be careful about money and what's owed to you, and don't lend money.","Your social energy is high, but keep an eye on your wallet; ask for clarity in shared ventures."],
 ["A day for pleasure and making things; food, hobbies and easy self-expression do you good.","Your creativity is flowing; acting as you feel brings luck today."],
 ["Your ideas are bright and your words are sharp; don't argue with people in charge.","A day for new ideas; try a different way without bending the rules."],
 ["A day of chances and movement; be open to unexpected gains and connections.","Good for trade and social connections; what comes quickly may go quickly."],
 ["A day for steady effort and budgeting; the patient one wins.","A day to be paid for your effort; take planned, solid steps."],
 ["A day of pressure and challenge; be brave, but don't push yourself too hard.","You may need to face a hard situation; know your limits and don't let a conflict grow."],
 ["A day for order and reputation; good for official matters and responsibilities.","Playing by the rules and being honest earns you respect today."],
 ["A day of intuition and turning inward; good for research and working alone.","Listen to your inner voice; keeping a little away from the crowd does you good."],
 ["A day of support and learning; good for asking advice and resting.","Don't hesitate to ask for help; support comes easily today."]];
const VARA=[["Sun day: good for being seen, leading and official matters.","Sun day: self-confidence and responsibility come forward."],
 ["Moon day: feelings, family and home come forward.","Moon day: good for rest and close relationships."],
 ["Mars day: courage, sport and getting things done; don't rush.","Mars day: your energy is high; spend it on work, not on arguments."],
 ["Mercury day: good for messages, shopping and learning.","Mercury day: communication and small tasks flow."],
 ["Jupiter day: good for learning, asking advice and doing good.","Jupiter day: good for kind deeds and growth."],
 ["Venus day: love, beauty and pleasure come forward.","Venus day: good for art, meeting up and spoiling yourself."],
 ["Saturn day: a day for discipline, heavy work and patience.","Saturn day: finish your responsibilities and don't rush."]];
/* daily topic summaries: [topic][level 0–4] → extra phrasings (main text in TLVL) */
const TLD={
 ask:[["Love feels a little tense today; it's easy to take things the wrong way. Put off important talks; a warm gesture is enough.","Your feelings are fragile today. Don't let an argument grow; patience and kindness protect your relationship."],
  ["A tender day in love; keep your expectations low. Listening gets you further than talking.","There may be small bumps in communication. Clear up a misunderstanding straight away and leave the rest to time.","Your heart may be a little tired. Be gentle with yourself and with the other person.","Love calls for some care. Feed your bond with small attentions rather than big steps."],
  ["A calm day in love; the usual flow carries on. Planning a small treat together is enough.","There's a balanced feeling in your relationship. Everyday sharing makes the bond stronger.","A calm day in love. A small moment set aside for someone you love makes the day lovely.","An emotionally balanced day. No big wave and no obstacle either; a heartfelt message is enough."],
  ["There's warmth in love; getting closer is easy. A good day for a date or a kind word.","Your feelings are returned. Don't hold back from showing your love.","Your charm is rising; people notice you when you're out. Say yes to an invitation.","Sweet energy comes into your relationship. A small surprise will be remembered for a long time."],
  ["A bright day for love: the best moment for a first step, a confession or an important talk.","Your charm is at its peak. Make the most of the chance without putting it off."]],
 is:[["A tough day at work; be ready for delays and friction. Put off critical decisions.","The mood at work is tense. Focus on protecting what you have and leave new moves for later."],
  ["Go carefully at work; check the details twice.","Be clear in your messages, and think before you promise.","The pace at work is a bit slow. Keep to your routine and leave big decisions for a better-supported day.","Small hiccups are possible. Add a backup step to your plan."],
  ["An ordinary pace at work; good for finishing routine tasks.","A balanced workday. Simplify your list and finish one thing completely.","A calm day at work. Closing a file that's been waiting will feel good.","No big wave today; steady work is enough."],
  ["A productive day at work; good for a presentation, an offer or an important task.","Your effort is being noticed. Be visible and share your view.","Work is moving quickly. There's a nice chance to step forward.","A supported day for job interviews and agreements."],
  ["A very supported day at work: the best time for a new start, an offer or a presentation.","A bright day for your career. Take a brave step."]],
 para:[["A day for care with money; don't give in to impulse buys, and don't lend money.","Your wallet is sensitive today. Put off big purchases and hold on to your cash."],
  ["Be careful with money; small spends can add up.","Look over your budget and cancel a subscription you don't need.","Be patient about money; hasty decisions can cost you.","Today saving is wiser than spending."],
  ["A balanced day for money; good for checking your income and outgoings.","A calm day for money. Even a little put aside feels good.","An ordinary money day. Go over your bills and what you're owed.","No big opportunity and no trouble either; keep your routine."],
  ["A supported day for money; good for collecting payments and negotiating.","Doors to income are ajar. An offer or a work contact could add value for you.","Luck is with you in money matters. Don't hesitate to ask for what's yours.","A good day for shopping and agreements."],
  ["A very supported day for money: the best time for an important deal or a chance to earn.","A day of plenty. Make the most of it, but keep a sense of measure."]],
 sag:[["Your energy is low; don't put off resting today. Go to bed early.","You may feel tired. Slow your pace and drink plenty of water."],
  ["Your energy is a bit low; lighten a busy schedule.","Your body wants to rest. A short break and an early night will do you good.","Tension may show up in your body. A deep breath and a short walk will steady you.","Don't push yourself; a little regular movement is enough today."],
  ["Your energy is at its usual level; keeping your current routine is enough.","A balanced day. Paying attention to your sleep and meals is all it takes.","Your body is calm. A short walk refreshes your spirit too.","An ordinary energy day. Don't forget to drink water and take breaks."],
  ["Your energy is high; a good day for sport and movement.","You're full of life. A good time to start a new healthy habit.","Your body wants to move. Get outside and walk a little.","A strong energy day; just don't overdo it."],
  ["Your energy is at its peak: the best day for a new sport or habit.","You're lively and strong. Spend this energy on something that does your body good."]]};
const BRIEF={mood:[["Today is a bit heavy; go carefully and slowly.","Go slowly today and look after yourself.","Do less today and give yourself some room.","Today is a day for patience; hasty decisions can wait.","Take care today; small steps are enough.","Your energy may be low today; don't push yourself."],["Today is a calm, balanced day.","Today is an ordinary day with no surprises.","Today everything is in its place; trust your own rhythm.","Today is a simple day with few ups and downs.","Today runs its usual course; routines go well.","Today is neither hard nor easy; keeping your balance is enough."],["Things flow easily today.","Today the wind is at your back; make good use of it.","Doors are open today; start something you've been putting off.","Your energy is high today; put it into something.","Luck is on your side today; don't miss the chances.","Today is a bright day; trust yourself."]],
 best:[t=>`${cap(t)} shines brightest.`,t=>`The day's strongest area is ${t}.`,t=>`Today your easiest area is ${t}.`,t=>`Today things look brighter for ${t}.`,t=>`Today the sky helps most with ${t}.`],
 use:[x=>`Before the day is out, ${x}.`,x=>`When the mood takes you, ${x}.`,x=>`While the chance is there, ${x}.`,x=>`Find a good moment and ${x}.`],
 bestAct:{ask:["spend time with someone you love and open your heart","set up a date or say something kind","give someone you love a small surprise","make time for a long talk with someone close"],is:["finish a task that's been waiting and share your view","prepare an offer or a presentation and let yourself be seen","bring a hard task forward to today","tell the right person about one of your ideas"],para:["collect what you're owed and sort out your budget","drive a good bargain and set a little aside","put a small sum aside for a goal","get your bills and what you're owed in order"],sag:["move, drink water and sleep well","pick up a small habit that does your body good","take a little walk in the fresh air","settle into a regular bedtime"]},
 worst:[t=>`Don't rush things in ${low(t)} today.`,t=>`Take a little more care with ${low(t)}.`,t=>`Slow down a little when it comes to ${low(t)} today.`,t=>`${cap(t)} needs a little attention today.`,t=>`Going gently with ${low(t)} does you good today.`],
 worstAct:{ask:["Let small hurts pass without making them bigger.","Choose your words gently.","Today, ask a question instead of making a complaint.","If you feel touchy, wait a little, then talk."],is:["Don't rush signatures and big decisions.","Check the details twice.","Close what's half done before starting something new.","Read a message once more before you send it."],para:["Steer clear of impulse buys.","Put off lending money and big purchases.","Stick to your shopping list today.","If you can leave a big payment for a few days, do."],sag:["Don't put off rest.","Don't wear yourself out; get to bed early tonight.","Take short breaks during the day.","Go easy on heavy meals and drink plenty of water."]},
 why:[f=>`Here's why: ${f}.`,f=>`The sign behind it: ${f}.`,f=>`Behind it: ${f}.`,f=>`Where the support comes from: ${f}.`],
 whyN:[f=>`The reason: ${f}.`,f=>`What's pressing on it: ${f}.`,f=>`What brings it: ${f}.`],
 mild:[t=>`${cap(t)} may have small ups and downs; nothing to worry about.`,t=>`A few small bumps may come up in ${low(t)}, but no big problem is in sight.`,t=>`There are little ripples in ${low(t)}; staying calm is enough.`],
 calm:["Nothing is pressing on you; live the day at your own rhythm.","No area looks like a struggle for you today."],
 flat:["No area stands out; keep to your routine with small steps.","There's a calm balance today; do your usual things, and that's enough."]};
const UI={old:n=>`Still with you from yesterday (${n})`,bgNew:"What changed today",bgAll:"Where the planets are"};
/* V0.7.1: Japanese daily — a short direction and suggestion by the day's star (two phrasings per star) */
const JPD={1:["A One White Water day is a day to go with the flow: listen, trust your instincts and move things forward quietly.","The water star is at the centre: a deep talk or an hour on your own works like medicine today."],
 2:["A Two Black Earth day is a day of effort: work patiently and look after your home and the people close to you.","The earth star is at the centre: modest but solid work lasts today."],
 3:["A Three Jade Wood day brings speed and sound: share news, announce, take the first step.","Young tree energy: be brave in voicing a new idea, but weigh your words."],
 4:["A Four Green Wood day is a day of relationships and trust: write, connect and let things ripen.","The wind star is at the centre: meeting people, travel and agreements flow easily."],
 5:["A Five Yellow Earth day is strong but rough: tidy up what you have rather than making big decisions.","The earth at the centre makes everything bigger, the good and the hard alike; stay calm and don't rush."],
 6:["A Six White Metal day is a day of responsibility and authority: take your work seriously and talk to people senior to you.","The heaven star is at the centre: good for setting goals, making plans and leading."],
 7:["A Seven Red Metal day is a day of pleasure and conversation: a good meal, a celebration, a sweet word.","The lake star is at the centre: money and pleasure are talked about; keep your spending in check."],
 8:["An Eight White Earth day is a day of change and handing over: close one thing to make room for the next.","The mountain star is at the centre: savings, family and inheritance come forward; rearrange things patiently."],
 9:["A Nine Purple Fire day is a day of being seen: show yourself, but mind your words.","The fire star is at the centre: it brings clarity and inspiration; stay calm about partings and arguments."]};
const JDIR={good:(d,s)=>`Today's lucky direction is ${d} (${s}); a short walk that way, a visit, or turning your desk to face it does you good.`,
 bad:(ds)=>`Directions to keep away from today: ${ds}.`,none:"There's no clear lucky direction today; stay where you are and tidy up your affairs."};
/* V0.7.1: numerology — the compound number of the day of the month (Cheiro tradition, softened) */
const DATEN={1:"The 1st of the month carries the vibration of beginnings: set your intention.",2:"The 2nd of the month is a day of companionship: what you do together comes easier.",3:"The 3rd of the month is a day of joy and expression.",4:"The 4th of the month is a day of order: take solid steps.",5:"The 5th of the month is a day of movement: keep your plans flexible.",6:"The 6th of the month is a day of home and love.",7:"The 7th of the month is a day of thinking and looking into things.",8:"The 8th of the month is a day of effort and reward.",9:"The 9th of the month is a day of completion: finish what's half done.",
 10:"The 10th of the month, compound number 10 (Wheel of Fortune): chances come round; use your name and your word well.",11:"The 11th of the month, compound number 11: some things look like a test; trust your instincts and stay alert to hidden intentions.",12:"The 12th of the month, compound number 12: you may be asked to give something up for others; give, but set your limits.",13:"The 13th of the month, compound number 13 (transformation): plans may change; letting go of the old makes room for the new.",14:"The 14th of the month, compound number 14: lively, good for trade and connecting with people; keep away from risky ventures.",15:"The 15th of the month, compound number 15 (the magician): your pull and your words carry weight; a good day to ask for help.",
 16:"The 16th of the month, compound number 16 (the tower): an unexpected change may come; add a backup to your plan and stay humble.",17:"The 17th of the month, compound number 17 (the star of the Magi): peace and love; the strength to rise above difficulties.",18:"The 18th of the month, compound number 18: the material and the spiritual pull against each other; be wary of appearances that mislead.",19:"The 19th of the month, compound number 19 (the Sun): a bright vibration that brings happiness, success and honour.",20:"The 20th of the month, compound number 20 (awakening): a new purpose or calling; start the task you've been putting off.",
 21:"The 21st of the month, compound number 21 (the world): progress and victory at the end of long effort.",22:"The 22nd of the month, compound number 22: tell dreams apart from reality; don't follow others' judgement blindly.",23:"The 23rd of the month, compound number 23 (the lion's star): help and protection come; a good chance of success in your work.",24:"The 24th of the month, compound number 24: the doors to love and support are open; creative work pays off.",25:"The 25th of the month, compound number 25: strength that comes from experience; watch first, then act.",
 26:"The 26th of the month, compound number 26: take care in partnerships; don't let someone else's mistake fall on you.",27:"The 27th of the month, compound number 27 (the sceptre): the word and the authority are yours; your creative work is rewarded.",28:"The 28th of the month, compound number 28: the promise is big but trust needs care; read twice before you sign.",29:"The 29th of the month, compound number 29: there are uncertainties; pay no attention to gossip and jealousy.",30:"The 30th of the month, compound number 30: your power of thought is strong; step back and decide with a clear head.",31:"The 31st of the month, compound number 31: a wish to be on your own; turn the solitude into rest."};
/* a third phrasing by personal day number (added to NUM1) */
const NUM1C={1:"Decide on your own today; trusting yourself is half of the first step.",2:"Wait patiently today; the right person and the right moment will come by themselves.",3:"Laugh, share, write today; your joy is your best invitation.",4:"Make your list today and work through it in order; order puts your mind at ease.",5:"Try a small adventure today: a new route, a new taste.",6:"Make time for your home and your loved ones today; the love you give comes back.",7:"Step away from the crowd today; reading and thinking show you the way.",8:"Be clear about money and work today; don't hesitate to ask for what's yours.",9:"Let go and forgive today; a door that closes makes room for a new one.",11:"Your intuition is very strong today; write down the first idea that comes to you.",22:"Today, turn one small piece of a big plan into something real.",33:"Teach someone or support them today; your kindness heals."};
for(const k in NUM1C)if(NUM1[k])NUM1[k].push(NUM1C[k]);
return {MH,PHT,TARAT,NUM1,KRT,TGT,VARA,TLD,BRIEF,UI,JPD,JDIR,DATEN};
})();
if(typeof module!=="undefined")module.exports=CESIT_EN;
/* Yedi Gök — V0.9.2.1 new texts (English): birthday. DRAFT, not frozen. Same keys as ek10_tr.js. */
var EK10_EN={
 kutla:"Happy birthday",
 kutlaAd:ad=>`Happy birthday, ${ad}`,
 dilek:["May your new year bring you peace and joy.","May the wishes in your heart come true this year.","May the people you love be by your side all year.","Give yourself more time this year; you deserve it.","May your new year be full of health and good surprises.","Today is your day; enjoy it."],
 sahne:d=>`The stage of this year: ${d}.`,
 davet:"The chart of your new year is ready.",
 harita:"The chart of your new year",
 gunun:"Today's reading",
 paylas:"Share the birthday card",
 donusGecti:t=>`The Sun came back to where it was when you were born on ${t}. The chart of your new year is the chart of that moment.`,
 donusGelecek:t=>`The Sun comes back to where it was when you were born on ${t}. The chart of your new year is the chart of that moment.`,
 yer:"Calculated for your place of birth.",
 yukBas:"Rising sign of the year",
 YUK:["This year you come across as braver; you are the one who takes the first step.","This year your calm, steady side stands out; you don't rush.","This year you are curious and chatty; new people and new ideas come along.","This year home and loved ones come first; your feelings show on your face.","This year your light is bright; don't be shy about being seen.","This year is for getting organised; you take care of details and your health.","This year you look for harmony; relationships and beautiful things stand out.","This year you go deeper; you talk less and feel more.","This year your horizon widens; travel and learning call you.","This year you are determined; what you work on will last.","This year you choose what is different; friends and new ideas matter.","This year your intuition is strong; make time to dream and rest."],
 ayBas:"Moon sign",
 AY:["Your feelings are quick and lively; you say what you feel straight away.","Your feelings are calm; you find peace in small pleasures.","Your mind is busy; talking and writing help you relax.","Your feelings are tied to home; you get your strength from home and family.","Your heart is warm; feeling loved does you a lot of good.","Order calms you; finishing small tasks feels good.","You look for balance in your relationships; you don't want to be alone.","Your feelings run deep; your bond with the few you trust grows stronger.","You feel hopeful; new places and new ideas lift your spirits.","You keep your feelings inside; seeing your effort pay off makes you happy.","You want to feel free; your friends do you good.","Your heart is soft; music, art and rest feed you."],
 temaBas:"Three themes of the year",
 tema:[d=>`Stage: ${d}. This is where most of your year happens.`,d=>`Luck: ${d}. Doors open most easily here.`,d=>`Effort: ${d}. It takes patience here, and it ends well.`],
 temaKisa:["Stage","Luck","Effort"],
 saatsiz:"Your birth time isn't saved, so the rising sign and the themes weren't calculated.",
 numBas:"Numerology",
 numYil:(n,t)=>`Your new personal year is ${n}: ${t}`,
 kisiselYil:"Your personal year starts on your birthday and lasts until your next birthday.",
 resimTema:"Themes of your new year",
 yaklas:n=>n===7?"Your birthday is a week away":n===1?"Your birthday is tomorrow":`Your birthday is in ${n} days`,
 yaklasNot:"That morning, the chart of your new year will be here.",
 ayarYaklas:"Tell me on the home screen when my birthday is near",
 ayarYaklasNot:"A small note appears on the home screen 7 days before your birthday. Your phone gets no notification.",
 yakin:ad=>`It's ${ad}'s birthday today`,
 yakinDilek:["May their new year bring them peace and joy.","May the wishes in their heart come true this year.","May the people they love be by their side all year.","May their new year be full of health and good surprises."],
 yakinUyum:"The two of you:",
 yakinMesaj:(ad,dilek)=>`Happy birthday, ${ad}! ${dilek}`,
 paylasKisa:"Share",
 kopyalandi:"Message copied; you can paste it anywhere.",
 yilDegisir:(tarih,a,b)=>`Your personal year changes on your birthday: ${a} before ${tarih}, ${b} from then on.`
};
if(typeof module!=="undefined")module.exports=EK10_EN;
/* Yedi Gök — V0.9.3 new texts (English): consistency of readings. DRAFT, not frozen. Same keys as ek11_tr.js. */
var EK11_EN={
 karsi:(s,t)=>`In the ${s} reading, though: ${t}.`,
 enAz:{gun:t=>`Today the topic that challenges you least is ${t}.`,hafta:t=>`This week the topic that challenges you least is ${t}.`,ay:t=>`This month the topic that challenges you least is ${t}.`,yil:t=>`This year the topic that challenges you least is ${t}.`},
 enAzCok:{gun:t=>`Today the topics that challenge you least are ${t}.`,hafta:t=>`This week the topics that challenge you least are ${t}.`,ay:t=>`This month the topics that challenge you least are ${t}.`,yil:t=>`This year the topics that challenge you least are ${t}.`},
 ustCok:{gun:t=>`Today ${t} stand out equally.`,hafta:t=>`This week ${t} stand out equally.`,ay:t=>`This month ${t} stand out equally.`,yil:t=>`This year ${t} stand out equally.`},
 altCok:t=>`${t} need a little care.`,
 /* V0.9.3.1 (taslak): sade günlük yorum, açılış, ana sayfa */
 neden:"Why?",ayrinti:"The six readings in detail",dilEt:"Language",ornekDene:"Try an example first",
 gokNot:{b:"Sky note of the day",t:n=>`The Moon is at the ${n} station right now`,p:a=>`The name means: ${a}.`},
 yedek:{h:"Your profile is only on this phone",p:"So it isn't lost if you change phones or clear your browser, would you like to save a copy to a file? The file will include your birth details.",e:"Back up",k:"Not now"},
 /* V0.9.3.5 (taslak): günün gök olayı */
 gunOlay:{b:"Sky event of the day",tutulma:"Eclipses are seen as turning points: one matter closes, another opens. Their effect lasts longer than a day, so there is no need to rush decisions.",dolunay:"Feelings run higher at the full moon, and something you started comes closer to its result.",yeniay:"The new moon is seen as a time for beginnings. A small intention is enough."},
 ve:" and ",
 hepsiNot:"This combined reading is made of six readings: Moon sign, Western, Vedic, Chinese, Japanese and numerology. The rising sign is not part of it.",
 dom:{persps_hepsi2:"See six readings together, compare the days"},
 tqYardim:"Write a question if you like. If you leave it empty, your cards are still read.",
 yasak:["brightest","shines","bright day","luck is on your side","lucky","your day"],
 /* V0.9.3.6: small home card after a long break (10+ days); no day count, no reproach */
 donus:{b:"While you were away",h:a=>a?`Welcome back, ${a}`:"Welcome back",son:"Let's pick up from today."},
 guvence:["nothing to worry about","no big problem","nothing serious"]
};
if(typeof module!=="undefined")module.exports=EK11_EN;
/* Yedi Gök V0.8 — English texts of the V0.7.6 additions. Same keys as ek2_tr.js.
   1) Tomorrow's "In short": when tomorrow is selected, "In short" starts with "Tomorrow …".
   2) Midnight note: between 00:00 and 05:00 a short note next to the date and "Show yesterday".
   3) A small, positive suggestion for ordinary days (score 3/5; nine per topic, never the same one two days running). */
var EK2_EN={
 /* first sentence of "In short": tomorrow forms of the "Today …" sentences in CESIT_EN.BRIEF.mood (same order) */
 yarinMood:[
  ["Tomorrow may be a bit heavy; go carefully and slowly.","Tomorrow, go slowly and look after yourself.","Tomorrow, do less and give yourself some room.","Tomorrow is a day for patience; hasty decisions can wait.","Tomorrow, take care; small steps are enough.","Tomorrow your energy may be low; don't push yourself."],
  ["Tomorrow is a calm, balanced day.","Tomorrow is an ordinary day with no surprises.","Tomorrow everything will be in its place; trust your own rhythm.","Tomorrow is a simple day with few ups and downs.","Tomorrow will run its usual course; routines go well.","Tomorrow is neither hard nor easy; keeping your balance is enough."],
  ["Tomorrow things will flow easily.","Tomorrow the wind will be at your back; make good use of it.","Tomorrow the doors are open; start something you've been putting off.","Tomorrow your energy will be high; put it into something.","Tomorrow luck is on your side; don't miss your chances.","Tomorrow is a bright day; trust yourself."]],
 /* tomorrow forms of the base sentences in LANG_EN.BRIEF.mood.gun */
 yarinMoodBase:["Tomorrow may be a little tiring; go slowly and carefully.","Tomorrow is a balanced, calm day.","Tomorrow the flow is on your side."],
 /* in other sentences "today" becomes "tomorrow" (whole words only; "today's" → "tomorrow's", "tonight" → "tomorrow night") */
 yarin:s=>String(s).replace(/\bToday\b/g,"Tomorrow").replace(/\btoday\b/g,"tomorrow").replace(/\bTonight\b/g,"Tomorrow night").replace(/\btonight\b/g,"tomorrow night").replace(/\bThis evening\b/g,"Tomorrow evening").replace(/\bthis evening\b/g,"tomorrow evening").replace(/^Before the day is out, /,"Tomorrow, before the day is out, "),
 gece:{not:d=>`It's past midnight; this reading is for ${d}.`,dun:"Show yesterday"},
 olagan:{
  baslik:"A small suggestion:",
  genel:["Put on a song you love; calm days make room for small joys.","Send a friend a short message; that's how a simple day turns lovely.","Finish a small job you've been putting off; you'll feel lighter by evening.","Give yourself ten minutes and brew a pot of tea.","Open the window and breathe some fresh air; simple days do you good too.","Say thank you for something that's going well; it's easier to notice on a calm day.","Go for a short walk in the evening; your steps gather your thoughts too.","Tidy a drawer; when things outside are in order, things inside feel lighter too.","You don't need a big day to try something new; start somewhere small."],
  ask:["Say something kind to someone you love, for no reason at all.","Plan a simple evening together: a meal, a walk.","Calm days are good for talking; ask how their day went, and listen.","Look at an old photo together; shared memories warm the bond.","Look after yourself too; a heart that loves itself carries love easily.","A little surprise doesn't have to be big; a note or a flower is enough.","If you're on your own, meet a friend you love; warmth can come from anywhere.","Put your phone aside for a while and give the person beside you your full attention.","Send someone you love a song; sometimes music speaks where words can't."],
  is:["Finish the smallest task on your list; the momentum spreads to the rest.","Offer a colleague a hand; calm days are good for building relationships.","Give the week's plan five minutes; the days after will feel lighter.","Take a little time to learn about something you're curious about.","Clear out your inbox a little; your mind will feel clearer too.","Make a note of something that's going well; don't let small wins be forgotten.","Put one of your ideas into writing; that's the first step to letting it grow.","Walk for a few minutes at lunchtime; you'll think more clearly when you're back.","Write two lines to someone you forgot to thank."],
  para:["Put a small amount aside; that's how saving begins.","Take a look at your subscriptions; cancel the ones you don't use.","Write this week's spending down on paper; just seeing it brings relief.","Go shopping with a list; your wallet and you will both feel at ease.","Make use of something you no longer use; sell it, or give it to someone who needs it.","Gather your bills in one place; order brings peace of mind.","Treat yourself to something small but meaningful; a modest joy does you good.","Read a short article on a money topic you've been curious about.","Start a small money box for a goal, and give it a name of your own."],
  sag:["Drink one extra glass of water; your body will thank you.","Go for a ten-minute walk and let your breathing open up.","Switch off the screen a little early tonight; sleep comes deeper.","Loosen your shoulders a few times and take a deep breath.","Add a handful of greens or some fruit to your meal.","Move a little to a song you love.","If the sun is out, turn your face to it for a few minutes.","Take a short break and look into the distance; your eyes want to rest too.","Do a few stretches before bed and let your body soften."]}
};
if(typeof module!=="undefined")module.exports=EK2_EN;
/* Yedi Gök — V0.8.5/V0.8.6 extra texts (English). Same keys as ek3_tr.js. */
var EK3_EN={
 dilNet:"This language needs the internet once, the first time you open it. Try again when you're connected; after that it works offline too.",
 dilIner:"Downloading…",
 arsiv:(n,m)=>`${n} older readings have been summarised: your daily cards stay in the calendar${m?`, and ${m===1?"your note is":`your ${m} notes are`} kept`:""}.`
};
if(typeof module!=="undefined")module.exports=EK3_EN;
/* Yedi Gök — V0.8.7 extra texts (English): Star Card and Night light. Same keys as ek4_tr.js. */
var EK4_EN=(function(){
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const ord=n=>{const x=["th","st","nd","rd"],v=n%100;return n+(x[(v-20)%10]||x[v]||x[0])};
return {
 gece:"Night light",
 yk:{
  baslik:"Your Star Card",
  giris:"A card made from your chart. The six values always add up to 36 for everyone; only the spread differs. Tap the card to turn it over: the back explains each value.",
  cevir:"Turn the card",
  paylas:"Share the card",
  once:"Save your profile first to see your card.",
  albumBas:"Friends' cards",
  albumAcik:"When a friend sends you their profile link, their card is kept here. Tap a card to put the two cards side by side.",
  albumBos:"No friends' cards yet. When a friend sends their link with \"Send the profile link\" in the Share section, their card appears here.",
  uyumBas:"Two cards side by side",
  kapat:"Close",
  kartRol:"card",
  kartEtiket:ad=>`Star card: ${ad}`,
  adsiz:"Your Star Card",
  deg:{guc:"Strength",caz:"Charm",zek:"Communication",sez:"Intuition",san:"Luck",day:"Endurance"},
  pl:{"Güneş":"the Sun","Ay":"the Moon","Merkür":"Mercury","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptune","Plüton":"Pluto"},
  plIle:q=>({"Venüs":"Venus","Jüpiter":"Jupiter","Mars":"Mars","Satürn":"Saturn"})[q]||q,
  aci:{kavusum:"conjunct",altmislik:"sextile",kare:"square",ucgen:"trine",karsit:"opposite"},
  aciAd:{kavusum:"conjunct",altmislik:"sextile",kare:"square",ucgen:"trine",karsit:"opposite"},
  loc:s=>((typeof LANG!=="undefined"&&LANG&&LANG.LOC)||LANG_EN.LOC)[s],
  sign:s=>((typeof LANG!=="undefined"&&LANG&&LANG.SIGNS)||LANG_EN.SIGNS)[s],
  tur:["Fire card","Earth card","Air card","Water card"],
  el:["fire","earth","air","water"],
  uc:["Sun","Moon","Rising"],
  nadir:"Rare",
  nadirImza:"Rare signature:",
  imzaBas:"Signature:",
  altSol:"Yedi Gök · Star Card",
  toplam:n=>`total ${n}`,
  nedenBas:"Why these values",
  yukBas:"Rising signature:",
  saatYok:"The birth time isn't known, so the card has no rising sign and no houses; the values come from the planets' signs and the aspects between them.",
  neden:{
   dom:({P,L})=>`${cap(P)} ${L}, its own sign`,
   exa:({P,L})=>`${cap(P)} ${L}, its exaltation`,
   det:({P,L})=>`${cap(P)} ${L}, its detriment: it works in roundabout ways, through compromise`,
   fal:({P,L})=>`${cap(P)} ${L}, its fall: it needs time to show itself`,
   kose:({P,h})=>`${cap(P)} in the ${ord(h)} house, an angle of the chart`,
   ard:({P,h})=>`${cap(P)} in the ${ord(h)} house, on steady ground`,
   dus:({P,h})=>`${cap(P)} in the ${ord(h)} house, working in the background`,
   sev:({P,h})=>`${cap(P)} in the ${ord(h)} house, the house of its joy`,
   aciI:({P,Q,ac})=>`${cap(P)} ${ac} ${Q}: well supported`,
   aciZ:({P,Q,ac})=>`${cap(P)} ${ac} ${Q}: grows stronger through effort`,
   cazimi:({P})=>`${cap(P)} in the heart of the Sun (cazimi)`,
   yanik:({P})=>`${cap(P)} very close to the Sun (combust): it lends its light to the Sun`,
   dolu:()=>`The Moon is near full: intuition is open and visible`,
   yeni:()=>`The Moon is near new: intuition works quietly, inside`,
   retro:({P})=>`${cap(P)} is retrograde: it works inwardly`,
   gorece:({P,L,yon})=>yon>0?`${cap(P)} ${L}; more at ease than the other planets`:`${cap(P)} ${L}; calm, other planets take the lead in this chart`,
   denge:({P,L})=>`${cap(P)} ${L}, in balance`
  },
  imza:{
   yigin5:({S,n})=>`${n} planets together in ${S}`,
   yigin:({S,n})=>`${n} planets gathered in ${S}`,
   cazimi:({P})=>`${cap(P)} in the heart of the Sun (cazimi)`,
   tamDolunay:()=>"Born at an exact full moon",
   tamYeniay:()=>"Born at an exact new moon",
   dolunay:()=>"Born close to a full moon",
   yeniay:()=>"Born close to a new moon",
   elementTek:({E,n})=>`${n} of the seven planets in ${E} signs`,
   buyukUcgen:({E})=>`Grand trine (in ${E} signs)`,
   kendi:({P,S})=>`${cap(P)} in its own sign (${S})`,
   yucelim:({P,S})=>`${cap(P)} exalted (${S})`,
   karsilikli:({A,B})=>`${cap(A)} and ${B} in each other's signs (mutual reception)`,
   yukselende:({P})=>`${cap(P)} on the Ascendant`,
   tepede:({P})=>`${cap(P)} at the top of the sky (MC)`,
   element:({E,n})=>`Strongest element: ${E} (${n} planets)`
  },
  yukImza:[
   "Your energy walks in ahead of you; you're often the first one to get started.",
   "You come across as calm and reassuring; people slow down around you.",
   "Your curiosity shows on your face; starting a conversation comes easily.",
   "You leave a gentle, caring first impression; people open up to you.",
   "You get noticed when you walk into a room; your warmth fills the space.",
   "You come across as careful and attentive; you're the first to spot the detail.",
   "You have a graceful, peace-making air; you become the bridge between people.",
   "Your gaze is deep and calm; you say little and understand a lot.",
   "You come across as open and cheerful; you're the one who suggests a new road.",
   "You look serious and dependable; responsibility tends to find its way to you.",
   "You have an unusual, free-spirited air; you're the one who voices the unexpected idea.",
   "You give a soft, dreamy first impression; you sense other people's feelings at once."
  ],
  uyum:{
   el:{ayni:"Your Suns share an element: you see the world through similar eyes.",tamam:"Your Suns are in elements that feed each other: one easily sets the other in motion.",farkli:"Your Suns are in different elements: you bring each other a fresh view."},
   ay:{ayni:"Your Moons share an element: your emotional needs are alike.",tamam:"Your Moons are in compatible elements: you put each other at ease.",farkli:"Your Moons are in different elements: putting feelings into words makes things easier."},
   enler:(a,da,va,b,db,vb)=>`${a}: strongest value ${da} (${va}). ${b}: strongest value ${db} (${vb}).`,
   ortak:d=>`You both have high ${d}: here you speak the same language.`,
   tamam:"Your strongest values differ: you complete each other.",
   vm:(a,b,ac,zor)=>`Venus (${a}) ${ac} Mars (${b}): ${zor?"a strong pull, with some friction":"an easy, natural attraction"}.`
  },
  paylasBas:"STAR CARD",
  albumeEkle:"Add to friends' cards only",
  albumeEklendi:ad=>`${ad} was added to your friends' cards; your own profile stays open.`
 }
};
})();
if(typeof module!=="undefined")module.exports=EK4_EN;
/* Yedi Gök — V0.8.9 visual pass texts (English). Frozen with V0.9.0. Same keys as ek5_tr.js. */
var EK5_EN={
 daha:"More",
 ayarlar:"Settings",
 ayarlarP:"Language, interests, text size and look",
 ayarlaraGit:"Settings",
 bugun:"Today",
 puanEt:(n,k)=>`Today's score ${n} out of 5: ${k}`,
 bugunTum:"All of today",
 kartlarEt:"A quick look at today",
 gunKart:"Card of the day",
 gunKartP:"Draw a card; it stays the same all day",
 ay:"Moon",
 ayP:(loc,faz)=>`${faz} ${loc}`,
 olay:"Coming up in the sky",
 masal:"Tonight's story",
 hosP:"Enter your birth details once, and every morning your own reading will be waiting.",
 kar:{
  adim:(i,n)=>`Step ${i} of ${n}`,
  ilerleme:"Progress",
  dilSoru:"Which language shall we use?",
  deger:[["Free","No paid readers, no credits, no subscription."],["No sign-up","No membership, no email."],["Works offline","After the first launch it works without internet too."],["Five systems in one","Western, Vedic, Chinese and Japanese astrology and numerology, plus tarot."]],
  gizli:"Everything is calculated on this phone; your details go nowhere.",
  dogumSoru:"When and where were you born?",
  dogumP:"Your chart is drawn from these details. Only your name and birth date are required.",
  saatYok:"Don't know your birth time? Tick the box; everything except the rising sign and houses still works.",
  ilgiSoru:"What interests you most?",
  ilgiP:"Your first reading and home screen open with this. You can change it later in Settings.",
  ileri:"Next",
  geri:"Back",
  ornek:"Try an example first",
  gec:"Skip for now",
  dilIndiriliyor:"Downloading the language pack…",
  dilHata:"The language pack didn't download. Check your internet connection and try again.",
  yeniden:"Try again"
 },
 durum:{
  hataB:"This section couldn't open",
  hataP:"Your details are safe; nothing was deleted. Reloading the page usually fixes it.",
  yenile:"Reload the page"
 },
 tema:{
  baslik:"Try a theme",
  aciklama:"Three draft looks. Tap one and every screen switches to it at once. The choice is kept only on this phone.",
  A:["Purple night","Today's purple, refined"],
  B:["Navy and gold","The colours of the opening screen"],
  C:["Dawn","The sea blue before daybreak"]
 }
};
if(typeof module!=="undefined")module.exports=EK5_EN;
/* Yedi Gök — V0.9.0 new texts (English). Frozen with V0.9.1. Same keys as ek6_tr.js. */
var EK6_EN={
 konuT:"Your reading for today",
 yasal:{bag:"Privacy and terms",ac:"Privacy, terms of use and contact (opens in a new tab)"},
 tasi:{
  baslik:"Yedi Gök has a new address",
  metin:a=>`Yedi Gök now lives at ${a}. Your profiles, readings and notes are stored on this phone and don't move to the new address by themselves. You can move them with one tap; nothing goes to a server.`,
  dugme:"Move my data",
  buyuk:"Your data was too large for a link, so it was saved as a moving file. At the new address, go to Profile → Profile backup → Import and choose this file.",
  git:a=>`Open ${a}`,
  hataB:"Couldn't open the move",
  hata:"The data couldn't be read. Tap \"Move my data\" again at the old address.",
  gelenB:"Your data has arrived",
  gelenP:(p,f)=>`${p} ${p===1?"profile":"profiles"}${f?`, ${f} ${f===1?"reading":"readings"}`:""} came from the old address. Add them to this phone?`,
  al:"Import",
  vazgec:"Cancel",
  tamam:"OK",
  bitti:"Your data is in. Yedi Gök is reopening."
 }
};
/* Yedi Gök — V0.9.1 new texts (English). Frozen with V0.9.1.1. Same keys as ek7_tr.js. */
var EK7_EN={
 renk:{baslik:"Colour theme",not:"Your choice is kept only on this phone.",varsayilan:"default"}
};
if(typeof module!=="undefined")module.exports=EK7_EN;
/* Yedi Gök — V0.9.1.2 new texts (English). Frozen in V0.9.1.3 (approved); the night greeting (22–05) is the evening one. Same keys as ek8_tr.js. */
var EK8_EN={
 selam:{sabah:"Good morning",ogle:"Good afternoon",aksam:"Good evening",gece:"Good evening"},
 selamAd:(s,ad)=>`${s}, ${ad}`,
 masal:{etiket:"Bedtime story on the home screen",not:"When on, tonight's story and the invitation on special nights appear on the home screen. The stories are always in the Library."}
};
if(typeof module!=="undefined")module.exports=EK8_EN;
/* Yedi Gök — V0.9.1.3 new texts (English). Not frozen yet: frozen after review. Same keys as ek9_tr.js. */
var EK9_EN={
 benim:"This is me",
 kaydedildi:ad=>`Saved ${ad}.`
};
if(typeof module!=="undefined")module.exports=EK9_EN;
/* Yedi Gök V0.8 — English texts of the V0.7.5 "30-day release" additions (in the V0.7.4 tone: speaking to "you", short, warm, no false promises).
   Daily reading "what changed today", background influences, topic tips, first-launch question, settings, tarot journal, sky events.
   Same keys as ek_tr.js. Planet names that arrive as Turkish keys are rendered through PN. */
var EK_EN=(function(){
const TOPN={ask:"Love",is:"Work",para:"Money",sag:"Energy",genel:"The day"};
const PN={"Güneş":"the Sun","Ay":"the Moon","Merkür":"Mercury","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptune","Plüton":"Pluto"};
const pn=p=>PN[p]||p,cap=s=>{s=String(s);return s.charAt(0).toUpperCase()+s.slice(1)};
const ord=n=>{if(!isFinite(+n)||String(n).trim()==="")return String(n);n=+n;const t=n%100;return n+(t>=11&&t<=13?"th":n%10===1?"st":n%10===2?"nd":n%10===3?"rd":"th")};
return {
 /* A1 · daily reading: first, what changed today */
 degisti:"What changed today?",
 fark:(t,a,b)=>t==="genel"?(a===b?`Same as yesterday: ${b}/5.`:`Yesterday ${a}/5, today ${b}/5.`):(a===b?`${TOPN[t]}: same as yesterday, ${b}/5.`:`${TOPN[t]}: yesterday ${a}/5, today ${b}/5.`),
 ayGecti:(h,dom)=>`Today the Moon moved into your ${ord(h)} house: ${dom}.`,
 ayKaldi:(h,dom)=>`The Moon is still in your ${ord(h)} house.`,
 acilar:"Today's aspect",
 /* V0.7.5 (fix): if the chosen day is not today, the comparison follows it: for tomorrow "What changes tomorrow?", "today X, tomorrow Y" (rel: chosen day − today) */
 degistiR:r=>r===0?"What changed today?":r===1?"What changes tomorrow?":r===-1?"What changed yesterday?":r>1?"What changes that day?":"What changed that day?",
 farkR:(t,a,b,r)=>{const x=r===0?"yesterday":r===1?"today":"the day before",y=r===0?"today":r===1?"tomorrow":r===-1?"yesterday":"that day",z=r===0?"yesterday":r===1?"today":"the day before";
  return t==="genel"?(a===b?`Same as ${z}: ${b}/5.`:`${cap(x)} ${a}/5, ${y} ${b}/5.`):(a===b?`${TOPN[t]}: same as ${z}, ${b}/5.`:`${TOPN[t]}: ${x} ${a}/5, ${y} ${b}/5.`)},
 ayGectiR:(h,dom,r)=>r===0?`Today the Moon moved into your ${ord(h)} house: ${dom}.`:r===1?`Tomorrow the Moon moves into your ${ord(h)} house: ${dom}.`:r===-1?`Yesterday the Moon moved into your ${ord(h)} house: ${dom}.`:r>1?`That day the Moon moves into your ${ord(h)} house: ${dom}.`:`That day the Moon moved into your ${ord(h)} house: ${dom}.`,
 acilarR:r=>r===0?"Today's aspect":r===1?"Tomorrow's aspect":r===-1?"Yesterday's aspect":"That day's aspect",
 ayniSeviyeR:r=>r===0?"Same level as yesterday.":r===1?"Same level as today.":"Same level as the day before.",
 /* turns lang_en TX.bgChg ("… moved into the 5th house …") into the future form for days ahead */
 gelecek:s=>String(s).replace(" moved into the "," moves into the "),
 gunun:"The day's influence",
 /* A1 · long-lasting influences: shown in full once a week, folded on other days */
 arka:n=>`Background (${n})`,
 arkaTam:"Long-lasting influences",
 arkaNot:"These influences last for weeks. Once a week they are explained in full here; on other days they stay folded under \"Background\".",
 ayArka:"Influences lasting all month",
 ayArkaNot:"These lines stay the same all month. Once a month they are explained in full here; on other days they stay folded under \"Background\".",
 konumlar:"Where the planets are",
 ayniSeviye:"Same level as yesterday.",
 surer:"The same mood carries on",
 sakin:["Nothing new stands out for this topic today; things run their usual course.","No new movement shows in this area today; yesterday's rhythm carries on.","Nothing fresh in the sky touches this topic; trust your own rhythm.","The sky is quiet on this today; go your own way.","There's no push and no pull in this area today.","No new influence; the rhythm left from yesterday is enough.","No special sign falls on this topic today; an ordinary day.","Today the sky leaves you to yourself on this."],
 kisa:["tough","a bit tough","ordinary","good","very good"],
 /* V0.7.5 (fix): when the score isn't 3 we don't say "the sky is quiet"; if nothing changed since yesterday, the lasting reason is given */
 surenP:[(t,b)=>`${cap(t)} has some lasting support: ${b}.`,(t,b)=>`Nothing new today, but a lasting influence is good for ${String(t).toLowerCase()}: ${b}.`,(t,b)=>`An influence that has lasted a few days supports this area: ${b}.`],
 surenN:[b=>`A lasting influence is pressing a little: ${b}.`,b=>`No new difficulty today, but a lasting influence can be felt: ${b}.`,b=>`An influence that has lasted a few days is slowing this area a little: ${b}.`],
 surenBas:"Lasting influence",
 /* in the Moon sign and rising sign views aspects don't count towards the score; don't show an aspect above and say "no new influence" below */
 aciPuansizS:"The score here is ordinary: you may feel the aspect above, but in this view it doesn't change the score.",
 aciPuansizW:"In this view the score comes from which houses the Moon and the planets are in; aspects don't count. Right now no house placement is pushing or pulling this area.",
 surGun:n=>n<=0?"Today is the last day of this influence.":n>=14?"This influence lasts more than two weeks.":n===1?"This influence lasts one more day.":`This influence lasts ${n} more days.`,
 /* A1 · topic tips (so the same sentence doesn't come every day; the first is the V0.7.4 sentence) */
 tip:{
  ask:["If there's something you want to say, wait for a calm moment; there's no rush.","Today a small kindness says more than big words.","Make time to listen; closeness often begins there.","Be kind to yourself too; love starts with you.","If you want to write a message, write it as it comes and leave the rest to time.","Tell someone you love, in one sentence, why they matter to you.","Stop comparing; your relationship moves at its own pace.","Remembering a moment together freshens your closeness.","If there's a hurt, think about your own part first, then talk.","Putting the phone down for a while and giving someone your full attention feels good."],
  is:["Finishing one task today feels better than starting five.","Don't hesitate to ask for help; the right question to the right person shortens the road.","Break your day into small pieces; give yourself a breath as each one is done.","Let your effort be seen: share what you've done in a short note.","If there's a hard conversation ahead, first get clear with yourself about what you want.","Give the first hour of the day to the hardest task; the rest gets lighter.","Don't move on to something new before you've closed what's finished.","Jot down two sentences before a meeting.","Answer emails in batches at set times.","When you're stuck, a short break beats hours of forcing it."],
  para:["Waiting a night before you buy can be a good habit.","Even a small saving puts your mind at ease; the habit matters more than the amount.","Sorting out a bill or a payment you're owed may be the best thing you do today.","If you're going to talk prices, write your number down beforehand; staying calm gets easier.","If there's a big money decision, talk it over once more with someone you trust.","Five minutes looking over this week's spending is enough.","Check for a subscription or automatic payment you've forgotten about.","Think once more about the difference between a need and a want.","Set a small goal, and celebrate when you reach it.","If there's something you lent or are owed, give a gentle reminder."],
  sag:["Even a glass of water and a short walk make a difference.","Listen to your body; if you're tired, taking a break is part of the work too.","Step away from the screen a few times, loosen your shoulders and breathe deeply.","Protect your sleep; tomorrow's energy is gathered tonight.","If something has been wearing you down for a long time, don't put off talking to your doctor.","Loosen your shoulders and neck a few times during the day.","Don't skip meals; eating regularly keeps your energy steady.","Try to spend a few minutes in daylight today.","Put the screen down a little earlier before bed.","Taking the stairs or walking one stop is a small but good step."]},
 /* A1 · lines that stay the same all month, and tip variants in the Eastern views */
 ayBoyu:"This month's mood",
 /* D · first-launch question and settings */
 ilgi:{soru:"What interests you most?",aciklama:"I'll arrange your home page and your first reading around it. You can change it any time later in Settings, under Profile.",gec:"Skip for now",
  secenek:[["ask","Love","Your daily reading opens on love, with Ask the cards and the card of the day up front."],["is","Work and money","Your daily reading opens on work, with your readings and My Sky Report up front."],["tarot","Tarot","The card of the day and Ask the cards at the top."],["gok","I'm curious about the sky","Sky events and the Wheel of the Day up front; readings open with the Western view."],["dogu","Eastern traditions","Readings open with the Chinese view, with the Wheel of the Day up front."]]},
 ayar:{yazi:"Text size",kucult:"Make text smaller",buyut:"Make text larger",cark:"Shown in the Wheel of the Day",carkB:[["renk","Colour of the day"],["melek","Angel numbers"],["aytakvim","Moon calendar"],["menzil","Lunar mansion"]],
  ana:"Boxes on the home page",anaB:[["gun","Wheel of the Day"],["rapor","My Sky Report"],["tut","Sky events and eclipses"],["kut","Library"],["zaman","New reading"],["daily","Card of the day"],["tsoru","Ask the cards"],["paylas","Share"]],
  not:"Hiding deletes nothing; tick a box again and that section comes back just as it was. These settings are kept only on this phone."},
 /* C · Sky events */
 gok:{
  baslik:"Sky events",
  giris:"What's coming up in the sky over the next few months: retrograde planets, full moons and new moons, the turning of the seasons, and eclipses. Next to each, the house it falls in in your chart.",
  geri:p=>`${cap(pn(p))} retrograde`,
  geriAra:(a,b)=>`${a} → ${b}`,
  geriNow:b=>`retrograde now; turns direct on ${b}`,
  geriNe:{"Merkür":"Check messages, journeys and contracts twice; a good time to return to an old matter.","Venüs":"A time to weigh the past in love and money; it helps to hold off a little on big purchases and on jumping into a new relationship.","Mars":"Energy turns inward; instead of starting a new fight or venture, finish what's half done."},
  dolunay:"Full Moon",yeniay:"New Moon",
  mevsim:{ilkbahar:"Spring equinox",yaz:"Summer solstice",sonbahar:"Autumn equinox",kis:"Winter solstice"},
  burcta:s=>`Moon ${s}`,
  evde:(h,t)=>`In your chart, your ${ord(h)} house: ${t}.`,
  evYok:"To see which house these events fall in in your birth chart, first enter your birth details.",
  not:"Dates and times follow your phone's local time and were calculated with Astronomy Engine. A retrograde begins and ends on the days the planet seems to stand still in the sky; it may shift by a day.",
  teaser:(n,d)=>d<=0?`today: ${n}`:d===1?`tomorrow: ${n}`:`${n}, in ${d} days`,
  teaserNow:(n,d)=>d<=0?`${n}, turns direct today`:`${n}; turns direct in ${d} days`,
  ilk:{dolunay:"At the full moon the Sun and the Moon stand at opposite ends of the sky, and the Moon turns its whole face towards you. People of old saw this night as the moment something ripens and comes into view. Take a look tonight at something you began a month ago, a task or a feeling: where has it got to?",
   yeniay:"At the new moon the Moon comes to the same place as the Sun and disappears from the sky. It's a quiet, dark night of beginnings. People of old left new tasks, wishes and intentions to this night. A good night to write a small intention on a piece of paper.",
   geri:"A planet doesn't really \"go backwards\"; as the Earth overtakes it on the way, it seems to slide back across the sky for a while. Astrology sees these periods as a time to look back on that planet's themes rather than to rush ahead."}},
 /* A4 · Wheel of the Day: explanations that don't change sit under this after the first week */
 nasil:"How to read it",
 /* A3 · tarot */
 tarot:{
  /* E · tarot journal: notes, end-of-month summary, calendar of daily cards */
  gunluk:{not:"Your note",notYer:"What did this reading make you think, and what happened next? Leave yourself a short note.",notKaydet:"Save note",notOk:"Your note is saved. It's included in your profile backup too.",notSil:"Delete note",notIz:"✎",
   ozetAy:a=>`Your ${a} summary`,ozet30:"Summary of your last 30 readings",
   sayi:n=>n===1?"You did 1 reading in this period.":`You did ${n} readings in this period.`,enCok:l=>`Your most frequent cards: ${l}.`,kez:n=>n===1?"once":n===2?"twice":`${n} times`,
   oran:(m,r)=>`${m}% of your cards came from the Major Arcana, and ${r}% came up reversed.`,konu:k=>`You asked most about ${k}.`,
   KONU:{genel:"general matters",ask:"love",is:"work",para:"money"},
   sicak:{buyuk:"The Major Arcana turning up this often suggests you're going through a time when important themes are speaking in your life.",
    ters:"Reversed cards coming up often may describe a time of turning inward and noticing a few blocked places; noticing is progress too.",
    denge:"Your cards are a balanced mix; life seems to be flowing at its own pace.",
    kapanis:"Thank you for this time you've set aside for yourself. The cards are only a mirror; you're the one walking the path."},
   takvim:"Calendar of daily cards",takvimBos:"No card of the day has been drawn yet this month.",onceki:"← Previous month",sonraki:"Next month →",
   qrNot:"This QR code includes your tarot notes too; use it only to move them to your own device.",qrNotlu:n=>n===1?"1 tarot note was moved across too.":`${n} tarot notes were moved across too.`},
  /* when the card of the day comes up reversed (the first is the V0.7.4 sentence) */
  rev:["The card came up reversed: its energy is there but blocked or turned inward. Today, noticing is enough; there's no need to force anything.",
   "The card came up reversed, and that isn't bad news. This energy is working more on the inside today, so don't rush things outside.",
   "A reversed card is like a gentle brake: something needs a little more time to ripen. Be patient with yourself.",
   "A reversed card says there's a knot in this matter. Rather than tugging at it, it's enough to see where it is.",
   "A reversed card may slow you down a little today. Slowing down isn't losing; it's a chance to see what you're caught on."],
  /* themes of the card of the day (the V0.7.4 sentence is in tarot_*.js DAYT; these are extra options) */
  dayt:{kupa:["Your heart speaks a little louder today: a talk or a warm word could change the day.",
     "Feelings come forward today. A little time set aside for someone carries more than you'd think.",
     "Today is a day for relationships: sending a message or saying thank you softens the air."],
   asa:["There's an urge to move inside you today: a good day to take the first step on something you've put off.",
     "Your energy wants to flow outward today. Instead of marking time, start something, however small.",
     "Courage and desire lead today: turning an idea into a first try may come easier."],
   kilic:["Your mind is sharp today: writing down a question that keeps going round your head helps you solve it.",
     "Decisions and words matter today. Speaking openly is less tiring than waiting in silence.",
     "Thoughts move fast today. To be clear about something, first listen to your own view."],
   tilsim:["Your feet are on the ground today: a good day for a payment, a bit of order, or something that does your body good.",
     "Practical matters come forward today. A small, finished task brings more relief than a big plan.",
     "Today is about your effort and your resources: putting what you have in order gives you confidence."],
   major:["This card is from the Major Arcana: a small moment today could be an important stop on a long road.",
     "Major Arcana cards speak of important turning points. Don't take lightly something you notice today.",
     "Today's card came from the Major Arcana; there may be a deeper lesson beneath the day."],
   court:["This is a court card: today one person's attitude, perhaps your own, may shape how the day goes.",
     "Court cards speak about people. Today, who you talk to and how you talk matters.",
     "This card stands for a person: today support or a message may come from someone, or that person may be you."]},
  /* V0.7.5: advice for a reversed card (chosen by card number and date; replaces the V0.7.4 "blocked energy" sentence for the Major Arcana) */
  revAdv:{maj:["When this card comes up reversed, it asks you not to rush. Step back a little today and gently look at what's slowing you down.",
     "This reversed card may be a sign to rest. Rather than forcing things, give yourself some room; the answer will appear on its own.",
     "Something may not have settled into place yet, and that's perfectly natural. Take a small step today and leave the rest to time.",
     "The reversed card points to a time to turn inward. Set aside a quiet moment and ask yourself how you feel.",
     "You don't have to solve everything today. Just noticing where you're stuck is half the way.",
     "This energy is working more on the inside than the outside today. Be patient with yourself and set your own rhythm."],
   kupa:["Don't push your feelings down; be honest with yourself and with the other person.",
     "If there's a hurt place in you, look at it with kindness. Being good to yourself is the right step today.",
     "Telling someone how you feel can lighten your heart. You don't have to carry everything alone."],
   asa:["Gather your energy; bring scattered enthusiasms down to one goal.",
     "Don't try to keep up with everything at once today. Choose one thing and give it your heart.",
     "If your enthusiasm has faded a little, resting is progress too. The spark will come back."],
   kilic:["Turn down the noise in your mind; think once more before you reach a firm judgement.",
     "Write the questions in your head on a piece of paper. Once written, most of them look smaller.",
     "Choose a gentle question over a harsh word today. Understanding brings more relief than being right."],
   tilsim:["Review your practical steps and your routines; don't build bigger before the foundation is firm.",
     "Setting up a little order does you good today. Looking at what you have gives you confidence.",
     "Don't neglect your body and your effort. Slow but steady progress is the key to this time."]},
  /* reversed card by topic (for each suit) */
  revKw:k=>`What needs care here: ${k}.`,
  /* replaces advice that mentions work or money in a love reading */
  askAdv:{maj:"Listen to your heart; instead of a hasty decision, ask yourself an honest question.",kupa:"Say what you feel in a calm voice, and leave room for the other person to share theirs too.",asa:"Show your interest, but don't push; warmth grows at its own pace.",kilic:"Speak openly without being hurtful; clear up a misunderstanding before it grows.",tilsim:"Small, steady attentions give this relationship trust; there's no need for grand gestures."},
  askKw:"the heart side of this card",
  /* health questions */
  saglik:"The cards can't say yes or no to a question about your health; your doctor is the one who can answer that best. If something is on your mind, don't put off talking to them.",
  saglikBas:"Questions about health",
  saglikIyi:(c,k)=>`Still, the card has something lovely to tell you: ${c} brings ${k}. Use this energy to take good care of yourself.`}
};
})();
if(typeof module!=="undefined")module.exports=EK_EN;
/* Yedi Gök (Seven Heavens) — Wheel of the Day texts, English (V0.8). Same keys as gun_tr.js; rewritten from the warm V0.7.4 Turkish tone.
   Extra keys for gun.js: LC (locale), PN (planet names by Turkish key), DN/and (digit words, for when gun.js stops using its own Turkish list). */
var GUN_EN=(function(){
const V="︎";
const PN={"Güneş":"Sun","Ay":"Moon","Merkür":"Mercury","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn"};
const SGK=["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"];
const SG=["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const sg=s=>SG[SGK.indexOf(s)]||s;
const an=w=>/^[AEIOU]/i.test(String(w))?"an":"a";
return {LC:"en",PN,
 title:"Wheel of the Day",
 sub:"What today is good for, lucky hours, the colour of the day and the Moon calendar",
 PG:{"Güneş":"☉"+V,"Ay":"☽"+V,"Merkür":"☿"+V,"Venüs":"♀"+V,"Mars":"♂"+V,"Jüpiter":"♃"+V,"Satürn":"♄"+V},
 PC:{"Güneş":"#e8b04a","Ay":"#cfd6e6","Merkür":"#63b37c","Venüs":"#e994b4","Mars":"#d65a43","Jüpiter":"#8a7de0","Satürn":"#7a8098"},
 SG:["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"].map(s=>s+V),
 GEN:{"Güneş":"Sun","Ay":"Moon","Merkür":"Mercury","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn"},
 /* planetary hours */
 HOUR:{"Güneş":"being seen, talking to your manager, introducing yourself",
  "Venüs":"love, dates, shopping, beauty and making up",
  "Merkür":"messages, phone calls, signing, learning and short trips",
  "Ay":"home, family, food, feelings and anything to do with people",
  "Satürn":"discipline, finishing, cleaning and long-term plans; heavy for new beginnings",
  "Jüpiter":"money, learning, legal matters and big wishes; one of the luckiest hours of the day",
  "Mars":"sport, courage, repairs and cutting things loose; stay out of arguments"},
 DAY:{"Güneş":"Sun day: let yourself be seen, be brave, don't hide your light.",
  "Ay":"Moon day: home, family and feelings come forward; trust your intuition.",
  "Mars":"Mars day: your energy is high, and deciding and acting come easily; just keep your patience.",
  "Merkür":"Mercury day: talking, writing, agreeing and learning all come more easily.",
  "Jüpiter":"Jupiter day: think big; good for money, learning and opportunities.",
  "Venüs":"Venus day: love, beauty and pleasure; the sweetest day for making up.",
  "Satürn":"Saturn day: order, responsibility and finishing; don't rush, go step by step."},
 lucky:"Lucky hour",luckyNote:"Jupiter hours are good for money, learning and big wishes; Venus hours for love, dates, shopping and beauty.",mine:"Your hour",now:"Now",
 mineWhy:(p,why)=>`${p} is your planet (${why}); its hours feel closer to you.`,
 whyAsc:s=>`your rising sign is ${sg(s)}`,whySun:s=>`your Sun sign is ${sg(s)}`,
 hoursHead:"Lucky hours",
 hoursNote:"Planetary hours begin at sunrise; the day and the night are each split into twelve equal parts. The planet of the day rules the first hour, and then the order runs Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon. The times follow your phone's clock.",
 polar:"At this latitude the Sun doesn't rise or set today, so the hours were split evenly from 06:00 and 18:00.",
 sunrise:"Sunrise",sunset:"Sunset",
 place:"Place",placeBirth:"your birthplace",placeChange:"Change city",placeHint:"The hours are worked out from sunrise. Choose the city you're in; it stays only on this phone.",placeReset:"Back to your birthplace",
 /* colour of the day */
 colorHead:"Colour of the day",
 WCOL:[{n:"red",h:"#d94a3d"},{n:"yellow",h:"#e8c547"},{n:"pink",h:"#e88fb3"},{n:"green",h:"#4fa66a"},{n:"orange",h:"#e8873a"},{n:"blue",h:"#5f9fd8"},{n:"purple",h:"#8e6cc2"}],
 wcolNote:"In Thai tradition, each day of the week has its own colour; wearing it on that day is believed to do you good.",
 ECOL:[{n:"green",h:"#4fa66a"},{n:"red",h:"#d94a3d"},{n:"yellow and earth tones",h:"#c9a24a"},{n:"white, grey and gold",h:"#e9e4d8"},{n:"navy and black",h:"#2f4f8f"}],
 ELN:["Wood","Fire","Earth","Metal","Water"],
 ELD:["Wood","Fire","Earth","Metal","Water"],
 SUP:{same:(e)=>`Today's Chinese element is ${e} too, which is your own element; the energy feels familiar and strong.`,
  feed:(e,d)=>`Today's element is ${e} and yours is ${d}; the day nourishes you.`,
  drain:(e,d)=>`Today's element is ${e}. As ${an(d)} ${d} person, you're the one giving, and your energy may run low quickly. Go easy on yourself.`,
  wealth:(e,d)=>`Today's element is ${e}. As ${an(d)} ${d} person, you're the one steering the day. It takes effort, but it pays off.`,
  press:(e,d)=>`Today's element is ${e}, and as ${an(d)} ${d} person you may feel a little squeezed by it. If you feel tense, be gentle with yourself.`},
 supCol:(c)=>`Your support colour: ${c}.`,
 supWhy:"In Chinese BaZi, your element comes from the heavenly stem of the day you were born. This colour softens your relationship with the day's element.",
 /* what today is good for */
 fitHead:"What is today good for?",
 fitNote:"The ratings come from the Moon's phase and sign, the planet of the day, any retrograde planets and your own personal daily scores (Western, Vedic, Chinese, numerology), all taken together.",
 ACT:{ask:["♡"+V,"Love and dates"],para:["¤","Money and shopping"],is:["⚑"+V,"Job interview, application"],imza:["✎"+V,"Signing and contracts"],yol:["➚"+V,"Travel"],basla:["✧"+V,"New beginning"],sac:["✂"+V,"Haircut and beauty"],spor:["↯","Sport and exercise"],bitir:["✓"+V,"Cleaning, finishing, letting go"],yarat:["❋"+V,"Creativity and learning"],dinlen:["☾"+V,"Rest, time for yourself"]},
 LV:["","Put it off","Weak","Okay","Good","Very good"],
 bestH:(a,b,p)=>`best hour ${a}–${b} (${p})`,
 R:{wd:(p,w)=>`the planet of the day is ${PN[p]||p} (${w})`,
  ms:(l)=>`Moon ${l}`,
  wax:"the Moon is waxing",wan:"the Moon is waning",nw:"New Moon time",fq:"a waxing crescent, fresh energy for starting",fl:"Full Moon",bal:"the Moon is about to go dark; a time for closing",
  retro:(p)=>`${PN[p]||p} is retrograde`,
  taraG:"the Vedic tara is favourable",taraB:"the Vedic tara is weak",chandra:"Chandrashtama day (Vedic)",
  pers:(k,up)=>`your personal ${k} score is ${up?"high":"low"}`,
  PK:{ask:"love",is:"work",para:"money",sag:"energy",genel:"daily"},
  sacWax:"hair cut while the Moon is waxing grows quickly (folk tradition)",sacWan:"hair cut while the Moon is waning grows slowly and comes back thicker (folk tradition)"},
 top3:"Best for",top1:"best for",avoid:"Put off",
 /* Moon calendar */
 calHead:"Moon calendar",
 calNote:"The Moon's phase and sign at noon each day. The coloured dot is your overall daily score: green is good, red is hard. ☆ marks the days when the Moon returns to your birth sign, ☿ the days when Mercury is retrograde.",
 WDS:["Mo","Tu","We","Th","Fr","Sa","Su"],
 prev:"Previous month",next:"Next month",
 ret:"The Moon is in your birth sign: your feelings are refreshed; a day to come back to yourself.",
 merc:"Mercury retrograde: check signatures, shopping and travel twice.",
 ecl:(k)=>`${k==="Güneş"?"Solar":"Lunar"} eclipse`,
 open:"Open this day's reading",
 dayLine:(ph,l,pc)=>`${ph}, Moon ${l} (${pc}% lit).`,
 /* angel numbers */
 angHead:"Angel numbers",
 angNote:"In popular belief, seeing the same number again and again (on a clock, a number plate or a receipt) is taken as a message. Type the number you see.",
 angPh:"e.g. 444 or 11:11",angBtn:"What does it say?",angToday:"Today's number",
 angTodayWhy:(n)=>`Your personal day number is ${n}; if you see this number today, the message is for you.`,
 angBad:"Type a number of up to six digits (for example 222, 1212 or 11:11).",
 D:["Zero speaks of infinity and wholeness: one cycle is closing, and room is opening for the next.",
  "One is the number of new beginnings: your thoughts are quickly turning into reality, so focus on what you want.",
  "Two is the number of balance and partnership: be patient and trust; things are falling into place behind the scenes.",
  "Three is the number of expression and creativity: let yourself be seen, speak, create; support is by your side.",
  "Four is the number of solid foundations: your efforts are being rewarded; keep working steadily.",
  "Five is the number of change: something is moving; be flexible and open the door to the new.",
  "Six is the number of home, family and tenderness: turn back to the people you love, and let money worries go a little.",
  "Seven is the number of the inner voice and learning: you're on the right path; trust your intuition and what you've read.",
  "Eight is the number of abundance and strength: money and effort are coming into balance, and what you give comes back.",
  "Nine is the number of completion: a chapter is closing; let go, forgive and make room for the new."],
 TRIP:["000: Everything is possible again. You're at the end of a cycle; be still and get clear about your intention.",
  "111: A door has opened. What's on your mind right now is quickly becoming real; focus on what you wish for, not on your fear.",
  "222: Patience. The seed is planted, and it takes time to sprout; meet others halfway in your relationships and keep trusting.",
  "333: You're not alone. Your creativity and your voice are strong; show and share the work you've been putting off.",
  "444: You're being looked after. Your foundation is solid and you're in the right place; keep working steadily.",
  "555: A big change is on its way. Don't hold on to the old; what's coming leads somewhere good.",
  "666: Find your balance. Don't let too much worry or too much work wear you down; turn your attention to love and to your body.",
  "777: Luck and inner knowing. You're on the right path; what you've learned and your intuition are carrying you.",
  "888: Abundance is flowing. Your effort is being rewarded; with money and power, be generous but balanced.",
  "999: A closing. A chapter is coming to an end; give thanks, let go and get ready for a new page."],
 SPEC:{"1111":"11:11 is known as a wishing gate: your mind and your world are in line. Make a wish and take the first small step towards it.",
  "1010":"10:10 is a number of rising: a new beginning and wholeness come together; believe in yourself and move forward.",
  "1212":"12:12 is a step up to the next stage: leave your comfort zone; your support is ready.",
  "1221":"12:21 is a mirror hour: what you give comes back to you; a time for give and take in your relationships.",
  "2222":"2222 is a strong call to trust: your relationships and partnerships are settling; let go of doubt.",
  "1234":"1234 is the step-by-step number: you're moving in the right order; don't skip a step.",
  "123":"123 is a sequence: simplify your life and do things one at a time.",
  "2121":"21:21 is a mirror hour: your wish to be alone and your wish to be with others are coming into balance.",
  "1313":"13:13 is a number of transformation: a change that looks hard is actually opening your way.",
  "1414":"14:14 is a solid step: create order and keep your word; a foundation is being laid.",
  "1515":"15:15 is about breaking free: a good moment to break a pattern that has become a habit.",
  "2020":"20:20 is clear sight: say what you feel openly; your relationships are becoming clearer.",
  "0000":"00:00 is the zero point: you're at the very start of a new cycle."},
 seq:"Numbers in sequence speak of order and moving forward step by step.",
 mix:(ds,r)=>`In this number, ${ds} stand out most; the digits add up to ${r}.`,
 mirror:"A mirror hour: what's happening inside you and what's happening outside are the same; the thought on your mind at that moment matters.",
 DN:["zero","one","two","three","four","five","six","seven","eight","nine"],and:" and ",
 /* 21-day card album */
 ALB:{title:"Your card album",tab:"Card album",
  intro:"The card you draw each day goes into your album. When 21 days are complete, the album is finished and sums up what this period has been telling you. A day you miss stays empty.",
  prog:(n,s)=>`${n}/21 cards · ${s} days in a row`,
  day:(i)=>`Day ${i} · `,
  draw:"Draw today's card",drawS:"Today",
  sumHead:"What are your cards saying so far?",
  doneHead:"Your album is complete!",
  done:(n)=>`In 21 days you collected ${n} cards. Here's what this period has been about:`,
  newSoon:"The card you draw tomorrow starts a new album.",
  SUIT:{maj:"the big themes of your life",kupa:"feelings and relationships",asa:"action, work and passion",kilic:"thoughts, decisions and conversations",tilsim:"money, the body and practical matters"},
  SN:{maj:"Major Arcana",kupa:"Cups",asa:"Wands",kilic:"Swords",tilsim:"Pentacles"},
  dom:(s,n,t)=>`${s} came up most (${n} cards): this period's main subject is ${t}.`,
  maj:(n)=>n>=7?`${n} Major Arcana cards: you're going through an important time. Events may sometimes feel bigger than you; don't rush, go step by step.`:n>=3?`${n} Major Arcana cards: a big theme is also at work among your everyday affairs.`:`Few Major Arcana cards (${n}): this period is more about the flow of everyday life.`,
  rev:(p)=>p>=50?`${p}% of your cards came up reversed: an inward, slower time; give yourself time and don't rush.`:`${p}% of your cards are reversed: your energy is mostly flowing outwards.`,
  rep:(n,k)=>`${n} came up ${k} times; stay with this message for a moment.`,
  old:"Your earlier albums",
  oldLine:(a,b,n,s)=>`${a} – ${b}: ${n} cards${s?`, mostly ${s}`:""}`,
  empty:"Your album is still empty. When you draw today's card, the first one goes in.",
  who:(n)=>`Album for ${n}. Each profile has its own album, kept only on this device.`,
  guest:"Guest album. Save a profile to start an album of your own."},
 /* share cards */
 SH:{title:"Share card",story:"Story 9:16",post:"Post 4:5",name:"Show my name",share:"Share",save:"Save image",close:"Close",making:"Preparing your card…",
  hint:"The card is drawn on this device and isn't uploaded anywhere. Your birth date, time and place are not written on it.",
  btn:"✧ Share as a card",head:"Share cards",headP:"Ready-to-share images in story or post size.",
  colorL:"Colour of the day",hoursL:"Lucky hours",topL:"Best for today",forN:(n)=>` · for ${n}`,
  tarotK:(d,n)=>`Card of the day · ${d}${n?` · ${n}`:""}`,rev:" (reversed)",
  kimlik:"Your Yedi Gök card",kimlikP:"Your signs and your signature across seven systems",kimlikK:"me in the seven heavens",
  gun:"Energy of the day",gunP:"Planet of the day, colour, lucky hours",tarot:"Card of the day",tarotP:"Today's tarot card",uyum:"✧ Compatibility card",
  BIG:["Sun","Moon","Rising"],china:"Chinese sign",
  R:{ved:"Vedic Moon",cin:"Chinese",jap:"Nine Star Ki",num:"Life path",tar:"Birth card",mx:"Destiny Matrix"},
  year:(a)=>`Year of the ${a}`,center:(n,a)=>`centre ${n} · ${a}`,
  uyNote:"Worked out from Western, Vedic, Chinese and Japanese astrology, numerology and the elements together.",need:"Save your profile first to make this card.",fail:"The card couldn't be drawn: ",saved:"Image saved."}
};
})();
if(typeof module!=="undefined")module.exports=GUN_EN;
/* Yedi Gök — V0.8.8 Sources page (Library: "What this app is based on"), English. Same keys as kaynak_tr.js. */
var KAYNAK_EN={
 raf:"Sources",
 rafAlt:"What the calculations and readings are based on",
 t:"What this app is based on",
 k:"Calculation engine, zodiac, house system, the tradition behind each view, and where we simplify.",
 bol:[
 {h:"Calculation",p:[
  "Planet positions are calculated on your phone with the Astronomy Engine library; no internet is needed. They were compared with the Swiss Ephemeris for 1,000 random births (including polar cities, daylight saving changes and midnight births): the largest planetary difference is under 20 arc seconds, under 8 seconds for the Ascendant; nakshatras, BaZi pillars and Nine Star Ki are identical.",
  "Your birth time is converted to universal time using the time zone and daylight saving rules of your birthplace on that date (IANA time zone database, with a separate table before 1970)."]},
 {h:"Zodiac and houses",p:[
  "Western astrology uses the tropical zodiac: Aries begins at the spring equinox. The Vedic view uses the sidereal zodiac, tied to the stars; the difference is calculated with the Lahiri ayanamsa (about 24° today).",
  "In the Western view, houses are divided with the Placidus system. Above 66° latitude Placidus can fail to give house cusps, so Porphyry is used there. The Moon sign and Rising sign views use whole sign houses: each whole sign is one house.",
  "If the birth time is unknown, the Ascendant and houses are not calculated; houses are then counted from the Sun sign, and the reading says so."]},
 {h:"Views and their traditions",p:[
  "Western: meanings of planets, houses and aspects rest on Ptolemy's Tetrabiblos (2nd century), William Lilly's Christian Astrology (1647), and common Western astrology from Alan Leo to today. The outer planets (Uranus, Neptune, Pluto) come from modern practice.",
  "Moon sign: whole sign houses counted from the Moon's sign, a method in use since Hellenistic times.",
  "Vedic (Jyotish): Parashara's Brihat Parashara Hora Shastra, Phaladeepika for transits counted from the Moon, the tara sequence of the Muhurta tradition for the day's star, and Vimshottari dasha for periods. Rahu and Ketu are the mean nodes.",
  "Chinese: BaZi (four pillars); the year and month change at Lichun and the solar terms, and the hour pillar uses true solar time. The ten gods and stars follow the tables of the Ziping tradition.",
  "Japanese: Kigaku (Nine Star Ki); the year changes at Risshun.",
  "Numerology: the Pythagorean method; master numbers 11 and 22 are kept. Compound number meanings for the day of the month agree with Cheiro's Book of Numbers.",
  "Destiny Matrix: Natalia Ladini's modern method, with the 22 Major Arcana in Marseille order.",
  "Wheel of the Day: planetary hours in Chaldean order, unequal hours from sunrise to sunset (as in Lilly's table). Thai day colours and folk customs are labelled as such.",
  "Tarot: the Rider–Waite–Smith deck (1909). The stories in the Library are retold from Aratus, Hyginus and Erzurumlu İbrahim Hakkı's Marifetname (1757)."]},
 {h:"Where we simplify",p:[
  "Scores (1 to 5) are the app's own weighting; no tradition has such a score. They exist to make what the traditions say readable at a glance.",
  "Aspects of fast planets count on the day they are exact; slow planets use a narrow, fixed orb. Aspects to the natal node do not enter topic scores.",
  "Vedic transits do not apply vedha (obstruction) or ashtakavarga; only houses counted from the Moon are used.",
  "Each view is read by its own tradition; where traditions disagree, the app does not rank one above another."]}
 ],
 son:"The test tools used to verify the calculations are not part of the app; they are run during development."
};
if(typeof module!=="undefined")module.exports=KAYNAK_EN;
/* Yedi Gök — Library texts (V0.8), English. Same keys as kutuphane_tr.js.
   The zodiac stories retell Greek and Roman myths (as handed down by Aratus, the Catasterismi attributed to Eratosthenes, and Hyginus) in our own fresh English, written from the Turkish texts.
   Marifetname (Erzurumlu İbrahim Hakkı, 1757) and the Tefviz-name are in the public domain. The Turkish lines of the poem are kept as they are; the English meanings are plain explanations written for this app, not a poetic translation.
   Eclipse tales and the lunar mansions are not repeated here: the Library reads them from tutulma_en.js (TUT_EN.STORIES, TUT_EN.MZ).
   Extra key (not in kutuphane_tr.js): TEFVIZ.anlam = plain English meanings of each stanza, the refrain and the closing lines; kutuphane.js needs to render it (see notes). */
var KUT_EN=(function(){const K={};
/* sign names arrive as Turkish keys (Kutuphane.SIGNS) */
const SG={"Koç":"Aries","Boğa":"Taurus","İkizler":"Gemini","Yengeç":"Cancer","Aslan":"Leo","Başak":"Virgo","Terazi":"Libra","Akrep":"Scorpio","Yay":"Sagittarius","Oğlak":"Capricorn","Kova":"Aquarius","Balık":"Pisces"};
const sg=s=>SG[s]||s;
K.UI={
 title:"Library",
 tile:"Stories of the signs, tales of the sky and writings from Marifetname",
 intro:"Looking up at the stars and telling stories is one of the oldest things people do. Here you will find the old stories behind the zodiac signs, tales of eclipses, and chosen writings from the Marifetname of Erzurumlu İbrahim Hakkı. Tap a title and the full text opens.",
 shelf:{burc:"Stories of the signs",masal:"Tales of the sky",marif:"Marifetname"},
 shelfSub:{burc:"Old stories of how the twelve signs found their place in the sky",masal:"How eclipses have been told around the world",marif:"From a book written in 1757: the heavens, a poem of comfort and the Moon's resting places"},
 read:"read",
 mine:s=>`Your sign: ${sg(s)} · read its story`,
 count:(n,t)=>`You have read ${n} of ${t} pieces.`,
 close:"Close",
 gokHead:"The seven heavens",
 gokMore:"The story of our name is in the Library",
 tefvizHead:"A line from the Tefviz-name",
 tefvizSrc:"Erzurumlu İbrahim Hakkı, Marifetname (1757)",
 tefvizMore:"The whole poem is in the Library",
 menzilCols:{suits:"Good for",wait:"Better to wait"},
 nameLine:"Its name comes from the seven heavens of old astronomy."
};

/* ---- the twelve signs ---- */
K.BURC=[
{id:"k_koc",t:"Aries: the ram with the golden fleece",k:"Nephele, mother of the clouds, sends a ram with a golden fleece from the sky to save her two children.",m:[
"In ancient Greece, in Boeotia, there lived a king called Athamas. His first wife, Nephele, had given him two children: a boy named Phrixus and a girl named Helle. Nephele's name meant \"cloud\", and in the story she was a cloud nymph herself.",
"Later Athamas married Ino. The stepmother made a plan to get the children out of her way: she secretly had the seed grain roasted, and nothing came up in the fields. When famine came, the king sent men to the oracle to ask what he should do. Ino tricked the messengers and had them tell the city that plenty would return only if Phrixus were sacrificed.",
"Just then a ram with a golden fleece came down from the sky. Nephele had sent it. The ram took both children on its back, rose into the air and flew towards the east. They passed over seas and mountains.",
"As they crossed the narrow water that divides Asia from Europe, Helle looked down, grew dizzy and slipped from her brother's hand into the sea. The old name of that strait is the Hellespont, \"Helle's sea\". Today we call it the Dardanelles, the Çanakkale Strait.",
"Phrixus went on alone and reached Colchis, on the eastern shore of the Black Sea. There King Aeetes welcomed him as a guest. Phrixus offered the ram to Zeus and hung the golden fleece on a tree in a sacred grove. Years later, this was the very fleece that Jason and the Argonauts would sail so far to find.",
"The ram itself was set among the stars. One old account even explains why the constellation of Aries is so faint: the ram had left its shining fleece behind on earth when it rose into the sky.",
"The brightest star of Aries is called Hamal, from the Arabic word for \"ram\"; in Ottoman texts the sign itself is called Hamel. In the zodiac calendar the year begins when the Sun enters Aries at the spring equinox. That day, when night and day are equal, also falls on Nevruz, the old spring new year.",
"On a winter evening you may not pick out Aries easily when you look up. Perhaps that is its loveliest side: the quiet trace of an animal that left its light to someone else and went on its way.",
"If you were born under Aries, the story of your sign tells you that sharing your light is a kind of courage too."]},
{id:"k_boga",t:"Taurus: the white bull who carried Europa",k:"Zeus becomes a gentle, snow-white bull and carries Europa, a Phoenician princess, across the sea to Crete.",m:[
"On the coast of Phoenicia, in the palace of King Agenor, there lived a princess called Europa. One morning she went down with her friends to a meadow by the sea to pick flowers.",
"The king's herds grazed in that meadow too. Among them was a bull no one had ever seen before: white as snow, with horns as slender as a crescent moon and calm eyes. It came slowly towards the girls and knelt down in the grass.",
"This bull was really Zeus. At first Europa held back; then she stroked its head and wound flowers around its horns. The bull was so gentle that in the end she sat on its back.",
"At that moment the bull stood up, walked to the shore and stepped into the sea. Europa held on to one of its horns. The bull swam out over the waves into open water, and the coast slipped out of sight.",
"The journey ended on Crete. There Europa built a new life and became the mother of Minos, the island's famous king. Her brothers had set off to search for her; one of them, Cadmus, after a long search, founded the city of Thebes in Greece. Some ancient writers say that the lands she came to, Europe, were named after her.",
"So that the day would not be forgotten, Zeus set the bull's shape in the sky. In old star drawings only the head and front legs of Taurus can be seen.",
"On the bull's shoulder sits one of the most familiar star clusters in the sky: the Pleiades, which Anatolia calls Ülker. On winter evenings you can see this small, glittering cluster with the naked eye as it rises in the east. Right beside it shines the bull's face, with its red eye, Aldebaran.",
"The ancient Greeks counted the Pleiades as the seven daughters of Atlas. With the naked eye you can usually make out six or seven stars. Aldebaran means \"the follower\" in Arabic, because every night it rises after the Pleiades. In Ottoman texts the sign of Taurus is called Sevr.",
"The story begins with a sudden journey but ends on a new shore, with a new life. The bull in the sky still keeps that calm air, as if it were just rising out of the sea.",
"For those born under Taurus, the sign tells of a new life built at the end of an unexpected journey: settling on a new shore takes time, but roots can grow there too."]},
{id:"k_ikizler",t:"Gemini: two brothers who would not be parted",k:"Mortal Castor and immortal Polydeuces stay together by spending one day in the sky and one beneath the earth.",m:[
"Leda, queen of Sparta, had two sons who were never apart. Castor was a fine tamer of horses; Polydeuces was a master boxer. They went hunting together, and together they boarded the ship Argo to go after the golden fleece.",
"Yet there was one difference between them. In the story, Polydeuces' father was Zeus, so he was immortal. Castor's father was Tyndareus, a mortal king.",
"One day the brothers fell into a fight with their cousins Idas and Lynceus. When it was over, Castor had been badly wounded, and he did not survive.",
"Polydeuces wept beside his brother for a long time. Then he called out to his father Zeus: without his brother, living for ever meant nothing to him. He asked Zeus either to give Castor back or to take him too, so they could be together.",
"Zeus gave him a choice. Polydeuces could live alone among the gods, or he could share his immortality with his brother. Then the two would spend one day in the sky and one day beneath the earth. Polydeuces chose the second without a moment's thought.",
"So Zeus placed the two brothers side by side in the sky. The two brightest stars of Gemini still carry their names today: Castor and Pollux. Pollux is the Latin name for Polydeuces.",
"The brothers are remembered for their loyalty too. When their sister Helen was carried off as a child, it was they who found her and brought her home. The star Castor has a little crowd of its own: from far away it looks like a single light, but a strong telescope shows six stars circling one another. In Ottoman texts this sign is called Cevzâ.",
"Sailors of old thought of the Twins as their guardians. On stormy nights, when lights appeared at the tops of the masts, they took them as the two brothers greeting the ship. In Rome a temple to them stood in the Forum, the city's great square; three of its columns are still standing today.",
"On winter evenings, if you see two bright stars side by side to the north-east of Orion, those are Castor and Pollux. They shine a little differently, but they always rise together and set together.",
"If you were born under Gemini, the story of your sign is about a bond between siblings: never leaving someone you love on their own."]},
{id:"k_yengec",t:"Cancer: small but brave",k:"While Heracles fights the nine-headed Hydra, a small crab sent by Hera grips his foot.",m:[
"The second of Heracles' twelve great labours was to overcome the Hydra that lived in the marshes of Lerna. The Hydra was a nine-headed water serpent, and whenever one head was cut off, a new one grew in its place.",
"Heracles went to the marsh with his nephew Iolaus. The fight was long and hard. The goddess Hera had never liked Heracles, and she wanted this labour to fail.",
"Hera sent a small crab into the marsh. The crab climbed out of the water and gripped Heracles' foot with its claws. What could a tiny crab do against the strongest hero in the world? Heracles pinned it down with a single move and went back to the fight. In the end he overcame the Hydra too.",
"The crab's own story ended there. But Hera did not forget it. To honour the little creature that had stood up to so great a rival for her sake, she placed it in the sky.",
"Cancer is one of the faintest of the twelve zodiac constellations. At its centre is a star cluster that, on a dark night, looks to the naked eye like a pale cloud. The ancients called it \"the manger\".",
"The two stars on either side of the manger have a story of their own. As Hyginus tells it, Dionysus, the god of wine, once had to cross a marsh and met two donkeys there. One of them carried him across on its back. In thanks, Dionysus put them both in the sky. Even today the names of these two stars mean \"the little donkeys\" in Latin. They stand at the manger, eating their hay.",
"When Galileo first looked at the manger through a telescope, he saw that the pale cloud was really more than forty stars. Cancer's name also lives on in world maps. In ancient times the Sun passed in front of this constellation on the longest day of the year. That is why the northernmost line where the Sun can stand straight overhead is called the Tropic of Cancer. In Ottoman texts the sign is called Seretân.",
"Cancer is not showy in the sky. To find it you need to look between Leo and Gemini on a calm night. But small as it is, it has taken its place there, and beside it, at the head of the manger, stand two faithful donkeys.",
"For those born under Cancer, the sign carries the story of a small heart that will not be moved from its place."]},
{id:"k_aslan",t:"Leo: the lion of Nemea",k:"The first of Heracles' great labours is to face the lion of Nemea, whose hide no weapon can pierce.",m:[
"The first of Heracles' twelve labours was to overcome the lion of the Nemean valley. This was no ordinary animal. Its hide was so tough that no arrow, sword or spear could get through it. The villagers nearby no longer dared to take their flocks out to graze.",
"Heracles tried his arrows first. They struck the lion's hide and dropped to the ground. He hit it with his club; the lion was dazed but unhurt. Heracles understood that weapons would not help him here.",
"The lion's cave had two entrances. Heracles blocked one with stones and went in through the other. In the dark he wrestled the lion and overcame it with his bare hands.",
"Then he took the lion's hide and wore it over his shoulders like a cloak, with the lion's head as his helmet. That is why we know Heracles at once in old statues and paintings: the lion's skin is always on his shoulders.",
"The lion was set in the sky as well. The old storytellers disagree about who put it there. Some say it was Hera, because it had stood against Heracles. Others say it was Zeus, because the lion was king of the animals.",
"Leo is one of the signs that looks most like its name. On spring evenings a rising sickle, or a backwards question mark, draws the lion's head and mane. Today this pattern is simply called \"the Sickle\". The triangle behind it is the lion's body and tail.",
"Its brightest star is Regulus, which means \"little king\" in Latin. It sits almost exactly on the Sun's yearly path, so the Moon and the planets often pass close by it.",
"The star in Leo's tail is Denebola, from the Arabic for \"the lion's tail\". The Leonid meteor shower, seen every year in mid-November, is named after this constellation too, because the shooting stars seem to scatter from this part of the sky. In Ottoman texts the sign of Leo is called Esed.",
"Heracles' great labours began with this lion. Leo in the sky rises again every spring, like the first page of an old story.",
"If you were born under Leo, the story of your sign is about a hard first step: a beginning."]},
{id:"k_basak",t:"Virgo: justice withdraws to the sky",k:"After the golden age she spent among people, Astraea, the goddess of justice, withdraws to the sky and stays there with an ear of wheat in her hand.",m:[
"The ancient poet Aratus tells of the constellation Virgo under the name Astraea, or Dike. Dike means \"justice\".",
"In the story, in the earliest days of humankind, the golden age, Dike lived among people. She walked through towns and squares, gathered the elders and told them about fair laws. No one knew war. Oxen were enough to plough the fields, and no one felt any need to sail the sea.",
"Then came the silver age. People began to drift away from their old ways. Dike no longer went among the crowds; she came down from the mountains only in the evenings, reminded people of what they had lost, and went back.",
"In the bronze age people forged the first swords. When Dike saw this, she left the earth altogether and withdrew to the sky. Since then she can be seen there at night.",
"Virgo holds an ear of wheat in her hand. The brightest star of the constellation is Spica, which means exactly \"ear of grain\" in Latin. Though it looks like one light, Spica is two hot stars circling each other every four days. The sign's Turkish name means \"ear of wheat\" too.",
"Other stories link the maiden with other goddesses. For some she is Demeter, goddess of the fields and the harvest. For others she is Tyche, goddess of fortune. The stories change, but the ear of wheat in her hand always stays the same.",
"This story has a hopeful sequel too. The Roman poet Virgil wrote in one of his poems that a new age would begin and the maiden, justice herself, would come back to the earth.",
"Virgo is the largest constellation of the zodiac. In the whole sky only Hydra, the water snake, covers more space. In Ottoman texts this sign is called Sünbüle, which also means \"ear of grain\". The ripening wheat fits the sign's place in the calendar as well: the Sun passes through it at the end of summer, at harvest time.",
"On spring evenings you can see Spica in the south-east, a blue-white light. Justice may have withdrawn far away, but she is still there, as if watching for a place to come back to.",
"For those born under Virgo, the sign carries the story of justice and harvest together: both grow with patience."]},
{id:"k_terazi",t:"Libra: from claws to scales",k:"The ancient Greeks saw these stars as the scorpion's claws; the Romans turned them into the scales of justice.",m:[
"Libra is the only sign of the twelve that is not a living being. The other eleven show a person or an animal. But Libra was not always like this.",
"Ancient Greek astronomers did not see the stars in this part of the sky as a constellation of their own. To them these were the outstretched claws of the Scorpion right beside them. They called the area \"Chelae\", \"the claws\".",
"Traces of that old view still live on in the star names. The two brightest stars of Libra have Arabic names meaning \"the southern claw\" and \"the northern claw\". They have become scales, yet the stars still remember the scorpion's arms.",
"It was the Romans who made the scales a sign of their own. In these stars they saw the scales that had never left the hand of Virgo next door, Astraea, the goddess of justice. When the daughter of justice withdrew to the sky, she took her scales with her.",
"The symbol of the scales has a link with astronomy too. In ancient times the Sun passed in front of these stars at the start of autumn, in the days when night and day are equal. On those days light and darkness balanced like the two pans of a pair of scales.",
"Because the sky slowly shifts over the ages, the autumn equinox falls at a different point today. But the symbol has stayed where it was.",
"In Ottoman texts the sign of Libra is called Mîzân. The word means both \"scales\" and \"measure, balance\". When old poets wrote about autumn, they said the Sun had entered Mîzân; that was their way of saying night and day had become equal. Even today, in Turkish bookkeeping, the table that shows whether the accounts balance is called a \"mizan\".",
"Look for Libra on summer evenings above the southern horizon, between Virgo's bright Spica and Scorpio's red Antares. It is not an eye-catching constellation, but it seems to hold the balance between its two big neighbours.",
"This path from a scorpion's claw to the scales of justice shows that the sky, too, can be read anew over time. Different people looking at the same stars have seen different stories.",
"If you were born under Libra, the story of your sign is about being able to look at the same thing from both sides."]},
{id:"k_akrep",t:"Scorpio: the scorpion that waits for the Hunter",k:"When the great hunter Orion boasts, the Earth sends a small scorpion; in the sky the two never meet.",m:[
"Orion was the greatest hunter of the old Greek tales. He used to say no animal could escape him. One day he went further and boasted that he could hunt down every animal on earth.",
"His words reached the ears of Gaia, the Earth, the mother of all living things. To protect her children, Gaia brought a small scorpion up out of the ground.",
"The giant hunter and the little scorpion met. Neither Orion's strength nor his arrows nor his club could shield him from the little scorpion's sting. The hunter's story ended there.",
"Both were placed in the sky, but on exactly opposite sides. That is why they are never seen in the sky together. As the Scorpion rises in the east, the Hunter sets in the west. In winter Orion rules the sky; in summer the Scorpion does. The old storytellers said the hunter is still running from the scorpion.",
"Scorpio really is one of the few constellations that looks like its name. On summer evenings, just above the southern horizon, you can see a curling tail with stars at its tip like a sting.",
"In the heart of the Scorpion shines a large red star: Antares. Its name means \"rival of Ares\". Ares was the god of war whom the Romans called Mars. With its red glow Antares looks so much like the planet Mars that the ancients often compared the two.",
"Antares stands out not only for its colour but for its size. It is an ageing giant star hundreds of times wider than the Sun. If we could put it where our Sun is, even the orbit of Mars would fit inside it. In Ottoman texts the sign has almost the same name: Akreb.",
"Scorpio lies near the densest and brightest part of the Milky Way. On a summer night far from city lights, you will see a glow like stardust around its tail.",
"This story says that even the smallest creature must be counted. On summer nights, when the Scorpion rises and the Hunter is nowhere to be seen, the sky is repeating that lesson, as it does every year.",
"For those born under Scorpio, the sign tells of a world where even the smallest one counts."]},
{id:"k_yay",t:"Sagittarius: the archer who found applause",k:"Most books describe Sagittarius as a centaur; the ancient writer Hyginus says he is Crotus, an archer who lived with the Muses.",m:[
"In old star drawings Sagittarius is shown as a figure holding a drawn bow, a horse from the waist down. That is why many books tell its story through Chiron, the wise centaur.",
"But the ancient writers did not agree. Hyginus points out that centaurs did not use bows and arrows, and that Chiron has a constellation of his own, Centaurus. For him the Archer is another hero, named Crotus.",
"Crotus was the son of Eupheme, nurse of the Muses. He grew up on Mount Helicon with the Muses, the goddesses of the arts and poetry. He played games with them and listened to their songs.",
"In the story, Crotus was the first to discover the bow and arrow. He lived by hunting wild animals. But his most important discovery was something else.",
"While the Muses sang, Crotus kept time for them by striking his hands together. That way the rhythm of the song could be heard. In ancient Greek the word \"krotos\" means the sound of clapping, applause. He had found the very sound that carries his name.",
"The Muses never forgot his help, and they asked Zeus to place Crotus in the sky. Zeus agreed and set him there with his drawn bow, a reminder of his archery. The small ring of stars at his feet is seen as a wreath he dropped while playing.",
"You can see Sagittarius on summer evenings, just above the southern horizon. Most people today know it by its teapot shape. Near the teapot's spout the Milky Way is at its thickest, because the centre of our galaxy lies in exactly that direction, inside Sagittarius.",
"In Ottoman texts this sign is called Kavs, from the Arabic for \"bow\". The same word lives on in the constellation's star names: three stars of the teapot are called Kaus Australis, Kaus Media and Kaus Borealis, the southern, middle and northern bow. So Crotus's bow still stands in the sky, in its Latin and its Arabic names alike.",
"Next time you clap at the end of a song, you might remember the archer who first found that sound beside the Muses.",
"If you were born under Sagittarius, the story of your sign is about someone who keeps time for other people's songs and cheers them on."]},
{id:"k_oglak",t:"Capricorn: Pan leaps into the water",k:"As the gods flee the terrible Typhon, Pan jumps into a river; the half of him under the water becomes a fish, the half above a goat.",m:[
"Capricorn is one of the strangest creatures in the sky: a goat from the front, a fish from behind. The story of this shape begins on a day when even the old gods were afraid.",
"One day a vast monster called Typhon appeared on earth. He was so huge and so furious that even the gods would not stand their ground; they began to flee. In the story they went as far as Egypt, and there they took on animal shapes to hide.",
"Pan, god of the wild fields and of shepherds, was with them. As he ran, he came to the bank of a river and leapt into the water. But in his hurry he could not finish changing. The half of him under the water became a fish, and the half above it became a goat.",
"Zeus was delighted by this mixed-up shape. So as not to forget that day and Pan's quick wits, he set the shape in the sky.",
"Hyginus tells another version too. When Zeus was fighting the Titans, Pan filled the enemy with such fear that they all scattered. The word \"panic\" that we use today comes from this god's name.",
"Some people mix Capricorn up with Amalthea, the goat who nursed Zeus as a baby. But Amalthea has her own place in the sky: the bright star Capella in the constellation Auriga, the Charioteer, whose name means \"little goat\", stands for her.",
"Capricorn appears in the southern sky on autumn evenings. It is made of faint stars and looks like a large triangle, or a smiling mouth. It can be hard to pick out under city lights, but on a dark night you can find it just east of Sagittarius.",
"Capricorn has left its name on world maps too. In ancient times the Sun passed in front of this constellation on the shortest day of the year. That is why the southernmost line where the Sun can stand straight overhead is called the Tropic of Capricorn. In Ottoman texts the sign is called Cedy, which also means \"kid\", a young goat.",
"The half-finished change of a god who leapt into the water in a panic has stood in the sky for thousands of years. Perhaps the loveliest thing about this story is that even the most flustered moment can become a calm shape among the stars.",
"For those born under Capricorn, the sign is the story of finding a way out in the middle of the rush."]},
{id:"k_kova",t:"Aquarius: cupbearer to the gods",k:"Ganymede, a young man of Troy, is carried to Olympus by Zeus's eagle and becomes the cupbearer who brings drink to the gods' table.",m:[
"King Tros, one of the founders of Troy, had a son: Ganymede. The stories call him the most beautiful young man who ever lived among mortals. He tended his father's flocks on the slopes of Mount Ida, the mountain known today as the Kaz Mountains.",
"One day Zeus's eagle swooped down from the sky, took the young man between its wings and carried him to Olympus. There Ganymede became cupbearer to the gods. It was he who brought nectar, the drink of immortality, to their table.",
"Tros grieved deeply when his son suddenly vanished. To ease the father's sorrow, Zeus sent him horses as swift as the wind and let him know that his son was now among the immortals. Hearing this, the father found comfort.",
"The jar from which Ganymede pours his water gives Aquarius its name. You can also see the eagle that carried him: the constellation Aquila, the Eagle, lies just north-west of Aquarius, marked by the bright star Altair.",
"In old star drawings the water from Aquarius's jar runs down the sky like a stream and reaches the mouth of the Southern Fish, Piscis Austrinus. The star shining at the fish's mouth is Fomalhaut, from the Arabic for, quite simply, \"the mouth of the fish\".",
"Some tell the story of Aquarius through other heroes. For some he is Deucalion, who started humankind afresh after the great flood. But the best-known story is that of the young shepherd from Troy.",
"Aquarius appears in the southern sky on autumn evenings. Its stars are faint, so finding it takes patience. Around it lie other watery constellations: Cetus the Whale, Pisces the Fishes and the Southern Fish.",
"One of Aquarius's brightest stars is called Sadalsuud. The name comes from Arabic and is usually translated as \"luckiest of the lucky\". The ancients believed that when this star rose with the Sun, the harshest days of winter were behind them and the rains had begun. In Ottoman texts the sign is called Delv, which also means \"bucket\".",
"A young man tending flocks on a mountainside who ends up as a figure pouring water across the sky: this makes Aquarius one of the calmest stories of the zodiac.",
"If you were born under Aquarius, the story of your sign is about someone who pours water for everyone at the table: someone who shares."]},
{id:"k_balik",t:"Pisces: two fish tied by a cord",k:"Fleeing Typhon, Aphrodite and her son Eros leap into a river and become two fish so as not to lose each other.",m:[
"Like Capricorn's, this story takes place on the day Typhon appeared, the monster whom even the gods feared.",
"Aphrodite, goddess of love and beauty, was walking along a river with her son Eros. Some versions name this river as the Euphrates. Suddenly Typhon appeared close by. There was nowhere else to run.",
"Aphrodite took her son's hand, and together they leapt into the river. As soon as they were in the water, both became fish. So they vanished from the monster's sight and slipped safely away through the water.",
"In some versions it was two fish that carried them. However the story is told, in the end two fish were placed in the sky to remember that moment.",
"In old star drawings the two fish are tied to each other at the tail by a cord. One of the stars of the constellation is called Alrescha, Arabic for \"the cord\". It marks the spot where the two fish meet, like a knot. Those who love the story see this cord as the wish of a mother and son not to lose each other in the water.",
"Pisces also has a special place in astronomy. The point where the Sun crosses the equator every spring, the vernal point, lies inside this constellation today. Thousands of years ago that point was in Aries. As the sky slowly shifted, it moved into Pisces.",
"You can see Pisces on autumn evenings. Its stars are faint. One fish swims below the Great Square of Pegasus, the other to the north-east, towards Andromeda.",
"In Ottoman texts the sign of Pisces is called Hût, a word meaning \"great fish\". Even the brightest star of the constellation is quite faint and gets lost in city lights. But on a dark night, if you find the small ring of stars below the Great Square, you have found the head of the western fish.",
"For those born under Pisces, the sign is the story of not letting go of the hand you love, even in the hardest moment.",
"In this story no one is defeated and no one is punished; there are only two who run and protect each other. The story of these two, who held on to each other's hands even while fleeing a monster, closes the circle of the zodiac. The next sign is Aries again, and the stories begin anew from there."]}
];

/* ---- Yedi Gök: where does our name come from? ---- */
K.YEDIGOK={id:"k_yedigok",t:"Yedi Gök: where does our name come from?",k:"In old astronomy seven planets, from the Moon to Saturn, each moved in a heaven of its own; the app's name, Seven Heavens, comes from that order.",m:[
"Astronomers of old pictured the sky as clear layers nested one inside another. In Arabic and Ottoman texts these layers are called \"felek\", spheres. The Earth stood at the centre, and the seven heavenly bodies we can see with the naked eye each turned in their own layer, at their own pace.",
"The order went like this (the old Turkish names are in brackets): in the first and lowest heaven, the Moon; in the second, Mercury (Utarid); in the third, Venus (Zühre); in the fourth, right in the middle, the Sun (Şems); in the fifth, Mars (Merih); in the sixth, Jupiter (Müşteri); and in the seventh and outermost heaven, Saturn (Zühal). Above them lay the sphere of the fixed stars and the zodiac, and outermost of all the ninth sphere, which turned all the rest.",
"All seven of these bodies can be seen with the naked eye. Uranus and Neptune were found much later, through telescopes, so they have no place in the old order. Yedi Gök calculates them too, but none of the days of the week belongs to them.",
"The Divan poets, the classical poets of the Ottoman world, described the seven planets as if they were people. Mercury was the scribe of the heavens, Venus its musician. The Sun was the sultan on the throne, Mars the commander. Jupiter was the judge who handed out justice, and Saturn the watchman on the highest floor.",
"In the old tradition the seven days of the week were tied to these seven planets as well. Sunday belonged to the Sun, Monday to the Moon, Tuesday to Mars, Wednesday to Mercury, Thursday to Jupiter, Friday to Venus and Saturday to Saturn. That is why each day in the Wheel of the Day has a planet of its own.",
"In the Marifetname, written in 1757, Erzurumlu İbrahim Hakkı describes these heavens with drawings. One part of the book says that each sphere makes its own sound as it turns, and with that sound it remembers its Creator. It is also said that musicians of old drew their makams, the modes of classical Turkish music, from these sounds.",
"There is one more thing that makes İbrahim Hakkı interesting. After describing the old spheres, he also writes about the new astronomy just arriving from the West: the Earth is round, and it turns both on its own axis and around the Sun.",
"Yedi Gök (Seven Heavens) tries to hold both views together too. It makes its calculations with the precision of today's astronomy. Its name, though, comes from the seven heavens of the old tradition, which looked at the stars and gave them meaning."]};

/* ---- Wheel of the Day: the heaven of the weekday (getDay order: 0 Sunday … 6 Saturday) ---- */
K.GOK=[
{id:"gk_gunes",t:"The fourth heaven",m:"In the old tradition Sunday is the Sun's day. In old astronomy the Sun turns in the fourth heaven, right in the middle of the seven. The Divan poets called it the sultan of the sky: three planets below, three above, and the Sun seated on the throne between them."},
{id:"gk_ay",t:"The first heaven",m:"In the old tradition Monday is the Moon's day. In old astronomy the Moon moves in the lowest of the seven heavens, the one closest to us. The Marifetname also calls this layer \"the heaven of the world\". With its changing face, the Moon is what brings the sky closest to the earth."},
{id:"gk_mars",t:"The fifth heaven",m:"In the old tradition Tuesday is the day of Mars. In old astronomy Mars (Merih, its old Turkish name) turns in the fifth heaven. The Divan poets described it as the commander of the sky; its red colour is easy to pick out."},
{id:"gk_merkur",t:"The second heaven",m:"In the old tradition Wednesday is Mercury's day. In old astronomy Mercury (Utarid, its old Turkish name) turns in the second heaven. The Divan poets called it the scribe of the sky: a writer with pen in hand, noting everything down."},
{id:"gk_jupiter",t:"The sixth heaven",m:"In the old tradition Thursday is Jupiter's day. In old astronomy Jupiter (Müşteri, its old Turkish name) turns in the sixth heaven. The Divan poets thought of it as the judge of the sky; old texts also call it \"the great fortune\"."},
{id:"gk_venus",t:"The third heaven",m:"In the old tradition Friday is the day of Venus. In old astronomy Venus (Zühre, its old Turkish name) turns in the third heaven. The Divan poets pictured it as a musician filling the sky with joy."},
{id:"gk_saturn",t:"The seventh heaven",m:"In the old tradition Saturday is Saturn's day. In old astronomy Saturn (Zühal, its old Turkish name) turns in the seventh and highest heaven. The Divan poets called it the watchman and treasurer of the sky; at the outer edge of the seven heavens, it is the slowest walker of them all."}];

/* ---- Tefviz-name: Turkish lines unchanged; English meanings only ---- */
K.TEFVIZ={id:"k_tefviz",t:"Tefviz-name: “Neylerse güzel eyler” (whatever He does, He does beautifully)",k:"İbrahim Hakkı's poem of comfort, which looks for something good in everything that happens.",
 giris:[
 "Erzurumlu İbrahim Hakkı was born in 1703 in Hasankale, today's Pasinler, near Erzurum in eastern Turkey. As a young man he went to Tillo, a small town near Siirt, and studied there with his teacher, İsmâil Fakîrullah. He died in 1780 and was buried in Tillo, in his teacher's tomb.",
 "His best-known work is the Marifetname, which he finished in 1757. It is a great compendium that brings many subjects together, from the sky to the human body, from knowledge to the states of the heart. The Tefviz-name is a poem inside this book.",
 "\"Tefvîz\" means entrusting your affairs to God once you have done all you can: trusting Him and letting go. Every stanza of the poem ends with the same words: \"Mevlâ görelim neyler, neylerse güzel eyler.\" In plain English: let us see what the Lord will do; whatever He does, He does beautifully.",
 "This poem is not a prophecy; it is a comfort. For centuries people have turned to it on hard days."],
 nakarat:["Mevlâ görelim neyler","Neylerse güzel eyler"],
 bent:[
 ["Hak şerleri hayr eyler","Zannetme ki gayr eyler","Ârif anı seyr eyler"],
 ["Sen Hakk'a tevekkül kıl","Tefvîz id ü râhat bul","Sabreyle ve râzı ol"],
 ["Hallâk-ı Rahîm oldur","Rezzâk-ı Kerîm oldur","Fa‘‘âl-i Hakîm oldur"],
 ["Bil kâdı-i hâcâtı","Kıl ana münâcâtı","Terk eyle murâdâtı"],
 ["Bir işi murâd etme","Olduysa ‘inâd etme","Hakk'dandır o reddetme"],
 ["Hakk'ın olacak işler","Boşdur gam ü teşvişler","Ol hikmetini işler"],
 ["Hep işleri fâyıkdır","Birbirine lâyıkdır","Neylerse muvâfıkdır"],
 ["Mü'min işi reng olmaz","Âkil huyu ceng olmaz","Ârif dili teng olmaz"],
 ["Hôş sabr-ı cemîlimdir","Takdîr kefîlimdir","Allâh ki vekîlimdir"],
 ["Her dilde anın adı","Her cânda anın yâdı","Her kuladır imdâdı"],
 ["Nâçâr olacak yerde","Nâgâh açar ol perde","Dermân eder ol derde"],
 ["Her kuluna her anda","Geh kahr ü geh ihsânda","Her anda o bir şânda"],
 ["Geh kalbini boş eyler","Geh hulkunu hôş eyler","Geh ‘aşkına dûş eyler"],
 ["Az ye az uyu az iç","Ten mezbelesinden geç","Dil gülşenine gel göç"],
 ["Geçmişle geri kalma","Müstakbele hem dalma","Hâl ile dahi olma"],
 ["Gel hayrete dal bir yol","Kendin unut anı bul","Koy gafleti hâzır ol"],
 ["Hep remz ü işâretdir","Hep gamz ü beşâretdir","Hep ‘ayn-ı ‘inâyetdir"],
 ["Bil elsine-i halkı","Aklâm-ı Hakk ey Hakkî","Öğren edeb ü hulkı"]],
 son:["Vallâhi güzel etmiş","Billâhi güzel etmiş","Tallâhi güzel etmiş","Allâh görelim n'etmiş","N'etmişse güzel etmiş"],
 not:"The number of stanzas, their order and some of the words differ from one edition to another. Here we give the 19 stanzas whose words agree across different sources, spelled as those sources spell them. The English lines are plain meanings, not a poetic translation.",
 /* lines that come in turn on hard days; meanings written fresh for this app */
 dize:[
 {d:"Hak şerleri hayr eyler",a:"Good can grow even out of something that looks bad; the poet sees this as God's work."},
 {d:"Sabreyle ve râzı ol",a:"You don't have to put everything right today; waiting patiently is a way forward too."},
 {d:"Nâgâh açar ol perde",a:"Where there seems to be no way out, the curtain can lift when you least expect it."},
 {d:"Dermân eder ol derde",a:"The poet trusts that the One who gives the pain will also give its cure."},
 {d:"Ol hikmetini işler",a:"Don't worry in vain; what is happening may hold a wisdom we cannot see yet."},
 {d:"Olduysa ‘inâd etme",a:"Stubbornly fighting what has already happened wears you out; accepting it makes the load lighter."},
 {d:"Birbirine lâyıkdır",a:"In the end the pieces of a life fit together; today's stone will find its place too."},
 {d:"Geçmişle geri kalma",a:"Dwelling on yesterday takes today away from you; let what has passed stay in the past."},
 {d:"Müstakbele hem dalma",a:"Don't sink into worries about tomorrow either; look at the moment in your hands."},
 {d:"Geh hulkunu hôş eyler",a:"The heart sometimes tightens and sometimes opens again; today's heaviness will pass too."},
 {d:"Her kuladır imdâdı",a:"For the poet, help reaches everyone; no one is left completely alone."},
 {d:"Gel hayrete dal bir yol",a:"Stop for a moment and look at it all with wonder; when you forget yourself, the load grows lighter."},
 {d:"Hep ‘ayn-ı ‘inâyetdir",a:"The poet sees a trace of grace in everything that happens."},
 {d:"Takdîr kefîlimdir",a:"What is meant to be stands guarantee for me, says the poet; knowing this brings ease to the heart."},
 {d:"Neylerse güzel eyler",a:"The words that return in every stanza: whatever He does, He does beautifully."}],
 /* EXTRA KEY for English: plain meanings, one per stanza (same order as bent), plus the refrain and the closing lines.
    kutuphane.js tefvizFull() does not show these yet; see the notes file. */
 anlam:{
  lead:"Under each stanza, a plain English meaning. It explains the words; it is not a poetic translation.",
  nakarat:"Let us see what the Lord will do; whatever He does, He does beautifully.",
  bent:[
  "God turns hardship into good; do not think He does otherwise. The one who truly knows simply watches it unfold.",
  "Put your trust in God; hand your affairs over to Him and find rest. Be patient, and be at peace with what comes.",
  "He is the compassionate Creator, the generous Provider, the wise One who brings everything about.",
  "Know who it is that meets every need; pour out your heart to Him in prayer, and let go of clinging to your own wishes.",
  "Don't set your heart stubbornly on one outcome. If something has happened, don't fight it; it comes from God, so don't push it away.",
  "What is to happen is in God's hands; worry and restlessness are in vain. He is working out His own wisdom.",
  "All His works are excellent; they fit one another, and whatever He does is fitting.",
  "A believer's ways have no pretence, a wise person's nature is not to quarrel, and the tongue of one who knows God never runs short of good words.",
  "Beautiful patience is my comfort, destiny stands guarantee for me, and God is the One I rely on.",
  "His name is on every tongue, His memory lives in every soul, and His help reaches every one of His servants.",
  "Just where it seems there is no way out, He suddenly lifts the curtain and brings a cure for that pain.",
  "To each of His servants, at every moment, sometimes with hardship and sometimes with kindness: in every moment He is at some new work.",
  "Sometimes He empties your heart, sometimes He softens your nature, sometimes He lets you fall into His love.",
  "Eat a little, sleep a little, drink a little; leave behind the heaviness of the body and come, move into the rose garden of the heart.",
  "Don't stay stuck in the past, don't drown in the future either, and don't get lost even in the present moment.",
  "Come, let yourself sink into wonder for once; forget yourself and find Him. Put heedlessness aside and be fully present.",
  "It is all signs and hints, all quiet glances and good news, all the very face of grace.",
  "Know, O Hakkı, that the tongues of people are the pens of God; learn good manners and a kind character."],
  son:"By God, He has done it beautifully (said three times, with three forms of the oath). Let us see what God has done: whatever He has done, He has done beautifully."}};

/* ---- the Moon's 28 mansions (list and intro come from TUT_EN.MZ) ---- */
K.MENZIL={id:"m_intro",t:"The Moon's 28 mansions",k:"The 28 stations where the Moon rests night after night, with their names, their stars and the meanings people of old gave them."};

/* ---- V0.7.4: the seven planets (shown once, at the first encounter in the daily reading; "The seven planets" shelf in the Library) ---- */
K.UI.shelf.gezegen="The seven planets";
K.UI.shelfSub.gezegen="The seven planets of old astronomy: their old names, their legends, their meaning in your chart";
K.UI.gezHead="The planet's story";
K.UI.gezMore="All seven planets are in the Library";
K.GEZEGEN=[
{id:"p_gunes",n:"Sun",t:"The Sun: Şems",k:"The star that old texts called \"the greatest light\".",m:"In the old language the Sun had many names: Şems, Mihr, Hurşid, Âftâb. Old texts call it \"the greatest light\", and the Moon \"the lesser light\". The day and the year are both measured by its rhythm. In your chart the Sun speaks of your core: the warmth inside you, the light that makes you who you are."},
{id:"p_ay",n:"Moon",t:"The Moon: Kamer",k:"Our neighbour, who borrows its light from the Sun and counts time with its face.",m:"Kamer is the old Turkish name for the Moon. Divan poetry calls it the Sun's vizier, and it does take its light from the Sun. In Turkish the word \"ay\" means both this light in the sky and a month of thirty days; for a long time people counted time by its phases. In your chart the Moon speaks of your feelings: what soothes you, and what you need."},
{id:"p_merkur",n:"Mercury",t:"Mercury: Utarid",k:"The fastest planet, named after the messenger of the gods.",m:"Utarid is the old Turkish name for Mercury. The Romans named it after the swift messenger of the gods; the Greeks called it Hermes. It goes round the Sun in 88 days, faster than any other planet. People of old believed that when it met another planet, it took on that planet's character. In your chart Mercury shows how you think and how you put yourself into words."},
{id:"p_venus",n:"Venus",t:"Venus: Zühre",k:"The shepherd's star, both morning star and evening star.",m:"Zühre is the old Turkish name for Venus; country people also call it the shepherd's star. In old texts it is both the morning star and the evening star, and also \"the lesser fortune\". The Romans gave it the name of their goddess of love and beauty; it is the only planet named after a goddess. In your chart Venus shows what you love, and how you love."},
{id:"p_mars",n:"Mars",t:"Mars: Merih",k:"The planet whose red light people of old both respected and approached with care.",m:"Merih is the old Turkish name for Mars; in Persian it was also called Behram, and in Arabic \"the red one\". The Romans gave this red light the name of their god of war; the Greeks called it Ares. The old tradition looked at it a little warily, yet the same strength is also the courage that sets you on your way. In your chart Mars shows your energy, your courage and how you work for what you want."},
{id:"p_jupiter",n:"Jupiter",t:"Jupiter: Müşteri",k:"The largest planet, named after the king of the gods.",m:"Müşteri is the old Turkish name for Jupiter; it was also called Hürmüz. The Romans named it after the king of their gods, the Greeks after Zeus; it is also the largest planet in the solar system. An old verse romance, Mihr ü Müşteri, tells of two devoted friends who carry the names of the Sun and Jupiter. In your chart Jupiter shows where you grow, and through which door your luck comes in."},
{id:"p_saturn",n:"Saturn",t:"Saturn: Zühal",k:"The patient planet, named after the god of time.",m:"Zühal is the old Turkish name for Saturn; the Romans named it after their god of farming and time. It goes round the Sun in about 29 years, the slowest of the planets you can see with the naked eye. Old astrologers thought of it as a heavy planet; yet its slowness speaks of patience, and its weight of work that lasts. In your chart Saturn shows the lessons you learn over time and the things you build to last."}];
return K})();
if(typeof module!=="undefined")module.exports=KUT_EN;
/* Yedi Gök (Seven Heavens) — English texts (V0.8). Same keys as lang_tr.js; rewritten from the warm V0.7.4 Turkish tone.
   Planet, sign and point names arrive as Turkish data keys and are rendered here (PN, PL[..].n). */
var LANG_EN=(function(){
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
const WD=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const SIGNS=["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const LOC=SIGNS.map(s=>"in "+s),DAT=SIGNS.map(s=>"into "+s),ABL=SIGNS.map(s=>"from "+s);
const PN={"Güneş":"Sun","Ay":"Moon","Merkür":"Mercury","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptune","Plüton":"Pluto","Kuzey Düğüm":"North Node","Yükselen":"Ascendant","MC":"MC","Rahu":"Rahu","Ketu":"Ketu"};
const pn=p=>PN[p]||p;
const pS=p=>p==="Güneş"||p==="Ay"?"The "+pn(p):pn(p);/* sentence start: "The Sun moves…" */
const ASPN={"kavuşum":"conjunction","altmışlık":"sextile","kare":"square","üçgen":"trine","karşıt":"opposition"};
const ASPL={"kavuşum":"conjunct","altmışlık":"sextile","kare":"square","üçgen":"trine","karşıt":"opposite"};
const DOM=["yourself, your looks and new beginnings","money, income and what you value","communication, short trips, siblings and neighbours","home, family and inner peace","love, pleasure, creativity and children","daily work, routine and health habits","relationships, partnerships and agreements","shared money, debts and deep feelings","faraway places, learning, beliefs and the big picture","career, reputation and goals","friends, your circle, teams and hopes","rest, your inner world and endings"];
const MH=["The Moon is in your own house: your feelings are clear and your energy is right where it should be. Make time for yourself and take a little care over how you look; start something new, however small. People notice you more easily today.",
"Today your mind is on money, comfort and what you value. Take a look at your spending, put a little aside, or buy yourself something that does you good. Today your sense of security draws partly on having a little ease in your pocket.",
"A lively, chatty day. Messages, short trips, siblings and neighbours come to the fore. Writing, calling and finishing the replies you owe all come easily. Your mind is quick; just try not to scatter yourself.",
"A day turned towards your inner world and your home. Family, chores and rest come first; bold moves out in the world aren't today's job. Spend a calm evening at home, with the people you love or on your own.",
"A day for pleasure, love and creativity. The air is lovely for flirting, hobbies, play and expressing yourself. Spoil yourself a little; your joy spills over onto the people around you.",
"A day for work and order. Finish what has piled up, simplify your list and get back to your healthy habits. Small but steady steps will bring you real relief today.",
"Today the focus is on other people. One-to-one talks, partnerships and relationships come forward; agreeing is easier than usual. Listening will bring you more today than telling your own story.",
"A day when your feelings run deep and tender. Shared money, debts or something that has been gnawing at you may come up; stay away from big risks. Don't wear yourself out, and rest early; tomorrow everything will feel lighter.",
"A day to widen your horizons. Lovely for learning, making plans, connecting with faraway places and having meaningful talks. Step out of the daily rush a little and look at the big picture; it will do you good.",
"A day for your career and for being seen. Focus on your goals; tend to the people above you, official matters and your reputation. The work you do today gets noticed, so show up as your best self.",
"A sociable, hopeful day. Friends, teamwork and new connections do you good. Get in touch with someone you haven't called in a while, or join a group.",
"A quiet, inward day. Rest, gather up loose ends and spend some time alone with yourself. If your energy is low, that's perfectly normal; doing a little and resting well is the best choice today."];
const MHS=["time for you","money and comfort","communication","home and family","pleasure and love","work and routine","relationships","a tender day","wider horizons","career","social","rest"];
const PH=["New Moon","Waxing crescent","First quarter","Waxing gibbous","Full Moon","Waning gibbous","Last quarter","Balsamic Moon"];
const PHT=["Time to plant seeds: set your intention and start something new.","Give strength to what you've begun; the first steps are getting easier now.","Time to decide and act; the obstacle in front of you gets you moving.","Time for fine-tuning and patience; you're getting close to the result.","Feelings run high and your effort becomes visible. A lovely time to finish things and celebrate.","Time to share; pass on what you've learned to others.","Time to look back and let go; clear out whatever has become a weight for you.","Time to rest and close; gather your strength before the new cycle."];
const QN=["New Moon","First quarter","Full Moon","Last quarter"];
/* n: English name. np/ng mirror the Turkish grammar keys (used directly by report.js): np = object form, ng = possessive. */
const PL={"Güneş":{n:"Sun",np:"your natal Sun",ng:"your natal Sun's",acc:"your sense of self and your confidence",tk:"attention and vitality",pv:"this area is your focus now."},
"Ay":{n:"Moon",np:"your natal Moon",ng:"your natal Moon's",acc:"your feelings and your home life",tk:"feelings and mood",pv:"your feelings gather in this area."},
"Merkür":{n:"Mercury",np:"your natal Mercury",ng:"your natal Mercury's",acc:"your mind and the way you communicate",tk:"conversations, news and decisions",pv:"messages, plans and decisions come forward in this area."},
"Venüs":{n:"Venus",np:"your natal Venus",ng:"your natal Venus's",acc:"your relationships and your pleasures",tk:"love, pleasure and money",pv:"this area holds pleasure, harmony and a chance with money."},
"Mars":{n:"Mars",np:"your natal Mars",ng:"your natal Mars's",acc:"your will and your energy",tk:"energy, courage and competition",pv:"your energy runs high in this area; don't rush, and stay out of arguments."},
"Jüpiter":{n:"Jupiter",np:"your natal Jupiter",ng:"your natal Jupiter's",acc:"your beliefs and your opportunities",tk:"growth and opportunity",pv:"this area is growing; stay open to the chances that come."},
"Satürn":{n:"Saturn",np:"your natal Saturn",ng:"your natal Saturn's",acc:"your responsibilities and the order of your life",tk:"responsibility and patience",pv:"this area asks you for responsibility and patience."},
"Uranüs":{n:"Uranus",np:"your natal Uranus",ng:"your natal Uranus's",acc:"your need for freedom",tk:"sudden change and liberation",pv:"surprises and change are moving through this area."},
"Neptün":{n:"Neptune",np:"your natal Neptune",ng:"your natal Neptune's",acc:"your dreams and your intuition",tk:"inspiration and uncertainty",pv:"there is inspiration here, though it's hard to see everything clearly."},
"Plüton":{n:"Pluto",np:"your natal Pluto",ng:"your natal Pluto's",acc:"matters of power and control",tk:"deep transformation and renewal",pv:"a deep, slow transformation is under way in this area."},
"Kuzey Düğüm":{n:"North Node",np:"your natal North Node",ng:"your natal North Node's",acc:"the direction of your life"},
"Yükselen":{n:"Ascendant",np:"your Ascendant",ng:"your Ascendant's",acc:"the way you come across and your new beginnings"},
"MC":{n:"MC",np:"your MC",ng:"your MC's",acc:"your career and your reputation"}};
/* tk values are all plural compounds ("x and y"), so the second sentence takes a plural verb */
function aspSentence(tr,nat,type){const a=PL[tr],b=PL[nat],tk=cap(a.tk),T=pS(tr),N=b.n;
 if(type==="kavuşum")return `${T} is passing over your natal ${N}. ${tk} touch ${b.acc} directly.`;
 if(type==="üçgen")return `${T} forms a trine to your natal ${N}. ${tk} support ${b.acc} with ease.`;
 if(type==="altmışlık")return `${T} forms a sextile to your natal ${N}. ${tk} offer a small chance to nurture ${b.acc}.`;
 if(type==="kare")return `${T} forms a square to your natal ${N}. ${tk} put a little strain on ${b.acc}; use that tension well and it will move you forward.`;
 return `${T} stands opposite your natal ${N}. You need to find a balance between ${a.tk} and ${b.acc}; this often comes to you through another person.`}
const SIGNT=[["bold, direct and quick","taking action and being first"],["calm, patient and steady","security, comfort and results you can hold in your hands"],["curious, quick-thinking and chatty","learning, talking and variety"],["sensitive, protective and loyal","belonging and protecting the people you love"],["warm, proud and generous","being seen, being appreciated and creating"],["meticulous, analytical and helpful","being useful and putting things in order"],["gentle, fair and harmonious","balance, beauty and good relationships"],["intense, deep and determined","going deep and forming real bonds"],["optimistic, free-spirited and outspoken","exploring, learning and finding meaning"],["serious, disciplined and ambitious","building something solid and reaching your goal"],["independent, inventive and original","staying free and thinking differently"],["sensitive, intuitive and dreamy","feeling, dreaming and connecting"]];
/* Vedic */
const TARAT=["The day of your own star: your feelings run strong and your body is sensitive. Vedic tradition sees it as a day to turn back to yourself; don't rush important matters. Plenty of water, a gentle pace and an early night will do you good.",
"The star of plenty. A supported day for money, shopping and new ventures. Ask for a payment you've been putting off, or make that small money decision you've been holding back.",
"The star of obstacles. A day when things may stall or run late; if you can, put off big decisions, signatures and journeys. If your plan stalls, don't force it; wait for the next day.",
"The star of peace and healing. A lovely day for rest, home tasks and looking after yourself. Your body and mind want to recover; let them.",
"The star of resistance. Friction and stubbornness with people may come up. Stay out of arguments; even if you're right, don't raise your voice. Getting on with your work quietly, on your own, will get more done.",
"The star of success. Work aimed at a goal pays off; a strong day to finish or begin something important. Be ready to see your effort rewarded.",
"The heavy star. You may tire quickly today; take care to protect what you have. Don't start new work or take risks. Vedic tradition suggests staying calm on this day and doing someone a kindness.",
"The star of friends. Helping each other and good relations come forward; good for working together, meeting up and making peace. People will be warmer towards you today.",
"The closest friend star. Support, harmony and luck; in the Vedic calendar, one of the best days for important steps. If you're going to ask for something or make an offer, do it today."];
const TARATR=["birth","plenty","obstacles","peace","resistance","success","hardship","friend","close friend"];
const CHANDRA="Chandrashtama: the Moon is in the 8th house from your Moon sign. Vedic tradition sees this as a day when feelings are tender and things can easily stall; put off important beginnings and rest.";
const VARA=["Sun day: leadership and official matters.","Moon day: feelings, family and rest.","Mars day: courage and getting things done; stay out of arguments.","Mercury day: messages, trade and learning.","Jupiter day: learning, advice and good deeds.","Venus day: love, art and pleasure.","Saturn day: discipline, hard work and patience."];
const GOCH={"Güneş":["ease with your reputation, your energy and official matters.","you may tire quickly; go gently with people in authority."],"Mars":["courage, an edge over rivals and the strength to finish things.","don't rush; watch out for arguments and absent-mindedness."],"Merkür":["success in trade, messages and learning.","there may be misunderstandings and delays; check your documents."],"Venüs":["pleasure in love, comfort and money.","there may be a little coolness in love, or some needless spending."],"Jüpiter":["growth, luck and kind-hearted people.","expectations are high and results may come late; don't overdo it."],"Satürn":["the reward for your effort, and gains that last.","there is weight and delay; a period that asks for patience."],"Rahu":["unusual opportunities, and your ambition paying off.","confusion and wanting too much; stay realistic."]};
const DTH={"Ketu":"turning inward, letting go and the spiritual life","Venüs":"relationships, comfort, art and money","Güneş":"authority, career and being seen","Ay":"feelings, home, dealing with the public and changeability","Mars":"energy, courage, property and competition","Rahu":"ambition, the foreign and the unusual, and fast change","Jüpiter":"knowledge, growth, teachers and luck","Satürn":"discipline, effort, responsibility and things built to last","Merkür":"intelligence, trade, communication and learning"};
const NAKT=["quick, healing, the star of new beginnings","intense, a bearer of burdens, the star of transformation and responsibility","sharp, cleansing, a brave star of fire","attractive, fertile, creative and with an eye for beauty","curious, searching, a wandering soul","stormy, clever, pulling down the old to build again","hopeful, homecoming, the star of renewal","nourishing, protective, the most blessed nakshatra","intuitive, strategic, deep and mysterious","noble, true to its roots, the star of leadership","joyful, creative, the star of love and rest","loyal, helpful, the star of lasting partnership","skilful, making things with its hands, practical","bright, a designer who creates beautiful things","independent, flexible, free as the wind","ambitious, focused on the goal, determined","friendly, loyal, successful in faraway places","protective, ready to take responsibility, strong","going to the root, a researcher, the star of deep change","undefeated, persuasive, cleansing","lasting victory, principled and honest","listening, learning, passing knowledge on","rhythmic, rich, musical and sociable","healing, mysterious, an independent thinker","passionate, idealistic, transforming","deep, patient, wise and serene","guide of travellers, compassionate, completing the cycle"];
/* Chinese */
const TGT=["A time to lean on your own strength. Working independently and standing together with your peers does you good; competition and stubbornness may rise too. Make your own decisions, but respect other people's space as well.",
"A time of sharing and rivalry. Your social energy is high; with money and what's rightfully yours, though, take care. Protect your share in partnerships and don't get swept into needless spending. Don't lend money; keep a firm hold on your purse.",
"A time of pleasure and creativity. Ideal for making things, good food, hobbies and expressing yourself freely. In this period, acting as your heart tells you brings you luck.",
"A time of expression and new ideas. Your ideas are bright and your words are sharp. Don't argue with authority or push against the rules. Put your creativity to work, and soften what you have to say.",
"A time of opportunity and movement. Good for unexpected gains, trade and social connections. See the opportunity, but remember that money that comes quickly can go just as quickly.",
"A time of steady income and responsibility. Your effort is rewarded; good for budgeting, planning and solid steps. The patient and orderly come out ahead.",
"A time of pressure and challenge. A period that takes courage; you may need to face a difficult situation. Don't be too hard on yourself, know your limits and don't let conflict grow.",
"A time of order and good standing. Good for official matters, rules, managers and responsibilities. Being straight and honest brings you lasting respect.",
"A time of intuition and turning inward. Good for research, unusual knowledge and working alone. Step back from the crowd a little and listen to your inner voice.",
"A time of support and learning. Good for mentors, family elders, paperwork and rest. Don't hesitate to ask for help; support comes easily in this period."];
/* RELT: reading.js puts the animal name in front of a lower-cased copy ("Pig clashes with…") and also shows it alone, so each starts with a verb */
const RELT={clash:["Clashes with your day branch (冲): sudden changes, movement and some friction in relationships may come up. Put important decisions off for now.","Clashes with your year branch: there may be unexpected changes in your circle, your family or your social plans."],combine:["Forms a secret friendship with your day branch (六合): harmony, agreement and closeness.","Forms a secret friendship with your year branch: support from the people around you."],harm:["Has hidden friction with your day branch (害): small hurts and misunderstandings may come up.","Has hidden friction with your year branch: small hurts may come up in your circle."],harmony:["Forms a triple harmony with your day branch (三合): working together and flow.","Forms a triple harmony with your year branch: an easy flow with the people around you."],same:["Repeats your day branch (伏吟): old matters may come up again.","Repeats your year branch: an old matter may return."]};
const STAR={peach:["Peach Blossom","charm, attention and romance grow."],noble:["Noble Helper","unexpected support and helpful people."],horse:["Travelling Horse","movement, travel and change."],acad:["Academic Star","lucky for learning, exams and writing."]};
const DMT=["a great tree: upright, eager to grow, a pioneer with principles","vine and flower: flexible, adaptable, growing through relationships","the sun: warm, generous, lighting up everyone and easy to see","candlelight: sincere, intuitive, focused and inspiring","a mountain: solid, reliable, protective and patient","garden soil: nurturing, fertile, practical and easy-going","sword and steel: determined, brave, fair and sharp","a jewel: elegant, meticulous, with an eye for beauty, precious","ocean and river: powerful, free, always moving and broad-minded","rain and dew: intuitive, quiet, nurturing and clever"];
const ANIT=["clever, quick, spotting opportunities","hard-working, patient, reliable","brave, passionate, a leader","gentle, diplomatic, graceful","strong, charismatic, assertive","wise, intuitive, strategic","free, energetic, sociable","creative, kind, with an eye for beauty","clever, fun, versatile","meticulous, honest, hard-working","loyal, fair, protective","generous, good-hearted, fond of life's pleasures"];
/* Japanese (Nine Star Ki) */
const KT=["","flexible, intuitive and adaptable; like water, you adapt to hard conditions.","hard-working, patient and supportive; the earth that makes things grow through effort.","energetic, quick and inventive; the young tree that takes the first step.","harmonious, reliable and a good communicator; connections that spread like the wind.","a strong leader who stands at the centre; the earth that transforms everything.","honourable, responsible and focused on goals; the sky that looks down from above.","sociable, cheerful and talkative; the metal that enjoys life.","determined, a saver who gives change its direction; solid as a mountain.","bright, intuitive and with an eye for beauty; the fire that loves to be seen."];
const PALT=["Centre palace (\"all eight directions closed\"): a time of stillness and looking back. Care and preparation rather than big beginnings.","Northwest palace: an active, ambitious period; support from those above you and luck at work.","West palace: harvest, money, pleasure and love; keep your spending in proportion.","Northeast palace: change and a turning point; home, property and rebuilding.","South palace: the peak; attention, honour and being seen. Secrets and partings may also come to light.","North palace: rest and low energy; a time to plant seeds for the new cycle.","Southwest palace: preparation and hard work; a time to lay foundations patiently.","East palace: beginnings and a leap forward; new projects and quick progress.","Southeast palace: trust, connections, talk of marriage and faraway places; things fall into place."];
const KRT={gen:["nourishes you","The day's star nourishes you: a day of support and luck. You can set an important step for today; things will flow more easily than you expect."],same:["shares your element","The day's star shares your element: a harmonious, easy day. When you act like yourself, everything falls into place."],drain:["draws on your energy","Today you're the one giving your energy: a day of helping and serving. Support others without wearing yourself out, and keep the evening for rest."],ctrlByMe:["is under your influence","You're steering the day, but it takes effort. If you don't get stubborn and don't leave things half done, you'll see results."],ctrlMe:["challenges you a little","The day's star challenges you a little: take care and put big tasks off. Stepping back today isn't weakness; it's a wise choice."]};
/* Numerology */
const NUM={1:["beginning","Start something new; take the first step. Be the one who goes first today; you don't need anyone's approval.","A month of new beginnings: take the first step. The first half of the month is especially good for starting a project you've put off.","The first year of a new nine-year cycle: time to plant seeds.","Leader and pioneer: the one who opens their own path."],
2:["cooperation","Be patient, work together, listen. Today adapting gets you further than pushing; small gestures open big doors.","A month of relationships and cooperation: don't rush. Partnerships and one-to-one bonds come forward; patience pays off.","A year of partnership and patience.","Diplomat: harmony, cooperation and intuition."],
3:["expression","Talk, write, get out among people; let your creativity show. Your joy is catching; a get-together or something you share will liven up the day.","A sociable, creative month. Invitations, get-togethers and chances to express yourself grow.","A year of expression, creativity and sociability.","Communicator: creativity, expression and joy."],
4:["order","Plan, organise, finish your work. Discipline pays off today; closing what's half done will ease your mind.","A month of work and order: lay foundations. Good for bringing order to home, work and health; tiring but productive.","A year of hard work and laying foundations.","Builder: order, effort and reliability."],
5:["change","Be flexible; stay open to surprises and new experiences. Stepping outside your routine does you good, but take care with sudden decisions.","A lively month: travel and change. Stay open to unplanned turns; being flexible pays off.","A year of change, freedom and movement.","Free spirit: change, experience and movement."],
6:["responsibility","Make time for your home, your family and the people you love. Supporting someone or caring for your home will bring you peace today.","A month of responsibility and relationships. Family and home are in focus; someone may need your support.","A year of home, family, responsibility and commitment.","Protector: family, responsibility and compassion."],
7:["turning inward","Think, explore, spend a little time alone; don't decide in a hurry. Today, silence will whisper the right answer to you.","A month of turning inward and research. Don't expect quick results; a good month for learning and reflecting.","A year of research, turning inward and deepening your craft.","Seeker: depth, knowledge and turning inward."],
8:["power","A day of decisions and results in money and work. Use your strength and negotiate, but keep your balance.","A month of power and results: work and money come forward. Time to ask for what your effort is worth and to make important decisions.","A year of harvest, money and power.","Manager: power, money and getting results."],
9:["completion","Finish, let go, clear out; don't start anything new. The best day to leave behind something that wears you out.","A month of closing: let the old go. Finish what's half done and make room; save new beginnings for next month.","The last year of the cycle: completing and letting go.","Humanitarian: completion, compassion and the big picture."],
11:["intuition","Trust your intuition; a day of inspiration. Write down the ideas that come to you; today your intuition is quicker than your logic.","A month of inspiration. Your intuition is strong; creative and spiritual work comes forward.","Master year 11: inspiration and intuition.","Master number 11: intuition, inspiration and guidance."],
22:["master builder","Think big, build solid. A strong day to lay the foundation of a long-term plan.","A month of big undertakings. A strong period for building things that last.","Master year 22: a year for building big things.","Master number 22: the master builder who raises great structures."],
33:["teacher","Share and teach. Passing on what you know to someone will do you good too.","A month of teaching. A period that grows the more you share.","Master year 33.","Master number 33: teacher and healer."]};
const PERS={ay:"Moon sign",yuk:"Rising sign",bati:"Western",vedik:"Vedic",cin:"Chinese",japon:"Japanese",num:"Numerology",hepsi:"All in one"};
const TOP={ask:"Love",is:"Work",para:"Money",sag:"Energy"};
const TOPS={ask:"Love",is:"Work",para:"Money",sag:"Energy"};
/* 5 levels (1–5 dots), 2–3 sentences each; the first sentence is also shown alone, so it stands on its own */
const TLVL={
 ask:["Love feels a little tense right now. Touchiness, misunderstandings and a sense of distance can arise easily. Save big talks and important decisions for a calmer day; small, warm gestures say far more than words now.",
  "Love feels tender right now; expectations may not be met and small bumps may appear. Be patient, and listen to the other person first. If you want to take an important step, wait for the supported days.",
  "Love feels calm and steady; no big ups and downs are expected. A lovely time to nourish your relationship and plan small pleasures together. There's no special push towards meeting someone new, but nothing is in the way either.",
  "Love feels warm and supported; it's easy to grow closer and say how you feel. Plan a date and add small surprises to your relationship. If you're single, you'll be noticed more easily when you're out among people.",
  "A beautifully supported time for love: your charm is high and the chance of it being returned is strong. The best time for flirting, a first move, an important talk or a new step in your relationship. Don't put the chance off."],
 is:["Work feels challenging right now: delays, friction and unexpected obstacles may come up. If you can, put off critical decisions, signatures and new beginnings. For now, looking after what you have matters more than growing it.",
  "A time to move carefully at work. Check details twice, be clear in your messages, and think before you promise. Keep up your routine; save big moves for the supported days.",
  "Work is moving at its usual pace; routine tasks are going smoothly. Good for planning, getting organised and finishing what's half done. No special tailwind, but nothing is in the way either.",
  "A productive time for work: you can bring your plans to life and see your effort rewarded. Good for meetings, proposals and new tasks. Don't shy away from being seen.",
  "A very strong time for work: a time to be seen, to be supported and to get results. One of the best periods for important talks, a proposal, a promotion or starting a new job. Keep your goals big."],
 para:["A time to take care with money: an unexpected expense or a late payment may come up. Stay away from big deals, lending money and risky ventures. For now, protecting your budget is your biggest gain.",
  "A time to be careful with money. Stick to your budget and put impulse buys off. Check payments and contracts carefully.",
  "Money feels balanced and steady. Look over your income and spending, and put a little aside. There's no big opportunity in sight, and no big strain either.",
  "A supported time for money: gains, good buys and useful agreements are possible. Ask for what you're owed, talk prices, make a sale. Make the most of the chances, but keep a sense of measure.",
  "A very strong time for money: gains, opportunities and good deals come forward. One of the most supported times for a sale, a new source of income or an important purchase. Still, make your decisions with care."],
 sag:["Your energy is low right now: you may feel tired, sleep poorly or lack motivation. Put rest first, don't push yourself, and lighten your schedule. A little gentle, regular movement is best for now.",
  "Your energy comes and goes right now; you may feel fine one day and tired the next. Look after your sleep, your meals and your daily rhythm. Spread heavy schedules over the supported days.",
  "Your energy is at its usual level. Keeping to your current routine is enough; no big rise or dip is in sight. Short walks and regular sleep keep you balanced.",
  "Your energy is good right now; moving, exercising and spending time outdoors come easily. A good time to strengthen healthy habits. You can also use this energy to finish things you've been putting off.",
  "Your energy is running very high: your vitality and enthusiasm are strong. An ideal time to start a new sport or health routine. Just take care not to overdo it."]};
const SAGNOT="The Energy heading describes your rhythm of rest and movement; it isn't a medical prediction. For any health decisions, talk to your doctor.";
/* a planet passing through a house: short effect phrase (houses 1–12); report.js adds the full stop */
const HT={
 "Güneş":["your vitality and self-confidence are high","money and income are in focus","messages, short trips and learning move quickly","home and family come first","pleasure, love and creativity shine","your work routine and health habits are in focus","relationships and partnerships are in focus","shared money and deeper matters are on your mind; your energy may dip","learning, travel and big plans","your career and visibility are at their peak","friends, teams and chances to earn","rest and your inner world; your energy is low"],
 "Venüs":["your charm and sense of harmony grow","money and happy shopping are supported","sweet words and pleasant get-togethers","peace at home and making it lovely","love, flirting and pleasure are supported","harmony and small pleasures at work","harmony and closeness in your relationships","intimacy deepens; support through shared money","joy from faraway places or on a journey","warmth and support at work","meeting people and gains among friends","hidden feelings and quiet romance"],
 "Mars":["your energy is high, but go easy on haste and anger","spending speeds up","sharp words and busy roads; speak calmly","tension at home, or energy for repairs","passion rises, and so does rivalry","lots of work; mind your tiredness","stay out of arguments in your relationship","risky ventures and tiredness; take care","bold plans and journeys","a leap forward and competition in your career","movement and shared goals in your team","your energy turns inward; make time to rest"],
 "Jüpiter":["personal growth and optimism","income and material growth","chances through learning, writing and the people close by","growth in home, family and property matters","luck in love, pleasure and creativity","support at work, recovery in health","luck in relationships and partnerships","support from shared resources and credit","learning, life abroad and the big picture","a rise in your career","your circle, your team and your income grow","inner peace and unseen protection"],
 "Satürn":["responsibility weighs more; take care to rest","a time for a tight budget","seriousness and effort in communication","more responsibility in home and family matters","seriousness in love, fewer indulgences","your workload grows; don't tire your body out","a test and commitment in relationships","care with debts and shared money","discipline in learning and beliefs","rising through effort in your career","being choosy about your circle; long-term gains","tiredness and stepping back; give yourself permission to rest"]};
/* why-texts */
const PNAT={"Güneş":"The Sun brings light and attention to the area it's in; those matters naturally move to the centre of your life.",
 "Venüs":"Venus carries harmony, pleasure and charm into the area it passes through; things flow more sweetly and easily there.",
 "Mars":"Mars brings energy and speed to the area it passes through; it gets things moving, but it can also bring haste, friction and tiredness.",
 "Jüpiter":"Jupiter enlarges and opens doors; the house it's in is where opportunities come from for about a year.",
 "Satürn":"Saturn slows things down and tests them; in its house it asks for effort, patience and responsibility, and its reward comes late but lasts."};
const PTOP={
 "Güneş":{ask:["In love it becomes easier to be seen and to express yourself; don't hesitate to make the first move.","Watch out for clashes of pride in your relationship; choose understanding over being right."],is:["You're more visible at work; good for showing your effort and talking to those above you.","Your attention at work may be scattered; simplify your priorities."],para:["You're paying more attention to money; a good time to look over your income and spending.","Keep an eye on your spending; put big purchases off."],sag:["Your vitality is high; sport and time outdoors do you good.","With the Sun's light turned inward, your energy may dip; put sleep and rest first."]},
 "Venüs":{ask:["Your charm grows; a lovely time for dates, flirting and sweetening your relationship.","Your feelings turn inward; small, quiet gestures show your love best."],is:["There's harmony and goodwill at work; good for teamwork and negotiating.","Pleasure may take the lead at work; keep hold of your discipline."],para:["Money brings happy chances and good buys; spending on treats may grow too.","Keep an eye on spending for pleasure."],sag:["Good for looking after yourself, good food and rest.","Don't let comfort turn into idleness."]},
 "Mars":{ask:["Passion and courage rise; they give you the push to open up to someone you like.","Arguments and impatience may come up in your relationship; steer clear of harsh words."],is:["Your energy and competitive edge at work are high; good for finishing hard tasks.","Haste and friction could spoil things; stay out of arguments."],para:["There's a chance to move quickly with money, but don't take needless risks.","Sudden, impulsive spending may grow; stick to your budget."],sag:["Your energy is high; ideal for sport, but don't overdo it.","You may feel tired and tense; take care, and don't skip your rest."]},
 "Merkür":{ask:["Messages and chats nourish your relationship; good for opening your heart.","Misunderstandings may happen; have important talks face to face."],is:["Messages, meetings and agreements get easier.","There may be communication hiccups and delays; check your documents."],para:["Good for trade, negotiating and shopping.","Read bills and contracts carefully."],sag:["Your mind is lively; walks and light movement do you good.","Your mind may tire and sleep may be harder to find; cut back on screen time."]},
 "Jüpiter":{ask:["The door of luck is open for love: new meetings and a growing relationship are supported.","Expectations run high; don't let things get overblown in your relationship."],is:["Growth, promotion or new job chances at work; supportive people turn up.","Don't take on too much; be mindful of the promises you make."],para:["One of the most supported areas for gains and material growth.","Too much optimism may push your spending up."],sag:["There's support for recovery and healing; starting healthy habits gets easier.","Take care not to overdo it: with food, work or spending."]},
 "Satürn":{ask:["Seriousness and commitment come into your relationship; good for lasting steps.","There may be distance, coolness or a test in love; patience and honest talk help."],is:["At work, effort brings you lasting results; good for long-term plans.","Work feels heavy and slow; break your tasks into small pieces."],para:["Long-term saving and steady income are supported.","A tight-budget time for money; trim the costs you don't need."],sag:["A disciplined daily routine does you good.","You may feel tired and heavy; keep up your sleep and rest routine."]}};
const DSTX=["","A One White Water day: it carries the energy of intuition, closeness and rest. Good for deep conversations and quiet work.","A Two Black Earth day: it carries the energy of effort and support. Good for patient work, home tasks and helping others.","A Three Jade Wood day: it carries the energy of beginnings and speed. Starting something new and getting moving come easily.","A Four Green Wood day: it carries the energy of trust and connection. Good for relationships, agreements and reaching out to faraway places.","A Five Yellow Earth day: it carries strong but heavy energy. Don't make big changes; gather up what's already in your hands.","A Six White Metal day: it carries the energy of responsibility and leadership. Good for important meetings and official matters.","A Seven Red Metal day: it carries the energy of pleasure, money and conversation. Good for meeting up, shopping and celebrating.","An Eight White Earth day: it carries the energy of change and building up. Good for property, saving and reorganising.","A Nine Purple Fire day: it carries the energy of being seen and of intuition. It's easy to catch attention, but arguments and partings may also come to light."];
const VARAX=["Sun day (Sunday): a day for leadership, official matters and being seen. In Vedic tradition, things to do with authority come more easily today.","Moon day (Monday): feelings, family and rest come forward. Good for tending close relationships and the home.","Mars day (Tuesday): the energy of courage and getting things done. Good for physical work and competition, but stay out of arguments.","Mercury day (Wednesday): a day for messages, trade and learning. Agreements, shopping and paperwork come more easily.","Jupiter day (Thursday): a day for learning, advice and good deeds. Good for taking steps on money and growth.","Venus day (Friday): a day for love, art and pleasure. The loveliest day of the week for a date, a gift and making time for beautiful things.","Saturn day (Saturday): a day for discipline, hard work and patience. Good for long-term tasks, heavy for leisure plans."];
const LOVEX={E:"In Chinese tradition, the wealth stars (偏財, 正財) stand for the partner in a man's chart. On the days and months when this star arrives, love comes alive, and meeting someone and growing closer get easier.",K:"In Chinese tradition, the authority stars (七殺, 正官) stand for the partner in a woman's chart. On the days and months when this star arrives, love comes alive, and meeting someone and growing closer get easier."};
const NUMT={1:{ask:"In love, be the one who makes the first move; good for meeting someone new.",is:"Strong energy for starting a new project or job.",para:"Good for starting a new income idea; deciding on your own comes easily.",sag:"Good for starting a new sport or health habit."},
2:{ask:"In love, gentleness and listening pay off; a harmonious energy for your relationship.",is:"Teamwork and cooperation come forward; don't rush.",para:"Partnership and sharing are in focus; let big decisions wait.",sag:"Emotional sensitivity may show in your body; a calm pace does you good."},
3:{ask:"A sociable, cheerful energy; good for flirting and fun dates.",is:"You shine in presentations, writing and communication.",para:"Spending on treats may grow; chances may come from social settings.",sag:"Joy and movement lift your energy; try not to scatter yourself."},
4:{ask:"In love, trust and stability come forward; solid steps rather than romance.",is:"Planned, disciplined work pays off.",para:"Good for budgeting and regular saving.",sag:"Very good for building a regular routine; watch out for overwork."},
5:{ask:"A lively energy full of surprises; a good chance of meeting new people.",is:"Change and flexibility are needed; stay open to unexpected chances.",para:"Watch out for sudden spending and risky decisions.",sag:"Movement and travel do you good; an irregular rhythm can tire you."},
6:{ask:"Home, family and commitment come forward; a warm, protective energy for your relationship.",is:"Time to take responsibility and support others.",para:"Spending on home and family may come up.",sag:"Care for yourself as much as you care for others."},
7:{ask:"An inward energy; your wish to be alone may feel like distance in a relationship.",is:"Good for research, learning and deep thinking; don't expect quick results.",para:"Don't rush money decisions; look into things and wait.",sag:"Rest, sleep and quiet are this number's medicine."},
8:{ask:"A strong, determined energy; watch the urge to take control in your relationship.",is:"Strong energy for getting results, leading and making important decisions.",para:"The strongest number for money and business decisions; a chance for gains and agreements.",sag:"A fast pace may tire you; use your strength in balance."},
9:{ask:"An energy of closing and forgiving; good for putting an old matter to rest.",is:"Finish what's half done; don't start new work.",para:"Time to clear out the old; not a good time for new investments.",sag:"An energy of letting go and clearing out; tiredness is normal, so rest."}};
NUMT[11]=NUMT[2];NUMT[22]=NUMT[4];NUMT[33]=NUMT[6];
const GOCHX=(p,h,g)=>`${cap(GOCH[p][g?0:1])} In Vedic tradition, ${pn(p)} in the ${h}${ord(h)} house counted from your Moon sign is seen as ${g?"bringing good results":"challenging"}.`;
/* summary paragraph templates */
const SUM={pos:(t,lab)=>`The strongest support for ${String(t).toLowerCase()}: ${lab}.`,neg:lab=>`What makes it a little harder: ${lab}.`,none:"Nothing strong is touching this right now; everything is following its usual course.",
 bestD:d=>`Your most supported days are ${d}.`,hardD:d=>`Days to go a little more carefully: ${d}.`,bestM:m=>`Your best months are ${m}.`,hardM:m=>`Months to go more carefully: ${m}.`,next:d=>`In the coming days, your best day for this is ${d}.`,
 tip:{ask:"If you're planning an important date or talk, choose a supported time.",is:"Put important meetings, proposals and new starts at supported times.",para:"Save buying, selling, collecting payments and price talks for supported times.",sag:"Spread busy schedules over supported times; at harder times, put rest first."}};
function ord(n){const v=n%100;return v>=11&&v<=13?"th":n%10===1?"st":n%10===2?"nd":n%10===3?"rd":"th"}
const H=h=>`${h}${ord(h)}`;
/* short reason labels: no colon inside (reading.js brief() cuts the label at the first ":" ";" "·") */
const R_={moonH:h=>`Moon in the ${H(h)} house (${MHS[h-1]})`,plH:(p,h)=>`${pn(p)} in the ${H(h)} house: ${HT[p][h-1]}`,asp:(tr,nat,type)=>`${pn(tr)} ${ASPL[type]||type} natal ${PL[nat]?PL[nat].n:pn(nat)}`,
 tara:(ta,nm)=>`Moon in ${nm} tara (${TARATR[ta]})`,chandra:"Chandrashtama day",goch:(p,h,g)=>`${pn(p)} in the ${H(h)} house from your Moon sign (${g?"supportive":"challenging"})`,vara:wd=>VARA[wd].split(":")[0],sadeSati:"Sade Sati period",tg:(nm,zh)=>`${nm} (${zh}) influence`,
 rel:(r,y)=>`${{clash:"Clash",combine:"Secret friendship",harm:"Hidden friction",harmony:"Triple harmony",same:"Repeat"}[r]} with your ${y?"year":"day"} branch`,star:k=>STAR[k][0],kr:k=>`The day's star ${KRT[k][0]}`,ds:nm=>`The day's star ${nm}`,
 pal:(p,y)=>`${p} palace of the ${y?"year":"month"}`,num:(lbl,n)=>`Personal ${{"gün":"day","ay":"month","yıl":"year"}[lbl]||lbl} ${n} (${NUM[n]?NUM[n][0]:""})`,sysTop:(sys,txt)=>`${sys}: ${txt}`};
/* yearly texts */
const NUMY={1:"A new nine-year cycle begins. The seeds you plant now shape the years ahead: the right year for a new job, new habits and a new direction. Move on your own, and take the step you've been putting off.",
2:"A year of patience and cooperation. What you began last year grows slowly; relationships, partnerships and details come forward. Listening gets you further than pushing.",
3:"A year of expression and sociability. Good for writing, talking, creating and being seen. Try not to scatter yourself; gather your energy into a few projects.",
4:"A year of work and laying foundations. Ideal for order, budgeting, a health routine and building something solid. Tiring, but the results last.",
5:"A year of change and freedom. Travel, moving house, new people and unexpected chances. Be flexible, but don't make scattered decisions.",
6:"A year of responsibility, home and relationships. Family, home life, commitment and supporting others come forward. Relationships grow more serious.",
7:"A year of turning inward and deepening your craft. Research, learning, a spiritual search and listening to yourself. A year of depth rather than quick gains.",
8:"A year of power, money and results. Your effort is rewarded: promotion, big work and money decisions. Use your strength in balance.",
9:"The closing year of the cycle. Finish what needs to end, sort through your belongings and relationships, and make room. Save big new beginnings for next year.",
11:"Master year 11: a year of inspiration and intuition. It carries the patience of 2, at a higher vibration; go easy on your nerves.",
22:"Master year 22: a year for building big things. It carries the effort of 4 on a larger scale; good for a work that lasts.",
33:"Master year 33: a year of teaching and healing."};
const TAISUI={same:"The year of your own sign (本命年): a year of change and tests; tradition advises care and simplicity this year.",clash:"A year that clashes with your sign (沖太歲): a move, a change of job or unexpected changes in relationships may come; take care with sudden decisions.",harm:"A year of hidden friction with your sign (害太歲): go gently with small hurts and gossip.",combine:"A secret-friend year for your sign (六合): a supportive, harmonious year.",harmony:"A triple-harmony year for your sign (三合): support and flow from the people around you.",none:"The year's animal is neutral towards your sign: no special clash or harmony."};
const YRELT={same:"The year branch matches your day branch: old matters come up again.",clash:"The year branch clashes with your day branch: a year of change at home, in relationships or in the way you live.",harm:"The year branch has hidden friction with your day branch: small hurts in close relationships.",combine:"The year branch is a secret friend of your day branch: harmony and support in close relationships.",harmony:"The year branch is in triple harmony with your day branch: things move along in a good flow."};
const ECL={"Güneş":"a door to a new beginning opens","Ay":"a closing, a result or an emotional high point"};
const ETYPE={total:"total",annular:"annular",partial:"partial",penumbral:"penumbral",hybrid:"hybrid"};
const BRIEF_ABL={ay:"your Moon sign reading",yuk:"your rising sign reading",bati:"your Western chart",vedik:"your Vedic chart",cin:"your Chinese chart",japon:"your Nine Star Ki chart",num:"your numbers"};
const BRIEF={title:"In short",
 mood:{gun:["Today is a little tiring; go slowly and gently.","Today is a balanced, calm day.","Today the flow is on your side."],hafta:["This week asks for patience; take your steps slowly.","This week feels balanced and calm.","This week the flow is on your side."],ay:["This month asks for patience; don't be too hard on yourself.","This month feels balanced and calm.","This month the flow is on your side."],yil:["This year asks for effort and patience.","This year feels balanced; the ups and downs stay within normal measure.","This year the flow is mostly on your side."]},
 best:t=>`Your brightest area is ${t}.`,why:f=>`The reason: ${f}.`,whyP:k=>`This is backed up by ${BRIEF_ABL[k]} too.`,
 worst:t=>`${t} needs a little care.`,whyN:f=>`Behind it: ${f}.`,whyNP:k=>`You can see this in ${BRIEF_ABL[k]} too.`,
 calm:{gun:"Nothing seems to be pushing against you; live the day at your own pace.",hafta:"Nothing seems to be pushing against you; live the week at your own pace.",ay:"Nothing seems to be pushing against you; live the month at your own pace.",yil:"Nothing seems to be pushing against you; live the year at your own pace."},
 mild:t=>`There may be small ripples around ${String(t).toLowerCase()}, but nothing serious.`,
 use:x=>`Make the most of it: ${x}.`,
 bestAct:{ask:"make time for the people you love, open your heart, plan a date",is:"finish an important task, make your offer, let yourself be seen",para:"look over your budget, ask for what you're owed, negotiate well",sag:"move a little, sleep well, look after your body"},
 worstAct:{ask:"Don't let small hurts grow; let touchiness go.",is:"Don't rush big decisions and signatures.",para:"Don't get carried away by impulse spending, and don't lend money.",sag:"Don't wear yourself out, and don't put off rest."},
 flat:"No area stands out; keep to your routine and move forward in small steps.",
 days:(b,w)=>`Your best day is ${b}${w?`, and the day to be most careful is ${w}`:""}.`,months:(b,w)=>`Your best months are ${b}${w?`; the months to go more carefully are ${w}`:""}.`};
const UI={kinds:{gun:"Daily",hafta:"Weekly",ay:"Monthly",yil:"Yearly",dogum:"Birth chart"},
 yearMood:"The year's mood",topics:"Love, work, money, energy",why:"Why so?",summary:"Summary",best:"Most supported",hard:"Go carefully",bestDays:"Most supported days",hardDays:"Days to go carefully",bestMonths:"Most supported months",hardMonths:"Months to go carefully",
 monthly:"Month by month",general:"General",showGeneral:"Show the general reading too",yearFx:"The year's main influences",slow:"Slow planets",eclipses:"Eclipses",retro:"Retrogrades",sr:"Solar return (birthday chart)",prof:"House of the year (profection)",outer:"Major transits",
 dasha:"Dasha periods",goch:"Jupiter, Saturn and Rahu",yearPillar:"The year pillar",luck:"10-year luck period",monthPillars:"Month pillars",palYear:"The year's palace",palMonths:"The months' palaces",pYear:"Your personal year",pMonths:"Personal months",
 noTimeYuk:s=>`As there's no birth time, your Sun sign, ${s}, was used in place of your rising sign.`,rangeY:"all year",tpMood:t=>`The mood for ${String(t).toLowerCase()}`,
 noNatalTopic:p=>`The ${p} view has no topic-by-topic birth reading. You can choose Western, Rising sign, Chinese or All in one; or pick a period to look at the topics from this angle.`,
 calNote:"In the Chinese and Japanese calendars the year begins around 4 February; January is still under the previous year's influence.",
 luckNeedsSex:"For the 10-year luck periods, you can choose a gender in the form on the left (optional).",
 yukNote:"In the rising sign view, houses are counted sign by sign: your rising sign is the 1st house, the next sign the 2nd. This is the method of the classic newspaper horoscopes."};
/* names used by the Eastern systems (keys as in eastern.js) */
const NM={pl:PN,
 ani:["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"],
 stn:["Yang Wood","Yin Wood","Yang Fire","Yin Fire","Yang Earth","Yin Earth","Yang Metal","Yin Metal","Yang Water","Yin Water"],
 el:["Wood","Fire","Earth","Metal","Water"],
 tg:["Friend","Rob Wealth","Eating God","Hurting Officer","Indirect Wealth","Direct Wealth","Seven Killings","Direct Officer","Indirect Resource","Direct Resource"],
 kn:["","One White Water","Two Black Earth","Three Jade Wood","Four Green Wood","Five Yellow Earth","Six White Metal","Seven Red Metal","Eight White Earth","Nine Purple Fire"],
 pal:["Centre","Northwest","West","Northeast","South","North","Southwest","East","Southeast"],
 dir:{"Kuzey":"North","Güney":"South","Doğu":"East","Batı":"West","Kuzeydoğu":"Northeast","Güneybatı":"Southwest","Kuzeybatı":"Northwest","Güneydoğu":"Southeast","Merkez":"Centre"}};
const an=s=>/^[AEIOU8]/i.test(String(s))?"an":"a";
const asp2=t=>ASPL[t]||t;
const nl=l=>l.length>1?l.slice(0,-1).join(", ")+" and "+l[l.length-1]:l.join("");
/* V0.8: sentence templates used inside the reading engine (reading.js). Planet and sign names arrive as Turkish keys. */
const TX={
 yukAsc:"your rising sign",yukSun:"your Sun sign",lblMoon:"your Moon sign",
 loveE:"Wealth star (the partner star in a man's chart)",loveK:"Authority star (by the old rule, the partner star in a woman's chart)",
 annM:a=>` (${a} month)`,annY:a=>` (${a} year)`,
 moonIng:(t,to,h2,mhs)=>`The Moon moves ${DAT[to]} at ${t}; in the second half of the day, the theme of the ${H(h2)} house (${mhs}) comes forward.`,
 own1Moon:"The Moon is passing through your own Moon sign: a day of emotional renewal; listen to your inner voice.",own1Sun:"The Moon is passing through your sign: a day to come back to yourself and renew.",
 mhHead:(loc,lbl,mh,mhs)=>`Moon ${loc}, in the ${H(mh)} house from ${lbl}: ${mhs}`,
 batiMoon:(h,dom)=>`Today the Moon is passing through the ${H(h)} house of your birth chart (${dom}).`,batiMoon2:(h,dom)=>`The Moon is passing through the ${H(h)} house of your birth chart (${dom}).`,
 bg:"In the background: ",slowAsp:(tr,nat,type)=>`${pn(tr)} ${asp2(type)} natal ${PL[nat]?PL[nat].n:pn(nat)}`,batiHead:(h,mhs)=>`Moon in your ${H(h)} house: ${mhs}`,
 vedMoon:(nk,n,tara,tr)=>`Today the Moon is in ${nk} nakshatra; counted from your birth star, it is the ${H(n)} tara, ${tara} (${tr}).`,vedMoon2:(nk,n)=>`Today the Moon is in ${nk} nakshatra; counting from your birth star, the ${H(n)} tara.`,
 dayPl:t=>`Planet of the day: ${t}`,dasha:(a,b,c,f1,f2)=>`Period: ${a} major period, ${b} sub-period, ${c} short period (${f1} – ${f2}).`,
 vedHead:(tara,tr,ch)=>`${tara} tara (${tr})${ch?" · Chandrashtama":""}`,
 cinDay:(pil,stn,ani,tg,tgz)=>`The day pillar is ${pil} (${stn} ${ani}). For you, its heavenly stem is ${tg} (${tgz}):`,cinDay2:(pil,tg)=>`The day pillar is ${pil}; for you, its heavenly stem is ${tg}.`,
 dayAnimal:a=>`The day's animal is the ${a}.`,
 starDay:(n,t)=>`${n} day: ${t}`,monthMood:t=>`The month's overall mood: ${t}`,cinHead:(pil,ani,tg,cl)=>`${pil} ${ani} day: ${tg}${cl?" · clash":""}`,
 jpStar:(ks,kn,me)=>`The day's star is ${ks} (${kn}); your star is ${me}.`,jpStar2:(kn,me)=>`The day's star is ${kn}; your star is ${me}.`,thisMonth:t=>`This month's mood: ${t}`,jpHead:(ks,t)=>`The day's star ${ks}: ${t}`,
 numHead:(n,k)=>`Personal day ${n}: ${k}`,numDay:n=>`Your personal day is ${n}.`,numPMY:(pm,a,py,b)=>`Personal month ${pm} (${a}), personal year ${py} (${b}).`,
 headK:(kind,pers)=>`${kind} · ${pers} view`,
 noMove:"Nothing is clearly touching this topic right now; things are following their usual course.",
 kGun:"Daily",kHafta:"Weekly",kAy:"Monthly",dayMoodAll:"The day's overall mood",dayMood:"The day's mood",weekMood:"The week's mood",monthMoodT:"The month's mood",nextDays:"The next few days",strongest:p=>`Strongest signal, ${p}:`,
 bgRow:(p,loc,h)=>`${pn(p)} ${loc}, ${H(h)} house`,bgChg:(p,lb,h,dom,pv)=>`${pS(p)} has moved into the ${H(h)} house${lb?" from "+lb:""} (${dom}): ${pv}`,dayBg:"The day's background",
 thDay:"Day",thAll:"Overall",wkBest:(a,b)=>`Most supported day: <b>${a}</b>. Day to go most carefully: <b>${b}</b>.`,qLine:(qn,loc,h,dom)=>`${qn} ${loc}, in your ${H(h)} house (${dom}).`,
 ingH:(p,s,h)=>`${pS(p)} moves ${DAT[s]}, into your ${H(h)} house.`,ing:(p,s)=>`${pS(p)} moves ${DAT[s]}.`,stat:(p,r)=>`${pS(p)} ${r?"turns retrograde":"turns direct again"}`,mercWarn:". Allow for delays with messages, contracts and technology",
 chDays:l=>`Chandrashtama days: ${l}. Try not to put important beginnings on these days.`,dashaW:(a,b,c,t)=>`Period: ${a} / ${b} / ${c}. ${cap(t)} come forward.`,
 clashDays:l=>`Clash days: ${l}.`,nobleDays:l=>`Noble Helper days: ${l}.`,jpDays:l=>`Days when your star is supported: ${l}.`,numWeek:(pm,t)=>`This week, personal month ${pm}: ${t}`,wkHl:"The week's highlights",
 moBest:(a,b)=>`Most supported days: ${a}. Days to go carefully: ${b}.`,
 moSun:(lb,h1,d1,h2,d2,pv)=>`At the start of the month the Sun is in the ${H(h1)} house from ${lb} (${d1})${h2?`, and after mid-month in the ${H(h2)} house (${d2})`:""}: ${pv}`,plInH:(p,h,dom,pv)=>`${pn(p)} in the ${H(h)} house (${dom}): ${pv}`,
 moLun:(qn,h,isNew,dom)=>`${qn} in the ${H(h)} house. ${isNew?`A seed for a new beginning in ${String(dom).toLowerCase()}.`:`A result or a high point in matters of ${String(dom).toLowerCase()}.`}`,
 moThemes:"The month's main themes",mo8:l=>` Tender days, when the Moon passes through the 8th house: ${l}.`,days:"Days",secMoonSign:"Moon sign",
 moSunB:(s1,s2,dom,pv)=>`This month the Sun moves through your ${H(s1)} house${s2?` into your ${H(s2)}`:""} (${dom}): ${pv}`,moLunB:(qn,loc,h,ct)=>`${qn} ${loc}, in your ${H(h)} house${ct.length?`, on your natal ${nl(ct.map(pn))}`:""}.`,
 eclH:(k,h)=>`${k==="Güneş"?"Solar":"Lunar"} eclipse in your ${H(h)} house. Eclipses are strong beginnings and endings that unfold over six months.`,
 moMoves:"The month's main movements",persTr:"Personal transits",bigBg:"The big influences in the background",secBati:"Western",
 moDasha0:(m,dm,a,da,span)=>`Period: the ${a} sub-period (${da}) within the ${m} major period (${dm}), ${span}`,moShort:pr=>`. Short periods this month: ${pr}.`,
 gocharaT:"The planets counted from your Moon sign (gochara)",dashaSat:"Dasha and Saturn",chDays2:l=>` Chandrashtama days: ${l}.`,secVed:"Vedic",
 moPil:(pil,stn,ani,tg,t)=>`Month pillar ${pil} (${stn} ${ani}), ${tg} for you: ${t}`,cinMonthNote:"In the Chinese calendar the months change with the solar terms, so the pillar changes partway through the month (around the 4th to the 8th).",
 yrPil:(pil,stn,ani,tg)=>`Year pillar ${pil} (${stn} ${ani}), ${tg} for you.`,peachDays:l=>`Peach Blossom days: ${l}.`,moEnergy:"The month's energy",secCin:"Chinese",
 moJp:(ks,me,pal,t)=>`This month's centre star is ${ks}; your star, ${me}, is in the ${pal} palace this month. ${t}`,yrJp:(pal,t)=>`The year's overall mood (${pal}): ${t}`,moPalace:"The month's palace",jpFed:l=>`Days when your star is nourished: ${l}.`,careDays:l=>`Days to go carefully: ${l}.`,secJp:"Japanese",
 pmT:(n,t)=>`Your personal month is ${n}: ${t}`,pyT:(n,t)=>`Your personal year is ${n}: ${t}`,moNum:"The month's number",d1:l=>`Your beginning days (personal day 1): ${l}.`,d8:l=>`Your days for money and decisions (personal day 8): ${l}.`,secNum:"Numerology",secAll:"Overall",
 allYear:"All year",fromStart:"From the start of the year",toEnd:"the end of the year",
 prof:(h,sg,a,dom,lord)=>`${h===8||h===11?"An":"A"} ${H(h)}-house year (${sg}, age ${a}): ${dom} come forward. The year's ruler is ${lord}; this planet's movements are felt more strongly all year.${h===1?" A new 12-year cycle begins.":""}`,before:f=>`Before ${f}: `,after:f=>`After ${f}: `,
 hMoon:"Houses are counted from your Moon sign.",hAsc:"Houses are counted from your rising sign.",hNat:sys=>`The houses are those of your birth chart (${sys}).${sys==="Porphyry"?" Placidus can't be calculated inside the polar circle, so Porphyry was used.":""}`,hSun:"As there's no birth time, houses are counted from your Sun sign.",
 slowH:(p,loc,h,dom)=>`${pn(p)} ${loc}, in your ${H(h)} house (${dom})`,inH:(h,t)=>`in the ${H(h)} house (${t})`,jupSum:a=>`Jupiter ${a.join(", then ")}.`,
 sr1:(f,y,t)=>`The Sun returns to its place at your birth on ${f} ${y}, at ${t} (calculated for your birthplace). The chart of that moment describes the mood of the 12 months after your birthday.`,sr2:(sg,t)=>`This year's rising sign is ${sg}: this year you come across as ${t}.`,sr3:(h,dom)=>`Sun in the ${H(h)} house: the year's main stage is ${dom}.`,sr4:(h,dom)=>`Moon in the ${H(h)} house: your emotional focus is ${dom}.`,srSum:(h,dom)=>` In your solar return, the Sun is in the ${H(h)} house (${dom}).`,
 exact:l=>`Exact: ${l}.`,eclY:(ty,k,loc,h,dom,t)=>`${cap(ty)} ${k==="Güneş"?"solar":"lunar"} eclipse ${loc}, in your ${H(h)} house (${dom}): ${t}.`,retroY:(p,r,loc,h,dom)=>`${pn(p)} retrograde: ${r}, ${loc}, in your ${H(h)} house: a time to review, allow for delays and revisit the past in matters of ${dom}.`,
 shortP:pr=>`Short periods: ${pr}.`,dashaSum:(a,b,t)=>`${a} / ${b} period: ${t}.`,gochY:(p,loc,h,ok,t)=>`${pn(p)} ${loc} (Vedic), in the ${H(h)} house from your Moon sign, ${ok?"supportive":"challenging"}: ${t}`,yrEnd:t=>` Towards the end of the year: ${t}`,
 cinYr:(y,pil,stn,ani,f,tg,tgz,t)=>`The year ${y} is ${pil} (${stn} ${ani}), from ${f}. For you, its heavenly stem is ${tg} (${tgz}): ${t}`,starYr:(n,t)=>`${n} year: ${t}`,cinSum:(pil,ani,tg,t)=>`For you, the ${pil} ${ani} year is ${tg}. ${t}.`,
 luckCur:(pil,stn,ani,y1,y2,tg,tgz,t)=>`${pil} (${stn} ${ani}), ${y1} – ${y2}: ${tg} for you (${tgz}). ${t}`,luckNext:(f,pil)=>`On ${f} you move into a new 10-year period: ${pil}.`,luckDir:(fw,a)=>`Your luck periods run ${fw?"forward":"backward"} and began at age ${a}.`,
 moPilL:(pil,ani,tg)=>`${pil} ${ani} month · ${tg}`,yrJpC:(y,ks,kn,me,pal,t)=>`The centre star of ${y} is ${ks} (${kn}). This year your star, ${me}, is in the ${pal} palace. ${t}`,jpSum:(p,r)=>`Your star is in the ${p} palace:${r}`,palM:(p,r)=>`${p} palace ·${r}`,
 uniY:(n,k)=>`Universal year ${n}: a theme of ${k} for everyone.`,pyS:(n,t)=>`Personal year ${n}: ${t}`,pmL:(n,t)=>`personal month ${n} · ${t}`,thMonth:"Month",
 nwVen:(l,t)=>`<b>Venus ${l}:</b> in love you are ${t[0]}; in a relationship, what you want most is ${t[1]}.`,nwMarsL:(l,t)=>`<b>Mars ${l}:</b> you show your passion in ${an(t[0])} ${t[0]} way.`,nw7:(s,t)=>`<b>Your 7th house begins in ${s}:</b> you're drawn to partners who are ${t[0]}.`,nwVenH:(h,d)=>`<b>Venus in your ${H(h)} house:</b> love and pleasure come to you mostly through ${d}.`,
 nwMC:(s,t)=>`<b>MC in ${s}:</b> in your career you stand out in ${an(t[0])} ${t[0]} way; what fulfils you is ${t[1]}.`,nwSunH:(h,d)=>`<b>Sun in your ${H(h)} house:</b> you put most of your energy into ${d}.`,nwSatH:(h,d)=>`<b>Saturn in your ${H(h)} house:</b> the area you win through effort and time is ${d}.`,
 nwSunL:(l,t)=>`<b>Sun ${l}:</b> at work your style is ${t[0]}; what drives you is ${t[1]}.`,nwSatL:(l,t)=>`<b>Saturn ${l}:</b> your discipline is ${t[0]}.`,nw2:(s,t)=>`<b>Your 2nd house begins in ${s}:</b> you handle money in ${an(t[0])} ${t[0]} way.`,nwJupH:(h,d)=>`<b>Jupiter in your ${H(h)} house:</b> luck and abundance come to you mostly through ${d}.`,
 nwJupL:(l,t)=>`<b>Jupiter ${l}:</b> abundance grows when it meets your love of ${t[1]}.`,nwVenP:(l,t)=>`<b>Venus ${l}:</b> your way of spending is ${t[0]}.`,nwAsc:(s,t)=>`<b>${s} rising:</b> you give off ${an(t[0])} ${t[0]} energy.`,nw6:(s,t)=>`<b>Your 6th house begins in ${s}:</b> ${an(t[0])} ${t[0]} daily rhythm does you good.`,nwMarsE:(l,t)=>`<b>Mars ${l}:</b> you spend your energy in ${an(t[0])} ${t[0]} way.`,
 ncQ:n=>n===0?"it doesn't appear in your chart":`you have ${n} in your chart`,
 ncWealth:(e,q,n)=>`<b>Your wealth element is ${e}</b> (the element your Day Master governs); ${q}. ${n===0?"Money doesn't arrive ready-made; you go after the chances yourself. The years and periods when your wealth element grows strong open the door.":n>=3?"Money chances are plentiful; the real work is holding on to them.":"Money comes in a balanced way; steady income suits you."}`,
 ncCareer:(e,q,n)=>`<b>Your career and authority element is ${e}</b>; ${q}. ${n===0?"Finding your own way suits you better than following rule-bound patterns.":n>=3?"There's a lot of responsibility and pressure; leading roles come your way, so remember to rest.":"You have a balanced relationship with institutions and rules."}`,
 ncOut:(e,q,n)=>`<b>Your element of output and talent is ${e}</b>; ${q}: ${n>=2?"you earn by creating and expressing yourself.":"making your talents visible takes a conscious effort."}`,
 ncPartner:(e,sex,q,n)=>`<b>Your partner star is ${e}</b> (the ${sex==="E"?"wealth element in a man's chart":"authority element in a woman's chart"}); ${q}. ${n===0?"Relationships tend to open up with the years and periods: the years when this element grows strong open the door to love.":n>=3?"There's plenty of interest; being choosy matters.":"Your relationship energy is balanced."}`,
 ncNoSex:"Traditionally the partner star is read by gender (the wealth element in a man's chart, the authority element in a woman's). If you like, you can choose a gender in the form on the left.",ncPeach:a=>`<b>Your Peach Blossom animal is the ${a}:</b> your charm grows in its years, months and days.`,
 ncBal:(l,mx,mn)=>`<b>Your element balance:</b> ${l}. Strongest ${mx}, weakest ${mn}. Tradition suggests colours, directions and habits that feed the weaker element.`,ncRes:(e,q,n)=>`<b>Your resource element is ${e}</b> (the one that nourishes you); ${q}: ${n>=2?"your sources of support and rest are strong.":"make conscious time for rest and for letting others support you."}`,
 nbSun:(s,t)=>`<b>Sun in ${s}.</b> At heart you are ${t[0]}. What keeps you feeling alive is ${t[1]}.`,nbMoon:(s,t)=>`<b>Moon in ${s}.</b> Emotionally you respond in ${an(t[0])} ${t[0]} way. What comforts you is ${t[1]}.`,nbAsc:(s,t)=>`<b>${s} rising.</b> At first meeting you come across as ${t[0]}. You meet new situations with a wish for ${t[1]}.`,nbSunH:(h,d)=>`<b>Sun in the ${H(h)} house:</b> the main stage of your life is ${d}.`,threeLayers:"Three core layers",
 nyAsc:(has,s,t)=>`<b>${has?`${s} rising`:`Sun in ${s}`}.</b> ${has?"At first meeting you come across as":"At heart you are"} ${t[0]}. You meet new situations with a wish for ${t[1]}.`,nyRuler:(p,l,h,d)=>`<b>Your chart ruler is ${p}:</b> ${l}, in the ${H(h)} house counted sign by sign. The direction of your life takes shape mostly through ${d}.`,
 nyRow:(h,s,d,pls)=>`<b>${H(h)} house ${s}</b> (${d})${pls.length?": "+pls.join(", "):""}`,nyHead:(has,s)=>`${has?"Your rising sign":"Your Sun sign"} is ${s}`,signHouses:"Whole-sign houses",
 naHead:s=>`Your Moon sign is ${s}`,na1:t=>`Emotionally you respond in ${an(t[0])} ${t[0]} way. What comforts you is ${t[1]}.`,na2:(h,d)=>`The Moon is in the ${H(h)} house of your birth chart: your emotional balance rests mostly on ${d}.`,na2no:"As there's no birth time, the Moon's house wasn't calculated.",na3:p=>`When you were born, the Moon was in its ${String(p).toLowerCase()} phase.`,na4:"Daily, weekly and monthly Moon sign readings take this sign as your 1st house.",
 nvLagna:s=>`Your Vedic rising sign (lagna) is ${s}.`,nvMoon:(s,nk,pd,t,l)=>`The Moon is in ${s}, in pada ${pd} of ${nk} nakshatra: ${t}. The nakshatra's lord is ${l}.`,nvSun:s=>`In your Vedic chart, the Sun is in ${s}.`,nvHead:"Your Vedic birth chart",nvNow:l=>`You are now in the ${l} major period`,nvMaha:(l,span,t)=>`${l} major period, ${span}: ${t}.`,
 pil:{h:"Hour",d:"Day",m:"Month",y:"Year"},you:"you",hidden:h=>`hidden ${h}`,ncDM:(st,stn)=>`Your Day Master is ${st}, ${stn}`,ncSign:(e,a,t)=>`Your Chinese sign is the ${e} ${a}: ${t}.`,ncElems:l=>`Visible element balance: ${l}.`,
 ncStars:(p,n,h)=>`Your Peach Blossom (charm) animal is the ${p}, your Noble Helpers are the ${nl(n)}, and your Travelling Horse is the ${h}.`,ncSolar:t=>`The hour pillar uses true solar time: ${t}.`,ncNoHour:"As there's no birth time, there is no hour pillar.",
 njHead:(ks,kn)=>`Your main star is ${ks}, ${kn}`,njOut:t=>`The character you show the world: ${t}`,njIn:(ks,kn,t)=>`Your month star is ${ks} (${kn}), your inner character: ${t}`,njYears:"Your palace, year by year",
 nnLP:n=>`Your life path is ${n}`,nnBD:(n,k)=>`Your birthday number is ${n}: ${k}.`,nnName:"The numbers in your name",nnEx:(n,t)=>`Expression (all letters) ${n}: ${t}`,nnSu:(n,t)=>`Soul urge (vowels) ${n}: ${t}.`,nnPe:(n,t)=>`Personality (consonants) ${n}: ${t}.`,nnPY:"Personal years",
 nhW:(a,b,c)=>`Western: Sun in ${a}, Moon in ${b}${c?`, ${c} rising`:""}.`,nhV:(nk,a,b)=>`Vedic: Moon in ${nk} nakshatra; now in the ${a}/${b} period.`,nhC:(st,stn,e,a)=>`Chinese: your Day Master is ${st} ${stn}; your sign is the ${e} ${a}.`,nhJ:(ks,kn)=>`Japanese: your main star is ${ks} ${kn}.`,nhN:n=>`Numerology: your life path is ${n}.`,nhHead:"All systems at a glance",
 kNatal:"Birth chart",bySys:"By system",noEff:"No clear influence.",dayByDay:"Day by day",noCare:"This month there's no clear day to be careful about for this topic.",
 goch:(p,h,g,t)=>`${pn(p)} in the ${H(h)} house from your Moon sign, ${g?"supportive":"challenging"}: ${t}`,gochR:(h,g,t)=>`Rahu in the ${H(h)} house, ${g?"supportive":"challenging"}: ${t}`,
 ss12:"You're in the rising phase of Sade Sati: spending may grow, and your sleep and energy may dip; let go of burdens you don't need.",ss1:"You're at the peak of Sade Sati: responsibility and pressure are growing; a time of emotional maturing. Take care to rest.",ss2:"You're in the setting phase of Sade Sati: final adjustments to money and family life; the weight is lifting.",ss4:"Saturn is in the 4th house from your Moon sign (the small Saturn period): home and inner peace carry more weight.",ss8:"Saturn is in the 8th house from your Moon sign (Ashtama Shani): watch out for unexpected obstacles, and don't rush.",ssNo:h=>`Saturn is in the ${H(h)} house from your Moon sign; you are not in Sade Sati.`,healthNote:"The Energy heading describes your rhythm of rest and movement; it isn't a medical prediction."
};
return {MON,WD,SIGNS,LOC,DAT,ABL,DOM,MH,MHS,PH,PHT,QN,PL,SIGNT,TARAT,TARATR,CHANDRA,VARA,GOCH,DTH,NAKT,TGT,RELT,STAR,DMT,ANIT,KT,PALT,KRT,NUM,PERS,aspSentence,
 TOP,TOPS,TLVL,SAGNOT,HT,R_,NUMY,TAISUI,YRELT,ECL,ETYPE,UI,PNAT,PTOP,DSTX,VARAX,LOVEX,GOCHX,SUM,NUMT,BRIEF,BRIEF_ABL,TX,NM,PN,ASPN,ord,LC:"en"};
})();
if(typeof module!=="undefined")module.exports=LANG_EN;
/* Yedi Gök — Bedtime stories (V0.8), English. The fifth shelf of the Library.
   Twelve original bedtime stories for adults, one for each sign: calm, hopeful, ending in peace. Written for this app;
   no sentences taken from known tales, books or songs. English versions of masal_tr.js: same stories, scenes and order.
   Turkish names and places are kept; old planet names (Kamer, Utarid, Zühre, Merih, Müşteri, Zühal) are glossed at first mention.
   Ids m_koc … m_balik (story memory "gokyuzu_hikaye"). s: sign order (0 Aries … 11 Pisces), w: English word count.
   Each story ends with "Good night." */
var MASAL_EN=(function(){const M={};
M.UI={
 shelf:"Bedtime stories",
 shelfSub:"Twelve stories for the twelve signs, written for grown-ups. Read one before sleep, aloud or quietly to yourself; each takes three or four minutes.",
 mine:n=>"Your sign's story",
 dk:n=>`${n}-minute story`,
 back:"Back to the Library",
 end:"Good night",
 invite:n=>`A story for tonight: ${n}`,
 why:{ilk:"A short read before sleep",dolunay:"Full Moon tonight",yeniay:"New Moon tonight",dogum:"Happy birthday"}
};

M.L=[
{id:"m_koc",s:0,n:"The Aries story",t:"The fire on the hill",k:"Nermin, always the first to run, keeps the hilltop fire on the longest night of the year and learns the secret of the embers.",w:628,m:[
"In a small village high on a snowy mountainside lived a woman called Nermin. Whatever happened, Nermin ran first. When the stream flooded, she was first into her boots. When a roof beam creaked, she was first with the ladder. When a cow was calving in the night, hers was the first knock at the door.",
"The villagers loved her. \"With Nermin here, we're never afraid,\" they said, and she loved to hear it. But lately she could not sleep. The moment she lay down, her mind went walking through the village: whose roof leaked, who was out of firewood, what came first tomorrow. Her body was tired, but her heart was always a step ahead.",
"By old custom, on the longest night of the year a fire burned on the hilltop until morning, so that travellers on the snowy roads could find their way. When someone asked who would keep it, Nermin was on her feet before anyone spoke. \"I will.\"",
"Granny Saniye, the old midwife, gave her a long look. \"Tonight, at least, sit down, my girl.\" Nermin laughed. \"I'll sit by the fire, Granny.\" But they both knew Nermin had never learned to sit.",
"At dusk she climbed the hill. The sky opened wide above her, the stars close enough to touch. The old ones said there were seven heavens, a planet in each, but Nermin had no time to look. She struck her flint and fed the flames log after log, feeling easier the higher they leapt. But the night was young, and before midnight half the woodpile was gone. \"It won't last till morning,\" she fretted.",
"Just then an old traveller in a red kaftan sat down across the fire, his face shining like copper. He warmed his hands and smiled. \"They call me Merih,\" he said, and Nermin knew the old Turkish name for Mars. \"I come from the fifth heaven. I love a fire, and I like yours. But you are making it run.\"",
"\"How can anyone make a fire run?\" asked Nermin.",
"Merih parted the flames with a stick; beneath them the embers glowed deep red. \"A flame wants to be seen,\" he said. \"But embers keep you warm till morning. They don't shout and they don't hurry; they quietly warm whoever sits beside them. You've been the flame for years. Tonight, try being the embers.\"",
"Nermin stopped throwing on wood. She laid two thick logs over the embers and banked them lightly with ash. The fire sank low but burned on with a patient orange light, enough for a traveller far away.",
"They sat a long while in silence. Below, the roofs slept under the snow, threads of smoke rising from the chimneys. For the first time, Nermin watched her village without wanting to fix a thing. Everyone was at home, each carrying their own night, and a weight lifted from her shoulders.",
"\"So the world turns even when I'm not running,\" she said.",
"Merih laughed. \"It does. And if you rest a little, you'll run all the better tomorrow.\"",
"When she looked up again, he was gone. Low in the east, a single reddish star was shining calmly. She gave it a small nod.",
"Wrapped in her shawl, she leaned back against a warm rock. The embers crackled, slow and steady as a heartbeat, and her breathing fell into step with them. She drew in the cold, clean air and slowly let it go. Tomorrow she might be the first to run again. But tonight there was nothing to do. The fire was burning, the village was sleeping, the travellers were finding their way. Now let your shoulders go, too. You have run enough today. Leave tomorrow to tomorrow; the embers will stay warm until morning. Good night."]},
{id:"m_boga",s:1,n:"The Taurus story",t:"The miller's bread",k:"When the stream freezes and her mill falls silent, Gülsüm Hanım remembers, by the light of the evening star, that resting is work too.",w:629,m:[
"Among the willows on the bank of the Ilgın stream stood an old watermill, left to Gülsüm Hanım by her late husband. She loved the deep, steady hum of the turning stone; it gave her peace. The villagers brought their wheat, took home their flour, and always said as they left: \"Bread from your flour is something else.\"",
"Gülsüm did everything with patience. She ground without hurrying, sieved the flour fine and tied each sack by hand. But there was one thing she could not bear: stopping. When the mill stopped, it felt as if everything had stopped.",
"Her neighbour Nebahat often teased her. \"Gülsüm, sit down for an hour; the mill won't fall over.\" Gülsüm laughed, but she never sat. Even on holiday mornings she counted sacks. She wanted the stone turning, the flour flowing, everything in its place. Things that never changed made her feel safe.",
"That winter the cold came early. One morning the stream was frozen; the water could not reach the wheel, and the stone fell silent. All day she checked the wheel, cleared the channel and chipped at the ice, but the stream had its own ideas. By evening she was worn out, the silence ringing in her ears.",
"Sleepless that night, she went down, lit the stove and, to keep her hands busy, began a dough: flour in the bowl, warm water, a pinch of salt. As she kneaded, she remembered her husband, who had loved bread too. After kneading he would cover the dough with a clean cloth, set it by the stove and say, \"Now we wait.\"",
"\"Wait for what?\" Gülsüm used to ask.",
"\"For the dough to rest,\" he would say. \"It won't rise until it rests. However much you knead it, it gathers its strength while it's resting.\"",
"Gülsüm covered the bowl and looked out. The sky was clear, and above the western mountain shone a bright star. The villagers called it the shepherd's star; the old ones called it Zühre, their name for Venus. Every evening it took its place before all the others, yet it never looked hurried. As a girl, Gülsüm had wished on it in the courtyard with her mother. Watching it now, she felt something inside her slow down.",
"After a while she lifted a corner of the cloth. The dough had quietly risen. No one had touched it or pushed it; it had only waited and rested. Gülsüm smiled and thought of the mill, the stone, the stream. Perhaps they were like that. When the ice melted, the water would return and the stone would turn again; until then, the mill would rest.",
"Next morning the village children followed the smell of bread to her door. She took the warm loaves from the oven and gave each child a piece. Snow was falling, and the mill was silent. But the kitchen was warm, the bread was good, and that, too, was a kind of turning.",
"All winter she kneaded dough each evening, covered it and waited. She learned to wait. In spring the ice melted and the stream ran again. When the stone first turned, its voice seemed a little deeper. Perhaps it had been resting too.",
"That day Nebahat came by and found Gülsüm sitting outside the door with a glass of tea. \"Everything all right, Gülsüm?\" \"Nothing's wrong,\" said Gülsüm. \"I'm just sitting here, listening to the stone.\"",
"Think of your day as a bowl of dough. You kneaded it, worked hard, did your best. Now cover it and let the night do the rest. Loosen your shoulders and rest your hands on the quilt. Breathe in slowly, breathe out slowly. While you rest, the good things in you will quietly rise. You'll see them in the morning. Good night."]},
{id:"m_ikizler",s:2,n:"The Gemini story",t:"The caravanserai scribe",k:"Tarık writes everyone's letters. One night, beside Utarid (Mercury), he writes three lines for himself for the first time, and closes the inkwell.",w:602,m:[
"On the road to Konya stood a great stone caravanserai. Camels knelt in its courtyard, horses whinnied in its stables, and travellers of every tongue slept in its rooms. By the gate stood a small table, and there sat Tarık, who wrote letters.",
"Most travellers could not read or write. One wanted to send news to his mother in Aleppo, another to ask a partner in Bursa about a debt, another to send two tender lines to someone far away. Tarık listened and wrote it all down: a merchant's accounts one hour, a young bride's longing the next. His pen never stopped.",
"He loved the work. His curiosity had no end, and every traveller had a story he wanted to know. But at night, when he lay down, all the day's voices went on talking in his head: the merchant's figures, the bride's words, a shepherd's directions, half a line of poetry. Tarık turned this way and that, counting his thoughts until morning.",
"One sleepless night he went out into the courtyard and sat at his table. The sky was perfectly clear. Low in the west, where the sun had set, a small light flickered. It was not bright, but it seemed restless, as if it could not keep still.",
"\"Can't you sleep either?\" said a voice.",
"At the other end of the table sat a slender man, a pen in his hand and a pen case at his belt, his eyes bright with curiosity.",
"\"I am Utarid,\" he said, and Tarık knew it was the old Turkish name for Mercury. \"The ancients call me the scribe of the sky. I live in the second heaven and write down all the news of the stars.\"",
"\"Then you must never sleep,\" said Tarık. \"All the news of the sky! A few travellers' words are enough to make my head spin.\"",
"Utarid laughed. \"I do sleep. But first, every night, I write one last letter, to myself. Three lines. Then I close my inkwell. While the ink stays open, the pen can't rest.\"",
"\"And what do you write?\"",
"\"On the first line, something beautiful I learned today. On the second, something that made me smile. On the third, the work I'm leaving for tomorrow. Once that's written down, my mind doesn't have to hold it. The paper does.\"",
"Tarık took a sheet of paper and thought. On the first line he wrote: \"An old man from Erzurum told me that snow has twenty different names.\" On the second: \"Saliha the bride cried as she listened to her letter, then laughed.\" On the third: \"Tomorrow morning I'll check the merchant's sums once more.\"",
"Then he closed the lid of the inkwell. The small click echoed inside him like a door gently closing.",
"When he looked up, Utarid was gone, and the little light on the horizon was about to set. Tarık waved to it, folded the paper into his pocket and went back to his room.",
"In bed, the voices came again, but from further away now, and softer, as if they had been written down and settled into their places. Tarık did not chase them off. He listened, and let them go. In the courtyard a camel sighed, and the fountain trickled on.",
"Tonight, write yourself three lines too, on paper or in your mind: something you learned, something that made you smile, something you're leaving for tomorrow. Then close the inkwell. Your curiosity will still be here tomorrow; it isn't going anywhere. Let your thoughts go to their rooms, one by one. Let your breathing slow, and let your pen rest. Good night."]},
{id:"m_yengec",s:3,n:"The Cancer story",t:"The lamp in the window",k:"With her children far away, Saadet Hanım notices that the same Moon is shining in their windows too.",w:618,m:[
"On the Aegean coast, in a small town where the olive groves ran down to the sea, stood a stone house with blue shutters and an old fig tree in the courtyard. Saadet Hanım lived there.",
"Once the house had been full. Three children had grown up in it, racing on the stairs, climbing the fig tree, doing homework round the kitchen table. Saadet fed them all, tucked them all in, listened to all their troubles. The house was her shell, and keeping safe what lay inside it was her work.",
"Then the children grew up. One went to Istanbul, one to Izmir, the youngest across the sea. The house fell quiet. Still Saadet kept everything in its place. She aired their rooms, smoothed their beds, and every evening cooked one pot too many. In case someone came.",
"Every Thursday she went down to the market and chose the best tomatoes. \"Who's going to eat all that, Saadet Abla?\" the stallholders teased. \"Maybe they'll come,\" she said. If no one came, she shared it with the neighbours. A mother's hands do not easily rest.",
"At night she set a small lamp in the window. Once she had lit it so the children could find their way home when they were late. Now no one was late, but the lamp still burned. Saadet sat in its light, looking at the sea and thinking of them. Had they eaten? Were they cold? Were they lonely? Longing sat on her chest like a stone.",
"One autumn evening a full Moon rose over the sea. Its light slipped into the room, across the table, over the children's old photographs, onto the leaves of the fig tree. Saadet watched it for a long time.",
"When she was a girl, her mother had told her: \"The Moon looks into everyone's window at once. When you look at it, someone far away may be looking too.\" She had forgotten that for years. Now it came back.",
"She picked up the phone and called her daughter in Istanbul, who had just got home from work. Her voice sounded tired.",
"\"Mum, is something wrong?\"",
"\"No, darling. Look out of the window. Can you see the Moon?\"",
"A silence. Then her daughter laughed. \"I can see it, Mum. I'm on the balcony. It's huge.\"",
"For a while they watched the same Moon without a word: one with the Aegean before her, the other the lights of the city. In that moment Saadet understood. Her shell was not only this stone house. It was what her children carried inside them: the songs she had taught them, the prayers at the table, the smell of winter evenings. Wherever they went, home went with them.",
"After the call she put the extra food in a dish for her neighbour Emine. Emine's son was far away too; she was another mother who watched from her window in the evenings. Perhaps at the next full Moon they could sit and watch it together.",
"Then Saadet turned off the lamp. It was not needed now. The Moon would keep watch all night outside every window: here, in Istanbul, and across the sea.",
"She lay down. Moonlight fell across the quilt, and the sea murmured softly far away. The stone on her chest felt lighter.",
"Tonight, think of the people you love, but not with worry. You are all under the same sky. Leave them in the Moon's care; it looks into every window. Your shell travels with them, along with your love. Now come home to your own nest. Pull the quilt up over your shoulders, breathe in deeply, breathe out slowly. The sea is sleeping, and the Moon is keeping watch. Good night."]},
{id:"m_aslan",s:4,n:"The Leo story",t:"The storyteller who lost his voice",k:"Sadık Efendi, the brightest voice in the coffeehouse, loses his voice one night; the Moon reminds him that even the Sun rests.",w:629,m:[
"On a narrow street running down to Kadırga, in old Istanbul, stood a small coffeehouse. On winter evenings it was packed, and everyone waited for one man: Sadık Efendi, the meddah, a storyteller of the old school who brought whole tales to life with a voice, a handkerchief and a stick.",
"He would throw the handkerchief over his shoulder, tap his stick on the floor and begin. His voice could roar like a pasha's, then thin to a sparrow's. He could make a room laugh or cry. \"If the lanterns went out,\" people said, \"his voice would still light the room.\"",
"He shared that light freely, telling stories at a sick child's door and singing holiday songs for a widow living alone. But he carried a fear he had told no one. \"If one day I can't tell stories, nobody will look at me,\" he thought. \"I am nothing but my voice.\"",
"One winter morning he woke without a voice. \"A chill,\" said the doctor. \"A few days' rest and it will pass.\" At the mirror he opened his mouth, and only a rasp came out. A few days felt like a lifetime. By evening, unable to go to the coffeehouse or sit still at home, he put on his coat and went down to the shore.",
"The streets were empty. A cat slept by the fountain; warm bread scented the air outside the bakery. No one passing even glanced at him. For the first time he wondered what it was like to be invisible, and to his surprise, it hardly hurt.",
"The sea was calm, the last red glow long gone from the sky. He sat on the edge of a boat drawn up on the sand. The Moon was rising, full and white, laying a silver road across the water.",
"Then a soft voice came along that silver road. \"Why are you so sad?\"",
"Sadık Efendi was astonished. It was the Moon speaking: Kamer, as the old Turkish name goes, the light of the first heaven.",
"He could not answer, but Kamer needed no voice to listen. \"You think you've lost your light. But where is the Sun tonight? Resting. It has left its light in my keeping; this silver is really the Sun's. Nobody says the Sun has forgotten us; everyone knows it will return at dawn. And every month I thin away, and for three nights no one sees me. Then I come back, and nobody is cross with me.\"",
"Kamer went on. \"You are the same. People don't come only for your stories. They come to see you. While your voice rests, your love stays where it is. Let others shine for a while. And for a while, you listen.\"",
"He closed his eyes. Waves lapped at the stones. Far off, someone was playing the ney, the reed flute. A dog barked, then fell quiet. All those years of talking, and so many sounds he had never heard.",
"Walking home, he passed the coffeehouse. Through the half-open door he saw his apprentice Hasan, hands trembling, telling a story learned from his master while everyone listened. Someone saw Sadık Efendi and silently pulled up a chair; the others nodded. He sat, warm tea between his hands, and for the first time in his life listened from the back row, happily.",
"That night, with moonlight on his pillow, his chest felt light. His voice might not return tomorrow, or the next day, but his light had not gone anywhere. You don't have to shine tonight either. Leave your light with the Moon for one night. Let your shoulders soften and your breath grow long. You don't have to do anything to be loved. Rest like the Sun; in the morning you will rise again. Good night."]},
{id:"m_basak",s:5,n:"The Virgo story",t:"The daisy nobody planted",k:"Nurten sees every flaw in her garden, until a wild daisy teaches her that she does not have to be perfect.",w:629,m:[
"At the foot of Kazdağı, in a village that smelled of wild thyme, lived a woman called Nurten. Behind her house grew mint, sage, linden, chamomile and more herbs than you could name. She dried them, filled little bags and gave them to whoever needed them: linden for a coughing child, chamomile for an old man who couldn't sleep, lemon balm for a tired mother.",
"The villagers trusted her. She picked each herb at the right hour, dried it in the right shade, and wrote its name on its bag by hand. She knew every inch of her garden. But she always saw what was missing: one yellow leaf among a thousand, one unfinished job among a hundred. Her eye went straight to it, and her mind snagged there.",
"Once the neighbour's girl Elvan asked her, \"Auntie, why do your herbs smell so lovely?\" Nurten smiled, but she thought: they could be lovelier. She could never tell herself, \"That's enough.\"",
"In the evenings she walked the garden, counting what was left to do. That row needs weeding. That seedling went in crooked. The stitching on that bag has slipped. At bedtime the list was never finished; she lay staring at the ceiling, thinking of tomorrow. Her garden felt like an exam that never ended.",
"One summer night, sleepless again, she took her lantern out into the garden. The half Moon gave a soft light. Walking between the rows, she thought of old Hayriye, the village healer who had taught her this work as a child. Hayriye's garden had never been perfect: her herbs grew into one another, and one side of her fence was always crooked. Yet half the village had found healing there.",
"Once little Nurten had wanted to pull up the weeds. Hayriye stopped her. \"Wait. First look at what it is.\" It was yellow-flowered St John's wort. Hayriye laughed. \"A garden isn't beautiful because it's perfect, my girl. It's beautiful because of the care put into it. And sometimes because it's allowed to go its own way.\"",
"Nurten set down her lantern and, for the first time, looked at her garden without counting. In the moonlight the mint leaves were silver. A firefly blinked above the sage. At the foot of the fence, where she had never planted anything, a little clump of daisies had come up, brought by the wind. No one had made a row for them or watered them, but there they were, and they were beautiful.",
"She bent and touched them. She would not pull them up. Then she looked at the crooked seedling. Crooked, yes, but green and growing. She looked at the slipped stitching. Slipped, yes, but the linden inside had helped a child get well.",
"That night, instead of adding to her list, she crossed something off. Then something else. The shorter the list grew, the more her shoulders loosened. The garden wasn't perfect. But it was alive, fragrant and healing. That was enough. It was more than enough.",
"On her way in she picked a handful of mint and brewed herself a glass of linden tea. Most nights she brewed it for others; tonight it was for her. She held the glass in both palms and breathed in the steam. The warmth spread from her fingertips to her wrists. Her hands smelled of mint.",
"Tonight, stop counting what was left undone. Not everything you did today had to be perfect. You put your heart into it, and that is enough. A seedling planted a little crooked still grows. A daisy nobody planted is still beautiful. Now close your list, and close your eyes. Think of the scent of linden and a warm glass in your hands. Breathe in, breathe out. The garden grows at night, too. Good night."]},
{id:"m_terazi",s:6,n:"The Libra story",t:"Both pans of the scales",k:"Leman Hanım, a tailor who cannot say no to anyone, learns on the shore of the Golden Horn to put herself on the scales too.",w:629,m:[
"In Balat, on the shore of Haliç, the Golden Horn, a small tailor's shop filled the ground floor of a colourful house. The sign read \"Leman Terzihanesi\", Leman's tailoring shop. Inside were a sewing machine, an iron, a long mirror, and bolts of fabric from wall to wall.",
"Leman Hanım sewed every wedding dress in the neighbourhood, the holiday clothes, the school smocks, a grandfather's only suit. But people came for more than sewing: they sat and told her their troubles, and she listened to everyone and agreed with everyone. She calmed the angry and made peace for the hurt. When neighbours fell out, they said, \"Whatever Leman Hanım says.\"",
"Leman did not know how to say no. A dress two days before the holiday? She sewed until midnight. Pay later? She said nothing. Can't choose a colour? She chose for them, keeping her own opinion to herself. She never wanted to upset anyone. When everyone was happy, she was happy too. Or so she believed.",
"One evening, closing up, she caught sight of herself in the mirror. For years others had tried on their clothes there; she had no dress of her own left. She wore the same grey cardigan every day, and her face looked tired. For a moment she did not recognise herself.",
"She locked up and walked down to the water in the cool of the evening. The Golden Horn had darkened, and on the far shore lights came on one by one. A ferry sounded far off; gulls made their last turns and settled on the roofs. In the west a bright star, out before all the others, shone alone.",
"Leman sat on a bench. An elegantly dressed woman sat down beside her, her shawl the colour of the evening sky, her smile somehow familiar.",
"\"I am Zühre,\" said the woman, and Leman knew the old Turkish name for Venus, the evening star. \"I'm the first to appear each evening. You've seen me so often through your window, but never stopped to look.\"",
"\"I never had the time,\" said Leman.",
"Zühre nodded. \"I know. You hold everyone's scales. But scales have two pans. You put everyone else in one and left the other empty. Then they can't balance; they always tip to one side.\"",
"\"What should I put in the other pan?\"",
"\"Yourself,\" said Zühre. \"Your tiredness, the colour you'd like, the noes you want to say. They belong on the scales too. Don't worry; no one will love you less for it. Scales that balance weigh more truly for everyone.\"",
"Leman was quiet a long time. Then she laughed. Ever since childhood she had wanted a midnight-blue dress, but she had never made one; she had always set that fabric aside for someone else.",
"Next morning she opened an hour late, took down the midnight-blue fabric and, before anything else, cut her own dress. Her hand on the scissors was steady, surer than it had been in years. That afternoon a customer wanted a dress for the holiday. Leman smiled kindly. \"After the holiday.\" The customer paused, then said, \"All right.\" The world had not fallen apart. At the door the customer turned back: \"Happy holiday to you too, Leman Hanım.\"",
"That evening she looked in the mirror in her new dress. This time she recognised herself.",
"Tonight, put yourself in the other pan of the scales too. Who did you think of today? Whom did you try to please? All of that is lovely. Now it's your turn. Put your tiredness on the scales, and your wishes too. A gentle no is also a kind of love. Let your shoulders drop, and your breath find its balance: one count in, one count out. Slowly, the two pans are coming level. Good night."]},
{id:"m_akrep",s:7,n:"The Scorpio story",t:"Stars in the well",k:"Kadir has carried an old hurt like a stone for years. One night he lets it fall into the village well, and the stars return to their places.",w:627,m:[
"In a village in the middle of the steppe, where even the wind grew tired and rested, there was an old well, its stone rim worn smooth by centuries of hands. By day the villagers drew water and sat on its edge to talk. After midnight only one person came: Kadir.",
"Kadir spoke little, and his deep eyes saw into the heart of things. People told him their secrets, and he kept them all; his own he told no one. Years ago someone he trusted completely had left him halfway along the road, and since then a quiet wall had stood around his heart.",
"He thought of the hurt as a stone, small enough for his palm but very heavy. By day he forgot it. At night it settled on his chest and sleep would not come, so he went to the well.",
"That night the frost was hard and the stars seemed close enough to hold. Kadir leaned on the rim and looked down. The sky lay on the dark water; stars shone at the bottom of the well, as if a second sky had opened inside the earth.",
"After a long while he took a real stone from his pocket, picked up by the roadside on the day of that hurt; he never knew why. Perhaps so as not to forget; perhaps to know, one day, what to do with it. It was cold, and it always weighed the same.",
"Far away a dog barked, then fell quiet. A cow shifted in a barn; the village slept. Kadir turned the stone in his palm. \"How long will I carry you?\" he whispered. His voice dropped into the well, echoed, and slowly faded.",
"Then he saw it clearly. The stone had not protected him; the wall had kept no one out, only kept him in. Every night the hurt brought back a day long over, a person long gone. Only Kadir still stood at the side of that road.",
"Forgiving, he thought, was not pretending it had never happened. It had happened, and it had hurt. But he need not carry it every night. Letting go was not forgetting, only setting the weight down. He could do it for himself; no one would know but the well and the sky.",
"He held his hand over the well. It did not want to open; for years his fingers had gripped that stone. Kadir did not hurry. He took a deep breath, then another. Then, one by one, he loosened his fingers.",
"The stone fell. For a moment, silence. Then, from far below, a soft splash. The stars on the water scattered and trembled, and light rippled in rings against the walls. Kadir held his breath. The rings grew smaller, the water grew still, and one by one the stars came back to their places. Not one was lost. The sky was there again, brighter than before.",
"He laid a hand on his chest and felt a lightness. Perhaps the hurt was not quite gone, but it no longer weighed like a stone. A feather now, or a leaf; something he could carry. In time it, too, might drift away.",
"No sign of morning yet; the night was still long. Kadir went home and, for the first time in years, lay on his back, arms at his sides. His chest rose and fell easily.",
"Tonight, think of a stone you are carrying too. Perhaps a hurt you have never even named. You don't have to let it go right now. Just loosen your hand a little. Open your fingers, one by one. The well takes everything quietly, and the stars always return to their places. Breathe in, and breathe out slowly. Let your chest grow lighter. Good night."]},
{id:"m_yay",s:8,n:"The Sagittarius story",t:"The last caravan",k:"On the last night of his last journey, Yusuf Ağa, a caravan leader for forty years, hears from Müşteri (Jupiter) that a road is not walked with feet alone.",w:628,m:[
"For forty years Yusuf Ağa had led caravans, from Aleppo to Bursa, from Tabriz to Konya, over mountains and plains and along the desert's edge. Inns knew his camel bells from afar; markets watched the road for him. The road was his home. Three nights in one place, and he was gazing at the horizon.",
"But the years had passed, and his knees were not what they had been. His son Selim had grown up and learned the roads. Now Selim would lead, and Yusuf Ağa would stay home in the town.",
"On the last night of the last journey they stopped at a caravanserai. Around the courtyard fire travellers talked; someone played a saz, a long-necked lute, and someone told an old story. Yusuf Ağa listened a while, then climbed the stone steps to the roof.",
"Above the wide, flat roof the sky spread like an endless carpet. Sitting back against the stone, he found a familiar light at once: Müşteri, the old Turkish name for Jupiter, the great yellowish star of the sixth heaven, walking its slow, stately way. For forty years he had looked for it every night, and asked it the way when lost.",
"\"Old friend,\" he said softly, \"I won't be taking the road any more.\"",
"The wind hummed at the roof's edge, and the broad, patient star seemed to answer. \"I don't keep to one road either. I walk slowly; it takes me twelve years to go round the sky, and some nights I even seem to go backwards. But I am always on the road. A road isn't walked with feet alone.\"",
"Yusuf Ağa laughed. \"What journey can an old man make at home?\"",
"\"For forty years you travelled the world,\" said the voice. \"Now travel inside what you have seen. Every inn is a story, every market a book, and no one knows them as you do. Tell them to your grandchildren, your neighbours, the young ones in the coffeehouse. When a story is told, the listener sets out too.\"",
"Yusuf Ağa closed his eyes. First came the scent of spices in the Aleppo bazaar. Then a night on the Erzurum highlands, moonlight on the snow. The tea a carpet-maker had poured for him in Tabriz. Sunrise at the edge of a desert. Each was in its place, none lost. They were forty years' treasure, not forty years' burden.",
"From below came Selim's voice, calm and sure, checking the camels and the plans for tomorrow. Yusuf Ağa heard his own youth in it. For a moment his heart ached; then, slowly, the ache turned to pride. The road was not ending. It was only changing hands.",
"Selim came up and sat beside him. \"Haven't you gone to sleep, Father?\"",
"\"I was talking to an old friend,\" said Yusuf Ağa, pointing up. \"See that big star? If you ever lose your way, look for it. It always walks slowly, but it's always on the road.\"",
"Selim looked. For a while neither spoke. Smoke rose from the fire in a thin ribbon; the saz was silent, the travellers wrapped in their blankets, the camels breathing deeply.",
"Yusuf Ağa's eyelids grew heavy. Tonight sleep felt like reaching an inn: the load set down, the boots off, his back against a warm wall. Tomorrow the caravan would leave without him, and that was the most natural thing in the world.",
"Tonight, imagine you have stopped to rest somewhere on your road. Set down your load and stretch out your legs. The places you have seen and the people you have known are safe inside you; not one is lost. Above you a slow star walks without hurrying. Don't you hurry either. Breathe in, breathe out. The road will still be there tomorrow. Good night."]},
{id:"m_oglak",s:9,n:"The Capricorn story",t:"Down from the high pasture",k:"Şerife the shepherd brings the flock safely down from the mountain and, watching Zühal (Saturn), the slowest traveller, learns to set her load down.",w:628,m:[
"High in the Kaçkar mountains, on the summer pastures above the last trees, stood Şerife's stone hut. All summer she grazed the village flock there: two hundred sheep, thirty goats and Karabaş, an old sheepdog. She rose before the sun and slept after the stars came out. Every task had its time, and every time its task.",
"The villagers trusted her. \"If the flock's with Şerife, we can rest easy,\" they said. If a lamb went missing, she found it. If a wolf came near, she sensed it. If a storm was coming, she knew a day ahead. She never complained and never seemed tired. But she did tire; she just never said so.",
"That year autumn came early. One morning she saw the first frost on the grass: time to go down. Bringing the flock home took three days, over steep slopes, narrow paths and foaming streams. Şerife packed, shut the hut door firmly and set off behind the flock.",
"For three days she walked, Karabaş in front and Şerife behind, the flock flowing down the mountain like a river. A lamb caught in the bushes; she freed it. A goat strayed up the rocks; she brought it back. At night, dozing by the fire, she kept one ear on the flock.",
"At the end of the third night they reached the village, and everyone came out to meet them. Children counted the lambs; women brought Şerife hot soup. None was missing. The headman shook her hand: \"Thank you, my girl. Once again, all home safe.\"",
"That night Şerife lay in her own bed, but sleep would not come. As on so many sleepless nights, she climbed onto the roof. Her empty hands felt strange; she wanted something to do: a sheep to count, a fence to mend, a gate to check.",
"The stars were farther away than on the pasture, but they were there. Just above the western mountains hung a pale yellowish light: Zühal, the old Turkish name for Saturn. Her father had shown it to her as a child. \"The seventh heaven, the highest of all,\" he had said. \"The slowest traveller. It takes twenty-nine years to go round the sky.\"",
"Twenty-nine years, Şerife thought: nearly her whole life. A traveller walking on without hurry or complaint. And for the first time she wondered: did Zühal ever stop? For a few months each year it seemed to go backwards, her father had said. Perhaps it was resting, looking back along the road it had come.",
"A light wind stroked her hair, and Şerife seemed to hear a thought from that slow light: carrying a load is work. Setting it down is work too. And the second is harder.",
"Only then did she notice how tight her shoulders were. Not for three days; perhaps for three years. So used to carrying everything, she didn't know what to do with empty arms. Yet the flock was in the fold, the dog asleep by the door, and nobody needed her tonight.",
"Slowly she lowered her shoulders. She rested her hands on her knees, palms turned up. Empty palms. For the first time, that emptiness felt not like something missing, but like a gift.",
"From the fold below came a lamb's bleat, then its mother's calm answer, then silence. Şerife smiled. They were all there, all safe. And so was she.",
"Tonight, set down the load you are carrying, just for a moment. You did what you had to do today; what's left can be done tomorrow. Let your shoulders drop. Turn your palms upwards. Even the slowest traveller in the sky stops to rest. Breathe in, and breathe out slowly. The flock is in the fold, the gate is shut, the fire is burning low. Good night."]},
{id:"m_kova",s:10,n:"The Aquarius story",t:"The neighbourhood's clock",k:"Ekrem the clockmaker has always felt a little on the outside, until one night at the fountain he hears that he keeps the whole neighbourhood's time.",w:626,m:[
"In Kuzguncuk, halfway up the hill, stood an old neighbourhood fountain, its marble basin worn by years, its copper spout shaped like a flower. Across from it, on the top floor of a wooden house, lived Ekrem the clockmaker. He mended broken clocks, stopped compasses, and old music boxes that no one else could fix.",
"Ekrem was liked, but people found him a little strange. He worked while others slept and slept while they rose. In the coffeehouse, while others talked football, he talked of the distances between stars. At weddings he stood in a corner and watched. His neighbours respected him, yet he sometimes felt he lived under a glass dome: he could see and hear everyone, but never quite reach anyone.",
"One winter night he sat at his workbench with a little music box a child had brought in. When the lid opened, a ballerina should have turned, but she didn't. Ekrem fixed his eyeglass and examined the tiny gears one by one. None was broken; one had simply slipped a hair's breadth out of place.",
"He set it back and opened the lid. The ballerina turned, and a delicate tune filled the room. Ekrem smiled and looked out. The street was empty; lamps drew yellow circles on the pavement, and from the fountain came the thin sound of running water.",
"A thought came to him. Every gear in that box was different: large and small, fast and slow, no two alike. Yet if even one were missing, the ballerina would not turn. Being different did not mean being out of place.",
"He put on his coat, went down and washed his face in the cold water of the fountain. When he looked up, he saw the sky. The clouds had cleared, and the stars were scattered over the Bosphorus.",
"Ekrem knew the stars' names from old books. Unlike the planets, the fixed stars never move. Each is far from the others, a hundred or a thousand light years apart; none ever touches another. Yet together they make the constellations, and from far away you see them whole: a water jar, a pair of scales, a bow. Each shines in its own place, and together they draw a picture.",
"Behind him a door creaked. Old Auntie Melek had come out of the corner house with a jug. \"Ekrem, my son, what are you doing out at this hour?\"",
"\"Looking at the stars,\" said Ekrem.",
"She held her jug under the spout. \"You mended my clock last month,\" she said. \"Forty years old, left to me by my husband. Every morning when it chimes, I think of you. It's the same for everyone here. The clock by my door, the wall clock in Hüseyin's shop, the school bell. You made them all work. You keep this neighbourhood's time, my son. Didn't you know?\"",
"Ekrem could not say a word. Auntie Melek filled her jug, wished him a good night and went home. He stayed by the fountain, feeling as if a fine crack had opened somewhere in the glass dome around his heart, and warm air was coming in.",
"Back in the workshop he opened the music box once more. The ballerina turned, and the tune played. He dimmed the lamp over his bench. The ticking of dozens of clocks filled the room, each with its own voice, all together like a gentle rain.",
"Tonight, think of the places where you feel different. That difference doesn't set you apart; it puts you in your place. Someone looking from far away sees you as part of the whole. The stars draw their picture without ever touching. Breathe in. Listen to the clocks ticking and the fountain running. You are part of this picture too. Good night."]},
{id:"m_balik",s:11,n:"The Pisces story",t:"In the sea's keeping",k:"Dilek takes in everyone's troubles. Rocking in her boat one night, she sees that the sea carries everything and clings to nothing.",w:629,m:[
"At the far end of a small Aegean harbour lay Dilek's blue rowing boat. By day she taught art at the island school; in the evenings she rowed out, not to fish, only to float and listen. The islanders called her \"the sea's daughter\", for she knew better than anyone how the sea falls silent before a storm and breathes again after the rain.",
"Dilek felt everyone's troubles as her own. If a pupil was sad, that child's face stayed with her all day. If a neighbour's boat broke down, she lost sleep. If the news told of a disaster far away, she thought of those people for days. Her heart was like a sponge: it soaked up everything and could let nothing go.",
"That day had been one of those. At school a little girl had cried because her mother was ill. In the market an old fisherman had told her of his torn nets. In the coffeehouse someone had spoken of being lonely. Dilek had taken it all in, and now her heart was full to overflowing, with nowhere to put it.",
"She untied the boat and slipped out of the harbour, oars dipping quietly. A small lantern at the bow laid a trembling golden path across the water. No wave, no wind; only the sea's soft, steady breathing beneath the boat.",
"When the harbour lights were small, she shipped the oars, and the boat began to rock on its own, slowly, like a cradle. Dilek lay back against the stern. Above her the Milky Way stretched from edge to edge like a white veil.",
"She let her hand trail in the water, warm as silk between her fingers, and thought of all this sea carried: sunken ships, lost rings, rain, tears, everything the rivers brought down, the tiredness of every shore. And still it was calm. Still enough to hold the stars.",
"The sea carried everything, yet held on to nothing. Whatever came to it stayed a while, then sank into the deep, scattered, mixed with salt and light, and became something else. The sea turned no sorrow away. But it clung to none of them, either.",
"Dilek took a deep breath and thought of what filled her chest, one by one. The little girl who had cried. The torn nets. The lonely man. She remembered each with love. Then she let each go, slowly, as if laying it in the water beneath her hand. Not to forget them, but to be able to carry them. Tomorrow she would listen again and stand beside them. But tonight she could leave them in the sea's keeping.",
"Far away a night bird called. A fish rose and dived, leaving a silver ring behind. The lantern creaked softly. Dilek closed her eyes. The boat rocked. To the right, to the left. To the right, to the left. The way her mother had rocked her as a child.",
"The Moon had risen, a thin crescent above the sea: Kamer, as the old Turkish name goes, the nearest of the heavens, the traveller most like the earth. It laid a silver path across the water, and to Dilek it seemed the light was saying: You are like the sea too. You can carry everything. Only don't cling.",
"She stayed like that a long time, then slowly sat up and rowed back to the harbour. Her heart was lighter: still full, but no longer overflowing. Deep, like the sea.",
"Tonight, think of everything you have taken in today: other people's sorrows, your own tiredness. Lay it all in the water for a while. Nothing will be lost; it will only rest. Feel the boat rocking. To the right, to the left. Breathe in, breathe out. The sea is carrying you. Good night."]}];
return M})();
if(typeof module!=="undefined")module.exports=MASAL_EN;
/* My Sky Report (Gökyüzü Raporum) — English texts (V0.8). Same keys as rapor_tr.js.
   Planet names that arrive as Turkish keys (e.g. the chart ruler) are rendered through PN; house numbers become ordinals ("the 5th house"). */
var RAPOR_EN=(function(){
const PN={"Güneş":"the Sun","Ay":"the Moon","Merkür":"Mercury","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptune","Plüton":"Pluto"};
const pn=p=>PN[p]||p;
const H=n=>{if(!isFinite(+n)||String(n).trim()==="")return String(n);n=+n;const t=n%100;return n+(t>=11&&t<=13?"th":n%10===1?"st":n%10===2?"nd":n%10===3?"rd":"th")};
const SECS={harita:"Chart",yillar:"The next 3 years",sayilar:"Numbers",dogu:"The East's view",uyum:"Compatibility"};
const SECD={harita:"Your birth chart, its five signatures and your character, layer by layer",
 yillar:"Love, work, money and energy year by year; dated events and days to mark on your calendar",
 sayilar:"Life cycle, personal years, core numbers and the Destiny Matrix",
 dogu:"The years where four systems meet, BaZi, your Vedic chart and Nine Star Ki",
 uyum:"Your compatibility with another profile: a combined score from seven systems, Western synastry, Vedic 36 points, Chinese, Nine Star Ki and numerology"};
const PK={"Güneş":"identity and will","Ay":"feelings and needs","Merkür":"mind and communication","Venüs":"love, pleasure and values","Mars":"energy and courage","Jüpiter":"growth and optimism","Satürn":"responsibility and limits","Uranüs":"freedom and sudden change","Neptün":"imagination and intuition","Plüton":"power and transformation","Kuzey Düğüm":"the direction of growth","Yükselen":"outward look and first impression","MC":"career and your place in the world"};
const AK={"kavuşum":"are woven together: when one comes into play, so does the other","üçgen":"flow easily: one of your chart's natural gifts","altmışlık":"open doors for each other: a chance that opens with a little effort","kare":"rub against each other: this tension can tire you, but it helps you grow","karşıt":"face each other: they teach you to find balance between two ends"};
const CORN=[["the Ascendant","your appearance, body and approach to life"],null,null,["the IC","home, family and roots"],null,null,["the Descendant","relationships and partnerships"],null,null,["the MC","career and your place in the world"]];
/* headings: by the sign's element [fire, earth, air, water] */
const HL={"Güneş":["Someone who lights their flame with courage","Someone who builds slowly but surely","Someone who lives by ideas and connection","Someone who finds their way by feeling"],
 "Ay":["Quick, honest storms that soon pass","A heart that wants security and order","An inner world that eases by talking","Deep, protective feelings"],
 "Yükselen":["A lively, direct first impression","A calm, reassuring presence","An easy, sociable, curious look","A soft, intuitive, attentive approach"],
 "Merkür":["A quick, direct mind","A practical, methodical mind","A curious mind that makes connections","An intuitive mind with a strong memory"],
 "Venüs":["A passionate, open love","A loyal, sensual love","A friendly, free love","A deep, tender love"],
 "Mars":["Energy that starts fast","Patient, enduring energy","Energy sparked by ideas","Energy that rises with feeling"],
 "Jüpiter":["Luck comes with courage","Luck comes with effort and patience","Luck comes through people and ideas","Luck comes through intuition and kindness"],
 "Satürn":["A fire taught by patience","Discipline that lays solid foundations","Responsibility that brings order to thought","Strength that comes with emotional maturity"]};
const CARD={
 sun:(a,n,h,dom)=>`At heart you are ${a}. What makes you come alive is ${n}.${h?` The Sun is in your ${H(h)} house: the main stage of your life is ${dom}.`:""}`,
 moon:(a,n,h,dom)=>`Emotionally, you respond in a ${a} way. What soothes you inside is ${n}.${h?` The Moon is in your ${H(h)} house: you find your emotional balance mostly through ${dom}.`:""}`,
 asc:(a,n)=>`At first sight you come across as ${a}. You meet new situations with a wish for ${n}.`,
 ruler:(rl,loc,h,dom)=>` Your chart ruler, ${pn(rl)}, is ${loc}, in the ${H(h)} house: the direction of your life is shaped most by ${dom}.`,
 merc:(a,n,h,dom)=>`Your way of thinking is ${a}. What feeds your mind most is ${n}.${h?` Mercury is in your ${H(h)} house: your mind is busiest with ${dom}.`:""}`,
 ven:(a,n,h,dom)=>`In love, your style is ${a}. What makes you happy is ${n}.${h?` Venus is in your ${H(h)} house: pleasure, harmony and gain come mostly through ${dom}.`:""}`,
 mars:(a,n,h,dom)=>`You use your energy in a ${a} way. What gets you moving is ${n}.${h?` Mars is in your ${H(h)} house: your fighting spirit goes mostly into ${dom}.`:""}`,
 jup:(a,n,h,dom)=>`You catch opportunities in a ${a} spirit. What helps you grow is ${n}.${h?` Jupiter is in your ${H(h)} house: doors open most through ${dom}.`:""}`,
 sat:(a,n,h,dom)=>`Over time, life teaches you to be ${a}; this lesson takes patience.${h?` Saturn is in your ${H(h)} house: your effort and responsibility lie mostly in ${dom}. In time, this becomes your firmest ground.`:""}`,
 nodes:(loc,h,dom,h2,dom2)=>`The Moon's North Node is ${loc}${h?`, in the ${H(h)} house`:""}: the direction of growth in this life is ${h?dom:"the themes of this sign"}.${h2?` The South Node sits at the opposite end, in the ${H(h2)} house: ${dom2}. This is the area you already know and feel at home in. Don't lean on it too much; take steps towards the north.`:""}`,
 phase:(ph,pht)=>`When you were born, the Moon was in its ${ph} phase. ${pht}`,
 fort:(loc,h,dom)=>` The Part of Fortune is ${loc}, in the ${H(h)} house: things flow most naturally in ${dom}.`};
const CARDK={sun:"Sun",moon:"Moon",asc:"Ascendant",merc:"Mercury",ven:"Venus",mars:"Mars",jup:"Jupiter",sat:"Saturn"};
/* years: 5 levels (hard → very supported) */
const LV={genel:["Tests and patience","Slow and careful","Balanced and ordinary","Supported and flowing","Breakthrough and growth"],
 ask:["Clarity and tests","Up and down, needs patience","Calm and ordinary","Warm and supported","Bright for love"],
 is:["Weight and rebuilding","Slow progress","Steady","Productive and visible","Starting and rising"],
 para:["Care and saving","Up and down, budget matters","Balanced","Gains supported","A year of growth"],
 sag:["Put rest first","Adjust your pace","Ordinary","Energetic","Lively and strong"]};
/* report.js takes the FIRST word of each for the section title ("2027 testing, 2028 balance"), so the key word comes first */
const YW=["Testing year","Patience year","Balance year","Building year","Breakthrough year"];
const DO={ask:["Don't let uncertainty drag on; say clearly what you want. Leave big decisions until after the hardest months of the year.","Make regular time for your relationship; small, steady gestures make a big difference this year.","Keep your heart open: a supported year for meeting people and taking big steps. Make the most of your best months."],
 is:["Rather than jumping into something new, strengthen what you already have. Read contracts carefully and share the load.","Move forward steadily; a good year to build a skill or set up your routines.","Start the new venture this year; be visible in your best-supported months and use your connections."],
 para:["Put a little money aside, and don't try to grow on borrowed money. Leave big purchases for later.","Look over your budget; think about widening your sources of income.","The doors to income are open; a good year to set up a new stream of income. Still, put partnerships in writing."],
 sag:["Make rest part of the plan: sleep, water and movement are what will do you most good this year. Don't skip your yearly check-up.","Keep your pace balanced; follow busy weeks with rest.","Your energy is high; a good year for sport and new habits. Just don't overdo it."]};
const HTOP={1:["sag"],2:["para"],3:["is"],4:["sag"],5:["ask"],6:["is","sag"],7:["ask"],8:["para"],9:["is"],10:["is"],11:["para"],12:["sag"]};
const RTOP={"Merkür":["is"],"Venüs":["ask","para"],"Mars":["sag","is"]};
const LTOP={"Venüs":["ask","para"],"Jüpiter":["para","ask"],"Güneş":["is"],"Satürn":["is","sag"],"Mars":["sag","is"],"Ay":["ask","sag"],"Merkür":["is"],"Rahu":["is"],"Ketu":["sag"]};
const TGTOP=[["para"],["para"],["is"],["is"],["para"],["para"],["is"],["is"],["sag"],["sag"]];
/* what each of the Ten Gods means in the birth chart (period texts are in TGT) */
const TGN=["independence, peers and standing together","rivalry, courage and sharing","pleasure, making things and expressing yourself freely","talent, new ideas and questioning the rules","opportunity, enterprise and money on the move","steady money earned through effort, and loyalty","strength under pressure, courage and discipline","duty, order, reputation and responsibility","intuition, unusual knowledge and teaching yourself","support, learning, documents and mentors"];
const PTOP={"Güneş":["is","sag"],"Ay":["ask","sag"],"Merkür":["is"],"Venüs":["ask","para"],"Mars":["sag","is"],"Jüpiter":["para"],"Satürn":["is"],"Yükselen":["sag","ask"],"MC":["is"],"Uranüs":["is"],"Neptün":["sag"],"Plüton":["para"]};
const SSP={12:"rising",1:"peak",2:"setting"};
const NOTE={para:"These are symbolic tendencies; base money decisions on your own calculations.",sag:"The Energy heading is not a medical forecast; it's a symbolic reading of your need for rest and movement. If something is troubling you, talk to your doctor."};
/* numbers */
const PIN={1:"standing on your own feet, leading the way, building from scratch",2:"partnership, patience and diplomacy",3:"expression, creativity and social life",4:"work, order and a solid foundation",5:"freedom, change and experience",6:"home, family, responsibility and community",7:"research, turning inward and becoming an expert",8:"power, authority and the harvest of your effort",9:"completing, letting go and the big picture",11:"inspiration, intuition and showing the way",22:"building on a grand scale, mastery",33:"teaching, healing and protecting"};
const CHL={0:"freedom of choice: there's no set lesson, it's all in your hands",1:"putting yourself forward, not staying in someone else's shadow",2:"over-sensitivity, depending on other people's approval",3:"holding back from expressing yourself, or scattering your energy",4:"rigidity, overworking or disorder",5:"impatience, and the balance between freedom and responsibility",6:"carrying everyone else's responsibilities",7:"doubt and feeling alone",8:"building a healthy relationship with money and power"};
const KAR={1:"making your own decisions and taking the initiative",2:"patience, cooperation and tact",3:"expressing yourself and joy",4:"order, discipline and effort",5:"being open to change and adapting",6:"taking responsibility and showing love",7:"turning inward, going deeper and trusting",8:"making peace with material order and authority",9:"completing, forgiving and letting go"};
const NUMH={lp:"Life path",bd:"Birthday",ex:"Expression · full name",su:"Soul urge · vowels",pe:"Personality · consonants",ma:"Maturity number",hp:"Hidden passion",kl:"Karmic lessons"};
/* the East */
const ELX=[{dir:"east",col:"green",alan:"education, publishing, design and work that grows things"},{dir:"south",col:"red and orange",alan:"visibility, energy, media and the stage"},{dir:"centre and northeast",col:"earth tones and yellow",alan:"property, building, brokering and stability"},{dir:"west",col:"white and silver",alan:"machines, engineering, technology and finance"},{dir:"north",col:"black and navy",alan:"trade, logistics, travel and communication"}];
const SEASON={yaz:"A chart born in summer first needs water to balance the heat.",kis:"A chart born in winter first needs fire to warm it.",diger:"The season is balanced; what's needed is the weakest element."};
const CONV={hard:(y,n)=>`In ${y}, ${n} systems point to a challenging time at once. Rather than big beginnings, strengthen what you have then, and rest.`,good:(y,n)=>`In ${y}, ${n} systems point to support at once: the best window for big steps.`,none:"The systems don't meet on any one year; you'll find each system's own advice below."};
const UI={make:"Create my report",making:"Calculating…",pdf:"Save as PDF",file:"Share as a file",fileDl:"Download as a file",close:"Back to selection",start:"Starting year",need:"To create the report, first choose or create a profile.",
 intro:"An in-depth reading of your birth chart: choose the sections, and the report is ready on this phone in a few seconds. If you like, you can save it as a PDF to keep or share.",
 noTime:"As the birth time isn't known, the rising sign, houses and chart wheel aren't shown; house ingresses and the solar return weren't calculated.",
 foot:"Astrology and numerology are symbolic systems, not scientifically proven methods of prediction. This report is an enjoyable read and a mirror for thinking about yourself.",
 calc:"Calculation: Astronomy Engine (checked against the Swiss Ephemeris), tropical zodiac, true lunar node. Lahiri ayanamsa in the Vedic section."};
/* ---- V0.6.5 compatibility ---- */
const UY={REL:{ask:"Partner",arkadas:"Friend",aile:"Family",is:"Business partner"},
 SYS:{bati:"Western synastry",vedik:"Vedic 36 points",cin:"Chinese BaZi",japon:"Nine Star Ki",num:"Numerology",el:"Elements"},
 W:{ask:{bati:.35,vedik:.25,cin:.15,japon:.1,num:.1,el:.05},arkadas:{bati:.4,vedik:.05,cin:.15,japon:.1,num:.15,el:.15},aile:{bati:.35,vedik:.1,cin:.2,japon:.15,num:.1,el:.1},is:{bati:.4,vedik:.05,cin:.2,japon:.1,num:.15,el:.1}},
 V:[["A challenging but teaching bond","Your rhythms are very different; patience and open talk carry this bond."],["A match that takes effort","Your differences are clear; the more you build a shared language, the closer you grow."],["A balanced match","The easy and hard sides are in balance; your choices set the direction of the relationship."],["A strong match","You understand and complete each other easily."],["A very strong match","Most of the systems say the same thing: you're good for each other."]],
 PAIR:{"Güneş|Ay":["One is the light, the other the home: one of the classic signs of a good match. You complete each other naturally.","Character and feelings get along easily; together you feel relaxed and at home.","What you want and what you need clash from time to time; that tension also keeps the relationship alive."],
  "Venüs|Mars":["A strong attraction: passion and romance meet in one place.","The attraction flows easily and naturally; closeness comes without effort.","Plenty of sparks, but some friction too; learn to talk before passion turns into a fight."],
  "Ay|Ay":["Your emotional rhythm is the same; you understand each other without words.","Your emotional needs fit together; you relax in each other's company.","Your emotional reactions differ; one person's needs may feel like too much to the other."],
  "Venüs|Venüs":["Your tastes and your language of love are very alike.","You easily agree on what you find beautiful.","You show love in different ways; learn each other's language."],
  "Merkür|Merkür":["You speak the same language; your ideas feed each other.","Talking and planning together come easily.","You think in different ways; being clear helps prevent misunderstandings."],
  "Güneş|Güneş":["Similar characters: you look in the same direction.","You appreciate who the other truly is.","Two strong wills: talk about \"who leads\" from the start."],
  "Ay|Venüs":["Tenderness and love meet in one place: you spoil each other.","Love and tenderness flow easily.","You expect love in different ways; build a bridge with small gestures."],
  "Güneş|Venüs":["Admiration and love: you see the best in each other.","You're good for each other and enjoy yourselves together.","There may be small hurts between admiration and expectation."],
  "Mars|Mars":["You move at the same pace; together you get things done.","Your energies support each other.","Two fiery energies: don't let rivalry turn into arguments."],
  "Ay|Mars":["A protective, energising bond; feelings rise quickly.","One gets things moving, the other cares for them.","Feelings and anger can be set off quickly; learn to stay calm."],
  "Güneş|Mars":["You spur each other on; together you become brave.","Energy and will are in tune.","There may be a clash of wills; choose a shared goal over rivalry."],
  "Merkür|Ay":["You share your feelings by talking about them.","Listening to each other comes easily.","There may be misunderstandings between what's said and what's felt."],
  "Satürn":["Commitment and responsibility: a serious, lasting bond that can feel heavy at times.","A bond that gives trust and permanence; it grows stronger with time.","One of you may feel held back by the other; talk openly about expectations."],
  "Jüpiter":["Generosity and growth: you bring each other luck.","You support and encourage each other.","Don't let expectations grow too big; goodwill already leads."]},
 PPOS:{"Güneş":"Sun","Ay":"Moon","Merkür":"Mercury","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Yükselen":"Ascendant","MC":"MC"},
 EL:["fire","earth","air","water"],ELC:{same:"the same element: you understand each other easily",good:"elements that feed each other",mid:"different but complementary elements",hard:"opposite elements: a different rhythm that asks for patience"},
 KOOTA:["Varna (level of harmony)","Vashya (attraction)","Tara (fortune)","Yoni (intimacy)","Graha Maitri (meeting of minds)","Gana (temperament)","Bhakoot (family and prosperity)","Nadi (health and lineage)"],
 GUNA:[[18,"Vedic tradition counts this as a weak match; there are areas you'll put effort into together."],[24,"An acceptable match."],[30,"A good match."],[37,"A very good match."]],
 DOSHA:{nadi:"Nadi dosha: the same nadi. Vedic tradition sees this as a point that needs care under health and lineage.",bhakoot:"Bhakoot dosha: the distance between your Moon signs (2/12, 5/9 or 6/8). In tradition it asks for effort to stay in harmony in material and family matters."},
 CIN:{combine:"Secret friends (六合): a natural closeness and understanding.",harmony:"Triple harmony (三合): on the same team, strong together.",clash:"Clash (冲): different rhythms, open to friction; it takes effort.",harm:"Hidden friction (害): small hurts can build up.",same:"The same animal: similar ways, a familiar energy.",none:"Neutral: neither a special pull nor a clash."},
 DM:{stemc:"Your heavenly stems combine (合): one of the strongest signs of a match in BaZi.",same:"The same element: you understand each other easily, but you may both want the same thing.",gen:(a,b)=>`A nurturing bond, ${a} → ${b}: one gives, the other grows.`,ctrl:(a,b)=>`A controlling bond, ${a} → ${b}: one steers, the other may feel held back.`},
 AK:{"kavuşum":"are woven together: when one comes into play, so does the other","üçgen":"flow easily: you understand each other without effort","altmışlık":"open doors for each other: with a little effort you make lovely things together","kare":"rub against each other: it creates tension, but it helps you grow","karşıt":"face each other: it teaches you to find balance"},
 KIG:{same:"Stars of the same element: an easy, familiar match.",gen:"One of your stars nourishes the other: a supportive bond.",ctrl:"One of your stars holds the other down: a bond that takes effort."},
 NUM:{same:"The same life path: you see life through similar eyes.",group:"Numbers from the same family: your rhythms are in tune.",diff:"Different rhythms: you can complete each other, but it takes patience."},
 DO:{ask:"Use your strong points on purpose, and make the hard aspects something to talk about, not something to fight about. A shared ritual (a weekly date, a walk together) is what strengthens the bond most.",
  arkadas:"Shared interests and keeping in touch regularly carry this friendship. Where things are harder, talking openly without hurt feelings is enough.",
  aile:"In a family bond, patience and mutual respect make the difference. Accepting different rhythms brings you closer than trying to change them.",
  is:"Agree on roles and expectations in writing from the start. Working together where you're in tune, and taking separate responsibilities where it's harder, makes you more productive."}};
/* ---- V0.6.5 Destiny Matrix (core points) ---- */
const MX={title:"Destiny Matrix",intro:"The Destiny Matrix is a system much loved in Russia and Eastern Europe that reads your date of birth through the 22 Major Arcana (Natalya Ladini's method). Here you'll find the core points of the matrix.",
 P:{a:["Personality","Day: how people see you at first"],b:["Talent","Month: your inner resource and your way of expressing yourself"],c:["Material world","Year: money, work and worldly goals"],d:["Karmic task","The lesson you're here to work on in this life"],e:["Centre","Your comfort zone and your essence; the heart of the matrix"],sky:["Sky line","Spiritual purpose: inner growth"],earth:["Earth line","Worldly purpose: material and social growth"],pur:["Personal purpose","The main theme to learn until about the age of 40"]},
 U:"The relationship's central energy (the sum of both centres)"};
return {title:"My Sky Report",UY,MX,TGN,PTOP,SECS,SECD,PK,AK,CORN,HL,CARD,CARDK,LV,YW,DO,HTOP,RTOP,LTOP,TGTOP,SSP,NOTE,PIN,CHL,KAR,NUMH,ELX,SEASON,CONV,UI};
})();
if(typeof module!=="undefined")module.exports=RAPOR_EN;
/* Tarot — English texts (V0.8). Same skeleton as tarot_tr.js. Card: [upright keywords, reversed keywords, upright meaning, reversed meaning, love, work, money, yes/no (1 yes, 0 unclear, -1 no)].
   tarot.js puts the FIRST sentence of a meaning (and of the love/work/money lines) lower-cased into story sentences, and shows each meaning under cards in every position,
   so those first sentences stay impersonal. None of them starts with a capital "I" or a proper noun: tarot.js lower-cases with the Turkish locale ("I" → "ı"). */
var TAROT_EN=(function(){
const MAJ_N=["The Fool","The Magician","The High Priestess","The Empress","The Emperor","The Hierophant","The Lovers","The Chariot","Strength","The Hermit","Wheel of Fortune","Justice","The Hanged Man","Death","Temperance","The Devil","The Tower","The Star","The Moon","The Sun","Judgement","The World"];
const ROMAN=["0","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];
const MAJ=[
["new beginnings, freedom, courage","carelessness, putting things off, leaping without a plan","A first step into the unknown: curiosity, freedom and the courage to start from zero. Even if you haven't worked everything out, your heart is honest; you're ready for a new adventure.","A leap without a plan, or a step that keeps being put off. A little care and a little courage, together, will open your way.","A new and exciting beginning in love; light, playful and free of rules.","At work, a new path, a new venture or an unexpected opportunity is at the door.","With money, a new idea for earning is on its way; still, keep a clear head when spending.",1],
["willpower, skill, taking action","scattered energy, unused talent, manipulation","Every tool that's needed is already at hand: the moment to turn intention into action. If you focus, you can build what you want.","The talent is there, but it's being spread too thin. There may be a gap between your words and your deeds; don't get pulled into anyone's game.","An attractive, persuasive energy in love; a good time to make the first move.","At work, skill and initiative come to the fore; a strong card for presentations, ventures and new projects.","A chance to earn money through one's own skill; ideas can turn into income.",1],
["intuition, secrets, the inner voice","ignored intuition, hidden information, shallow talk","The answer lies within, not outside: a time to trust intuition and not to rush. Some things haven't come to light yet; watch quietly.","The inner voice is being ignored, or someone is keeping something back. Shallow conversations are confusing you.","Unspoken feelings in love; the other person may be keeping their emotions inside.","At work, keep what you know to yourself and observe; not everything is on the table yet.","With money, trust intuition, but don't decide before all the facts are in.",0],
["abundance, tenderness, growth","neglect, leaning on others, blocked creativity","A card of plenty, love and fertility: what has been planted is growing. The more care you give yourself and the people you love, the more abundance grows.","Self-neglect, or leaning on others too much. Your creativity and your joy may be a little blocked.","A warm, nurturing time in love; the relationship is growing and deepening.","At work, creative projects shine; effort is bearing fruit.","A comfortable time for money; spending on comfort may rise too.",1],
["order, authority, stability","rigidity, too much control, clashes with authority","Structure, discipline and responsibility: a time to lay solid foundations. Act with resolve and a plan, and the reins are in your hands.","Too much control, stubbornness or friction with authority. The rules may be squeezing you rather than protecting you.","Trust and commitment in love; just take care not to be controlling or distant.","At work, leadership and order stand out; relations with managers are good, and it's an ideal time to plan.","Disciplined handling of money and long-term security.",1],
["tradition, guidance, faith","stuck in old moulds, rebellion, dogma","The known, tried path works: tradition, institutions and mentors. There's something important you'll learn from someone.","Getting stuck in old moulds, or pushing against every rule. Someone else's truth may not be yours.","Serious intentions, commitment and traditional steps in love: making it official or meeting the family.","At work, established structures, training and the guidance of someone experienced are a real help.","With money, take the familiar, safe roads; stay away from untested novelties for now.",1],
["love, harmony, a choice from the heart","disharmony, indecision, clashing values","A deep bond, or a choice to be made from the heart. When you choose what matches your values, your relationship grows stronger.","A tug of war between heart and head; indecision. You may be avoiding a choice.","One of the strongest cards for love: mutual attraction, harmony and an important decision about the relationship.","At work, partnership and cooperation; a time to choose the work that fits your values.","A decision between two options with money; shared decisions matter.",1],
["victory, determination, progress","losing direction, losing control, obstacles","A card of overcoming obstacles with will and focus: victory comes through determination. Keep opposing forces in balance and you'll move fast.","Lost direction, or control slipping away. You're being pulled in many directions at once; set your course first.","A determined step is being taken in love; who sets the direction matters too.","At work, a time of fast progress and of getting ahead of the competition.","Gains through decisive moves with money; with discipline, the goal is within reach.",1],
["inner strength, patience, compassion","self-doubt, anger, feeling drained","True strength lies in gentleness: a hard situation can be handled with patience and compassion. Your courage comes from within.","Self-doubt, or anger that's hard to hold. Find your inner strength again; it is still there.","A bond growing stronger through patience and kindness in love; passion and understanding together.","At work, a difficult situation can be overcome with calm and persistence.","With money, patience and steadiness; there's no need to hurry.",1],
["turning inward, searching, wisdom","too much solitude, withdrawal, disconnection","A time to step back and listen to oneself: the answers are in the silence. The time you spend alone will show you the way.","Withdrawing too far, losing touch with people. Beyond a certain point, solitude stops nourishing you.","A little distance, or a need for time alone, in love; no rush, a time to get to know oneself.","At work, research, specialising and working alone stand out; depth matters more than visibility.","With money, be thrifty and careful; it's still early for big steps.",0],
["cycles, luck, a turning point","setbacks, resisting change, a repeating cycle","The wheel turns: an unexpected change, a lucky turning point. Go with the flow and you'll catch the opportunity.","A setback beyond anyone's control, or a mistake that keeps repeating. The more change is resisted, the harder things get.","Fate has a hand in love: an unexpected meeting or a new chapter in the relationship.","At work, a door of luck is opening; be ready for change.","Ups and downs with money; a lucky spell, so take care to make it last.",1],
["balance, fairness, consequences","unfairness, imbalance, dodging responsibility","What is sown is what is reaped: honesty and balance bring the right result. A clear card for agreements and decisions.","A sense of unfairness, or a share that goes unseen. A balance has been upset; setting it right is in your hands.","Equality and honesty matter in love; look at whether giving and receiving are in balance.","At work, contracts, official matters and fair assessment; what is deserved is received.","With money, keep the balance; keep debts, loans and agreements fair.",0],
["waiting, surrender, a new perspective","waiting in vain, sacrifice without return, stalling","A time to pause, wait and look at things from another angle. When you stop forcing, the solution appears by itself.","A wait that leads nowhere, or a sacrifice that isn't returned. Now it's time to decide.","Something is on hold in love; no need to rush, a change of perspective helps.","At work, delays and waiting; look at the project from a different angle.","With money, waiting pays off; this isn't the moment for a big move.",0],
["endings, transformation, a new page","resisting change, not letting go, standing still","One chapter closes and makes room for the next; this card means transformation, not physical death. Honour what is ending and make room for the new page.","Clinging to something that needs to end, resisting change. What you can't let go of is holding you back.","A deep change in love: either a relationship ends, or the current one moves into a whole new stage.","At work, one period ends and another begins; time to let go of old methods.","With money, the old order is ending; a move towards a new source of income begins.",0],
["moderation, harmony, patience","excess, imbalance, impatience","A time to find the middle way and to blend things patiently. When opposites come together in harmony, healing follows.","Too much on one side, too little on the other; the balance has slipped. Impatience is spoiling things.","Harmony and calm in love; two people falling into step, slowly but surely.","At work, a balanced pace and cooperation; move forward in measured steps.","With money, spend in moderation; steer clear of excess.",1],
["attachment, passion, restriction","breaking free, breaking the chains, awareness","A habit, a passion or a relationship that binds. The chains are looser than they seem; noticing them is the first step.","Release from something that was draining you. Freedom is beginning.","Strong passion and attraction in love; don't get swept into jealousy or dependence.","At work, there may be a setup that drains energy, or a job kept only for the money.","With money, review spending and debts; money shouldn't be the one in charge.",-1],
["sudden change, upheaval, truth coming out","postponed change, fear, a narrow escape","Something is shaking, yes. But what falls is a structure that was no longer holding you up. Once the dust settles, you'll see more clearly what is real, and the road will open.","Putting off a change that can't be avoided, or getting through with only a small jolt. What you're afraid of may not have been holding you up anyway.","A sudden break, or a truth coming out, in love; clarity comes after the shake-up.","At work, unexpected changes may come; plans take a new shape.","With money, an unexpected expense may turn up; keep a little aside.",-1],
["hope, inspiration, healing","hopelessness, lost faith, disconnection","After the storm comes hope: the future can be faced with trust. Inspiration and the power to heal are strong.","A feeling that hope, or faith in oneself, has gone. The light is still there; it's just hard for you to see right now.","Hope and sincerity in love; old wounds are healing.","At work, inspiration runs high; long-term goals deserve trust.","A slow but hopeful recovery with money.",1],
["uncertainty, illusion, worry","the fog lifting, a secret revealed, fear easing","Not everything is as it seems; a time of uncertainty and worry. Trust your intuition, but don't decide until you're sure.","The fog is lifting: something hidden is coming out and fears are easing. Clarity is arriving little by little.","Mixed signals in love; there may be things unsaid, or hidden feelings.","At work, information is missing; check everything twice before contracts and decisions.","With money, not everything is clear; don't fall for tempting but doubtful offers.",0],
["joy, success, clarity","passing clouds, delayed success, over-optimism","The most positive card in the tarot: success, joy and clarity. You know what you want, and the light is on you.","Success is a little late, or joy is hidden behind passing clouds. Even so, the overall direction is good.","Happiness, warmth and open affection in love; very positive for a relationship.","At work, success, recognition and visibility.","Abundance and success with money; effort is being rewarded.",1],
["awakening, a calling, a second chance","harsh self-judgement, not hearing the call, putting things off","An awakening and a calling: a time to look back on the past and step into a new life. A second chance is at the door.","Judging oneself too harshly, or ignoring a call from within. You keep putting off a decision.","Someone from the past, or a second chance, is on the cards in love; old matters are being talked over again.","At work, an important decision and a new calling in one's career.","With money, the results of past decisions are showing; a time to reassess.",1],
["completion, wholeness, success","unfinished business, delay, a cycle not yet closed","A cycle comes to a successful close: wholeness, celebration and arriving at the goal. You're ready for a new and bigger journey.","Something hasn't fully closed; the last step is hard to take. A little more effort is needed to finish.","Completeness and harmony in love; the relationship reaches an important stage.","At work, a project is being completed; opportunities may also come from far away.","With money, the goal is being reached.",1]];
const RANKN=["Ace","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Page","Knight","Queen","King"];
const SUITS=[
{key:"kupa",name:"Cups",plural:"Cups",el:"Water",cards:[
["new feelings, love, an opening heart","held-back feelings, emptiness, a closing heart","The heart opens to a new feeling: love, tenderness and an emotional beginning. Your feelings are ready to overflow.","Feelings held back, or an emptiness inside. Opening your heart feels hard right now.","A lovely beginning for love: a new relationship, or feelings made fresh again.","At work, creative inspiration and an opportunity to enjoy.","Money that brings relief to the heart; don't get carried away by emotional spending.",1],
["mutuality, union, attraction","an unequal relationship, disconnection, misunderstanding","Mutual attraction and balance between two people: a strong bond is forming. Very good for partnership and for reaching agreement.","The balance in the relationship has slipped; one side gives more. As communication breaks down, the bond weakens.","Mutual love; the feelings run both ways.","At work, a strong partnership or a good collaboration is at the door.","Partnership and fair sharing with money.",1],
["celebration, friendship, shared joy","overdoing it, gossip, people coming between","Celebrating with friends, getting together, shared joy. Your circle is there to support you.","The fun may go too far, and gossip may spread. There could be misunderstandings around you; don't make too much of what is said.","Fun get-togethers in love; don't let anyone come between you.","At work, there's something to celebrate as a team.","With money, spending on pleasure may rise; opportunities may also come through friends.",1],
["dissatisfaction, apathy, withdrawal","awareness, new interest, taking action","So much boredom or withdrawal that the chances on offer go unnoticed. Take a moment to think about what is really missing.","A way out of the rut: a new interest is stirring. You can see the opportunities again.","Boredom or indifference in love; don't overlook the love being offered.","At work, enthusiasm is low; but there may be an offer that's been overlooked.","A slow time for money; look around carefully so no opportunity slips by.",0],
["loss, regret, disappointment","acceptance, healing, looking ahead","Focusing on what has gone, and disappointment. But behind you there are still cups standing; not everything is lost.","The end of grieving: acceptance, and looking ahead again. Healing is beginning.","Hurt, the pain of a parting or regret in love; don't get stuck in the past.","At work, a disappointment; but there's a lesson to take, and the road goes on.","A small dip in money is possible; focus on what remains.",-1],
["nostalgia, innocence, old friends","stuck in the past, not letting go, growing up","Sweet memories from the past, an old friend, or a warmth that goes back to childhood. Pure, sincere feelings.","Holding on to the past too tightly. To live today, you need to let the old go.","An old flame or a familiar face from the past may reappear in love; an innocent, sweet bond.","At work, old contacts and past experience prove useful.","With money, small gifts, family support or an old debt finally paid back.",1],
["options, dreams, illusion","clarity, a realistic decision, focus","Many options on the table, but not all of them are real. You need to tell dreams apart from reality.","The mist is clearing: you're ready to make a realistic choice. Clarity is coming.","Don't get carried away by daydreams in love; see the other person as they are.","At work, plenty of options but little focus; choose the realistic one.","With money, don't fall for imaginary gains or for tempting but vague offers.",0],
["leaving, searching, leaving behind","staying out of fear, indecision, going back","Leaving behind what no longer fulfils, to look for something more meaningful. A hard walk, but a necessary one.","Being unable to let go of what should go, or staying out of fear. Perhaps you want to give the old one more chance.","Emotional distance in love, or a wish to leave a relationship that doesn't fulfil.","At work, there may be a wish to leave a job that no longer holds meaning.","With money, a time to let go of the old and look for a new direction.",-1],
["wishes, contentment, happiness","discontent, smugness, a wish arriving in an unexpected way","The wish card: what was wished for is coming true. Contentment, pleasure and being pleased with oneself.","Everything may look fine from outside, but there's discontent within. Wishes may not arrive in the way you expect.","Happiness and emotional fulfilment in love; a wish is coming true.","At work, goals reached and real satisfaction.","A comfortable, plentiful time for money.",1],
["family happiness, harmony, peace","tension at home, disconnection, harmony upset","Peace, harmony and lasting happiness in family and relationships. The card of emotional fulfilment.","There may be tension at home, or the happy picture you hoped for may not come together. Your values may not be matching.","Long-term happiness in love, a shared future and the dream of making a family.","At work, a harmonious team and a good work–life balance.","With money, security and peace for the family.",1],
["emotional news, sensitivity, creativity","fragility, unripe feelings, daydreaming","Emotional news, a sweet surprise or a creative idea. Listen to your inner child.","Emotional fragility or childish reactions. Don't lose yourself in daydreams.","A sweet message, a flirtation or a romantic surprise in love.","At work, a creative idea or the offer of a fresh start.","Small but pleasant news about money.",1],
["romance, an offer, following the heart","empty promises, changeable feelings, emotional games","A romantic offer, or news that comes with feeling. A gentle energy that follows the heart.","Unrealistic promises, or feelings that come and go. Words aren't backed by actions.","A romantic offer, courtship and opening up emotionally in love.","At work, a tempting offer; but check the details.","With money, don't decide on feelings alone; weigh offers realistically.",1],
["compassion, intuition, emotional maturity","over-sensitivity, emotional exhaustion, no boundaries","A compassionate, intuitive and emotionally mature energy. Understanding and supporting others is your strength.","Taking on other people's feelings too much and neglecting oneself. You need emotional boundaries.","Deep compassion and understanding in love; an emotionally supportive partner.","At work, leading with empathy and intuition; counselling and caring work.","With money, intuition can be trusted; don't get carried away by emotional spending.",1],
["emotional balance, maturity, diplomacy","burying feelings, coldness, manipulation","A calm, mature energy that keeps feelings in hand. Even in hard moments you can stay balanced.","Pushing feelings down, or steering others through emotion. Reactions may be cold or inconsistent.","A mature, reliable and emotionally balanced partner in love.","At work, diplomacy, mediation and calm leadership.","Balanced, calm management of money.",1]]},
{key:"asa",name:"Wands",plural:"Wands",el:"Fire",cards:[
["inspiration, a new venture, passion","delay, low motivation, fading enthusiasm","The spark of a new idea, passion or venture. Energy is high; time to act.","Plenty of enthusiasm but no direction, or a start that keeps being delayed. You need to find your motivation again.","A new spark and a strong attraction in love.","At work, a strong start for a new project or venture.","With money, a new door of income or a chance to start something.",1],
["planning, vision, decision","indecision, no clear plan, fear of the unknown","A time to plan the future and open up to the world. The power is in your hands; decide which way to go.","An unfinished plan, or fear of the unknown. Don't get stuck in your comfort zone.","Plans for the future in love; a choice between the relationship and personal goals may be needed.","At work, long-term plans and new fields come to the fore.","With money, a time to make a plan for the future.",1],
["expansion, progress, opportunity from afar","delay, obstacles, the expected result not arriving","The steps taken are starting to bear fruit; the horizon is widening. Opportunities may come from far away.","Plans are delayed, or the result you expected isn't coming. Be patient and look over your plan.","Long distance in love, or looking to the future together; the relationship is growing.","At work, growth; outside contacts and distant places gain importance.","With money, the rewards of effort are starting to arrive.",1],
["celebration, home, stability","a time of transition, tension at home, a postponed celebration","Celebration, home and peace: a solid stage has been reached. Joy shared with family and friends.","A passing imbalance at home or around you. The celebration may be postponed, but the foundation is solid.","Making a home together, an engagement or a celebration in love.","At work, a successful stage is completed and the team celebrates.","Stability with money, and happy spending on the home.",1],
["competition, conflict, differences of opinion","avoiding conflict, compromise, inner restlessness","Rivalry, arguments and clashing ideas. Tension is high, but it may really be a test, or even a game.","The end of a conflict, or steering clear of an argument. Restlessness inside may linger.","Arguments and small power struggles in love are possible.","At work, rivalry and differences of opinion; make your voice heard.","A competitive climate for money; earning will take effort.",-1],
["victory, recognition, success","late recognition, arrogance, short-lived success","Victory and public recognition: success is being seen. A time for confidence and for stepping forward.","Recognition is slow to come, or success doesn't last. Don't give in to pride.","A relationship to be proud of in love; the people around you approve too.","At work, promotion, awards and recognition are on the agenda.","With money, success is paying off.",1],
["defence, resistance, struggle","feeling overwhelmed, giving up, retreat","What has been gained needs defending. If you're in the right, don't step back.","Overwhelmed under pressure, close to giving up. Choose which battles to fight.","Defending the relationship or one's boundaries in love; there may be pressure from outside.","At work, hold your ground against the competition.","With money, stay firm to protect what has been earned.",1],
["speed, news, swift progress","delay, mistakes from haste, waiting","Things are speeding up: news, travel and fast developments. What has long been awaited is starting to move.","Delays, or mistakes born of haste. Slow down a little.","Fast developments, messages and a sudden flare of interest in love.","At work, rapid progress, news and business travel.","Money is moving fast; expected payments may arrive.",1],
["resilience, the final stretch, caution","burnout, always on guard, giving up","Tired, but almost there: one last push. Past experience has made you cautious.","Burnout, or always being on the defensive. Carrying on without rest is hard.","A wariness left over from old hurts in love; trusting feels hard.","At work, endurance in the final stretch; don't give up.","With money, the end of a hard period is getting close.",0],
["burden, responsibility, taking on too much","putting the load down, delegating, exhaustion","Too much responsibility and a heavy load, all carried alone. You're close to the goal, but learn to share.","Putting burdens down, or reaching the point where they can't be carried any more. Share the work.","Carrying the weight of the relationship alone in love; the balance of responsibility is off.","At work, too heavy a workload; hand some tasks on.","With money, obligations and debts may feel heavy.",-1],
["enthusiasm, discovery, news","scattered focus, impatience, fading enthusiasm","Exciting news, a new curiosity or a wish to explore. A brave, curious energy.","Enthusiasm that fades fast, or a move without a plan. Some tiresome news may come too.","A flirty message and an exciting beginning in love.","At work, a new idea or a chance to learn.","A small but exciting opportunity with money.",1],
["passion, adventure, boldness","rashness, inconsistency, anger","A passionate, brave energy that moves fast. Adventure and change are at the door.","Rushing in without thinking, anger that's hard to hold. Try to stay steady.","A passionate, exciting interest in love, though it may be short-lived.","At work, quick moves; be brave, but don't grow impatient.","Bold decisions with money; don't spend in a hurry.",1],
["confidence, warmth, charisma","jealousy, shaken confidence, demanding behaviour","A confident, warm and charismatic energy. You influence people and bring things to life.","Shaken confidence, or jealousy. Your energy may be overpowering others.","An attractive, confident and passionate energy in love.","At work, leadership, enterprise and visibility.","With money, gains that come from believing in oneself.",1],
["vision, leadership, enterprise","impatience, domineering, expecting too much","A visionary, brave and inspiring leader's energy. Think big and lead.","Harshness, impatience and unrealistic expectations. Soften your expectations a little.","A passionate, protective partner with a leader's spirit in love.","At work, enterprise, leadership and big projects.","With money, bold ventures may bring gains.",1]]},
{key:"kilic",name:"Swords",plural:"Swords",el:"Air",cards:[
["clarity, truth, a strong idea","confusion, a wrong decision, sharp words","Mental clarity and truth coming to light. With a strong idea or decision, you're cutting through the fog.","Confusion, or a truth that has been twisted. Your words are sharp; choose them with care.","An open, honest talk brings clarity in love.","At work, a brilliant idea, a clear decision and a fresh mental start.","Clear accounts and sensible decisions with money.",1],
["indecision, stalemate, avoidance","a decision arriving, information coming out, overwhelm","Stuck between two options, with eyes closed. Avoiding the decision keeps everything frozen.","The stalemate is breaking, or you're overwhelmed by too much information. Now it's time to decide.","Hesitation in love; feelings shut away to avoid facing things.","At work, a hard choice; the longer it's put off, the more stuck things get.","Trouble deciding about money; write the options down and compare them.",0],
["heartbreak, sorrow, a painful truth","healing, forgiveness, pain easing","Heartbreak and a painful truth. Recognising the wound is the first step towards healing.","The pain is easing: healing and forgiveness are beginning.","Hurt, or the pain of a parting, in love; perhaps someone came between.","At work, a disappointment or harsh criticism is possible.","With money, a disappointing dip or an unexpected expense is possible.",-1],
["rest, recovery, a pause","exhaustion, restlessness, unable to rest","A time for rest and recovery: taking a break makes you stronger. Silence heals.","Rest is needed but no break comes; tiredness is building up. Or perhaps it's time to come back from the break.","A little distance and calm in love; the relationship is getting room to breathe.","At work, take a break, take some time off or redo the plan.","With money, wait and review; standing still is better for now.",0],
["conflict, a hollow victory, hurtful words","reconciliation, regret, moving on","Things lost for the sake of winning: a hurtful argument and a hollow victory. Being right isn't always worth it.","After the conflict come reconciliation or regret. Time to leave the argument behind.","Hurtful arguments and power struggles in love are possible.","At work, rivalry, gossip or unfair games.","With money, watch out for unfair competition; keep a close eye on the accounts.",-1],
["transition, moving away, calmer waters","the past not letting go, a delayed transition","A passage from a hard period into calmer waters. A journey or a change will bring you relief.","The passage is getting harder, or the weight of the past won't let go.","Things settling after a hard time in love; a new page.","At work, change, a move or a shift to a better environment.","A slow but real recovery with money.",1],
["strategy, secrecy, hidden things","confession, things coming out, conscience","Hidden moves; some things are being kept out of sight. Not everything is in the open; keep your eyes open.","Hidden things are coming out, or a troubled conscience. A time for honesty.","Trust issues, or things left unsaid, are possible in love.","At work, strategy is needed, but keep to your principles; someone may be working behind the scenes.","With money, watch for hidden costs and for offers that look too good.",-1],
["restriction, feeling helpless, self-sabotage","breaking free, a new view, a way out","A feeling of being trapped, though the ties are not as tight as they seem. Most of the obstacles are in your mind.","Out of the mental cage: ways forward are appearing.","A sense of being held back in love, or not daring to move out of fear.","At work, a feeling of helplessness; there are more options than it seems.","A feeling of being stuck with money; look for a creative solution.",-1],
["anxiety, sleeplessness, worry","worry easing, asking for support, hope","Night-time worries: fears grow large in the mind. What you fear is usually smaller in real life than in your head.","Worry is easing, or you're opening up to someone and getting support.","Worry and overthinking in love; something keeps the mind busy at night.","At work, stress and anxiety; deal with things without blowing them up.","Worry about money; a concrete plan eases it.",-1],
["an ending, rock bottom, a clear close","recovery, the worst is over","Something is ending for good: rock bottom. But the darkest moment has passed; from here the only way is up.","The worst is behind you; slowly, recovery is coming.","A clear ending or a deep disappointment in love is possible.","At work, a project or job comes to an end; room opens for a new page.","With money, this is the lowest point; from here comes recovery.",-1],
["curiosity, observation, a new idea","gossip, sarcasm, hasty words","A curious, attentive mind, open to learning. News, information or observation comes to the fore.","Don't get caught up in gossip or sarcastic remarks; think before you speak.","Curiosity and questioning in love; sometimes too much analysing.","At work, research, learning and new ideas.","With money, gather information and research; the details matter.",0],
["speed, determination, directness","rashness, rudeness, thoughtlessness","An energy that charges towards the goal, fast and determined. Direct and clear.","Attacking without thinking, harsh words. Haste brings mistakes.","A quick, direct approach in love; don't overlook the other person's feelings.","At work, quick decisions and bold moves; but don't trample anyone.","Fast moves with money; don't tie money up in a hurry.",0],
["clarity, independence, plain speaking","coldness, harshness, a closed heart","A clear-thinking, independent and honest energy. You balance your feelings with reason.","Too harsh or cold a manner; old pain may have closed the heart.","Clear boundaries and independence in love; sometimes a little distant.","At work, analytical thinking, clear communication and professionalism.","Rational, clear decisions with money.",0],
["reason, authority, justice","manipulation, rigidity, misusing power","Authority built on logic, fairness and knowledge. A time to decide with the head more than the heart.","Cleverness used to steer others, or authority grown rigid and cold. Use your power fairly.","A rational, reliable but emotionally reserved partner in love.","At work, expert advice, law and strategic leadership.","With money, make logical, measured decisions; ask an expert if needed.",1]]},
{key:"tilsim",name:"Pentacles",plural:"Pentacles",el:"Earth",cards:[
["opportunity, abundance, a solid start","a missed chance, poor planning, a start without foundations","A new, solid opportunity in the material world: a strong start for work, money or the body.","A missed opportunity or an incomplete plan. The foundation of the start may be weak.","A solid, reliable beginning in love; real steps are being taken.","At work, a new job, an offer or a concrete opportunity.","One of the most positive cards for money: new income and abundance.",1],
["balance, adapting, juggling tasks","imbalance, scattered focus, overload","Juggling several tasks and responsibilities at once. Flexibility and adaptability come to the fore.","The balance is slipping: too much at once. Set your priorities.","Balancing the relationship with other responsibilities in love.","At work, many-sided tasks and time management.","With money, balance income and spending; keep an eye on cash flow.",0],
["teamwork, craftsmanship, recognition","a team out of tune, careless work, effort unseen","Teamwork and craftsmanship: effort and skill are being recognised.","Disharmony in the team, or careless work. Everyone is playing a different tune.","Building something together in love; shared projects.","At work, cooperation, expertise and effort that gets noticed.","With money, earnings that come through effort.",1],
["thrift, control, security","stinginess, not letting go, uncontrolled spending","Holding on tight to what is there: security and saving. But too much control can stop the flow.","Either too much tight-fistedness, or letting go of control and overspending. Look again at how you see money.","Possessiveness, or closing off emotionally, in love.","At work, stability, but also a resistance to change.","With money, savings and security; just don't hold on too tightly.",0],
["hardship, going without, feeling left out","recovery, finding help, hardship ending","A hard time, materially or emotionally; a feeling of being left out in the cold. Help is near, but you need to ask for it.","The end of a hard time: recovery and finding support.","Loneliness in love, or a hardship lived through together.","At work, worries about the job or difficult conditions are possible.","With money, resources are tight; don't hesitate to ask for support.",-1],
["generosity, sharing, help","uneven giving, debt, strings attached","The balance of giving and receiving: generosity, help and sharing. You're receiving support, or giving it.","What is given and what is received are out of balance; there may be a debt, or help with strings attached.","Generosity and mutual support in love; check that the balance is even.","At work, support, a bonus or help may come.","Help, a gift or fair sharing with money; keep loans and debts clear.",1],
["patience, investment, taking stock","impatience, wasted effort, a poor investment","Waiting for planted seeds to grow: patience and the long view. Stop for a moment and look at what you've done.","Effort that isn't paying off, or impatience. You may need to change direction.","A relationship that unfolds over time and asks for patience in love.","At work, long-term effort; results come slowly.","With money, think long term; don't rush.",0],
["craft, diligence, growth","perfectionism, reluctance, effort in the wrong direction","Mastery and effort: focusing on one skill and growing through it. Care for detail pays off.","Too much perfectionism, or reluctance to work. Your effort may be going the wrong way.","Putting effort and care into love.","At work, diligence, training and specialising.","With money, income that grows with effort.",1],
["independence, abundance, comfort","showing off, overspending, financial dependence","Abundance and independence earned through one's own effort. Comfort and self-sufficiency.","Spending to show off, or money security that depends on someone else.","A self-sufficient, independent and choosy stance in love.","At work, success and the fruits of working independently.","With money, abundance, ease and financial independence.",1],
["lasting wealth, family, inheritance","family money troubles, a shaken foundation, setbacks","Lasting abundance, family and security across generations. A card of long-term success.","There may be disagreements about money in the family, or the material foundation is shaking.","Long-term commitment, starting a family and a shared future in love.","At work, a long-established institution, lasting success or a family business.","With money, lasting wealth, an inheritance or property.",1],
["learning, opportunity, goals","putting things off, losing focus, unrealistic plans","Learning a new skill, or the first news of a real opportunity. A serious, eager beginning.","Putting things off, or struggling to focus on goals.","A slow but sincere interest in love; serious intentions.","At work, training, an internship or a new job opportunity.","With money, a small but solid opportunity; a good time to start saving.",1],
["stability, hard work, responsibility","stagnation, too much routine, reluctance","Slow but steady progress: a reliable, hard-working and patient energy.","Routine has grown too heavy; stagnation and reluctance.","A reliable, loyal but slow-moving relationship in love.","At work, steady work and responsibility.","With money, steady saving; regular growth rather than a sudden windfall.",1],
["abundance, practicality, nurturing","neglect, work–home imbalance, materialism","A practical, generous and nurturing energy: running both home and work well.","Neglecting oneself or the home; the balance between work and home is off.","A warm, reassuring and attentive partner in love.","At work, practical management and good use of resources.","With money, smart management and ease.",1],
["wealth, success, reliability","greed, stubbornness, obsession with status","Material success, reliability and steady leadership. Effort is turning into abundance.","Too much focus on money or status, and stubbornness. Remember what truly matters.","A reassuring, generous and steady partner in love.","At work, business success and management.","Very positive for money: abundance and a solid order.",1]]}];
/* topic hint for a reversed card (tarot.js puts it first, then the first sentence of the reversed meaning) */
const REVT={maj:{ask:"This card's energy is blocked in love; the relationship is going through an inward phase.",is:"At work, this energy is delayed or running the wrong way; don't rush.",para:"With money, this card's power is weak; move carefully."},
 kupa:{ask:"Feelings are being held back in love, or the response is weak.",is:"At work, motivation and enjoyment are missing.",para:"With money, don't decide on emotion; you might regret it later."},
 asa:{ask:"Enthusiasm and attraction have faded in love, or are flowing the wrong way.",is:"At work, energy is scattered; projects are running late.",para:"With money, hasty decisions and scattered spending."},
 kilic:{ask:"Communication is getting stuck in love; things left unsaid, or hurtful words.",is:"At work, confusion and miscommunication.",para:"With money, a miscalculation is possible; check decisions twice."},
 tilsim:{ask:"Trust and stability may be a little shaken in love.",is:"At work, concrete results are running late.",para:"With money, cash may get tight; put spending in order."}};

/* advice for each card (upright) */
const ADV_MAJ=["Don't overthink it; take a small but brave first step and learn the rest on the way.","Count what you have: talent, contacts, time. Point them all at one goal and start today.","Don't rush; watch for a few days, listen to your inner voice and wait before you speak.","Look after yourself; the more time you give to what nourishes you, the more everything around you grows.","Make a plan, set clear boundaries and stand by your word.","Ask someone experienced; this time the familiar path is the safest one.","Make the choice where your heart and your values point the same way; avoid half-hearted decisions.","Set your course, and put aside everything that distracts you for a while.","You can be strong without raising your voice; come with patience and kindness.","Give yourself some time alone; you'll find the answer in the quiet, not in the crowd.","Don't resist change; be ready to catch the chance as the wheel turns.","Be honest and keep the accounts clear; when you act fairly, the outcome is fair too.","Stop forcing it, wait, and look at the matter from a completely different angle.","Finish what needs to end; a new page only opens once the old one is closed.","Find the middle way; avoid extremes and move on without hurrying.","Name what binds you; the moment you see it, the chain starts to loosen.","Don't look back at what has gone; focus on building something sturdier in its place.","Keep your hope alive; add one small step today towards your long-term dream.","Don't decide until you're sure; gather information until the fog lifts.","Show yourself and share your joy; right now the light is on you.","Take the lessons of the past and answer the call within you.","Celebrate what you've finished; then set a new and bigger goal."];
const ADV_SUIT={
 kupa:["Open your heart; show what you feel, even with a small gesture.","Build an equal, honest footing with the other person; let the relationship be fed from both sides.","Get together with the people you love; shared joy makes you stronger.","Look again at the chances in front of you; don't miss something good just because you're bored.","Focus on what remains, not on what's gone; grieving is part of healing too.","Reach out to a lovely bond from the past; but don't forget to live today.","Put your dreams on paper and pick out the realistic ones.","Don't be afraid to leave what no longer fulfils you; something more meaningful is waiting.","Say your wish out loud; knowing what you want is half the way there.","Make time for family and those close to you; peace grows most there.","Listen to your inner child; express your feelings through play, writing or art.","Take a romantic step, but back your words with actions.","While you understand others, protect your own boundaries too.","Manage your feelings, but don't bury them; stay calm and speak openly."],
 asa:["Start while the idea is hot; putting off the first step puts out the spark.","Sketch the big picture and plan your first move.","Keep your horizons wide; be ready for chances coming from afar.","Celebrate the stage you've reached; sharing joy makes bonds stronger.","Turn the argument into a friendly race; spend your energy creating, not fighting.","Own your success, but stay humble.","Don't back down where you're in the right; hold your line clearly.","Speed is on your side; reply to waiting messages and let things flow.","You're on the final stretch; hold on a little longer, then make sure you rest.","Share your load; you don't have to carry everything alone.","Follow your curiosity; start learning something new.","Be brave, but don't jump without thinking; steer your speed.","Trust yourself and let yourself be seen; your warmth draws people to you.","Share your vision and inspire others; take the lead."],
 kilic:["Say the truth plainly; clarity makes everything easier.","Open your eyes and decide; putting it off only tightens the knot.","Don't ignore your pain; accept it, share it and give healing time.","Take a break; resting is an action too.","Do you want to be right, or at peace? Step away from the hurtful argument.","Choose the way out of the hard time; head for calmer waters.","You don't have to show every card, but don't trade away your honesty.","Notice that what binds you is your own thoughts; break the circle with one small step.","Write your worries down and share them with someone; fears that grow in the dark shrink in the light.","Accept that what's over is over; after rock bottom, the only way is up.","Ask questions and dig deeper; but don't pass on what you hear straight away.","Be quick and clear, but don't trample anyone.","Speak plainly and set your boundaries; clarity joined with kindness is powerful.","Decide with logic, and get an expert's view if you need to."],
 tilsim:["Take one concrete step; a small start is the first stone of a solid foundation.","Put your priorities in order; don't try to carry everything at once.","Work together; bring your skill to the team.","Protect your security, but let money flow too.","Don't hesitate to ask for help; hard times feel lighter when they're shared.","Keep giving and receiving in balance.","Be patient; the seed is growing under the soil.","Put time into your skill; get a little better at it every day.","Enjoy the fruits of your own effort; protect your independence.","Think long term; give your care to family and to things that last.","Start learning a new skill, or begin putting a little aside.","Move slowly but surely; steadiness pays off.","Care for both your work and your home; find practical solutions.","Manage your resources wisely, and be generous."]};
const REVADV={maj:"The card came up reversed; its energy is blocked or flowing the wrong way. First notice what is holding you back.",kupa:"Don't bury your feelings; be honest with yourself and with the other person.",asa:"Gather your energy; narrow scattered enthusiasms down to one goal.",kilic:"Quieten the noise in your mind; think once more before you pass final judgement.",tilsim:"Review your concrete steps and your budget; don't build bigger before the foundation is solid."};
/* opening sentences by the role of the position: {C} card, {K} keywords, {P} position.
   ROLE is looked up by the DISPLAYED position name (tarot.js: T.ROLE[c.pos[0]]), so it holds the Turkish keys (same skeleton as tarot_tr.js) and the English position names below. */
const ROLE={"Günün kartı":"now","Cevap":"now","Durum":"now","Şu anki durum":"now","Şimdi":"now","Şimdiki durum":"now","Ayın teması":"theme","Yılın teması":"theme","Geçmiş":"past","Neden bitti":"root","Temel":"root","Gizli etkiler":"hidden","Umutlar ve korkular":"hidden","Gelecek":"future","Yakın gelecek":"future","Sonuç":"out","Olası sonuç":"out","A'nın sonucu":"out","B'nin sonucu":"out","Geri dönüş ihtimali":"out","Engel":"block","Tavsiye":"adv","Hazırlık":"adv","Sen":"self","Senin hislerin":"self","Şu anki enerjin":"self","Güçlü yanın":"self","O":"other","Onun sana bakışı":"other","Ne düşünüyor":"other","Ne hissediyor":"other","Ne yapmak istiyor":"other","Onun şimdiki hisleri":"other","Kimi çekiyorsun":"other","Aranızdaki bağ":"bond","Çevre":"env",
 "Card of the day":"now","Answer":"now","Situation":"now","Current situation":"now","Present":"now","Where you are now":"now","Theme of the month":"theme","Theme of the year":"theme","Past":"past","Why it ended":"root","Foundation":"root","Hidden influences":"hidden","Hopes and fears":"hidden","Future":"future","Near future":"future","Outcome":"out","Likely outcome":"out","Outcome of A":"out","Outcome of B":"out","Chance of a return":"out","Obstacle":"block","Advice":"adv","Preparation":"adv","You":"self","Your feelings":"self","Your energy now":"self","Your strength":"self","Them":"other","Their view of you":"other","What they think":"other","What they feel":"other","What they want to do":"other","Their feelings now":"other","Who you attract":"other","The bond between you":"bond","Surroundings":"env"};
const ROLET={now:["{C} describes the picture right now: {K}.","Right now the picture shows {C} reversed: {K}."],theme:["The main theme of this period is {C}: {K}.","The theme of this period is {C} reversed: {K}. Making peace with this energy is the lesson of this time."],
 past:["In the past lies {C}; what carries this matter into today is {K}.","In the past lies {C} reversed; traces of {K} can still be felt."],root:["At the hidden root lies {C}: {K}.","At the root lies {C} reversed: {K}. Perhaps the real matter is here."],
 hidden:["On the unseen side is {C}: {K}.","On the unseen side is {C} reversed: {K}. It may be affecting you without your noticing."],future:["Coming in the period ahead is {C}: {K}.","The near future holds {C} reversed: {K}. Being prepared will make things easier."],
 out:["If things carry on as they are, {C} is waiting: {K}.","The outcome position holds {C} reversed: {K}. The outcome isn't written yet; your steps can change it."],block:["What stands in your way is {C}: {K}. Right now this energy is blocking your path a little.","The obstacle position holds {C} reversed: {K}."],
 adv:["The cards suggest {C}: {K}.","The advice position holds {C} reversed; don't fall into traps like {K}."],self:["On your side is {C}: {K}.","On your side is {C} reversed: {K}."],other:["On their side is {C}: {K}.","On their side is {C} reversed: {K}."],
 bond:["{C} describes the energy between you: {K}.","The bond between you holds {C} reversed: {K}. This is the side of your relationship to work on together."],env:["Around you is {C}: {K}.","Around you is {C} reversed: {K}."],
 time:["For {P}, {C} came up: {K}.","For {P}, {C} came up reversed: {K}."],pos:["In the “{P}” position there is {C}: {K}.","In the “{P}” position there is {C} reversed: {K}."]};
const DAYT={kupa:"Today's main theme is feelings and relationships: a chat, a message or a small gesture may set the tone of the day.",asa:"Today's main theme is energy and movement: there's a spark inside you to start something or push it forward.",kilic:"Today's main theme is the mind and decisions: thinking clearly and speaking honestly will make things easier.",tilsim:"Today's main theme is work, money and the body: small, concrete, practical steps make the day a good one.",
 major:"A Major Arcana card has come up: today isn't an ordinary day. A small event or a sudden realisation may be part of a bigger process.",court:"This is a court card: today a person (maybe you, maybe someone around you) may set the colour of the day.",
 rev:"The card came up reversed: the energy is there, but blocked or turned inward. Today, simply noticing is enough; there's no need to force things.",shadow:"During the day, don't get caught in these shadows:"};
const STORY={open:(nm,q)=>{const s=q?`for your question “${q}”, the cards tell this story.`:"in this spread, the cards tell this story.";return nm?`${nm}, ${s}`:s.charAt(0).toUpperCase()+s.slice(1)},start:(c,t)=>`At the start stands ${c}: ${t}`,block:(c,t)=>`The obstacle in front of you is ${c}: ${t}`,adv:(c,t)=>`The cards guide you with ${c}: ${t}`,end:(c,t)=>`And at the end comes ${c}: ${t}`,
 close:{pos:"All in all, the wind is at your back. Take the chances the cards show without putting them off, and this good direction will grow stronger still.",mix:"All in all, the outcome depends largely on your own steps. Lean on the supportive cards, and listen to what the challenging ones are saying too.",neg:"All in all, this is a time to go carefully. The challenging cards aren't an ending; they show where care is needed. Step with that in mind, and the picture can change."}};

const CATS=[["gunluk","Daily"],["ask","Love"],["is","Work and money"],["karar","Decisions"],["zaman","Time"],["derin","In depth"]];
const SPREADS={
 gunun:{cat:"gunluk",name:"Card of the day",short:"1 card",desc:"Stays the same all day: today's energy.",daily:true,pos:[["Card of the day","The energy that matters most to you today."]]},
 evet:{cat:"gunluk",name:"Yes / No",short:"1 card",desc:"A one-card answer to a clear question.",pos:[["Answer","The answer to your question is in this card."]]},
 evet3:{cat:"gunluk",name:"Yes / No · 3 cards",short:"3 cards",desc:"The majority of three cards decides.",pos:[["Situation","Where your question stands today."],["Influence","The force shaping the outcome."],["Direction","The road to the outcome."]]},
 deat:{cat:"gunluk",name:"Situation · Obstacle · Advice",short:"3 cards",desc:"A short, clear road map.",pos:[["Situation","The picture right now."],["Obstacle","The difficulty in front of you."],["Advice","What to do."]],adv:2},
 iliski:{cat:"ask",name:"Relationship spread",short:"7 cards",desc:"You, them and the bond between you.",topic:"ask",pos:[["You","Where you are in this relationship now."],["Them","Where the other person is now."],["Their view of you","What they feel and think about you."],["The bond between you","The energy between the two of you."],["Obstacle","The difficulty in front of you both."],["Advice","What the cards suggest to you."],["Likely outcome","Where things lead if they carry on like this."]],out:6,adv:5},
 onun:{cat:"ask",name:"Their mind and heart",short:"3 cards",desc:"What do they think, what do they feel, what will they do?",topic:"ask",pos:[["What they think","Their thoughts about you."],["What they feel","Their feelings towards you."],["What they want to do","Their intention, and the step they may take."]]},
 eski:{cat:"ask",name:"The ex",short:"5 cards",desc:"Why did it end, how do they feel now, is there a way back?",topic:"ask",pos:[["Why it ended","The root of the parting."],["Their feelings now","What they feel towards you today."],["Your feelings","What is going on inside you."],["Chance of a return","The energy of coming back together."],["Advice","What's best in this matter."]],out:3,adv:4},
 yeniask:{cat:"ask",name:"New love",short:"5 cards",desc:"Who are you drawing in, and how will you meet?",topic:"ask",pos:[["Your energy now","How open you are to love."],["Who you attract","The energy of the person who may come into your life."],["Where and how","The setting, or the way you'll meet."],["Obstacle","What is holding you or them back."],["Advice","What to do to draw love in."]],adv:4},
 kariyer:{cat:"is",name:"Career",short:"5 cards",desc:"Where are you, what is your strength, what lies ahead?",topic:"is",pos:[["Where you are now","Where you stand at work today."],["Your strength","Your biggest asset."],["Obstacle","What is slowing you down."],["Opportunity","A door that may open for you."],["Outcome","If things carry on like this."]],out:4},
 para:{cat:"is",name:"Money flow",short:"4 cards",desc:"Where is money coming from, and where is it going?",topic:"para",pos:[["Income","Where money comes from."],["Spending","Where money slips away."],["Opportunity","A chance worth taking."],["Advice","The right step with money."]],adv:3},
 gorusme:{cat:"is",name:"Interview or offer",short:"3 cards",desc:"Preparation, the feel of the meeting, the outcome.",topic:"is",pos:[["Preparation","How to prepare for the meeting."],["The meeting","The feel of the meeting."],["Outcome","The likely outcome."]],out:2},
 uclu:{cat:"karar",name:"Past · Present · Future",short:"3 cards",desc:"Where a matter came from and where it is going.",pos:[["Past","The influences that brought this matter to today."],["Present","The situation and the energy right now."],["Future","The likely development if things carry on like this."]],out:2},
 ikiyol:{cat:"karar",name:"Two paths",short:"6 cards",desc:"Put two options side by side.",pos:[["Current situation","The moment of choosing."],["Path A","The energy of the first option."],["Outcome of A","The likely outcome if you choose the first option."],["Path B","The energy of the second option."],["Outcome of B","The likely outcome if you choose the second option."],["Advice","What the cards suggest."]],adv:5},
 hafta:{cat:"zaman",name:"The next 7 days",short:"7 cards",desc:"One card for each day.",dyn:"hafta"},
 ay:{cat:"zaman",name:"The next 4 weeks",short:"5 cards",desc:"The theme of the month, and the energy week by week.",dyn:"ay"},
 yil:{cat:"zaman",name:"The next 12 months",short:"13 cards",desc:"The theme of the year, and the energy month by month.",dyn:"yil"},
 kelt:{cat:"derin",name:"Celtic Cross",short:"10 cards",desc:"The fullest look at a matter.",pos:[["Current situation","The heart of the matter."],["Obstacle","What blocks or crosses your path."],["Foundation","The root of the matter, the hidden causes."],["Past","An influence that is now passing."],["Goal","Your conscious aim, the best that could happen."],["Near future","The influence coming in the weeks ahead."],["You","Your attitude to this matter."],["Surroundings","The people and circumstances around you."],["Hopes and fears","The hopes and worries you carry inside."],["Outcome","The likely outcome if things carry on like this."]],out:9},
 atnali:{cat:"derin",name:"Horseshoe",short:"7 cards",desc:"From the past to the outcome, hidden influences included.",pos:[["Past","The influence left behind."],["Present","The situation today."],["Hidden influences","Factors you can't see."],["Obstacle","The difficulty in front of you."],["Surroundings","The people around you."],["Advice","What the cards suggest."],["Outcome","The likely outcome."]],out:6,adv:5},
 bzr:{cat:"derin",name:"Body · Mind · Spirit",short:"3 cards",desc:"A three-layered look at yourself.",pos:[["Body","Your body, your energy and your daily rhythm."],["Mind","Your thoughts and decisions."],["Spirit","Your inner world and your search for meaning."]]}};
const MAJ_EN=["The Fool","The Magician","The High Priestess","The Empress","The Emperor","The Hierophant","The Lovers","The Chariot","Strength","The Hermit","Wheel of Fortune","Justice","The Hanged Man","Death","Temperance","The Devil","The Tower","The Star","The Moon","The Sun","Judgement","The World"];
const RANK_EN=["Ace","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Page","Knight","Queen","King"],SUIT_EN={kupa:"Cups",asa:"Wands",kilic:"Swords",tilsim:"Pentacles"};
const ASTRO=["Element of Air (Uranus)","Mercury","Moon","Venus","Aries","Taurus","Gemini","Cancer","Leo","Virgo","Jupiter","Libra","Element of Water (Neptune)","Scorpio","Sagittarius","Capricorn","Mars","Aquarius","Pisces","Sun","Element of Fire (Pluto)","Saturn"];
const SIGNCARD=[4,5,6,7,8,9,11,13,14,15,17,18],PLANETCARD={"Güneş":19,"Ay":2,"Merkür":1,"Venüs":3,"Mars":16,"Jüpiter":10,"Satürn":21};
const SUITX={kupa:"Cups are the suit of water: feelings, relationships, intuition and matters of the heart.",asa:"Wands are the suit of fire: passion, energy, enterprise and creativity.",kilic:"Swords are the suit of air: thought, communication, decisions and conflict.",tilsim:"Pentacles are the suit of earth: money, work, the body and tangible results."};
const QS=[["How do they really feel about me?","onun","ask"],["Will my ex come back?","eski","ask"],["What awaits me this week?","hafta","genel"],["Which path should I choose?","ikiyol","genel"],["What should I focus on in my career?","kariyer","is"],["What will the coming year bring me?","yil","genel"],["Why can't I seem to save money?","para","para"],["One message for today","gunun","genel"]];
const SYN={
 maj0:"There are no Major Arcana cards in this spread: the matter sits within the everyday flow of life and is shaped largely by your own decisions.",
 maj1:(n)=>`The only Major Arcana card in the spread is ${n}: the heart of the matter gathers in this card.`,
 majMany:(k,t)=>`${k} of the ${t} cards in this spread are Major Arcana: this matter is part of an important chapter of your life. Events are moving partly beyond your control, carried by a larger current.`,
 suit:{kupa:"Cups lead the spread: feelings, relationships and the heart are at the core of the matter.",asa:"Wands lead the spread: energy, passion and the urge to act come to the fore.",kilic:"Swords lead the spread: thoughts, decisions and perhaps some mental strain set the tone.",tilsim:"Pentacles lead the spread: money, work and tangible results are at the centre of the matter."},
 noCupLove:"There are no Cups in this spread: in this love question, reason, circumstances and decisions weigh more than feelings.",
 noPentMoney:"There are no Pentacles in this spread: no concrete steps have been taken on money yet, or other factors are deciding things.",
 revMany:"Most of the cards came up reversed: the energy is turned inward, and the process is delayed or blocked. Clarity needs to come from within first.",
 revNone:"There are no reversed cards: the energy is open and flowing.",
 courts:"There are several court cards: other people play a big part in this matter.",
 aces:"There are several Aces: a strong time for new beginnings.",
 rank:{2:"Twos repeat: choice, partnership and balance come to the fore.",3:"Threes repeat: growth, cooperation and first results.",4:"Fours repeat: there is stability; just don't let it turn into standing still.",5:"Fives repeat: conflict, change and a demanding transition.",6:"Sixes repeat: harmony, help and a move towards something better.",7:"Sevens repeat: reflection, patience and a test.",8:"Eights repeat: movement, mastery and change.",9:"Nines repeat: you're nearing the final stage.",10:"Tens repeat: a cycle is coming full circle."},
 tone:{pos:"the overall direction is positive: most of the cards point somewhere supportive.",mix:"the picture is mixed: some forces help and some challenge; your steps will decide the outcome.",neg:"the direction looks challenging. Tarot doesn't tell a fixed fate; it shows where things are heading now, and changing course is in your hands."},
 link:(a,b,t)=>`The energy of ${a} at the start reaches the outcome card ${b} and ${t==="pos"?"ends up in a good place":t==="neg"?"arrives at a challenging point":"arrives somewhere not yet clear"}.`,
 advice:(c,txt,rev)=>rev?`The advice position holds ${c}, as a gentle warning: ${txt}`:`The cards' advice is ${c}: ${txt}`,
 love:(a,b)=>`On your side is ${a}; on their side is ${b}.`,
 yn3:(y,n,b)=>`Of the three cards, ${y} ${y===1?"says":"say"} yes, ${n} ${n===1?"says":"say"} no and ${b} ${b===1?"is":"are"} unsure.`,
 path:(a,b,d)=>d>0.5?`Path A (${a}) looks better supported; path B (${b}) is more demanding.`:d<-0.5?`Path B (${b}) looks better supported; path A (${a}) is more demanding.`:`Both paths carry a similar energy; the choice depends on your priorities. Path A holds ${a}; path B holds ${b}.`,
 timeBest:(p,c)=>`The best-supported time is ${p}: ${c}.`,timeHard:(p,c)=>`The time that asks for the most care is ${p}: ${c}.`,theme:(c)=>`The theme of this period is ${c}.`,
 mind:(a,b,c)=>`In their thoughts is ${a}, in their feelings ${b}, in their intentions ${c}.`,
 back:(c,v)=>`The return position holds ${c}: ${v>0?"the door isn't fully closed; if the conditions are right, coming closer again is possible.":v<0?"getting back together looks hard; the energy points more towards closure and moving on.":"there's no clear sign right now; it depends on the steps you both take."}`,
 daily:"The card of the day stays the same all day; tomorrow brings a new card.",
 yn:{1:["YES","The card is positive: the answer leans towards yes."],0:["UNCLEAR","The card gives no clear answer: the conditions haven't formed yet, or the answer depends largely on your own steps."],"-1":["NO","The card isn't in favour: for now, the answer leans towards no."]}};
const UI={title:"Tarot",cats:CATS,rev:"reversed",up:"upright",cards:"Card by card",whole:"The whole spread",question:"Your question",noQ:"No question written; the cards are read in general.",
 birth:(nm,list)=>`${nm?nm+", your":"Your"} birth card is ${list}.`,note:"Tarot is a symbolic tool; the cards are drawn at random, and the readings are for fun and for reflecting on yourself.",
 topicLbl:{genel:"General",ask:"Love",is:"Work",para:"Money"},kw:"Keywords",tapHint:"Tap the cards to open them one by one.",openAll:"Open all",advice:"Advice"};
/* English card names: "Knight of Cups", "Ace of Wands" (Turkish puts the suit first: "Kupa Şövalyesi") */
const adFn=(s,r)=>`${r} of ${s}`;
return {adFn,ADV_MAJ,ADV_SUIT,REVADV,ROLE,ROLET,STORY,DAYT,MAJ_N,ROMAN,MAJ,RANKN,SUITS,REVT,SPREADS,SYN,UI,CATS,MAJ_EN,RANK_EN,SUIT_EN,ASTRO,SIGNCARD,PLANETCARD,SUITX,QS};
})();
if(typeof module!=="undefined")module.exports=TAROT_EN;
/* Yedi Gök — Eclipses and lunar mansions (V0.8), English. Same keys as tutulma_tr.js.
   Story rule: the long version of a story comes only at the first encounter and on special days; the phone remembers, then the short version comes.
   Mansion names and their places in the sky follow the Moon chapter of the Marifetname (Erzurumlu İbrahim Hakkı, 1757);
   "what it is good for" was gathered from older Arabic electional sources of the same tradition. Every sentence is our own fresh English.
   tutulma.js still passes some Turkish-built pieces (percent with Turkish suffix "%59'u", times like "16:04'te", durations "6 dakika 23 saniye");
   the small helpers below turn them into English so the page reads well until the module is refactored (see notes). */
var TUT_EN=(function(){
/* "%59'u" -> "59%"; a plain number also works */
const P=x=>{const m=/(\d+)/.exec(String(x));return m?m[1]+"%":String(x)};
/* "6 dakika 23 saniye" -> "6 minutes 23 seconds" */
const pl=(n,w)=>`${n} ${w}${+n===1?"":"s"}`;
const D=x=>String(x).replace(/(\d+)\s*dakika/,(a,n)=>pl(n,"minute")).replace(/(\d+)\s*saniye/,(a,n)=>pl(n,"second"));
/* "Monday 16:04'te" -> "Monday at 16:04" */
const W=x=>String(x).replace(/['’](?:te|ta|de|da)$/,"").replace(/^(.*\S)\s+(\d{1,2}:\d{2})$/,"$1 at $2");
const ord=x=>{const n=parseInt(x,10);if(isNaN(n))return String(x);const s=(n%100>=11&&n%100<=13)?"th":["th","st","nd","rd"][n%10]||"th";return n+s};
const an=k=>(/^[aeiou]/i.test(k)?"an ":"a ")+k;
const T={
 title:"Eclipses",
 intro:"The sky's oldest meetings: the Moon passes in front of the Sun, or slips into the Earth's shadow. When is the next eclipse, how will it look from your city, and what does it touch in your chart?",
 nextSolar:"The next solar eclipse",nextLunar:"The next lunar eclipse",
 left:(d,h)=>d>0?`${pl(d,"day")} ${pl(h,"hour")} to go`:h>0?`${pl(h,"hour")} to go`:"almost here",
 now:"Happening now",
 KIND:{
  "Güneş":{total:"Total solar eclipse",annular:"Annular solar eclipse",partial:"Partial solar eclipse"},
  "Ay":{total:"Total lunar eclipse",partial:"Partial lunar eclipse",penumbral:"Penumbral lunar eclipse"}},
 KDESC:{
  "Güneş":{total:"The Moon covers the Sun completely. For a few minutes day turns to night, the birds fall quiet and stars come out in the sky.",
   annular:"The Moon looks a little smaller than the Sun; its centre goes dark and a thin ring of fire stays around the edge.",
   partial:"The Moon covers part of the Sun; the Sun looks as if someone has taken a bite out of it."},
  "Ay":{total:"The Moon slips completely into the Earth's shadow and turns a coppery red. That glow is the light of every sunrise and sunset on Earth, falling on the Moon.",
   partial:"The Earth's shadow falls across part of the Moon; one side slowly darkens, then grows bright again.",
   penumbral:"The Moon passes only through the Earth's outer shadow. It fades a little and its light softens; most people don't notice, but those who look closely will see it."}},
 /* how it looks from the chosen city */
 here:"From here",place:"Location",placeChange:"Change city",placeHint:"Which city will you watch the eclipse from? Type the name of the city.",placeReset:"Back to my birthplace",placeDef:"Istanbul",
 solVis:(pc,a,b,c)=>`About <b>${P(pc)}</b> of the Sun will be covered. It begins at ${a}, is deepest at ${b} and ends at ${c}.`,
 solTot:(a,b,m)=>`This city lies inside the path of totality: darkness from ${a} to ${b}, lasting about ${D(m)}.`,
 solAnn:(a,b,m)=>`The ring will be visible from this city: from ${a} to ${b}, for about ${D(m)}.`,
 solLow:"The Sun will be low on the horizon at that time; choose a spot with a clear view to the east or west.",
 solRise:"The eclipse begins before sunrise; the Sun will rise already eclipsed.",
 solSet:"The Sun sets before the eclipse is over; the last part will happen below the horizon.",
 solNo:"This eclipse can't be seen from this city.",
 solNextHere:(d,k,pc)=>`The next solar eclipse you can see from this city: <b>${d}</b>, ${an(k)}; about ${P(pc)} of the Sun will be covered.`,
 lunVis:(a,b,c)=>`The clearly visible part of the eclipse runs from ${a} to ${c}; it is deepest at ${b}.`,
 lunPen:(a,b,c)=>`The Moon is in the outer shadow from ${a} to ${c}; it is darkest at ${b}.`,
 lunAll:"The Moon stays above the horizon for the whole eclipse: if the sky is clear, you can watch it from start to finish.",
 lunPart:"Part of the eclipse can be seen from this city; for some of it the Moon will be below the horizon.",
 lunRise:t=>`The Moon will rise already eclipsed, around ${t}.`,
 lunSet:t=>`The Moon will set around ${t}, while the eclipse is still going on.`,
 lunNo:"In this city the Moon stays below the horizon for the whole eclipse, so it can't be seen from here. The other half of the world will be watching.",
 safe:"Never look at the Sun with the naked eye, through sunglasses or through your phone's camera. Use eclipse glasses (ISO 12312-2), or let the image fall on the ground through a pinhole in a piece of card. Only in the few minutes of totality, when the Sun is completely covered, is it safe to look with the naked eye.",
 lunSafe:"A lunar eclipse is safe to watch with the naked eye; with binoculars you will see the changes on the Moon's face even better.",
 /* map */
 mapHead:"Seen from the world",
 mapSol:"The yellow area shows where the eclipse will be seen as partial; the dark line is the approximate path of the Moon's full shadow.",
 mapSolP:"The yellow area shows where the eclipse will be seen. In this eclipse the Moon's full shadow does not touch the Earth.",
 mapLun:"The bright area shows where the Moon is in the sky at the deepest moment of the eclipse: people there will see it.",
 mapNote:"The map is approximate: coastlines are simplified, and the paths are calculated minute by minute.",
 cityDot:"Your city",
 /* the house in your chart */
 houseHead:"In your chart",
 houseNeed:"To see which house of your birth chart the eclipse falls in, first enter your birth details.",
 houseSol:(h,t,s)=>`This eclipse falls ${s}, in the <b>${ord(h)} house</b> of your birth chart: ${t}. Solar eclipses open a new page; in the coming months, planting a small seed in this part of your life will do you good.`,
 houseLun:(h,t,s)=>`In this eclipse the Moon is ${s}, in the <b>${ord(h)} house</b> of your birth chart: ${t}. Lunar eclipses ripen something and bring it to a close; it is a good time to set down a load you no longer need to carry.`,
 houseNoTime:"Because your birth time is unknown, the houses are counted from your Sun sign.",
 conj:(p,o)=>`The eclipse falls very close to your natal ${p} (${o}°): this one concerns you a little more personally.`,
 HT:["you, the way you come across and new beginnings","money, work and the things you value","siblings, the people around you, messages and short trips","home, family and roots","love, children, creativity and joy","daily tasks, routines and the care you give your body","relationships, partnerships and marriage","shared burdens, joint money and deep bonds","faraway roads, learning and what you believe in","work, the path you put your effort into and your goals","friends, community and your hopes","your inner world, rest and closing chapters"],
 PGEN:{"Güneş":"Sun","Ay":"Moon","Merkür":"Mercury","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptune","Plüton":"Pluto","Kuzey Düğüm":"North Node","Yükselen":"Ascendant","MC":"MC"},
 /* list */
 listHead:"Coming eclipses",listVis:pc=>`${P(pc)} from here`,listLun:"visible from here",listLunP:"partly visible from here",listNo:"not visible from here",
 /* stories */
 storyHead:"Tales of the sky: how did people greet an eclipse?",
 storyMore:"Read more",
 storyNote:"You have read these stories once in full; now their short versions appear. You can open them and read them again whenever you like.",
 /* 2 August 2027 */
 hookHead:"2 August 2027: the eclipse of the century",
 hook:"The Moon will cover the Sun for a long time: the path of totality runs from the Atlantic Ocean to the Strait of Gibraltar, then along North Africa to Egypt, Arabia and Yemen. It is one of the longest total eclipses to be seen from land this century.",
 hookLuxor:m=>`In Luxor, day will turn to night for more than six minutes.`,
 hookHere:(c,pc)=>`${c}: about ${P(pc)} of the Sun will be covered.`,
 hookTrip:"For anyone who longs to see totality, Egypt or southern Spain could be a reason to travel: those few minutes are the kind people tell stories about for the rest of their lives.",
 /* Wheel of the Day and home-page line */
 teaser:(k,d,n)=>`${k}: ${d}${n>0?` · ${pl(n,"day")} to go`:n===0?" · today":""}`,
 today:"There is an eclipse in the sky today",
 todayLink:"Open the Eclipses page",
 /* before a clock time */
 at:"at"
};
/* ---------- eclipse stories from around the world ---------- */
T.STORIES=[
 {id:"t_anadolu",t:"Anatolia: the sound of pans",
  k:"In Anatolia, when the Moon was eclipsed, the whole village came out into the street and beat on pans and cauldrons to call the Moon back.",
  m:"On the night the Moon was eclipsed, nobody slept in the villages of Anatolia. Someone would call out from a rooftop, someone else would knock on a neighbour's door, and before long the whole village was out in the street. Some beat on copper cauldrons, some on tin cans; drums were played, and children shouted as loud as they could. People believed a dragon or a jinn had seized the Moon, and the noise would frighten it away. Today we know the noise did not save the Moon. But every time, it did one thing: when darkness fell, people called out to each other. And the light came back."},
 {id:"t_cin",t:"China: the sky dog",
  k:"In ancient China people believed a dog in the sky was biting the Sun, and they drove it off with drums and gongs.",
  m:"In ancient China, when the Sun began to darken, people thought a dog in the sky, Tiangou, was taking a bite out of it. Everyone banged on whatever came to hand, drums, gongs, cooking pots, so that the dog would take fright and let go. The most important task of the court astronomers was to announce an eclipse ahead of time; it is said that those who failed were in serious trouble. Every time, the dog let the Sun go. Perhaps it never wanted to swallow it at all; perhaps it only needed a little light."},
 {id:"t_hint",t:"India: Rahu's chase",
  k:"In the Indian story Rahu, whose head was parted from his body, chases the Sun and the Moon; when he swallows them, the light slips back out through his throat.",
  m:"In the Indian story, while the gods were sharing amrita, the nectar of immortality, an asura named Rahu slipped among them in disguise and took a sip. The Sun and the Moon noticed and told Vishnu, who in an instant parted Rahu's head from his body. But the nectar had already passed his throat, so the head stayed immortal. Ever since, Rahu has chased the Sun and the Moon who gave him away, and when he catches them, he swallows them. Having no body, though, he cannot keep them: the light slips back out through his throat. In Vedic charts Rahu and Ketu are the nodes of the Moon's orbit, and eclipses really do always happen near these points. Perhaps that is the loveliest part of the story: no darkness can hold the light for ever."},
 {id:"t_viking",t:"The Vikings: Sköll and Hati",
  k:"In the Norse story two wolves give chase, Sköll after the Sun and Hati after the Moon; when they come close, the light grows dark.",
  m:"In the Norse tales, Sól carries the Sun across the sky and her brother Máni carries the Moon. Two wolves follow them: Sköll chases the Sun, Hati the Moon. When a wolf comes close, the light dims, and people would shout and make noise to drive it away. The story says the wolves will catch them one day, but that day has not come yet. At every eclipse the Sun gets away once more, and the race across the sky goes on."},
 {id:"t_kusuf",t:"Küsuf and husuf prayers",
  k:"In the Islamic tradition a solar eclipse is called küsuf and a lunar eclipse husuf; the eclipse is a time for prayer and kindness.",
  m:"In the Islamic tradition a solar eclipse is called küsuf and a lunar eclipse husuf. On the day the Prophet Muhammad's son Ibrahim died, the Sun was eclipsed, and people linked it to the child's death. The Prophet, however, said that the Sun and the Moon are among God's signs and are not eclipsed for anyone's death or birth; he called people to prayer, to supplication and to charity. Since then, the time of an eclipse has been seen as a time not for fear but for reflection and kindness. The küsuf prayer is performed in the mosque with the congregation; the husuf prayer is usually performed at home."}
];
/* ---------- lunar mansions (Marifetname) ---------- */
T.MZ={
 head:"Lunar mansion",sub:"from Marifetname",
 now:(n,i)=>`Today the Moon is in <b>mansion ${i}: ${n}</b>`,
 until:t=>`It moves on to the next mansion on ${W(t)}.`,
 since:t=>`It entered this mansion on ${W(t)}.`,
 suits:"Good for",wait:"Better to wait",mid:"In between",
 intro:"When Erzurumlu İbrahim Hakkı wrote the Marifetname in 1757, he described the sky too: the Moon completes its journey by resting one night at each of 28 stations. Each station (menzil, a lunar mansion) has a name, a few stars and a feeling all its own. People of old planned their affairs around these stations: on this night you set out on the road, on this night you plant a sapling, on this night you make no promises. Here we will show you where the Moon is resting today.",
 note:"The mansion names come from the Moon chapter of the Marifetname; what each is good for was gathered from older sources of the same tradition. Each mansion is about 12°51′ wide, counted in equal slices from the start of Aries.",
 /* V0.7.5 (A6): an honest note on how they are counted */
 sayimBas:"How are the mansions counted?",
 sayim:"Here the mansions are counted the way the old books of Arabic and European astrology counted them (such as the Ghāyat al-Ḥakīm, known in Europe as Picatrix): 28 equal slices starting from 0° Aries. The stars that gave the mansions their names, however, now stand about 24° further along, because the sky shifts slowly over thousands of years (precession); the two stars of Şerateyn, for example, are now near 4° Taurus. So when the Moon is \"in Şerateyn\", it may not be beside those stars: a mansion is a slice of the Moon's path, not a patch of sky. The nakshatras of the Indian tradition, on the other hand, are counted against the stars themselves (the sidereal zodiac).",
 adVeren:y=>`its stars: ${y}`,
 nasil:"How to read this",
 newOne:"Your first meeting with this mansion:",
 L:[
 {n:"Şerateyn",a:"the two signs",y:"the two bright stars on the horns of Aries",
  u:["setting out on a journey","looking after yourself and resting","shopping"],b:["engagement and marriage","starting a partnership","promising a new friendship"],
  h:"The old Arabs knew spring had come when these two stars rose at dawn; the name means \"the two signs\". The year begins with them, and so does the Moon's road of 28 stations."},
 {n:"Buteyn",a:"the little belly",y:"three faint stars in the belly of Aries",
  u:["sowing seeds, planting seedlings","setting out on a journey"],b:["engagement and marriage","starting a new job"],
  h:"Three faint stars that only a careful eye will find. The ancients set this station aside for things that grow patiently and quietly."},
 {n:"Süreyya (Ülker)",a:"the little abundance",y:"the Pleiades cluster on the back of Taurus",
  u:["doing someone a kindness","travelling over land","giving a home to a living creature"],b:["engagement and marriage","an unequal partnership","sowing the soil"],
  h:"Anatolia's Ülker, the Seven Sisters of the Greeks. Shepherds and farmers reckoned the seasons by where the Pleiades stood in the sky. This little cluster, flickering as if it were winking, keeps the abundance in its name always in mind."},
 {n:"Deberan",a:"the follower",y:"the red eye of Taurus, Aldebaran",
  u:["starting a business, giving someone work","building and repairs","taking a step towards savings or a new duty"],b:["engagement and marriage","a long journey"],
  h:"Its name means \"the follower\", because every night it rises after the Pleiades. This red star that follows so patiently was seen as the station of effort and determination."},
 {n:"Hak'a",a:"the white spot",y:"the small cluster of stars at the head of Orion (Cebbar, \"the giant\")",
  u:["engagement and marriage","starting to learn something","healing, taking care of yourself","setting out on a journey","getting a haircut"],b:["forming a business partnership"],
  h:"A small, misty patch of light at the head of the sky's giant hunter. The ancients counted it among the sweetest beginnings a month can have."},
 {n:"Hen'a",a:"the brand",y:"the stars at the feet of Gemini",
  u:["standing up for your rights, a fair conversation","partnership","setting out on a journey"],b:["sowing the soil","borrowing","leaving something in someone's keeping"],
  h:"To the ancients, the stars at the feet of the Twins looked like the brand on a camel. The station of making your mark and saying clearly what you mean."},
 {n:"Zirâ'",a:"the arm",y:"the two heads of Gemini, Castor and Pollux",
  u:["making peace, mending hearts","cleaning and clearing out","work on the land"],b:["buying a house or land"],
  h:"The old Arabs saw the two bright stars of Gemini as the outstretched arm of a giant lion in the sky. An arm reaching out: the loveliest night for making peace."},
 {n:"Nesre",a:"the tip of the nose",y:"the misty cluster in the middle of Cancer (the Beehive)",
  u:["healing, resting","getting something for the home","travel"],b:["engagement and marriage","partnership","changing jobs"],
  h:"A cloud of light in the middle of Cancer, hard to make out by eye. The ancients saw it as the nose of the lion in the sky: a station that sniffs the air and senses what is coming."},
 {n:"Tarf",a:"the glance",y:"the eyes of Leo",
  u:["making your home and your door secure","drawing boundaries"],b:["starting a new building","sowing the soil","partnership","travel"],
  h:"The eyes of the Lion. The station of a watchful gaze: better for guarding what you have than for starting something new."},
 {n:"Cebhe",a:"the forehead",y:"the forehead and heart of Leo, Regulus",
  u:["engagement and marriage","partnership","building"],b:["travel","lending money"],
  h:"Regulus shines on the Lion's forehead; its name means \"little king\". The station of dignified, steady steps."},
 {n:"Zübre",a:"the mane",y:"the mane of Leo",
  u:["sowing and building","partnership","work that takes courage"],m:["travel","trade"],b:[],
  h:"The Lion's thick mane. A station the ancients loved for gathering your strength and stepping forward."},
 {n:"Sarfe",a:"the turning",y:"the tail of Leo, Denebola",
  u:["building, renting","work on the land","engagement and marriage","new clothes"],b:["travel","changing jobs"],
  h:"Its name means \"the turning\": when this star appeared at dawn, people said the heat had turned and the air was growing cooler. The station of changing the direction of something."},
 {n:"Avvâ",a:"the caller",y:"the stars on the shoulder of Virgo",
  u:["sowing","setting out on a journey","engagement and marriage","healing","asking an elder for a favour","getting a haircut"],b:[],
  h:"Stars calling out from Virgo's shoulder. The ancients thought this station was open to almost anything: a good night to knock on a door."},
 {n:"Simâk",a:"the one held high",y:"the ear of wheat in Virgo's hand, Spica",
  u:["engagement and marriage","healing","work on the land","work and partnership","a sea voyage"],b:["a long journey over land"],
  h:"The ear of wheat in Virgo's hand, Spica. A harvest star; the ancients believed that steps taken in this station would bear fruit."},
 {n:"Gafr",a:"the cover",y:"three faint stars at the hem of Virgo",
  u:["work with water and wells","moving house","buying and selling","work"],b:["travel","partnership","engagement and marriage"],
  h:"Three faint stars that seem to be hiding; the name means \"the cover\". The station of unseen work, of preparing foundations and water."},
 {n:"Zübânâ",a:"the claws",y:"the claws of the Scorpion, today the pans of Libra's scales",
  u:["working, looking for work"],b:["travel","a big agreement","sowing the soil","engagement and marriage","partnership"],
  h:"Two stars once counted as the Scorpion's claws, today the two pans of Libra. The station of weighing things up and waiting without hurry."},
 {n:"İklîl",a:"the crown",y:"three stars set like a crown on the brow of Scorpio",
  u:["new clothes","building","showing love","healing","setting out on a journey","giving a home to a living creature"],b:["partnership","changing jobs"],
  h:"Three stars line up like a crown on the Scorpion's brow. The station of adorning things with love and showing someone how much they matter."},
 {n:"Kalb",a:"the heart",y:"the red heart of Scorpio, Antares",
  u:["building, a house or land","asking for a promotion","sowing","healing"],b:["partnership","changing jobs"],
  h:"Antares, the red heart of the Scorpion. On summer evenings it glows in the south like an ember. The station of listening to your heart and starting something solid."},
 {n:"Şevle",a:"the raised tail",y:"the sting of Scorpio",
  u:["standing up for your rights","travelling over land","planting trees"],b:["partnership","changing jobs","a sea voyage"],
  h:"The Scorpion's sting, raised in the air. The station of standing firm and saying what needs to be said."},
 {n:"Na'âim",a:"the ostriches",y:"eight stars in Sagittarius",
  u:["giving a home to a living creature"],m:["travel"],b:["partnership"],
  h:"The ancients likened these eight stars to ostriches going down to the bank of the Milky Way to drink, then coming back. The station of going and returning, of finding your way home."},
 {n:"Belde",a:"the empty plain",y:"a bare stretch with few stars above Sagittarius",
  u:["building","sowing","a big purchase"],b:["changing jobs"],
  h:"A bare patch of sky with few stars; the name means \"the empty plain\". Emptiness has its place too: it makes room for something new to be built."},
 {n:"Sa'd-ı Zâbih",a:"the fortune of the one who sacrifices",y:"the stars on the horns of Capricorn",
  u:["healing","setting out on a journey","partnership"],b:["engagement and marriage","changing jobs"],
  h:"The first of the four \"fortune\" stations. The ancients believed that as the Moon passed through them, fortune slowly opened up."},
 {n:"Sa'd-ı Bül'a",a:"the fortune of the swallower",y:"the stars at the head of Aquarius",
  u:["new clothes","partnership","healing"],b:["engagement and marriage","travel","leaving something in someone's keeping"],
  h:"Its name comes from a star that seems to swallow its neighbour. The station of taking something in, letting it settle and growing calm."},
 {n:"Sa'd-ı Su'ûd",a:"the fortune of fortunes",y:"the shoulder of Aquarius",
  u:["healing","working","getting free of a burden"],m:["travel"],b:["engagement and marriage","partnership"],
  h:"Its name means \"the luckiest of the lucky\". People said that when it rose, winter softened and the rains brought plenty."},
 {n:"Sa'd-ı Ahbiye",a:"the fortune of the tents",y:"the water jar of Aquarius",
  u:["making your home secure","a slow but safe journey"],b:["engagement and marriage","sowing","partnership","changing jobs"],
  h:"It was said that when these stars rose, the creatures under the ground came out of their burrows; the name itself comes from tents. The station of thinking about your own roof, your own nest."},
 {n:"Ferg-i Mukaddem",a:"the first spout of the bucket",y:"two stars of the winged horse (Pegasus)",
  u:["working","building","setting out on a journey"],b:["engagement and marriage","partnership"],
  h:"The mouth of the great bucket in the sky. The ancients felt this station was the time to get down to work and let your effort flow."},
 {n:"Ferg-i Muahhar",a:"the second spout of the bucket",y:"the stars where Pegasus meets Andromeda",
  u:["sowing","trade","engagement and marriage"],b:["travel","changing jobs","lending or borrowing"],
  h:"The bucket's other mouth. The place where flowing water reaches the soil: a good station for what you plant to take root."},
 {n:"Reşâ",a:"the well rope",y:"in Andromeda, the belly of the fish (Batnü'l-Hût)",
  u:["trade","sowing","healing","engagement and marriage"],m:["travel"],b:["lending or borrowing","partnership"],
  h:"The Moon's last station; its name means \"the well rope\", and its other name is \"the belly of the fish\". After this the Moon returns to Şerateyn and the circle is complete. Like the rope that draws water from a well, its end is tied to a beginning."}
 ]};
return T})();
if(typeof module!=="undefined")module.exports=TUT_EN;
/* Yedi Gök — interface text (V0.8), English. Same keys as ui_tr.js; see the notes there.
   LC: casing rules (toLocaleUpperCase), LOC: date and time format (toLocaleDateString). */
var UI_EN=(function(){
return {LC:"en",LOC:"en-GB",
/* ---- fixed text on the page ---- */
dom:{
 h1:"Yedi Gök",
 sub:"Seven Heavens: your birth chart, daily and yearly readings, and tarot. The name comes from the seven heavens of old astronomy. Every calculation happens in this browser; nothing you enter is sent anywhere.",
 nav_label:"Section",
 gok:"☉︎ Sky Chart",
 gun:"☼︎ Wheel of the Day",
 tut:"◐︎ Eclipses",
 kut:"§ Library",
 tarot:"✦ Tarot",
 rapor:"☷ My Sky Report",
 tnav_fal:"Read the cards",
 tnav_senin:"Your cards",
 tnav_sozluk:"Card dictionary",
 tnav_gecmis:"Past readings",
 tnav_album:"Card album",
 step_1_tv_fal:"1 · What would you like to ask the cards?",
 tq_placeholder:"Write your question or leave it blank. The cards read without one too.",
 tqs_sum:"Sample questions",
 step_2_tv_fal:"2 · Spread",
 step_3_tv_fal:"3 · Which topic?",
 ttop_genel:"General",
 ttop_ask:"Love",
 ttop_is:"Work",
 ttop_para:"Money",
 trev:" Reversed cards may come up",
 tshuf:"Shuffle the deck",
 tundo:"Undo",
 tauto:"Draw for me",
 tout_empty:"Write your question (or leave it blank), pick a spread and a topic, then press <b>Shuffle the deck</b>. All 78 cards are laid out in front of you; choose yours with your question in mind, then turn them over one by one.",
 tss_placeholder:"Search cards by English or Turkish name (e.g. tower, kule)",
 gecmis_h:"Past readings",
 thclr:"Delete all",
 rsel_h:"My Sky Report",
 lbl_rpart:"With whom?",
 lbl_rrel:"Relationship",
 rrel_ask:"Partner",
 rrel_arkadas:"Friend",
 rrel_aile:"Family",
 rrel_is:"Business partner",
 lbl_ry0:"Which year should it start from?",
 rmake:"Create my report",
 rpdf:"Save as PDF",
 rfile:"Share as a file",
 rshare:"✧ Match card",
 rback:"← Back to sections",
 skt:"Share card",
 skx:"Close",
 skf_story:"Story 9:16",
 skf_post:"Post 4:5",
 sknl:"Show my name",
 sks:"Share",
 skd:"Save image",
 gneed_h:"Wheel of the Day",
 gneed_p:"Lucky hours, the colour of the day and \"what is today good for?\" are tailored to your birth details. Enter them in the Sky Chart section first, or try the example.",
 gneed_gok:"Enter my details",
 gneed_ornek:"Try the example",
 step_1_f:"1 · Who is it for?",
 lbl_ad:"First name",
 lbl_soyad:"Surname",
 lbl_tarih:"Date of birth",
 lbl_saat:"Time of birth",
 saatyok:" I don't know my time of birth (12:00 is used; the rising sign and houses are not calculated)",
 lbl_yer:"Place of birth",
 yer_placeholder:"Type a city or district, e.g. london",
 yerinfo:"Not chosen yet",
 manual_sum:"Not on the list? Enter the coordinates by hand",
 lbl_lat:"Latitude (north +)",
 lbl_lon:"Longitude (east +)",
 lbl_tz:"Time zone",
 lbl_cins:"Sex (optional)",
 cins_bos:"Prefer not to say",
 cins_K:"Female",
 cins_E:"Male",
 cins_not:"Used only in the Chinese system, for the partner star and the ten-year luck periods.",
 submit:"Show my reading",
 kaydet:"Save as a profile",
 ornek:"Example: Deniz",
 sil:"Delete profile",
 yedek_sum:"Profile backup",
 yedek_p:"Profiles and past readings are kept only in this browser. To move them to another computer or phone, export them to a file and import it there.",
 disa:"Export",
 iceb:"Import",
 kodin_placeholder:"Paste a profile link or code",
 kodekle:"Add by code",
 paylasd_sum:"Share · move to another device",
 ayard_sum:"Settings",
 quick_h:"Quick menu",
 qedit:"Edit",
 qadd:"+ Add the current choice",
 step_2_m_gok:"2 · What would you like to read?",
 kinds_gun:"Today",
 kinds_yarin:"Tomorrow",
 kinds_hafta:"This week",
 kinds_ay:"This month",
 kinds_yil:"This year",
 kinds_gelecek:"Next year",
 kinds_dogum:"Birth chart",
 lbl_seldate:"Another date:",
 step_3_m_gok:"3 · From which angle?",
 persps_ay:"Moon sign",
 persps_ay2:"Classic horoscope by your Moon sign",
 persps_yuk:"Rising sign",
 persps_yuk2:"Classic horoscope by your rising sign",
 persps_bati:"Western",
 persps_bati2:"Your birth chart and planetary transits",
 persps_vedik:"Vedic (Indian)",
 persps_vedik2:"Nakshatra, tara and dasha periods",
 persps_cin:"Chinese",
 persps_cin2:"BaZi: the pillars of the day and the month",
 persps_japon:"Japanese",
 persps_japon2:"Nine Star Ki: the star of the day and your palace",
 persps_num:"Numerology",
 persps_num2:"Your personal day, month and year numbers",
 persps_hepsi:"All in one",
 persps_hepsi2:"Every system on one screen, with scores for each day",
 step_4_m_gok:"4 · Which topic?",
 topics_genel:"General",
 topics_ask:"Love",
 topics_is:"Work",
 topics_para:"Money",
 topics_sag:"Energy",
 out_empty:"Enter your details on the left and press <b>Show my reading</b>. To try it out, use the <b>Example: Deniz</b> button. Once you have read it, the reading updates straight away when you change the period or the angle.",
 footer:"Astrology and numerology are symbolic systems; these readings are for fun and for thinking about yourself. The Energy topic is not a medical forecast. Calculation engine: Astronomy Engine (MIT licence, Don Cross). City data: GeoNames (CC BY 4.0). World map: Natural Earth (public domain). Lunar mansions, the seven heavens and the Tefviz-name: Erzurumlu İbrahim Hakkı, Marifetname (1757, public domain); the explanations are rewritten. Sign stories: retold from the old tales handed down by Aratus, Eratosthenes and Hyginus. Tropical zodiac, Placidus houses (Porphyry inside the polar circle), true lunar node. Time zone and daylight saving history come from the browser's time zone database. Tarot images: the Rider–Waite–Smith deck, 1909, drawn by Pamela Colman Smith (public domain; scans by Steve P., steve-p.org). Backgrounds, card back and icon: made with AI.",
 totop_label:"Back to top",
 totop_title:"Back to top"
},
/* ---- main script (app.html) ---- */
app:{
 /* date and number formats: in English the day comes first too, the per cent sign after the number */
 tarih:(d,ay,y)=>`${d} ${ay} ${y}`,
 tarihNum:iso=>iso.split("-").reverse().join("/"),
 yuzde:n=>`${n}%`,
 /* place of birth search */
 listedenSec:"Choose from the list",
 /* birth chart and tables */
 big3:["Sun","Moon","Rising"],
 ev:n=>`house ${n}`,
 ayBelirsiz:"time unknown, could be off by ±6°",
 doguUfku:"eastern horizon",
 haritaH:"Chart and tables",
 saatYok12:"(time unknown, 12:00)",
 saatYokNot:"Because the time of birth is unknown, the rising sign, the houses and the wheel are not shown. Planet signs and aspects still hold.",
 cark:"Birth chart wheel",
 gezegenler:"Planets",
 thCisim:"Body",
 thBurc:"Sign",
 thDerece:"Degree",
 thEv:"House",
 evBaslari:"House cusps",
 acilar:"Aspects",
 /* form checks */
 errAd:"Please enter a first name.",
 errTarih:"Please enter a date of birth.",
 errSaat:"Please enter a time of birth (tick the box if you don't know it).",
 errYer:"Choose the place of birth from the list or enter the coordinates by hand.",
 yorumHata:m=>`The reading could not be calculated: ${m}`
,
 /* profile form and buttons */
 secilmedi:"Not chosen yet",
 yeniKisi:"+ New person",
 profSil:"Delete profile",
 silTekrar:"Press again to delete",
 kaydetDegis:"Save changes",
 kaydetProf:"Save as a profile",
 kayitYok:"The browser did not allow saving; the profile will only last for this session.",
 hesapHata:m=>`Could not calculate: ${m}`,
 yeniKisiBos:"Enter the new person's details and press <b>Show my reading</b>. To keep them, press <b>Save as a profile</b>.",
 degisKaydedildi:"Changes saved.",
 kaydedildi:ad=>`${ad} saved. Next time, the app opens straight to the reading.`,
 silindi:ad=>`${ad} deleted.`,
 farkli:"These details differ from the saved profile. Press Save changes to keep them.",
 /* quick menu (shortcuts) */
 kisayolYok:"No shortcuts yet. Choose a period, an angle and a topic below, then press \"Add the current choice\".",
 bitti:"Done",
 duzenle:"Edit",
 kisaVar:"This shortcut already exists.",
 kisaMax:"You can add up to 12 shortcuts.",
 eklendi:k=>`Added: ${k}`,
 /* profile backup */
 profYok:"No saved profiles yet.",
 yedekBaslik:"Yedi Gök backup",
 yedekPaylasildi:"Backup shared. On the other device, open it with Profile → Profile backup → Import.",
 disaOk:n=>`${n} ${n===1?"profile":"profiles"} exported to a file (Downloads folder).`,
 iceOk:(a,u,s,f)=>`${a} ${a===1?"profile":"profiles"} added, ${u} updated${s?`, ${s} skipped (details missing or damaged)`:""}${f?`, ${f} ${f===1?"reading":"readings"} added`:""}.`,
 kodHata:"The code could not be read. Paste the whole link or code.",
 profEk:(ad,guncel)=>guncel?`${ad} updated.`:`${ad} added.`,
 /* Profile → Share: sharing the app and the profile */
 shr:{
  appH:"Share the app",
  appP:"Ask the other person to scan this code with their phone camera: the app opens, and they can add it to their home screen from there. Or send the link in a message.",
  qrApp:"QR code for the app",
  gonder:"Send the link",
  kopyala:"Copy the link",
  profH:"Move your profile to another device",
  profP:"To move it from a computer to a phone, or from phone to phone, scan it with the other device's camera. The details travel in the # part of the address and are never sent to a server.",
  qrGoster:"Show the profile QR code",
  qrGizle:"Hide the profile QR code",
  profGonder:"Send the profile link",
  kodKopyala:"Copy the code",
  profOnce:"Save a profile first; then you can move it to another device from here.",
  appTitle:"Yedi Gök · Seven Heavens",
  appText:"Your birth chart, daily readings and tarot, from seven angles. Installs on your phone and works offline.",
  /* p: shared, k: copied */
  bagOk:{p:"Link shared.",k:"Link copied."},
  profBagOk:{p:"Profile link shared.",k:"Profile link copied."},
  kopyaYok:url=>`Could not copy; the address is: ${url}`,
  profTitle:"Yedi Gök profile",
  profText:ad=>`${ad}'s profile: opening this link adds it to the app.`,
  kodOk:"Code copied. On the other device, paste it into Profile → Profile backup → Add by code.",
  kopyalanamadi:"Could not copy."
 },
 /* profile link window on opening (#p=…); the name in eklendiH comes HTML-escaped */
 pi:{
  hataH:"The profile link could not be opened",
  hataP:"The link may have been copied incompletely or damaged. Ask the sender to send it again.",
  tamam:"OK",
  geldiH:"A profile has arrived",
  soru:"Add it to this device? The details are kept only on this device.",
  ekle:"Add",
  vazgec:"Cancel",
  kopyalandi:"Copied ✓",
  kopyalanamadi:"Could not copy",
  eklendiH:ad=>`${ad} added`,
  iosP:"If you use the app you installed on your home screen, add it there too: copy the code and paste it in the app under <b>Profile → Profile backup → Add by code</b>."
 },
 /* tarot: reading */
 gununKarti:"Show the card of the day",
 karistir:"Shuffle the deck",
 kart:n=>`Card ${n}`,
 tSec:(n,k)=>`With your question in mind, choose ${n} ${n===1?"card":"cards"} · ${k}/${n}`,
 tHazir:"Your cards are ready…",
 yenidenCek:"Draw again",
 yeniSoru:"New question",
 /* tarot: your cards; the name in seninH comes HTML-escaped */
 seninBos:"This section works with your saved profile. Enter your details in the <b>Sky Chart</b> section and press <b>Save as a profile</b>.",
 seninRk:"Your cards",
 seninH:ad=>`${ad}, the cards that describe you in tarot`,
 seninP:"Your date of birth, your signs and this year's personal number, with their tarot counterparts. Tap a card to open it in the dictionary.",
 /* tarot: dictionary filter (order: all, major arcana, cups, wands, swords, pentacles) */
 sf:["All","Major arcana","Cups","Wands","Swords","Pentacles"]
,
 /* tarot: dictionary and past readings */
 kartYok:"No card matches this search.",
 onceki:"← Previous",
 sonraki:"Next →",
 ters:" (reversed)",
 silAria:"Delete",
 falYok:"No saved readings yet. Every reading you do is kept here (only in this browser).",
 tumunuSil:"Delete all",
 /* My Sky Report */
 uyumOnce:"For a match reading, first add a second profile (Profile → New person, or by QR code).",
 saatBilinmiyor:"time unknown",
 bolumSec:"Choose at least one section.",
 uyumKim:"For a match reading, choose who it's with.",
 raporHata:m=>`The report could not be prepared: ${m}`,
 yazdirHata:"Printing could not be opened; you can save it with Share as a file and print it from the browser.",
 yazdirIos:"If printing doesn't open, use Share as a file → Open in Safari → Share → Print.",
 yazdirPdf:"In the print window, choose “Save as PDF” as the destination.",
 raporDosya:"report",          /* rapor dosyasının adı: yedigok_<bu>_<ad>_<tarih>.html */
 raporIndi:"Report file downloaded: you can open it in the browser to read, share or print.",
 /* short dates: card album (first three letters of the month), share card */
 gunAyK:(d,ay)=>`${d} ${ay.slice(0,3)}`,
 gunAy:(d,ay)=>`${d} ${ay}`,
 gunHafta:(gunAy,hg)=>`${hg} ${gunAy}`,
 /* Wheel of the Day, eclipses, Library; the message in error texts comes HTML-escaped */
 dogumYerin:"your place of birth",
 istanbul:"Istanbul",
 gunHata:m=>`The Wheel of the Day could not be calculated: ${m}`,
 tutHata:m=>`Eclipses could not be calculated: ${m}`,
 kutHata:m=>`The Library could not be opened: ${m}`,
 /* Ayarlar: dil seçimi (iki dilde yazılır, dil bilmeyen de bulsun) */
 dilH:"Dil · Language"
},
/* ---- phone view (mobile.js) ---- */
mob:{
 geri:"Back",
 bolumler:"Sections",
 /* bottom tabs */
 tab:{ana:"Home",yorum:"Reading",tarot:"Tarot",profil:"Profile",paylas:"Share"},
 /* screen titles (keep the order of the screens) */
 T:{ana:"Yedi Gök",zaman:"When?",aci:"Which angle?",konu:"Which topic?",yorum:"Reading",tmenu:"Tarot",tsoru:"What would you like to ask the cards?",tacilim:"Spread",tkonu:"Topic",tdeste:"Pick your cards",tfal:"Your reading",tsenin:"Your cards",tsozluk:"Card dictionary",tgecmis:"Past readings",profil:"Profile",paylas:"Share",rapor:"My Sky Report",gun:"Wheel of the Day",talbum:"Your card album",tut:"Eclipses",kut:"Library"},
 /* reading steps */
 needP:"For readings, your birth details are needed first.",
 profOlustur:"Create your profile",
 ornekDene:"Try the example",
 ileri:"Next →",
 yorumGoster:"Show the reading →",
 /* tarot menu: [title, subtitle]; order: read, card of the day, your cards, dictionary, album, past */
 tmenu:[["Read the cards","Choose a question, a spread and your cards"],["Card of the day","Stays the same all day"],["Your cards","Your birth and sign cards"],["Card dictionary","The meaning of all 78 cards"],["Your card album","Collect 21 days of cards"],["Past readings","Readings you have done"]],
 dmBuyuk:"Major cards",
 dmTum:"Whole deck",
 dhint:"← Swipe sideways: all 78 cards are here →",
 /* profile summary; the name in duzenliyorsun comes HTML-escaped */
 duzenle:"Edit details",
 duzenliyorsun:ad=>`You are editing the details for <b>${ad}</b>. When you're done, press <b>Save changes</b>.`,
 vazgec:"Cancel",
 yeniKisi:"New person",
 yeniKisiP:"Enter the birth details and press <b>Save as a profile</b>; the app will open with your reading every time.",
 /* home screen install hint */
 iosH:"Install on iPhone",
 iosP:"Press the <b>Share</b> button (the square with an arrow pointing up) and choose <b>Add to Home Screen</b>. The app opens with its own icon and works offline too. After installing, create your profile inside the app; details entered in Safari don't carry over.",
 kurH:"Install on your phone",
 kurP:"Add the app to your home screen; it opens with its own icon and works offline too.",
 yukle:"Install the app",
 gizle:"Hide",
 /* home tiles: [title, subtitle]; order: Wheel of the Day, Report, Sky events, Library, New reading, Card of the day, Read the cards, Share */
 ana:[["Wheel of the Day","Lucky hours, the colour of the day, what today is good for, and the Moon calendar"],["My Sky Report","Your chart, the next 3 years, your numbers and the view from the East; save it as a PDF"],["Sky events","Retrograde planets, full moons, solstices and equinoxes, and eclipses; the house each falls in for you"],["Library","Stories of the signs, sky tales and passages from the Marifetname"],["New reading","Choose a period, an angle and a topic"],["Card of the day","One card for today"],["Read the cards","Ask your question, choose your cards"],["Share","Send the app or your profile"]],
 hosH:"Welcome",
 hosP:"Enter your birth details once, and the app will open with your daily reading every time. Every calculation happens on this phone; your details are never sent anywhere.",
 bugunTum:"Today's full reading →"
},
/* ---- share cards (share.js) ---- */
share:{
 /* top and bottom lines of the card; head is written in spaced capitals */
 head:"✦  YEDI GÖK  ✦",
 foot:"Yedi Gök · Seven Heavens · the sky from seven angles",
 yuzde:n=>`${n}%`
},
/* ---- profiles (profiles.js) ---- */
prof:{
 kc:{gun0:"Today",gun1:"Tomorrow",hafta0:"This week",ay0:"This month",yil0:"This year",yil1:"Next year",dogum0:"Birth chart"},
 errJson:"The file could not be read (it isn't JSON).",
 errBos:"No profiles were found in this file."
}
}})();
if(typeof module!=="undefined")module.exports=UI_EN;
/* Yedi Gök — interface text inside the modules (V0.8), English. Same keys as ui_mod_tr.js; see the notes there. */
var UIM_EN=(function(){
/* possessive: "Deniz" → "Deniz's", "James" → "James's" (British usage) */
const gen=w=>`${w}'s`;
/* "to" form is not needed in English: "until 15 March" is written by the caller */
const dat=w=>w;
const ve=(a,b)=>`${a} and ${b}`;
const list=a=>a.length>2?a.slice(0,-1).join(", ")+" and "+a[a.length-1]:a.join(" and ");
const pct=n=>`${n}%`;
const ord=i=>["first","second","third","fourth"][i],th=n=>n+((n%100>=11&&n%100<=13)?"th":(["th","st","nd","rd"][n%10]||"th"));
return {
LC:"en",
merhaba:ad=>`Hello, ${ad}`,   /* home screen title on the phone */
dec:".",
pct,ve,list,gen,dat,
asp:{"kavuşum":"conjunction","altmışlık":"sextile","kare":"square","üçgen":"trine","karşıt":"opposition"},
MON:["January","February","March","April","May","June","July","August","September","October","November","December"],
WD:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
WDS:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
dayMon:(d,mon)=>`${d} ${mon}`,
monYear:(mon,y)=>`${mon} ${y}`,

/* ================= TAROT (tarot.js) ================= */
tarot:{
 ISW:/team|budget|promotion|boss|payment due|invest|invoice|workplace|colleague|career|salary/i,
 SAGQ:/health|\bill(ness)?\b|\bsick|disease|birth(?!\s*day)|pregnan|baby|operation|surgery|treatment|diagnos|test results|medicine|medication|cancer|tumou?r|doctor|hospital|recover/i,
 posDay:(wd,dm)=>`${wd} ${dm}`,
 todayE:"Today's energy.",dayE:"This day's energy.",
 monthTheme:"Theme of the month",monthThemeD:"The overall energy of the next four weeks.",
 week:(k,a,b)=>`Week ${k} · ${a}–${b}`,weekE:"This week's energy.",
 yearTheme:"Theme of the year",yearThemeD:"The overall energy of the next 12 months.",
 monthE:"This month's energy.",
 revTag:" (reversed)",
 rk:s=>`Tarot · ${s}`,
 cardAria:(i,p)=>`Card ${i}: ${p}`,
 dayCard:(n,c)=>`${n?n+", t":"T"}oday's card is ${c}`,
 theirView:(c,t)=>` How they see you is told by ${c}: ${t}`,
 inShort:t=>` In short: ${t}`,
 elOf:e=>`Element: ${e}`,
 major:"Major arcana",minor:"Minor arcana · ",
 up:"Upright",rev:"Reversed",byTopic:"By topic",love:"Love:",work:"Work:",money:"Money:",
 yn:(a,b)=>`Yes / No: upright, ${a}; reversed, ${b}.`,
 SIGNS:["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"],
 bcT:"Your birth card",bcW:l=>`Adding up the digits of your date of birth gives ${l.join(" → ")}. This is the main energy you carry through life.`,
 bc2T:"Your second birth card",bc2W:"The card you get when your birth card's number is reduced to a single digit: the inner support of your main energy.",
 sunT:s=>`Your Sun sign, ${s}`,sunW:"Your sign's counterpart in tarot: the card that describes your core and your main direction in life.",
 moonT:s=>`Your Moon sign, ${s}`,moonW:"The card that describes your emotional needs and your inner world.",
 ascT:s=>`Your rising sign, ${s}`,ascW:"The card that describes the energy you give off and the first impression you make.",
 pyT:y=>`The card of ${y}`,pyW:n=>`Your personal year number is ${n}: this year's main lesson and theme.`
},

/* ================= WHEEL OF THE DAY (gun.js) ================= */
gun:{
 joinWhy:(a,mixed)=>a.join(mixed?", but ":" and "),
 gdate:(d,mon,wd)=>`${wd} ${d} ${mon}`,
 dayAria:(d,mon,ph,loc)=>`${d} ${mon}: ${ph}, Moon ${loc}`,
 atTime:(n,t)=>`${n} at ${t}.`,
 placePh:"e.g. london",
 wdOf:(wd,gen)=>`${wd}, ${gen} day`,
 hourOf:(gen,a,b)=>`${gen} hour (${a}–${b})`,
 DN:["zero","one","two","three","four","five","six","seven","eight","nine"],
 rep:n=>` Repeated ${n} times, the message grows stronger.`,
 sumDigit:(dn,t)=>`The ${dn} in the total: ${t}`
},

/* ================= LIBRARY (kutuphane.js) ================= */
kut:{
 END:/\s*Good night\.?\s*$/,
 title:(n,t)=>`${n}: ${t}`,
 gezArt:"",
 gezEnd:"(?=[\\s'’.,:;)])"
},

/* ================= ECLIPSES AND SKY EVENTS (tutulma.js) ================= */
tut:{
 pcA:n=>`${n}%`,
 tmL:(t,h,m)=>`at ${t}`,
 fdate:(d,mon,y,wd)=>`${wd} ${d} ${mon} ${y}`,
 dmy:(d,mon,y)=>`${d} ${mon} ${y}`,
 dur:(m,s)=>m?`${m} ${m===1?"minute":"minutes"}${s?` ${s} ${s===1?"second":"seconds"}`:""}`:`${s} ${s===1?"second":"seconds"}`,
 placePh:"e.g. london",
 nameIn:(n,loc)=>`${n} ${loc}`,
 wdTime:(wd,tm)=>`${wd} ${tm}`,
 storyOf:n=>`${n}: the story`
},

/* ================= REPORT (report.js) ================= */
rap:{
 sigStel:(loc,n,h)=>`${n} planets ${loc}${h?`, in your ${th(h)} house`:""}`,
 sigStelP:(names,center)=>`${list(names)} are gathered in the same sign. This is the centre of gravity of your life: ${center}. The themes of these planets mix and grow stronger together.`,
 sigAng:p=>`Angular ${p}`,
 sigAngP:(p,cn,o,pk)=>`${p} is ${o}° from your ${cn[0]}. Planets close to the angles are among the most visible themes of a chart: ${pk} comes to the fore again and again in your life, through ${cn[1]}.`,
 pairS:(a,b,ak)=>`${a} and ${b} ${ak}.`,
 house:h=>`House ${h}`,
 nodesK:(a,b)=>`Lunar nodes · ${a} – ${b}`,
 nodesH:"The direction of growth in this life",
 wheelCap:"Ascendant (AC) on the left, MC at the top. Coral lines are tense aspects, lilac lines harmonious ones.",
 sigH:"The five signatures of your chart",
 calcH:"How was this chart calculated?",
 porph:"Placidus can't be calculated inside the polar circle, so the houses were calculated with Porphyry.",
 placidus:"Houses in the Placidus system.",
 thBody:"Body",thSign:"Sign",thDeg:"Degree",thHouse:"House",
 charH:"Character, layer by layer",
 shortAsp:(tr,P,type,at)=>type==="kavuşum"?`${tr} on ${P.np}`:type==="karşıt"?`${tr} opposite ${P.np}`:`${tr} ${at} ${P.np}`,
 ingL:(p,h)=>`${p} enters your ${th(h)} house`,
 ingT:(p,h,first,dom,ht)=>`${p} ${first?`in your ${th(h)} house`:`enters your ${th(h)} house`} (${dom}): ${ht}`,
 fromYS:end=>`From the start of the year${end?` until ${end}`:""}`,
 eclL:(et,kind,P)=>`${et} ${kind==="Güneş"?"solar":"lunar"} eclipse${P?` on ${P.np}`:""}`,
 eclT:(et,kind,loc,h,dom,ecl,P,o)=>`${et} ${kind==="Güneş"?"solar":"lunar"} eclipse ${loc}, in your ${th(h)} house (${dom}): ${ecl}.${P?` It falls ${o}° from ${P.np}, so its effect is strong and unfolds within 6–12 months.`:""}`,
 retL:p=>`${p} retrograde`,
 retT:(p,loc,h,dom,merc)=>`${p} is retrograde ${loc}, in your ${th(h)} house: a time of review, delay and returning to old things in matters of ${dom}.${merc?" Check contracts twice.":""}`,
 dashaL:l=>`Vedic ${l} major period begins`,
 dashaT:(l,y,t)=>`The Vedic ${l} major period begins (it ends in ${y}): ${t}.`,
 subL:(a,b)=>`Vedic ${a}/${b} begins`,
 subT:(a,b,end,t)=>`The Vedic ${a}/${b} sub-period begins (it ends on ${end}): ${t}.`,
 ssL:ph=>`Sade Sati, ${ph} phase`,
 ssEndL:"Sade Sati ends",
 ssEndT:"Saturn moves away from your Moon sign: the seven-and-a-half-year Sade Sati comes to an end, and the load gets noticeably lighter.",
 baziT:(cj,el,ani,tg,tgt)=>`BaZi: the ${cj} ${el} ${ani} year is ${tg} for you. ${tgt}`,
 tagPY:n=>`Personal year ${n}`,
 tagTarot:n=>`Tarot: ${n}`,
 tagBazi:(cj,el,ani,own)=>`BaZi: ${cj} ${el} ${ani}${own?", your own year":""}`,
 tagKig:p=>`Kigaku: ${p}`,
 tagVed:(a,b)=>`Vedic: ${a}/${b}`,
 tagSS:ph=>`Sade Sati ${ph}`,
 sunRet:o=>`<b>Solar return (${o.d} ${o.y} – ${o.d} ${o.y+1}):</b> the year's rising sign is ${o.sign}, falling in the ${th(o.hN)} house of your birth chart; the theme of the year is ${o.dN}. The Sun is in the ${th(o.sH)} house: the year's stage is ${o.dS}. Jupiter supports you from house ${o.jH} (${o.dJ}), and Saturn asks for effort in house ${o.tH} (${o.dT}).`,
 genel:"General",
 yearsLead:"Western transits, eclipses, the solar return, Vedic periods and Sade Sati, BaZi years, Japanese Nine Star Ki, numerology and tarot, all together. The points where more than one system points to the same place are brought forward.",
 lgP:"Supportive",lgM:"Mixed",lgC:"Challenging",
 noEvent:"No major sky event touches this topic this year; things follow their usual course.",
 doH:"What to do:",
 calH:"Mark on your calendar",
 pinH:i=>`You are now at the ${ord(i)} pinnacle of your life cycle`,
 pinLead:(n,t)=>`In Pythagorean numerology, life is divided into four "pinnacle" periods. Your current pinnacle is ${n}: ${t}.`,
 ageFrom:a=>`Age ${a} and over`,
 ageRng:(a,b)=>`Ages ${a}–${b}`,
 todayAge:n=>`Today · age ${n}`,
 thPin:"Pinnacle",thYears:"Years",thNum:"Number",thChl:"Challenge",thRead:"Reading",
 yrAfter:y=>`After ${y}`,
 chl:t=>`Challenge: ${t}.`,
 hereNow:"You are here now.",
 pyH:"Personal years",
 pyNote:"Personal year = birth month + birth day + the digits of that year. Each year moves one step through a nine-year cycle; 1 is a year of new beginnings, 9 a year of closing.",
 suT:a=>`What you want most, deep down, is ${a}`,
 peT:(t,a)=>`From the outside you come across as ${t}: ${a}`,
 maT:t=>`The sum of your life path and expression numbers; it becomes clearer after about 35 to 40. ${t}`,
 hpT:a=>`The ${a.length>1?"numbers that appear":"number that appears"} most often in your name: a passion for ${list(a)}.`,
 klT:a=>`Your name has no letters with these values. What this life asks you to learn: ${a.join("; ")}.`,
 klNone:"Your name has letters with every value from 1 to 9: no karmic lesson numbers.",
 coreH:"Core numbers",
 mxAria:"Destiny Matrix",
 mxH:(t,n,c)=>`${t}: your centre is ${n}, ${c}`,
 mxCap:"Day on the left, month at the top, year on the right, karmic task at the bottom, the centre in the middle.",
 own:(n,p)=>`${gen(n)} ${p}`,
 uyNote:(rel,b,v)=>`The total score is an average weighted by the type of relationship (for ${rel}: Western synastry ${b}%, Vedic ${v}%).`,
 goodK:"Your strengths",goodH:"Bonds that flow easily",noGood:"No easy bond stands out; harmony is built with effort.",
 hardK:"Things to watch",hardH:"Bonds that take effort",noHard:"No difficult aspect stands out.",
 synH:"Western synastry",synLead:"The aspects between the planets of the two charts. The seven strongest bonds:",
 thBond:"Bond",thAsp:"Aspect",
 elH:"Elements:",
 vedH:t=>`Vedic match: ${t} / 36`,
 thKoota:"Koota",thPts:"Points",
 vedMoons:(a,nka,sa,b,nkb,sb)=>`${a}: Moon in the ${nka} nakshatra, ${sa} (Vedic). ${b}: Moon in the ${nkb} nakshatra, ${sb}.`,
 gunaScale:"In the Vedic tradition, 18 or more is acceptable and 24 or more is considered good.",
 gunaNote:"Ashtakoota (Guna Milan) was developed for marriage matching; it carries less weight for friendships and working relationships. The Yoni and Vashya points are calculated with simplified tables.",
 cinK:"Chinese BaZi",yrAnimals:"Year animals:",
 spouseP:(a,b)=>`Spouse palaces (day branches: ${a} and ${b}):`,
 dmP:(a,b)=>`Day Masters (${a} and ${b}):`,
 kigK:"Nine Star Ki",
 numK:"Numerology",
 lpH:(a,b)=>`Life paths ${a} and ${b}`,
 relNum:(n,t)=>`The number of the relationship is ${n}: ${t}`,
 relCardK:"The card of the relationship",
 relCardP:"The sum of the two birth cards.",
 sys:{bati:"Western",vedik:"Vedic",cin:"Chinese",japon:"Japanese"},
 calmYear:"Quiet year",
 vedLab:(a,b,ss)=>`${a}/${b}${ss?`, Sade Sati ${ss}`:""}`,
 cinLab:(ani,tg)=>`Year of the ${ani} · ${tg}`,
 palLab:p=>`${p} palace`,
 nn:["","one","two","three","four"],
 dH:"Four systems, year by year",
 dLead:"Western astrology, Vedic astrology, China's BaZi and Japan's Nine Star Ki are calculated independently of one another. Where they meet over the next seven years (the colours show how each system's own years differ):",
 pil:{saat:"Hour",gun:"Day",ay:"Month",yil:"Year"},
 pilYou:" · you",
 dmName:"Day Master",
 hidden:h=>`Hidden ${h}`,
 nextYrs:a=>` In the coming years: ${a.join(", ")}.`,
 baziH:(cj,yy,el)=>`BaZi: ${cj} ${yy} ${el}`,
 elCap:"Element balance including the hidden stems (main 1, middle 0.5, residual 0.3).",
 dmBold:(st,yy,el)=>`Your Day Master is ${st}, ${yy} ${el}.`,
 domBold:tg=>`Dominant energy: ${tg}.`,
 domP:t=>`The theme that repeats most often in your chart is ${t}.`,
 yearAni:(el,ani)=>`Your Chinese sign is the ${el} ${ani}:`,
 noHour:"There is no hour pillar because the time of birth is unknown.",
 usefulK:"Useful element",
 usefulP:(season,el,dir,col,alan,el2,alan2)=>`${season} ${el}: the ${dir} direction and ${col} colours; its fields are ${alan}. The second supporter is ${el2}: ${alan2}.`,
 spouseK:(br,ani)=>`Spouse palace · ${br} ${ani}`,
 spouseH:"What you look for in a relationship",
 spouseTx:(ani,tg,tgn)=>`The lower character of the day pillar is the spouse palace. Yours is the ${ani}; the main stem inside it is ${tg} for you. In a relationship you look for ${tgn}; with someone who carries this energy, you feel at home.`,
 starsK:"Special stars",starsH:"Peach blossom, noble helper, travelling horse",
 luckH:"Ten-year luck pillars",
 luckP:m=>`Life moves through ten-year pillars derived from the moment of birth. Yours change every ten years, around ${m}.`,
 luckNow:"Now",luckNext:"Next",
 luckCard:(tg,t)=>`The stem is ${tg} for you: ${t}`,
 luckNeedSex:"For the ten-year luck pillars, a sex has to be chosen in the profile (optional).",
 yyH:(a,b)=>`Year by year: ${a}–${b}`,
 thYear:"Year",thPillar:"Pillar",thForYou:"For you",
 vedH2:(asc,nk)=>`Your Vedic chart: ${asc?`${asc} rising, `:""}Moon in the ${nk} nakshatra`,
 vedLead:"Indian astrology is calculated against the real stars; its signs sit about 24° behind the Western ones. That's why your Vedic chart may look different.",
 thNak:"Nakshatra",thHouseMoon:"House from the Moon",
 nakB:(nk,pada)=>`Moon in pada ${pada} of the ${nk} nakshatra:`,
 nakLord:l=>`The nakshatra's ruler is ${l}.`,
 dashaNowB:l=>`You are now in the ${l} major period`,
 subNow:(l,t)=>`Sub-period ${l}: ${t}.`,
 dashaH:"Dasha periods",
 today:"Today",
 thSub:"Sub-period",thDate:"Date",
 ssH:(inNow,ph,y)=>`Sade Sati: ${inNow?(ph?`you are now in the ${ph} phase`:"you are in it now"):`the next one begins in ${y}`}`,
 ssGen:"It is a time of responsibility, of maturing and of letting go of what isn't needed.",
 ssP:(x,runs)=>`Sade Sati is the roughly seven and a half years in which Saturn passes through the sign before your Moon sign, your Moon sign itself and the sign after it; it is the most talked-about period in Vedic astrology. ${x} In most readings, people come out of it with a sturdier structure.${runs?` The Sade Sati periods of your life: ${runs}.`:""}`,
 kigH:"Through Japan's eyes: Nine Star Ki",
 kigLead:"Kyusei Kigaku links your year and month of birth to one of the nine stars of the Lo Shu square. Each year the stars move to a different palace of the square; the palace a star sits in sets the mood of that year.",
 honB:(ks,kn)=>`Your main star is ${ks}, ${kn}:`,
 getB:(ks,kn)=>`Your month star is ${ks}, ${kn}:`,
 getP:"your inner character.",
 thPalace:"Palace",thAir:"Mood of the year",
 tarH:n=>`Your tarot card: ${n}`,
 tarP:l=>`Your birth card is ${l}. It comes from the sum of all the digits of your date of birth and stays with you for life.`,
 tarYH:"Cards of the years",
 tarYNote:"Year card = birth month + birth day + that year. It changes to a new one on each birthday.",
 noTime:"time unknown",
 uyTitle:(a,b,rel)=>`${a} and ${b}: ${rel} match`,
 skyTitle:n=>n?`${gen(n)} sky`:"Your sky",
 made:d=>`Prepared on ${d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}`,
 tabsAria:"Report sections",
 brand:"Yedi Gök · Seven Heavens · sshankssl.github.io/gokyuzu"
}
}})();
if(typeof module!=="undefined")module.exports=UIM_EN;
