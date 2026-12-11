// Inkwell & Chalk — bookstore app (storefront + admin).
import * as g from "react";
import * as _ from "react-dom/client";
import * as j from "react/jsx-runtime";
import "./index.css";
import { makeAdminExtra } from "./admin-extra.jsx";

var v = [`book`, `article`, `order`, `policy`, `account`, `admin`];
function y(e) {
  let t = decodeURIComponent((e || ``).replace(/^#/, ``)) || `home`;
  for (let e of v) {
    if (t === e) return { name: e, param: `` };
    if (t.startsWith(e + `-`)) return { name: e, param: t.slice(e.length + 1) };
  }
  return { name: t, param: `` };
}
function b() {
  let [e, t] = (0, g.useState)(() => y(window.location.hash));
  return (
    (0, g.useEffect)(() => {
      let e = () => {
        (t(y(window.location.hash)), window.scrollTo({ top: 0, behavior: `instant` }));
      };
      return (window.addEventListener(`hashchange`, e), () => window.removeEventListener(`hashchange`, e));
    }, []),
    e
  );
}
function x(e) {
  window.location.hash.slice(1) === e ? window.scrollTo({ top: 0 }) : (window.location.hash = e);
}
var ee = null,
  S = (e) => {
    ((ee = e), window.dispatchEvent(new CustomEvent(`catalogue-filter`)));
  },
  C = () => {
    let e = ee;
    return ((ee = null), e);
  },
  w = {
    brand: `Inkwell & Chalk`,
    tagline: `Books by a teacher, for curious minds`,
    author: `Dr. Aarav Menon`,
    publisher: `Inkwell & Chalk Press`,
  },
  T = [
    { id: `education`, name: `Education`, blurb: `For teachers and the craft of the classroom` },
    { id: `academic`, name: `Academic`, blurb: `Writing, research and scholarship` },
    { id: `personal`, name: `Personal Development`, blurb: `Habits, focus and steady growth` },
    { id: `literature`, name: `Literature`, blurb: `Novels and short fiction` },
    { id: `general`, name: `General Knowledge`, blurb: `Curious histories and big ideas` },
    { id: `subject`, name: `Subject Guides`, blurb: `Maths and science, made clear` },
  ],
  te = [
    { id: `all`, label: `Any price`, min: 0, max: 1 / 0 },
    { id: `u300`, label: `Under ₹300`, min: 0, max: 299 },
    { id: `300`, label: `₹300 – ₹399`, min: 300, max: 399 },
    { id: `400`, label: `₹400 – ₹499`, min: 400, max: 499 },
    { id: `500`, label: `₹500 and above`, min: 500, max: 1 / 0 },
  ],
  ne = {
    freeShippingAbove: 999,
    baseShipping: 60,
    perExtraBook: 20,
    codFee: 30,
    lowStockAt: 5,
    coupons: [
      {
        code: `READ10`,
        type: `percent`,
        value: 10,
        maxDiscount: 150,
        minOrder: 0,
        note: `10% off, up to ₹150`,
      },
      {
        code: `FIRSTBOOK`,
        type: `flat`,
        value: 75,
        maxDiscount: 75,
        minOrder: 400,
        note: `₹75 off orders above ₹400`,
      },
    ],
  },
  E = [`Pending`, `Confirmed`, `Processing`, `Packed`, `Shipped`, `Delivered`, `Cancelled`, `Refunded`],
  re = [`Pending`, `Confirmed`, `Processing`, `Packed`],
  D =
    `Andhra Pradesh.Arunachal Pradesh.Assam.Bihar.Chhattisgarh.Delhi.Goa.Gujarat.Haryana.Himachal Pradesh.Jammu and Kashmir.Jharkhand.Karnataka.Kerala.Ladakh.Madhya Pradesh.Maharashtra.Manipur.Meghalaya.Mizoram.Nagaland.Odisha.Puducherry.Punjab.Rajasthan.Sikkim.Tamil Nadu.Telangana.Tripura.Uttar Pradesh.Uttarakhand.West Bengal.Andaman and Nicobar Islands.Chandigarh.Dadra and Nagar Haveli and Daman and Diu.Lakshadweep`.split(
      `.`,
    ),
  O = (e, t, n, r) => ({ name: e, rating: t, date: n, text: r }),
  k = [
    {
      id: `b1`,
      slug: `the-patient-classroom`,
      title: `The Patient Classroom`,
      subtitle: `Notes on teaching that lasts`,
      category: `education`,
      price: 449,
      mrp: 550,
      isbn: `978-93-00000-01-1`,
      pages: 236,
      language: `English`,
      edition: `Second edition, 2025`,
      publishedAt: `2025-08-12`,
      stock: 42,
      sku: `IC-EDU-001`,
      featured: !0,
      active: !0,
      format: `Paperback`,
      cover: { bg: `#2F4A3F`, ink: `#F3EDE2`, accent: `#D9B26F`, motif: `arch` },
      synopsis: `Drawn from twenty years in government and private schools, this is a calm, practical book about the slow work of helping children learn — and why patience is a teaching method, not a personality trait.`,
      description: [
        `Most advice for teachers arrives as a checklist. The Patient Classroom offers something different: a way of seeing a room full of learners. Each chapter starts from a real moment — a silent back bench, a failed test, a question asked too late — and follows it to the habit that changed the outcome.`,
        `The book is organised around the school year, from the uncertain first week to the long revision months, and closes with a set of reflection prompts teachers can use alone or in staff meetings.`,
      ],
      outcomes: [
        `Plan lessons around how understanding actually forms`,
        `Use questioning to include quiet students`,
        `Turn assessment into feedback learners act on`,
        `Build classroom routines that survive a hard term`,
      ],
      audience: `School teachers, B.Ed. students, teacher trainers and academic coordinators.`,
      sample: {
        chapter: `Chapter One — The First Week`,
        pages: [
          [
            `Every June, a new class walks in carrying more than their bags. They carry the last teacher's opinion of them, their parents' worries and their own quiet verdict on whether they are "good at" this subject. The first week is not for the syllabus. It is for finding out what they have brought.`,
            `I learned this slowly. In my first year I opened the textbook on day one and taught the way I had been taught — briskly, from the front, with an eye on the clock. By September I knew which children understood and which had simply stopped asking.`,
          ],
          [
            `Patience, I came to see, is not waiting. It is a way of paying attention. The patient teacher is the one who notices that a correct answer was a guess, that a wrong answer was nearly right, and that the child who never raises a hand is following every word.`,
            `This chapter describes three small things I now do in every first week: a five-minute letter each student writes to me, a map of the room drawn from memory, and one deliberately unanswerable question.`,
          ],
        ],
      },
      reviews: [
        O(
          `Meera K.`,
          5,
          `2025-10-02`,
          `Read it over a weekend and changed how I open my Class 8 lessons. Gentle but very practical.`,
        ),
        O(
          `Sandeep R.`,
          4,
          `2025-11-18`,
          `The chapter on assessment alone is worth the price. Would love a Hindi edition.`,
        ),
      ],
    },
    {
      id: `b2`,
      slug: `algebra-without-fear`,
      title: `Algebra Without Fear`,
      subtitle: `A friendly path from numbers to x`,
      category: `subject`,
      price: 349,
      mrp: 425,
      isbn: `978-93-00000-02-8`,
      pages: 198,
      language: `English`,
      edition: `First edition, 2024`,
      publishedAt: `2024-06-03`,
      stock: 4,
      sku: `IC-SUB-002`,
      featured: !0,
      active: !0,
      format: `Paperback`,
      cover: { bg: `#E9DFC9`, ink: `#252525`, accent: `#783F46`, motif: `grid` },
      synopsis: `A patient, step-by-step guide that rebuilds algebra from the ground up for students who decided too early that maths "isn't for them".`,
      description: [
        `Written for students in Classes 7 to 10 and the adults who help them, this book treats algebra as a language rather than a set of tricks. Every idea is introduced with a picture or a story before a symbol appears.`,
        `Over 300 graded practice problems with worked solutions make it suitable for self-study, tuition and remedial classes.`,
      ],
      outcomes: [
        `Understand variables as unknowns and as patterns`,
        `Solve linear equations with confidence`,
        `Factorise and expand without memorising rules`,
        `Read word problems and translate them into equations`,
      ],
      audience: `Students in Classes 7–10, parents helping at home and maths tutors.`,
      sample: {
        chapter: `Chapter Two — The Box With Something Inside`,
        pages: [
          [
            `Imagine a closed box. You cannot see what is inside, but you are told that if you put two more apples in, there will be seven. How many apples were in the box? You already know the answer. You have just solved your first equation.`,
            `Algebra is nothing more than this: talking sensibly about boxes whose contents we do not yet know. We give the box a name — usually x — so that we can write about it quickly.`,
          ],
          [
            `Write it down: x + 2 = 7. The box, plus two apples, equals seven apples. Notice that nothing frightening has happened. The letter is not a mystery; it is a placeholder for a number that is waiting to be found.`,
            `In this chapter we will open many boxes. Some will need two steps, some three. By the end, you will be writing your own puzzles for a friend to solve.`,
          ],
        ],
      },
      reviews: [
        O(
          `Ananya (Class 9)`,
          5,
          `2025-01-14`,
          `First maths book I actually finished. The box idea finally made it click.`,
        ),
        O(`Prakash T.`, 4, `2025-03-22`, `Used it with my tuition batch. Clear and well paced.`),
      ],
    },
    {
      id: `b3`,
      slug: `letters-to-a-young-learner`,
      title: `Letters to a Young Learner`,
      subtitle: `On curiosity, failure and finding your way`,
      category: `personal`,
      price: 299,
      mrp: 350,
      isbn: `978-93-00000-03-5`,
      pages: 164,
      language: `English`,
      edition: `First edition, 2023`,
      publishedAt: `2023-11-20`,
      stock: 58,
      sku: `IC-PER-003`,
      featured: !0,
      active: !0,
      format: `Paperback`,
      cover: { bg: `#783F46`, ink: `#F6EEE4`, accent: `#E8C9A0`, motif: `envelope` },
      synopsis: `Twenty-four letters written to a former student, about exams, ambition, disappointment and the long, surprising business of becoming yourself.`,
      description: [
        `These letters began as replies to a student who wrote to her old teacher after failing an entrance exam. Over three years the correspondence widened to cover choosing a path, handling comparison, reading widely and learning to rest.`,
        `Warm, honest and never preachy, it is a book students give to each other — and that parents quietly read first.`,
      ],
      outcomes: [
        `Reframe failure as information, not identity`,
        `Build a reading habit that lasts`,
        `Make career choices with less fear`,
        `Practise rest as part of serious work`,
      ],
      audience: `Students aged 15 and above, young graduates, parents and mentors.`,
      sample: {
        chapter: `The Fourth Letter — On Results Day`,
        pages: [
          [
            `Dear R., you asked whether you should feel ashamed. I have read your message four times, and each time I want to answer with a question: ashamed in front of whom? The examiners do not know you. Your friends are busy with their own marks. The only person keeping score this carefully is you.`,
            `I am not going to tell you the result does not matter. It matters; it changes the next road you walk on. But a road is not a verdict.`,
          ],
          [
            `When I was twenty I failed an interview so badly that I took the long way home to avoid my father. I walked for two hours. Somewhere near the old cinema I realised I was not upset about the job. I was upset that I had not prepared, and that was something I could change by Monday.`,
            `So here is my small advice for this week: write down what you would do differently, put the paper away, and go and eat something good.`,
          ],
        ],
      },
      reviews: [
        O(
          `Ritika S.`,
          5,
          `2024-05-09`,
          `Gave a copy to my younger brother after his boards. He read it twice.`,
        ),
        O(`Farhan A.`, 5, `2024-08-30`, `Kind without being soft. The letter on comparison stayed with me.`),
      ],
    },
    {
      id: `b4`,
      slug: `the-monsoon-ledger`,
      title: `The Monsoon Ledger`,
      subtitle: `A novel`,
      category: `literature`,
      price: 399,
      mrp: 499,
      isbn: `978-93-00000-04-2`,
      pages: 312,
      language: `English`,
      edition: `First edition, 2025`,
      publishedAt: `2025-10-01`,
      stock: 27,
      sku: `IC-LIT-004`,
      featured: !0,
      active: !0,
      format: `Paperback`,
      cover: { bg: `#1F2B33`, ink: `#EFE7DA`, accent: `#8FB3B0`, motif: `rain` },
      synopsis: `In a coastal town in 1978, a school accountant finds a ledger that records debts no one admits to owing. Over one long monsoon, he decides which ones to forgive.`,
      description: [
        `Gopal Iyer has kept the accounts of St. Anne's School for nineteen years without a single error. When a flooded storeroom gives up a second, secret ledger, he is drawn into the town's quiet economy of favours, grudges and kindnesses.`,
        `Told across one rainy season, The Monsoon Ledger is a novel about small towns, honest work and the arithmetic of forgiveness.`,
      ],
      outcomes: [
        `A character-driven literary novel`,
        `Discussion questions for book clubs and classrooms`,
        `Author's note on the history behind the story`,
      ],
      audience: `Readers of literary fiction, book clubs, and senior school literature classes.`,
      sample: {
        chapter: `One — The Storeroom`,
        pages: [
          [
            `The rain came on the eleventh of June, two days late and all at once, as if it had been saving itself. By evening the lane behind St. Anne's was a brown river and the storeroom under the staircase had taken in a foot of water.`,
            `Gopal Iyer waded in with his trousers rolled and a torch in his teeth. He was not a brave man, but he was a careful one, and the school's old registers were kept on the lowest shelf.`,
          ],
          [
            `He found them sodden but whole. Behind them, wrapped in oilcloth and bound with a bicycle tube, was a ledger he had never seen. Its columns were ruled in his own style. Its handwriting was not his.`,
            `He opened it on the staircase, under the bare bulb, while the rain drummed on the tin roof. The first entry was dated 1961. The last was dated three weeks ago.`,
          ],
        ],
      },
      reviews: [
        O(`Lakshmi N.`, 5, `2025-11-05`, `Quietly gripping. I could smell the rain.`),
        O(
          `Book club, Pune`,
          4,
          `2025-11-28`,
          `Great discussion book — we argued for an hour about the ending.`,
        ),
      ],
    },
    {
      id: `b5`,
      slug: `a-short-history-of-curious-things`,
      title: `A Short History of Curious Things`,
      subtitle: `From zero to the postage stamp`,
      category: `general`,
      price: 379,
      mrp: 450,
      isbn: `978-93-00000-05-9`,
      pages: 248,
      language: `English`,
      edition: `First edition, 2024`,
      publishedAt: `2024-09-15`,
      stock: 0,
      sku: `IC-GEN-005`,
      featured: !1,
      active: !0,
      format: `Paperback`,
      cover: { bg: `#D9C6A5`, ink: `#2B2620`, accent: `#304C40`, motif: `circles` },
      synopsis: `Forty short chapters on the everyday inventions and ideas we take for granted — and the surprising people behind them.`,
      description: [
        `Why do we count in tens? Who designed the first school timetable? How did the humble pencil travel the world? Each chapter takes ten minutes to read and leaves you with a story worth retelling.`,
        `Ideal for general readers, quiz enthusiasts and teachers looking for lesson openers.`,
      ],
      outcomes: [
        `40 bite-sized histories of everyday things`,
        `Quiz questions at the end of each section`,
        `Timeline and further-reading list`,
      ],
      audience: `General readers aged 12 and above, quiz clubs and teachers.`,
      sample: {
        chapter: `Chapter Three — Nothing at All`,
        pages: [
          [
            `For most of human history, nothing was not a number. Merchants and astronomers could count sheep and stars perfectly well without it. The trouble began when they tried to write large numbers quickly.`,
            `The idea that an empty place deserved its own symbol travelled slowly — through Indian mathematicians, Arab scholars and Italian traders — before it settled into the ledgers of Europe.`,
          ],
          [
            `It was not welcomed everywhere. In 1299, the city of Florence briefly banned the new numerals in official accounts, worried that a zero could too easily be turned into a six or a nine by a dishonest clerk.`,
            `Nothing, it turned out, was a powerful and slightly dangerous idea.`,
          ],
        ],
      },
      reviews: [O(`Vikram P.`, 4, `2025-02-11`, `Perfect bedside book. Each chapter is a story.`)],
    },
    {
      id: `b6`,
      slug: `foundations-of-academic-writing`,
      title: `Foundations of Academic Writing`,
      subtitle: `Clear arguments for undergraduate and postgraduate work`,
      category: `academic`,
      price: 499,
      mrp: 599,
      isbn: `978-93-00000-06-6`,
      pages: 284,
      language: `English`,
      edition: `Third edition, 2025`,
      publishedAt: `2025-06-20`,
      stock: 33,
      sku: `IC-ACA-006`,
      featured: !1,
      active: !0,
      format: `Paperback`,
      cover: { bg: `#F2EEE6`, ink: `#1E2E27`, accent: `#304C40`, motif: `lines` },
      synopsis: `A complete course in academic writing — from reading sources and building an argument to citing correctly and revising with purpose.`,
      description: [
        `Used in writing workshops across colleges, this third edition adds new chapters on paraphrasing responsibly, writing literature reviews and using feedback from supervisors.`,
        `Each chapter ends with exercises and annotated examples from student essays across the humanities, sciences and commerce.`,
      ],
      outcomes: [
        `Structure essays, reports and dissertations`,
        `Write a clear thesis statement`,
        `Cite and reference in APA, MLA and Chicago styles`,
        `Revise drafts systematically`,
      ],
      audience: `Undergraduate and postgraduate students, research scholars and faculty who teach writing.`,
      sample: {
        chapter: `Chapter One — What an Argument Is`,
        pages: [
          [
            `An academic argument is not a quarrel. It is a claim offered with its reasons, in a form that a careful reader can test. The aim is not to win but to be understood — and, if you are wrong, to be corrected usefully.`,
            `Students often believe their task is to collect information. Information is the raw material. The essay begins only when you decide what the information shows.`,
          ],
          [
            `Consider two openings. The first says: "Many scholars have written about urban migration." The second says: "Urban migration in India after 1991 was driven less by wages than by access to schooling." Only the second gives the reader something to agree or disagree with.`,
            `In this chapter we will practise turning topics into claims.`,
          ],
        ],
      },
      reviews: [
        O(`Dr. P. Kulkarni`, 5, `2025-07-30`, `Now required reading for our M.A. first semester.`),
        O(`Neha J.`, 4, `2025-09-12`, `Helped me finally understand referencing.`),
      ],
    },
    {
      id: `b7`,
      slug: `small-habits-steady-minds`,
      title: `Small Habits, Steady Minds`,
      subtitle: `A study and life guide for busy students`,
      category: `personal`,
      price: 329,
      mrp: 399,
      isbn: `978-93-00000-07-3`,
      pages: 182,
      language: `English`,
      edition: `First edition, 2025`,
      publishedAt: `2025-03-10`,
      stock: 19,
      sku: `IC-PER-007`,
      featured: !1,
      active: !0,
      format: `Paperback`,
      cover: { bg: `#C9D3C4`, ink: `#22302A`, accent: `#783F46`, motif: `sun` },
      synopsis: `Practical routines for focus, memory and rest — built for students juggling school, coaching, family and phones.`,
      description: [
        `Grounded in classroom experience and well-established learning research, this guide shows how small, repeatable habits beat heroic all-nighters.`,
        `Includes weekly planners, revision templates and a 30-day reset plan.`,
      ],
      outcomes: [
        `Plan a realistic weekly study timetable`,
        `Use spaced practice and self-testing`,
        `Manage phone distraction`,
        `Protect sleep during exam season`,
      ],
      audience: `Students in Classes 9–12, college students and parents.`,
      sample: {
        chapter: `Chapter Five — Twenty Minutes, Every Day`,
        pages: [
          [
            `Ask a student how long they studied yesterday and you will often hear a heroic number: five hours, six hours. Ask what they can now explain without notes and the answer is usually smaller.`,
            `This chapter is about trading long hours for short, honest ones. Twenty minutes of recall — closing the book and writing what you remember — does more than an hour of re-reading.`,
          ],
          [
            `Start tonight. Pick one topic from today. Close the book. Write everything you can on a single page. Then open the book and mark what you missed in a different colour.`,
            `Tomorrow, do it again with the same topic before moving on. It will feel slow. It is the fastest thing you will ever do.`,
          ],
        ],
      },
      reviews: [O(`Aditya M.`, 5, `2025-05-04`, `The 20-minute recall method actually works.`)],
    },
    {
      id: `b8`,
      slug: `rivers-of-the-deccan`,
      title: `Rivers of the Deccan`,
      subtitle: `Stories`,
      category: `literature`,
      price: 349,
      mrp: 399,
      isbn: `978-93-00000-08-0`,
      pages: 220,
      language: `English`,
      edition: `First edition, 2022`,
      publishedAt: `2022-12-05`,
      stock: 12,
      sku: `IC-LIT-008`,
      featured: !1,
      active: !0,
      format: `Paperback`,
      cover: { bg: `#B98C5E`, ink: `#1F1A14`, accent: `#F4ECDF`, motif: `river` },
      synopsis: `Eleven stories set along the rivers of the Deccan plateau — of ferrymen, schoolteachers, runaways and the towns that grew where water bent.`,
      description: [
        `From a ferryman on the Krishna who refuses to retire to a girl who teaches her grandmother to read by lamplight, these stories move between villages and small cities across four decades.`,
        `Each story can be read alone, making it a natural choice for literature classrooms and reading circles.`,
      ],
      outcomes: [`Eleven linked short stories`, `Glossary of regional terms`, `Classroom discussion guide`],
      audience: `Readers of short fiction, students of Indian writing in English and reading circles.`,
      sample: {
        chapter: `The Ferryman's Ledger`,
        pages: [
          [
            `Ramanna had crossed the river eleven thousand times, by his own count, and he saw no reason to stop because a bridge had been built two kilometres downstream.`,
            `"The bridge goes to the highway," he told his son. "My boat goes to the temple, the school and the widow Saroja's house. Let us see which the people prefer."`,
          ],
          [
            `For a month, nobody came. Then the schoolchildren came back, because the bridge added forty minutes to their walk and the ferry cost one rupee. Then the widow Saroja came, because she had never liked the highway.`,
            `By the end of the monsoon, Ramanna had added three hundred crossings to his count, and his son had stopped arguing.`,
          ],
        ],
      },
      reviews: [
        O(`Kavitha R.`, 5, `2023-03-19`, `Beautiful, unhurried stories. The ferryman story made me cry.`),
      ],
    },
    {
      id: `b9`,
      slug: `physics-for-the-everyday-observer`,
      title: `Physics for the Everyday Observer`,
      subtitle: `Forces, light and energy around you`,
      category: `subject`,
      price: 429,
      mrp: 499,
      isbn: `978-93-00000-09-7`,
      pages: 256,
      language: `English`,
      edition: `First edition, 2024`,
      publishedAt: `2024-12-01`,
      stock: 3,
      sku: `IC-SUB-009`,
      featured: !1,
      active: !0,
      format: `Paperback`,
      cover: { bg: `#243447`, ink: `#EAF0F2`, accent: `#E3B866`, motif: `orbit` },
      synopsis: `Physics explained through what you can see from a kitchen window, a bus stop and a cricket field — with simple experiments to try at home.`,
      description: [
        `Why does a spoon look bent in a glass of water? Why do buses lean on corners? This book connects school physics to everyday observation, with 60 safe home experiments.`,
        `Aligned to the core ideas of secondary-school physics without being tied to a single board.`,
      ],
      outcomes: [
        `Explain motion, force and energy with everyday examples`,
        `Understand reflection and refraction`,
        `Run 60 simple home experiments`,
        `Connect formulas to real observations`,
      ],
      audience: `Students in Classes 8–11, science teachers and curious adults.`,
      sample: {
        chapter: `Chapter One — The Bent Spoon`,
        pages: [
          [
            `Put a steel spoon in a glass of water and look at it from the side. The spoon appears to break at the water's surface. You know it has not broken; you can lift it out and check. So what has your eye been told?`,
            `Light travels a little more slowly in water than in air. When it crosses from one to the other at an angle, it changes direction. Your brain, which assumes light always travels in straight lines, draws the wrong conclusion.`,
          ],
          [
            `This change of direction is called refraction, and it explains far more than spoons: why pools look shallower than they are, why stars twinkle and how your spectacles work.`,
            `Try it now with a coin at the bottom of an empty cup. Move back until the coin just disappears. Then ask someone to pour in water slowly.`,
          ],
        ],
      },
      reviews: [
        O(`Ms. Fernandes`, 5, `2025-02-26`, `My Class 9 loved the home experiments.`),
        O(`Rahul D.`, 4, `2025-06-08`, `Clear and fun. Some diagrams could be bigger.`),
      ],
    },
    {
      id: `b10`,
      slug: `research-methods-for-new-scholars`,
      title: `Research Methods for New Scholars`,
      subtitle: `From question to dissertation`,
      category: `academic`,
      price: 549,
      mrp: 650,
      isbn: `978-93-00000-10-3`,
      pages: 302,
      language: `English`,
      edition: `First edition, 2026`,
      publishedAt: `2026-09-15`,
      stock: 24,
      sku: `IC-ACA-010`,
      featured: !1,
      active: !0,
      format: `Paperback`,
      cover: { bg: `#5E2F36`, ink: `#F4E9DC`, accent: `#C9A46A`, motif: `columns` },
      synopsis: `A practical companion for M.A., M.Ed. and Ph.D. students on designing research questions, choosing methods and writing a defensible dissertation.`,
      description: [
        `This book walks new researchers through the complete cycle: framing a question, reviewing literature, choosing qualitative or quantitative methods, collecting data ethically and writing up findings.`,
        `Includes checklists for proposals, sample consent forms and guidance on working with supervisors.`,
      ],
      outcomes: [
        `Frame a focused, answerable research question`,
        `Choose between qualitative, quantitative and mixed methods`,
        `Design ethical data collection`,
        `Plan and write each dissertation chapter`,
      ],
      audience: `Postgraduate students, M.Phil./Ph.D. scholars and research supervisors.`,
      sample: {
        chapter: `Chapter Two — Asking a Better Question`,
        pages: [
          [
            `Most research problems arrive too large. "Why do students drop out of school?" is a question for a nation, not a dissertation. The first skill of a researcher is to make a question smaller without making it trivial.`,
            `Narrow by place, by group, by time and by mechanism. Each narrowing should make the question more answerable and, surprisingly often, more interesting.`,
          ],
          [
            `"Why do girls in two government schools in rural Nashik leave after Class 8, and what role does distance to the secondary school play?" is still an important question. It is also one a single scholar can answer well in two years.`,
            `In this chapter we will work through six examples of questions moving from too large to just right.`,
          ],
        ],
      },
      reviews: [O(`Sneha V.`, 5, `2026-10-20`, `Wish I had this in my first year of Ph.D.`)],
    },
  ],
  A = {
    hero: {
      eyebrow: `An independent author & publisher`,
      headline: `Stories, Knowledge & Ideas That Stay With You.`,
      sub: `Discover a collection of books written to inspire, educate and encourage thoughtful reading.`,
    },
    author: {
      name: w.author,
      role: `Teacher, author and publisher`,
      intro: `For more than two decades, Aarav has taught mathematics, English and research writing in schools and colleges. He writes the books he wished his students had — patient, clear and built to be read twice.`,
      background: `M.A. in English Literature, M.Ed. and a doctorate in education. Former head of the English department at a senior secondary school and visiting faculty for teacher-training programmes.`,
      teaching: `22 years in classrooms across government, private and international schools; more than 4,000 students and 600 teachers trained in workshops.`,
      journey: `Began by writing worksheets for his own students. Those notes became his first book in 2016. He founded Inkwell & Chalk Press in 2021 to publish carefully edited, affordable books for learners and readers.`,
      achievements: [
        `State-level award for innovation in teaching (placeholder)`,
        `10 titles published across education, academic writing and literature`,
        `Regular speaker at teacher-education conferences`,
        `Columnist on learning and reading for regional newspapers`,
      ],
      philosophy: `A good book, like a good teacher, does not hurry you. It waits until you understand, and then it asks you a better question.`,
    },
    featuredIds: [`b1`, `b2`, `b3`, `b4`],
    contact: {
      email: `hello@inkwellandchalk.example`,
      phone: `+91 98765 43210`,
      address: `2nd floor, 14 Library Road, Shivajinagar, Pune 411005, Maharashtra`,
      hours: `Monday to Saturday, 10 am – 6 pm IST`,
    },
    articles: [
      {
        id: `a1`,
        slug: `why-we-should-read-slowly`,
        title: `Why We Should Read Slowly`,
        date: `2026-11-21`,
        readMins: 6,
        tag: `Reading`,
        art: { bg: `#783F46`, ink: `#F4E9DC`, letter: `R` },
        excerpt: `Speed-reading promises more books a year. Slow reading promises something better: books you still remember.`,
        body: [
          `Every January, someone sets out to read a hundred books. By March, the list has become a burden. I want to make a quieter case — for reading fewer books, more slowly, and remembering them.`,
          `In the classroom, the students who understood a poem best were rarely the fastest readers. They were the ones who stopped at a line that puzzled them and stayed there. Slowness is not a lack of skill; it is a decision to take a text seriously.`,
          `Try this with your next book: keep a pencil in your hand, mark one sentence per chapter that surprised you, and write a single line in the margin explaining why. You will read less. You will keep more.`,
        ],
      },
      {
        id: `a2`,
        slug: `the-question-behind-the-question`,
        title: `The Question Behind the Question`,
        date: `2026-10-30`,
        readMins: 5,
        tag: `Teaching`,
        art: { bg: `#304C40`, ink: `#EFE7DA`, letter: `Q` },
        excerpt: `When a student asks "Will this come in the exam?", they are usually asking something else. Here is how to hear it.`,
        body: [
          `"Sir, will this come in the exam?" For years the question irritated me. It seemed to reduce everything I taught to a mark.`,
          `Then I began to answer a different question — the one underneath. Usually it meant: "I am anxious and I do not know what matters." Sometimes it meant: "I am lost and I am afraid to say so." Occasionally it meant exactly what it said.`,
          `Now I answer with a question of my own: "What part of this feels hardest right now?" The conversation that follows is almost always more useful than a list of likely questions.`,
        ],
      },
      {
        id: `a3`,
        slug: `notes-on-publishing-independently`,
        title: `Notes on Publishing Independently`,
        date: `2026-09-12`,
        readMins: 8,
        tag: `Writing`,
        art: { bg: `#D9C6A5`, ink: `#2B2620`, letter: `P` },
        excerpt: `What I learned from editing, printing and shipping my own books — and why I would do it again.`,
        body: [
          `When I started Inkwell & Chalk Press, I knew how to write a book. I did not know how to choose paper, negotiate with a printer or pack forty parcels before the courier arrives at five.`,
          `The hardest lesson was editing. A teacher is used to being the one who corrects. Handing a manuscript to an editor who returned it covered in questions was humbling, and it made every book better.`,
          `Independent publishing is slower and more personal than the alternative. Every order is one I see. Every letter from a reader reaches me directly. For the books I want to make, that closeness is worth the work.`,
        ],
      },
    ],
  },
  ie = {
    privacy: {
      title: `Privacy Policy`,
      body: [
        `We collect only the information needed to process your order and keep you informed: your name, email, mobile number and delivery address.`,
        `We do not sell or share your personal information with third parties except the courier partner who delivers your order and the payment provider who processes your payment.`,
        `You may request a copy of your data, or ask us to delete your account, by writing to us at the email on our contact page.`,
      ],
    },
    terms: {
      title: `Terms & Conditions`,
      body: [
        `By placing an order you agree that the information you provide is accurate and that you are authorised to use the chosen payment method.`,
        `Prices are listed in Indian Rupees and include applicable taxes. We may correct pricing errors before dispatch and will contact you if an order is affected.`,
        `All book content is copyright of the author and publisher. Excerpts on this website are provided for preview only.`,
      ],
    },
    shipping: {
      title: `Shipping & Delivery Policy`,
      body: [
        `Orders are dispatched within 1–2 working days from Pune by tracked courier.`,
        `Typical delivery times are 3–5 working days for metro cities and 5–8 working days for other locations.`,
        `You will receive tracking details by email once your parcel is shipped.`,
      ],
    },
    returns: {
      title: `Return & Refund Policy`,
      body: [
        `If a book arrives damaged or with a printing defect, write to us within 7 days of delivery with a photo and your order number. We will send a replacement at no cost.`,
        `Unopened books may be returned within 7 days of delivery. Refunds are issued to the original payment method within 5–7 working days of receiving the return.`,
        `Cash on Delivery orders are refunded by bank transfer.`,
      ],
    },
  },
  oe = `inkwell_chalk_prototype_v2`,
  M = (e) => `₹` + Math.round(e || 0).toLocaleString(`en-IN`),
  N = (e, t = { day: `numeric`, month: `short`, year: `numeric` }) =>
    new Date(e).toLocaleDateString(`en-IN`, t),
  se = (e) =>
    new Date(e).toLocaleString(`en-IN`, {
      day: `numeric`,
      month: `short`,
      year: `numeric`,
      hour: `numeric`,
      minute: `2-digit`,
    }),
  ce = (e = ``) => e + Math.random().toString(36).slice(2, 9),
  le = (e) => {
    let t = new Date(e);
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, `0`)}-${String(t.getDate()).padStart(2, `0`)}`;
  };
function ue(e) {
  let t = new Date(),
    n = `${String(t.getFullYear()).slice(2)}${String(t.getMonth() + 1).padStart(2, `0`)}${String(t.getDate()).padStart(2, `0`)}`,
    r;
  do
    r =
      `IC-${n}-` +
      Array.from(
        { length: 4 },
        () => `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`[Math.floor(Math.random() * 32)],
      ).join(``);
  while (e.some((e) => e.id === r));
  return r;
}
function de(e, t, n, r) {
  let i = e.reduce((e, t) => e + t.price * t.qty, 0),
    a = e.reduce((e, t) => e + t.qty, 0),
    o = 0,
    s = null,
    c = ``;
  if (n) {
    let e = t.coupons.find((e) => e.code.toUpperCase() === n.toUpperCase());
    e
      ? i < e.minOrder
        ? (c = `${e.code} needs an order of ${M(e.minOrder)} or more.`)
        : ((s = e),
          (o =
            e.type === `percent`
              ? Math.min(Math.round((i * e.value) / 100), e.maxDiscount || 1 / 0)
              : e.value),
          (o = Math.min(o, i)))
      : (c = `That code isn't valid.`);
  }
  let l = i - o,
    u = a === 0 || l >= t.freeShippingAbove ? 0 : t.baseShipping + Math.max(0, a - 1) * t.perExtraBook,
    d = r === `cod` && a > 0 ? t.codFee : 0;
  return {
    subtotal: i,
    count: a,
    discount: o,
    coupon: s,
    couponError: c,
    shipping: u,
    codFee: d,
    total: l + u + d,
    toFree: Math.max(0, t.freeShippingAbove - l),
  };
}
function fe(e) {
  let t = e;
  return () => ((t = (t * 16807) % 0x7fffffff) - 1) / 0x7ffffffe;
}
function pe() {
  let e = Date.now(),
    t = 864e5,
    n = [
      {
        id: `c1`,
        name: `Riya Sharma`,
        email: `reader@inkwell.test`,
        mobile: `9876500011`,
        password: `reader123`,
        createdAt: e - 160 * t,
        addresses: [
          {
            id: `ad1`,
            label: `Home`,
            house: `Flat 302, Lotus Residency`,
            street: `Baner Road`,
            city: `Pune`,
            state: `Maharashtra`,
            pin: `411045`,
            country: `India`,
          },
        ],
      },
      {
        id: `c2`,
        name: `Arjun Desai`,
        email: `arjun.desai@example.com`,
        mobile: `9822001122`,
        password: `demo`,
        createdAt: e - 140 * t,
        addresses: [
          {
            id: `ad2`,
            label: `Home`,
            house: `14 Shanti Nagar`,
            street: `MG Road`,
            city: `Ahmedabad`,
            state: `Gujarat`,
            pin: `380009`,
            country: `India`,
          },
        ],
      },
      {
        id: `c3`,
        name: `Fatima Sheikh`,
        email: `fatima.s@example.com`,
        mobile: `9900112233`,
        password: `demo`,
        createdAt: e - 120 * t,
        addresses: [
          {
            id: `ad3`,
            label: `Home`,
            house: `B-7, Green Park`,
            street: `4th Cross`,
            city: `Bengaluru`,
            state: `Karnataka`,
            pin: `560034`,
            country: `India`,
          },
        ],
      },
      {
        id: `c4`,
        name: `Karan Malhotra`,
        email: `karan.m@example.com`,
        mobile: `9811223344`,
        password: `demo`,
        createdAt: e - 95 * t,
        addresses: [
          {
            id: `ad4`,
            label: `Office`,
            house: `Tower C, 6th floor`,
            street: `Sector 62`,
            city: `Noida`,
            state: `Uttar Pradesh`,
            pin: `201309`,
            country: `India`,
          },
        ],
      },
      {
        id: `c5`,
        name: `Deepa Iyer`,
        email: `deepa.iyer@example.com`,
        mobile: `9840334455`,
        password: `demo`,
        createdAt: e - 70 * t,
        addresses: [
          {
            id: `ad5`,
            label: `Home`,
            house: `22 Temple Street`,
            street: `Mylapore`,
            city: `Chennai`,
            state: `Tamil Nadu`,
            pin: `600004`,
            country: `India`,
          },
        ],
      },
      {
        id: `c6`,
        name: `Joseph Mathew`,
        email: `joseph.m@example.com`,
        mobile: `9447556677`,
        password: `demo`,
        createdAt: e - 40 * t,
        addresses: [
          {
            id: `ad6`,
            label: `Home`,
            house: `Kallarakkal House`,
            street: `Panampilly Nagar`,
            city: `Kochi`,
            state: `Kerala`,
            pin: `682036`,
            country: `India`,
          },
        ],
      },
    ],
    r = [
      {
        name: `Sunita Rao`,
        email: `sunita.rao@example.com`,
        mobile: `9700112200`,
        address: {
          house: `5-9-12`,
          street: `Abids`,
          city: `Hyderabad`,
          state: `Telangana`,
          pin: `500001`,
          country: `India`,
        },
      },
      {
        name: `Manoj Kulkarni`,
        email: `manoj.k@example.com`,
        mobile: `9890221100`,
        address: {
          house: `7 Prabhat Road`,
          street: `Erandwane`,
          city: `Pune`,
          state: `Maharashtra`,
          pin: `411004`,
          country: `India`,
        },
      },
    ],
    i = fe(20261210),
    a = [
      [`upi`, `UPI`],
      [`card`, `Credit / debit card`],
      [`netbanking`, `Net banking`],
      [`cod`, `Cash on Delivery`],
    ],
    o = [];
  for (let s = 0; s < 64; s++) {
    let c = Math.max(0, Math.round((1 - s / 64) ** 1.15 * 178) - Math.floor(i() * 3)),
      l = e - c * t - Math.floor(i() * 10) * 36e5,
      u = 1 + Math.floor(i() * 2.6),
      d = [];
    for (let e = 0; e < u; e++) {
      let e = k[Math.floor(i() * k.length)];
      d.find((t) => t.bookId === e.id) ||
        (e.id === `b10` && c > 85) ||
        d.push({ bookId: e.id, title: e.title, price: e.price, qty: i() > 0.82 ? 2 : 1 });
    }
    d.length || d.push({ bookId: `b1`, title: k[0].title, price: k[0].price, qty: 1 });
    let f = i() > 0.25,
      p = n[Math.floor(i() * n.length)],
      m = r[Math.floor(i() * r.length)],
      h = a[Math.floor(i() * a.length)],
      g;
    g =
      c > 12
        ? i() > 0.9
          ? `Cancelled`
          : i() > 0.94
            ? `Refunded`
            : `Delivered`
        : c > 6
          ? i() > 0.4
            ? `Delivered`
            : `Shipped`
          : c > 3
            ? [`Shipped`, `Packed`, `Shipped`][Math.floor(i() * 3)]
            : [`Pending`, `Confirmed`, `Processing`, `Packed`][Math.floor(i() * 4)];
    let _ = de(d, ne, i() > 0.8 ? `READ10` : ``, h[0]);
    o.push(
      he({
        id:
          `IC-${le(l).slice(2).replace(/-/g, ``)}-` +
          Array.from({ length: 4 }, () => `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`[Math.floor(i() * 32)]).join(``),
        date: l,
        items: d,
        totals: _,
        payment: { method: h[0], label: h[1] },
        status: g,
        customerId: f ? p.id : null,
        customer: f
          ? { name: p.name, email: p.email, mobile: p.mobile }
          : { name: m.name, email: m.email, mobile: m.mobile },
        address: f ? { ...p.addresses[0] } : { ...m.address },
      }),
    );
  }
  let s = (e, t) => {
    let r = o[e];
    ((r.customerId = `c1`),
      (r.customer = { name: `Riya Sharma`, email: `reader@inkwell.test`, mobile: `9876500011` }),
      (r.address = { ...n[0].addresses[0] }),
      (r.status = t),
      (r.history = me(r.date, t)));
  };
  return (
    s(4, `Delivered`),
    s(58, `Shipped`),
    s(62, `Processing`),
    { orders: o.sort((e, t) => t.date - e.date), customers: n }
  );
}
function me(e, t) {
  let n = [`Pending`, `Confirmed`, `Processing`, `Packed`, `Shipped`, `Delivered`],
    r = Math.max(0, Date.now() - e),
    i = (t, n) => e + Math.min(t * 22 * 36e5, (r * t) / Math.max(1, n));
  if (t === `Cancelled`)
    return [
      { status: `Pending`, date: e },
      { status: `Cancelled`, date: e + Math.min(18e6, r) },
    ];
  if (t === `Refunded`)
    return [
      ...n.map((e, t) => ({ status: e, date: i(t, 7) })),
      { status: `Refunded`, date: e + Math.min(7776e5, r) },
    ];
  let a = n.indexOf(t);
  return n.slice(0, a + 1).map((e, t) => ({ status: e, date: i(t, a) }));
}
function he({
  id: e,
  date: t,
  items: n,
  totals: r,
  payment: i,
  status: a,
  customerId: o,
  customer: s,
  address: c,
  notes: l = ``,
}) {
  return {
    id: e,
    date: t,
    items: n,
    customerId: o,
    customer: s,
    address: c,
    payment: i,
    status: a,
    notes: l,
    subtotal: r.subtotal,
    discount: r.discount,
    coupon: r.coupon?.code || null,
    shipping: r.shipping,
    codFee: r.codFee,
    total: r.total,
    history: me(t, a),
  };
}
function ge() {
  let e = pe();
  return {
    v: 1,
    books: k.map((e) => ({ ...e })),
    orders: e.orders,
    customers: e.customers,
    cart: [],
    coupon: ``,
    wishlist: [],
    sessionId: null,
    admin: !1,
    content: JSON.parse(JSON.stringify(A)),
    settings: JSON.parse(JSON.stringify(ne)),
    subscribers: [],
    messages: [],
  };
}
function _e() {
  try {
    let e = localStorage.getItem(oe);
    if (e) {
      let t = JSON.parse(e);
      if (t && t.v === 1 && Array.isArray(t.books)) return t;
    }
  } catch {}
  return ge();
}
var ve = (0, g.createContext)(null);
function ye({ children: e }) {
  let [t, n] = (0, g.useState)(_e),
    r = (0, g.useRef)(t),
    [i, a] = (0, g.useState)([]),
    o = (0, g.useRef)();
  (0, g.useEffect)(() => {
    (clearTimeout(o.current),
      (o.current = setTimeout(() => {
        try {
          localStorage.setItem(oe, JSON.stringify(t));
        } catch {}
      }, 120)));
  }, [t]);
  let s = (0, g.useCallback)((e, t = {}) => {
      let n = ce(`t`);
      (a((r) => [...r.slice(-3), { id: n, msg: e, kind: t.kind || `ok`, action: t.action }]),
        setTimeout(() => a((e) => e.filter((e) => e.id !== n)), t.ms || 3800));
    }, []),
    c = (0, g.useCallback)((e) => a((t) => t.filter((t) => t.id !== e)), []),
    l = (0, g.useMemo)(() => {
      let e = () => r.current,
        t = (e) => {
          ((r.current = e), n(e));
        },
        i = (n) => {
          let r = e();
          t({ ...r, ...n(r) });
        };
      return {
        addToCart(n, r = 1) {
          let i = e(),
            a = i.books.find((e) => e.id === n);
          if (!a || a.stock <= 0 || !a.active) return !1;
          let o = i.cart.find((e) => e.bookId === n),
            s = (o?.qty || 0) + r,
            c = Math.min(s, a.stock);
          return (
            t({
              ...i,
              cart: o
                ? i.cart.map((e) => (e.bookId === n ? { ...e, qty: c } : e))
                : [...i.cart, { bookId: n, qty: c }],
            }),
            c < s ? `capped` : !0
          );
        },
        setQty: (e, t) =>
          i((n) => {
            let r = n.books.find((t) => t.id === e),
              i = Math.max(1, Math.min(t, r?.stock || 1));
            return { cart: n.cart.map((t) => (t.bookId === e ? { ...t, qty: i } : t)) };
          }),
        removeFromCart: (e) => i((t) => ({ cart: t.cart.filter((t) => t.bookId !== e) })),
        setCoupon: (e) => i(() => ({ coupon: e })),
        toggleWish: (e) =>
          i((t) => ({
            wishlist: t.wishlist.includes(e) ? t.wishlist.filter((t) => t !== e) : [...t.wishlist, e],
          })),
        login(n, r) {
          let i = e(),
            a = i.customers.find((e) => e.email.toLowerCase() === n.trim().toLowerCase());
          return !a || a.password !== r
            ? `Email or password doesn't match our records.`
            : (t({ ...i, sessionId: a.id }), null);
        },
        register({ name: n, email: r, mobile: i, password: a }) {
          let o = e();
          if (o.customers.some((e) => e.email.toLowerCase() === r.trim().toLowerCase()))
            return `An account with this email already exists. Try signing in.`;
          let s = ce(`c`),
            c = {
              id: s,
              name: n.trim(),
              email: r.trim(),
              mobile: i.trim(),
              password: a,
              createdAt: Date.now(),
              addresses: [],
            },
            l = o.orders.map((e) =>
              !e.customerId && e.customer.email.toLowerCase() === c.email.toLowerCase()
                ? { ...e, customerId: s }
                : e,
            );
          return (t({ ...o, customers: [...o.customers, c], orders: l, sessionId: s }), null);
        },
        logout: () => i(() => ({ sessionId: null })),
        updateProfile: (e) =>
          i((t) => ({ customers: t.customers.map((n) => (n.id === t.sessionId ? { ...n, ...e } : n)) })),
        saveAddress: (e) =>
          i((t) => ({
            customers: t.customers.map((n) => {
              if (n.id !== t.sessionId) return n;
              let r = e.id && n.addresses.find((t) => t.id === e.id);
              return {
                ...n,
                addresses: r
                  ? n.addresses.map((t) => (t.id === e.id ? e : t))
                  : [...n.addresses, { ...e, id: ce(`ad`) }],
              };
            }),
          })),
        deleteAddress: (e) =>
          i((t) => ({
            customers: t.customers.map((n) =>
              n.id === t.sessionId ? { ...n, addresses: n.addresses.filter((t) => t.id !== e) } : n,
            ),
          })),
        placeOrder({ customer: n, address: r, payment: i, notes: a, saveAddress: o }) {
          let s = e(),
            c = s.cart
              .map((e) => {
                let t = s.books.find((t) => t.id === e.bookId);
                return (
                  t && {
                    bookId: t.id,
                    title: t.title,
                    price: t.price,
                    qty: e.qty,
                    stock: t.stock,
                    active: t.active,
                  }
                );
              })
              .filter(Boolean);
          if (!c.length) return { error: `Your bag is empty.` };
          let l = c.find((e) => e.qty > e.stock || !e.active);
          if (l)
            return {
              error: `Sorry — only ${l.stock} ${l.stock === 1 ? `copy` : `copies`} of “${l.title}” left. Please update your bag.`,
            };
          let u = de(c, s.settings, s.coupon, i.method),
            d = ue(s.orders),
            f = Date.now(),
            p = i.method === `cod` ? `Pending` : `Confirmed`,
            m = he({
              id: d,
              date: f,
              items: c.map(({ stock: e, active: t, ...n }) => n),
              totals: u,
              payment: i,
              status: p,
              customerId: s.sessionId,
              customer: n,
              address: r,
              notes: a,
            });
          m.history =
            p === `Pending`
              ? [{ status: `Pending`, date: f }]
              : [
                  { status: `Pending`, date: f },
                  { status: `Confirmed`, date: f },
                ];
          let h = s.books.map((e) => {
              let t = c.find((t) => t.bookId === e.id);
              return t ? { ...e, stock: e.stock - t.qty } : e;
            }),
            g = s.customers;
          return (
            s.sessionId &&
              o &&
              (g = g.map((e) =>
                e.id === s.sessionId && !e.addresses.some((e) => e.house === r.house && e.pin === r.pin)
                  ? { ...e, addresses: [...e.addresses, { ...r, id: ce(`ad`), label: `Saved` }] }
                  : e,
              )),
            t({ ...s, orders: [m, ...s.orders], books: h, customers: g, cart: [], coupon: `` }),
            { id: d }
          );
        },
        setOrderStatus: (e, t) =>
          i((n) => {
            let r = n.orders.find((t) => t.id === e);
            if (!r || r.status === t) return {};
            let i = n.books;
            return (
              (t === `Cancelled` || t === `Refunded`) &&
                re.includes(r.status) &&
                (i = n.books.map((e) => {
                  let t = r.items.find((t) => t.bookId === e.id);
                  return t ? { ...e, stock: e.stock + t.qty } : e;
                })),
              {
                books: i,
                orders: n.orders.map((n) =>
                  n.id === e
                    ? { ...n, status: t, history: [...n.history, { status: t, date: Date.now() }] }
                    : n,
                ),
              }
            );
          }),
        adminLogin(e, t) {
          return e.trim().toLowerCase() === `admin@inkwell.test` && t === `demo1234`
            ? (i(() => ({ admin: !0 })), null)
            : `Those details don't match the demo admin account.`;
        },
        adminLogout: () => i(() => ({ admin: !1 })),
        saveBook: (e) =>
          i((t) => ({
            books: t.books.some((t) => t.id === e.id)
              ? t.books.map((t) => (t.id === e.id ? e : t))
              : [e, ...t.books],
          })),
        deleteBook: (e) =>
          i((t) => ({
            books: t.books.filter((t) => t.id !== e),
            cart: t.cart.filter((t) => t.bookId !== e),
            wishlist: t.wishlist.filter((t) => t !== e),
            content: { ...t.content, featuredIds: t.content.featuredIds.filter((t) => t !== e) },
          })),
        patchBook: (e, t) => i((n) => ({ books: n.books.map((n) => (n.id === e ? { ...n, ...t } : n)) })),
        setContent: (e) => i((t) => ({ content: { ...t.content, ...e } })),
        setSettings: (e) => i((t) => ({ settings: { ...t.settings, ...e } })),
        addReview: (e, t) =>
          i((n) => ({ books: n.books.map((n) => (n.id === e ? { ...n, reviews: [t, ...n.reviews] } : n)) })),
        subscribe(n) {
          let r = e();
          return r.subscribers.includes(n.toLowerCase())
            ? !0
            : (t({ ...r, subscribers: [...r.subscribers, n.toLowerCase()] }), !1);
        },
        sendMessage: (e) =>
          i((t) => ({ messages: [{ ...e, id: ce(`m`), date: Date.now() }, ...t.messages] })),
        markMessage: (e, t) =>
          i((n) => ({ messages: n.messages.map((n) => (n.id === e ? { ...n, read: t } : n)) })),
        deleteMessage: (e) => i((t) => ({ messages: t.messages.filter((t) => t.id !== e) })),
        removeSubscriber: (e) => i((t) => ({ subscribers: t.subscribers.filter((t) => t !== e) })),
        deleteReview: (e, t) =>
          i((n) => ({
            books: n.books.map((n) =>
              n.id === e ? { ...n, reviews: n.reviews.filter((e, n) => n !== t) } : n,
            ),
          })),
        resetDemo: () => t({ ...ge(), admin: e().admin }),
      };
    }, []),
    u = (0, g.useMemo)(() => {
      let e = t.customers.find((e) => e.id === t.sessionId) || null,
        n = t.cart
          .map((e) => {
            let n = t.books.find((t) => t.id === e.bookId);
            return n ? { ...e, book: n, price: n.price } : null;
          })
          .filter(Boolean),
        r = n.reduce((e, t) => e + t.qty, 0);
      return { ...t, me: e, cartLines: n, cartCount: r, toasts: i, toast: s, dismiss: c, ...l };
    }, [t, i, s, c, l]);
  return (0, j.jsx)(ve.Provider, { value: u, children: e });
}
var P = () => (0, g.useContext)(ve);
function be(e, t) {
  return e
    .filter((e) => re.includes(e.status))
    .reduce((e, n) => e + n.items.filter((e) => e.bookId === t).reduce((e, t) => e + t.qty, 0), 0);
}
var xe = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join(`-`).toLowerCase();
function Se(e, t, n = []) {
  if (t == null) throw Error(`[lucide]: iconNode is required when icon name is used`);
  return { name: xe(e), size: 24, node: t, ...(n.length > 0 ? { aliases: n } : {}) };
}
var Ce = (e) => {
    let t = ``,
      n = !1;
    for (let r of e)
      r === `-` || r === `_` || r <= ` `
        ? (n = t.length > 0)
        : (t.length === 0 ? (t += r.toLowerCase()) : (t += n ? r.toUpperCase() : r), (n = !1));
    return t;
  },
  we = (e) => {
    let t = Ce(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  Te = (...e) => {
    let t = new Set();
    for (let n of e) if (typeof n == `string`) for (let e of n.split(/\s+/)) e && t.add(e);
    return [...t].join(` `);
  },
  Ee = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    "stroke-width": 2,
    "stroke-linecap": `round`,
    "stroke-linejoin": `round`,
  };
function De(e) {
  return e != null;
}
function Oe(e, t = {}) {
  let n = t.attributeNames ?? {},
    r = (e) => n[e] ?? e,
    i = e.size ?? e.width ?? Ee.width,
    a = e.size ?? e.height ?? Ee.height,
    o = e.aliases?.filter((e) => typeof e == `string` && e.trim() !== ``).map((e) => `lucide-${e}`) ?? [],
    s = [...(e.name ? [`lucide-${e.name}`] : []), ...o],
    c = t.className?.split(` `).filter(Boolean) ?? [],
    l = t.includeDefaultClasses === !1 ? Te(...c) : Te(`lucide`, ...s, ...c),
    u = t.strokeWidth ?? Ee[`stroke-width`];
  if (t.absoluteStrokeWidth) {
    let n = (Number(u) * Number(e.size ?? e.width ?? Ee.width)) / Number(t.size ?? t.width ?? Ee.width);
    Number.isFinite(n) && (u = n);
  }
  return [
    `svg`,
    {
      ...Object.entries(Ee).reduce((e, [t, n]) => ((e[r(t)] = n), e), {}),
      ...(`color` in t && t.color && { [r(`stroke`)]: t.color }),
      ...(`size` in t && De(t.size) && { [r(`width`)]: t.size, [r(`height`)]: t.size }),
      ...(`width` in t && De(t.width) && { [r(`width`)]: t.width }),
      ...(`height` in t && De(t.height) && { [r(`height`)]: t.height }),
      [r(`stroke-width`)]: u,
      ...(l && { [r(`class`)]: l }),
      [r(`viewBox`)]: `0 0 ${i} ${a}`,
      ...(t.hasA11yProp === !1 ? { [r(`aria-hidden`)]: `true` } : {}),
      ...(`attributes` in t && t.attributes),
    },
    e.node.map((e) => {
      let [n, i, a] = e,
        o = t.nonScalingStroke ? { [r(`vector-effect`)]: `non-scaling-stroke`, ...i } : i;
      return a ? [n, o, a] : [n, o];
    }),
  ];
}
function ke(e, t = {}) {
  return Oe(e, {
    ...t,
    attributeNames: {
      ...t.attributeNames,
      class: `className`,
      "stroke-width": `strokeWidth`,
      "stroke-linecap": `strokeLinecap`,
      "stroke-linejoin": `strokeLinejoin`,
      "vector-effect": `vectorEffect`,
    },
  });
}
var Ae = (e) => {
    if (typeof e != `object` || !e) return !1;
    for (let t in e)
      if (
        Object.prototype.hasOwnProperty.call(e, t) &&
        (t.startsWith(`aria-`) || t === `role` || t === `title`) &&
        e[t] != null
      )
        return !0;
    return !1;
  },
  je = (0, g.createContext)({}),
  Me = () => (0, g.useContext)(je),
  Ne = (0, g.forwardRef)(
    (
      {
        color: e,
        size: t,
        width: n,
        height: r,
        strokeWidth: i,
        absoluteStrokeWidth: a,
        nonScalingStroke: o,
        className: s = ``,
        children: c,
        iconNode: l = [],
        icon: u = { node: l, aliases: [], size: 24 },
        ...d
      },
      f,
    ) => {
      let {
          size: p = 24,
          strokeWidth: m = 2,
          absoluteStrokeWidth: h = !1,
          nonScalingStroke: _ = !1,
          color: v = `currentColor`,
          className: y = ``,
        } = Me() ?? {},
        b = Ae(d),
        [x, ee, S = []] = ke(u, {
          color: e ?? v,
          width: n ?? t ?? p,
          height: r ?? t ?? p,
          strokeWidth: i ?? m,
          absoluteStrokeWidth: a ?? h,
          nonScalingStroke: o ?? _,
          className: Te(y, s),
          hasA11yProp: b,
          attributes: d,
        });
      return (0, g.createElement)(x, { ref: f, ...ee }, [
        ...S.map(([e, t]) => (0, g.createElement)(e, t)),
        ...(Array.isArray(c) ? c : [c]),
      ]);
    },
  );
function F(e, t = [], n = []) {
  let r = typeof e == `string` ? Se(e, t, n) : e,
    i = (0, g.forwardRef)(({ className: e, ...t }, n) =>
      (0, g.createElement)(Ne, { ref: n, icon: r, className: e, ...t }),
    );
  return (r.name && (i.displayName = we(r.name)), i);
}
var Pe = {
  name: `arrow-left`,
  size: 24,
  node: [
    [`path`, { d: `m12 19-7-7 7-7`, key: `1l729n` }],
    [`path`, { d: `M19 12H5`, key: `x3x0zl` }],
  ],
};
Pe.node;
var Fe = F(Pe),
  Ie = {
    name: `arrow-right`,
    size: 24,
    node: [
      [`path`, { d: `M5 12h14`, key: `1ays0h` }],
      [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
    ],
  };
Ie.node;
var Le = F(Ie),
  Re = {
    name: `book-copy`,
    size: 24,
    node: [
      [`path`, { d: `M5 7a2 2 0 0 0-2 2v11`, key: `1yhqjt` }],
      [`path`, { d: `M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21`, key: `edzzo5` }],
      [
        `path`,
        {
          d: `M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10`,
          key: `1nwzrg`,
        },
      ],
    ],
  };
Re.node;
var ze = F(Re),
  Be = {
    name: `book-open`,
    size: 24,
    node: [
      [`path`, { d: `M12 5v16`, key: `1f6ucr` }],
      [
        `path`,
        {
          d: `M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,
          key: `1hjely`,
        },
      ],
    ],
  };
Be.node;
var Ve = F(Be),
  He = {
    name: `boxes`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z`,
          key: `1qlbk4`,
        },
      ],
      [`path`, { d: `m7 16.5-4.74-2.85`, key: `1o9zyk` }],
      [`path`, { d: `m7 16.5 5-3`, key: `va8pkn` }],
      [`path`, { d: `M7 16.5v5.17`, key: `jnp8gn` }],
      [
        `path`,
        {
          d: `M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z`,
          key: `5rf302`,
        },
      ],
      [`path`, { d: `m17 16.5-5-3`, key: `8arw3v` }],
      [`path`, { d: `m17 16.5 4.74-2.85`, key: `8rfmw` }],
      [`path`, { d: `M17 16.5v5.17`, key: `k6z78m` }],
      [
        `path`,
        {
          d: `M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z`,
          key: `l0qva1`,
        },
      ],
      [`path`, { d: `M12 8 7.26 5.15`, key: `1vbdud` }],
      [`path`, { d: `m12 8 4.74-2.85`, key: `3rx089` }],
      [`path`, { d: `M12 13.5V8`, key: `1io7kd` }],
    ],
  };
He.node;
var Ue = F(He),
  We = {
    name: `chart-column`,
    size: 24,
    node: [
      [`path`, { d: `M3 3v16a2 2 0 0 0 2 2h16`, key: `c24i48` }],
      [`path`, { d: `M18 17V9`, key: `2bz60n` }],
      [`path`, { d: `M13 17V5`, key: `1frdt8` }],
      [`path`, { d: `M8 17v-3`, key: `17ska0` }],
    ],
    aliases: [`bar-chart-3`],
  };
We.node;
var Ge = F(We),
  Ke = { name: `check`, size: 24, node: [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]] };
Ke.node;
var qe = F(Ke),
  Je = { name: `chevron-left`, size: 24, node: [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]] };
Je.node;
var Ye = F(Je),
  Xe = { name: `chevron-right`, size: 24, node: [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]] };
Xe.node;
var Ze = F(Xe),
  Qe = {
    name: `circle-check`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`path`, { d: `m16 9-5.5 5.5L8 12`, key: `xofnsj` }],
    ],
    aliases: [`check-circle-2`],
  };
Qe.node;
var $e = F(Qe),
  et = {
    name: `circle-exclamation-point`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`line`, { x1: `12`, x2: `12`, y1: `8`, y2: `12`, key: `1pkeuh` }],
      [`line`, { x1: `12`, x2: `12.01`, y1: `16`, y2: `16`, key: `4dfq90` }],
    ],
    aliases: [`alert-circle`, `circle-alert`],
  };
et.node;
var tt = F(et),
  nt = {
    name: `clock`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }],
    ],
  };
nt.node;
var rt = F(nt),
  it = {
    name: `copy`,
    size: 24,
    node: [
      [`rect`, { width: `14`, height: `14`, x: `8`, y: `8`, rx: `2`, ry: `2`, key: `17jyea` }],
      [`path`, { d: `M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`, key: `zix9uf` }],
    ],
  };
it.node;
var at = F(it),
  ot = {
    name: `credit-card`,
    size: 24,
    node: [
      [`rect`, { width: `20`, height: `14`, x: `2`, y: `5`, rx: `2`, key: `ynyp8z` }],
      [`line`, { x1: `2`, x2: `22`, y1: `10`, y2: `10`, key: `1b3vmo` }],
      [`path`, { d: `M6 14h2`, key: `mk7k0u` }],
    ],
  };
ot.node;
var st = F(ot),
  ct = {
    name: `eye-off`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49`,
          key: `sschsj`,
        },
      ],
      [`path`, { d: `M14.084 14.158a3 3 0 0 1-4.242-4.242`, key: `151rxh` }],
      [
        `path`,
        {
          d: `M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,
          key: `13bj9a`,
        },
      ],
      [`path`, { d: `m2 2 20 20`, key: `1ooewy` }],
    ],
  };
ct.node;
var lt = F(ct),
  ut = {
    name: `eye`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,
          key: `1nclc0`,
        },
      ],
      [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
    ],
  };
ut.node;
var dt = F(ut),
  ft = {
    name: `feather`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z`,
          key: `15s9da`,
        },
      ],
      [`path`, { d: `M16 8 2 22`, key: `vp34q` }],
      [`path`, { d: `M17.488 15H9`, key: `16yirz` }],
    ],
  };
ft.node;
var pt = F(ft),
  mt = {
    name: `file-text`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
          key: `1oefj6`,
        },
      ],
      [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }],
      [`path`, { d: `M10 9H8`, key: `b1mrlr` }],
      [`path`, { d: `M16 13H8`, key: `t4e002` }],
      [`path`, { d: `M16 17H8`, key: `z1uh3a` }],
    ],
  };
mt.node;
var ht = F(mt),
  gt = {
    name: `flask-conical`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`,
          key: `18mbvz`,
        },
      ],
      [`path`, { d: `M6.453 15h11.094`, key: `3shlmq` }],
      [`path`, { d: `M8.5 2h7`, key: `csnxdl` }],
    ],
  };
gt.node;
var _t = F(gt),
  vt = {
    name: `graduation-cap`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,
          key: `j76jl0`,
        },
      ],
      [`path`, { d: `M22 10v6`, key: `1lu8f3` }],
      [`path`, { d: `M6 12.5V16a6 3 0 0 0 12 0v-3.5`, key: `1r8lef` }],
    ],
  };
vt.node;
var yt = F(vt),
  I = {
    name: `heart`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`,
          key: `mvr1a0`,
        },
      ],
    ],
  };
I.node;
var bt = F(I),
  xt = {
    name: `house`,
    size: 24,
    node: [
      [`path`, { d: `M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`, key: `5wwlr5` }],
      [
        `path`,
        {
          d: `M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,
          key: `r6nss1`,
        },
      ],
    ],
    aliases: [`home`],
  };
xt.node;
var St = F(xt),
  Ct = {
    name: `image-off`,
    size: 24,
    node: [
      [`line`, { x1: `2`, x2: `22`, y1: `2`, y2: `22`, key: `a6p6uj` }],
      [`path`, { d: `M10.41 10.41a2 2 0 1 1-2.83-2.83`, key: `1bzlo9` }],
      [`line`, { x1: `13.5`, x2: `6`, y1: `13.5`, y2: `21`, key: `1q0aeu` }],
      [`line`, { x1: `18`, x2: `21`, y1: `12`, y2: `15`, key: `5mozeu` }],
      [`path`, { d: `M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59`, key: `1eqs72` }],
      [`path`, { d: `M21 15V5a2 2 0 0 0-2-2H9`, key: `43el77` }],
    ],
  };
Ct.node;
var wt = F(Ct),
  Tt = {
    name: `indian-rupee`,
    size: 24,
    node: [
      [`path`, { d: `m14 20-8-8h4c5.333 0 5.333-8 0-8`, key: `cvo5tb` }],
      [`path`, { d: `M6 4h12`, key: `1x2ag7` }],
      [`path`, { d: `M6 8h12`, key: `6g4wlu` }],
    ],
  };
Tt.node;
var Et = F(Tt),
  Dt = {
    name: `info`,
    size: 24,
    node: [
      [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
      [`path`, { d: `M12 16v-4`, key: `1dtifu` }],
      [`path`, { d: `M12 8h.01`, key: `e9boi3` }],
    ],
  };
Dt.node;
var Ot = F(Dt),
  kt = {
    name: `landmark`,
    size: 24,
    node: [
      [`path`, { d: `M10 18v-7`, key: `wt116b` }],
      [
        `path`,
        {
          d: `M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z`,
          key: `yxxwt6`,
        },
      ],
      [`path`, { d: `M14 18v-7`, key: `vav6t3` }],
      [`path`, { d: `M18 18v-7`, key: `aexdmj` }],
      [`path`, { d: `M3 22h18`, key: `8prr45` }],
      [`path`, { d: `M6 18v-7`, key: `1ivflk` }],
    ],
  };
kt.node;
var At = F(kt),
  jt = {
    name: `layout-dashboard`,
    size: 24,
    node: [
      [`rect`, { width: `7`, height: `9`, x: `3`, y: `3`, rx: `1`, key: `10lvy0` }],
      [`rect`, { width: `7`, height: `5`, x: `14`, y: `3`, rx: `1`, key: `16une8` }],
      [`rect`, { width: `7`, height: `9`, x: `14`, y: `12`, rx: `1`, key: `1hutg5` }],
      [`rect`, { width: `7`, height: `5`, x: `3`, y: `16`, rx: `1`, key: `ldoo1y` }],
    ],
  };
jt.node;
var Mt = F(jt),
  Nt = {
    name: `library`,
    size: 24,
    node: [
      [`path`, { d: `m16 6 4 14`, key: `ji33uf` }],
      [`path`, { d: `M12 6v14`, key: `1n7gus` }],
      [`path`, { d: `M8 8v12`, key: `1gg7y9` }],
      [`path`, { d: `M4 4v16`, key: `6qkkli` }],
    ],
  };
Nt.node;
var Pt = F(Nt),
  Ft = {
    name: `lightbulb`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,
          key: `1gvzjb`,
        },
      ],
      [`path`, { d: `M9 18h6`, key: `x1upvd` }],
      [`path`, { d: `M10 22h4`, key: `ceow96` }],
    ],
  };
Ft.node;
var It = F(Ft),
  Lt = {
    name: `loader-circle`,
    size: 24,
    node: [[`path`, { d: `M21 12a9 9 0 1 1-6.219-8.56`, key: `13zald` }]],
    aliases: [`loader-2`],
  };
Lt.node;
var Rt = F(Lt),
  zt = {
    name: `lock`,
    size: 24,
    node: [
      [`rect`, { width: `18`, height: `11`, x: `3`, y: `11`, rx: `2`, ry: `2`, key: `1w4ew1` }],
      [`path`, { d: `M7 11V7a5 5 0 0 1 10 0v4`, key: `fwvmzm` }],
    ],
  };
zt.node;
var Bt = F(zt),
  Vt = {
    name: `log-out`,
    size: 24,
    node: [
      [`path`, { d: `m16 17 5-5-5-5`, key: `1bji2h` }],
      [`path`, { d: `M21 12H9`, key: `dn1m92` }],
      [`path`, { d: `M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`, key: `1uf3rs` }],
    ],
  };
Vt.node;
var Ht = F(Vt),
  Ut = {
    name: `mail`,
    size: 24,
    node: [
      [`path`, { d: `m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`, key: `132q7q` }],
      [`rect`, { x: `2`, y: `4`, width: `20`, height: `16`, rx: `2`, key: `izxlao` }],
    ],
  };
Ut.node;
var Wt = F(Ut),
  L = {
    name: `map-pin`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
          key: `1r0f0z`,
        },
      ],
      [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }],
    ],
  };
L.node;
var Gt = F(L),
  Kt = {
    name: `menu`,
    size: 24,
    node: [
      [`path`, { d: `M4 5h16`, key: `1tepv9` }],
      [`path`, { d: `M4 12h16`, key: `1lakjw` }],
      [`path`, { d: `M4 19h16`, key: `1djgab` }],
    ],
  };
Kt.node;
var qt = F(Kt),
  Jt = {
    name: `message-square`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,
          key: `18887p`,
        },
      ],
    ],
  };
Jt.node;
var Yt = F(Jt),
  Xt = { name: `minus`, size: 24, node: [[`path`, { d: `M5 12h14`, key: `1ays0h` }]] };
Xt.node;
var Zt = F(Xt),
  Qt = {
    name: `package`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z`,
          key: `1a0edw`,
        },
      ],
      [`path`, { d: `M12 22V12`, key: `d0xqtd` }],
      [`polyline`, { points: `3.29 7 12 12 20.71 7`, key: `ousv84` }],
      [`path`, { d: `m7.5 4.27 9 5.15`, key: `1c824w` }],
    ],
  };
Qt.node;
var $t = F(Qt),
  en = {
    name: `pencil`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,
          key: `1a8usu`,
        },
      ],
      [`path`, { d: `m15 5 4 4`, key: `1mk7zo` }],
    ],
  };
en.node;
var tn = F(en),
  nn = {
    name: `phone`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,
          key: `9njp5v`,
        },
      ],
    ],
  };
nn.node;
var rn = F(nn),
  an = {
    name: `plus`,
    size: 24,
    node: [
      [`path`, { d: `M5 12h14`, key: `1ays0h` }],
      [`path`, { d: `M12 5v14`, key: `s699le` }],
    ],
  };
an.node;
var on = F(an),
  sn = {
    name: `quote`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z`,
          key: `rib7q0`,
        },
      ],
      [
        `path`,
        {
          d: `M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z`,
          key: `1ymkrd`,
        },
      ],
    ],
  };
sn.node;
var cn = F(sn),
  ln = {
    name: `receipt`,
    size: 24,
    node: [
      [`path`, { d: `M12 17V7`, key: `pyj7ub` }],
      [`path`, { d: `M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8`, key: `1elt7d` }],
      [
        `path`,
        {
          d: `M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z`,
          key: `ycz6yz`,
        },
      ],
    ],
  };
ln.node;
var un = F(ln),
  dn = {
    name: `rotate-ccw`,
    size: 24,
    node: [
      [`path`, { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, key: `1357e3` }],
      [`path`, { d: `M3 3v5h5`, key: `1xhq8a` }],
    ],
  };
dn.node;
var fn = F(dn),
  pn = {
    name: `search`,
    size: 24,
    node: [
      [`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }],
      [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }],
    ],
  };
pn.node;
var mn = F(pn),
  hn = {
    name: `shield-check`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
          key: `oel41y`,
        },
      ],
      [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
    ],
  };
hn.node;
var gn = F(hn),
  _n = {
    name: `shopping-bag`,
    size: 24,
    node: [
      [`path`, { d: `M16 10a4 4 0 0 1-8 0`, key: `1ltviw` }],
      [`path`, { d: `M3.103 6.034h17.794`, key: `awc11p` }],
      [
        `path`,
        {
          d: `M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`,
          key: `o988cm`,
        },
      ],
    ],
  };
_n.node;
var vn = F(_n),
  yn = {
    name: `sliders-horizontal`,
    size: 24,
    node: [
      [`path`, { d: `M10 5H3`, key: `1qgfaw` }],
      [`path`, { d: `M12 19H3`, key: `yhmn1j` }],
      [`path`, { d: `M14 3v4`, key: `1sua03` }],
      [`path`, { d: `M16 17v4`, key: `1q0r14` }],
      [`path`, { d: `M21 12h-9`, key: `1o4lsq` }],
      [`path`, { d: `M21 19h-5`, key: `1rlt1p` }],
      [`path`, { d: `M21 5h-7`, key: `1oszz2` }],
      [`path`, { d: `M8 10v4`, key: `tgpxqk` }],
      [`path`, { d: `M8 12H3`, key: `a7s4jb` }],
    ],
  };
yn.node;
var bn = F(yn),
  xn = {
    name: `smartphone`,
    size: 24,
    node: [
      [`rect`, { x: `6`, y: `2`, width: `12`, height: `20`, rx: `2`, ry: `2`, key: `681lq1` }],
      [`path`, { d: `M12 18h.01`, key: `mhygvu` }],
    ],
  };
xn.node;
var Sn = F(xn),
  Cn = {
    name: `star`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`,
          key: `1ijqcx`,
        },
      ],
    ],
  };
Cn.node;
var wn = F(Cn),
  Tn = {
    name: `store`,
    size: 24,
    node: [
      [`path`, { d: `M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5`, key: `slp6dd` }],
      [
        `path`,
        {
          d: `M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244`,
          key: `o0xfot`,
        },
      ],
      [`path`, { d: `M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05`, key: `wn3emo` }],
    ],
  };
Tn.node;
var En = F(Tn),
  Dn = {
    name: `tag`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z`,
          key: `vktsd0`,
        },
      ],
      [`circle`, { cx: `7.5`, cy: `7.5`, r: `.5`, fill: `currentColor`, key: `kqv944` }],
    ],
  };
Dn.node;
var On = F(Dn),
  kn = {
    name: `trash`,
    size: 24,
    node: [
      [`path`, { d: `M10 11v6`, key: `nco0om` }],
      [`path`, { d: `M14 11v6`, key: `outv1u` }],
      [`path`, { d: `M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`, key: `miytrc` }],
      [`path`, { d: `M3 6h18`, key: `d0wm0j` }],
      [`path`, { d: `M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`, key: `e791ji` }],
    ],
    aliases: [`trash-2`],
  };
kn.node;
var An = F(kn),
  jn = {
    name: `trending-up`,
    size: 24,
    node: [
      [`path`, { d: `M16 7h6v6`, key: `box55l` }],
      [`path`, { d: `m22 7-8.5 8.5-5-5L2 17`, key: `1t1m79` }],
    ],
  };
jn.node;
var Mn = F(jn),
  Nn = {
    name: `triangle-exclamation-point`,
    size: 24,
    node: [
      [
        `path`,
        { d: `m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`, key: `wmoenq` },
      ],
      [`path`, { d: `M12 9v4`, key: `juzpu7` }],
      [`path`, { d: `M12 17h.01`, key: `p32p05` }],
    ],
    aliases: [`alert-triangle`, `triangle-alert`],
  };
Nn.node;
var Pn = F(Nn),
  Fn = {
    name: `truck`,
    size: 24,
    node: [
      [`path`, { d: `M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`, key: `wrbu53` }],
      [`path`, { d: `M15 18H9`, key: `1lyqi6` }],
      [
        `path`,
        {
          d: `M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14`,
          key: `lysw3i`,
        },
      ],
      [`circle`, { cx: `17`, cy: `18`, r: `2`, key: `332jqn` }],
      [`circle`, { cx: `7`, cy: `18`, r: `2`, key: `19iecd` }],
    ],
  };
Fn.node;
var In = F(Fn),
  Ln = {
    name: `upload`,
    size: 24,
    node: [
      [`path`, { d: `M12 3v12`, key: `1x0j5s` }],
      [`path`, { d: `m17 8-5-5-5 5`, key: `7q97r8` }],
      [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }],
    ],
  };
Ln.node;
var Rn = F(Ln),
  zn = {
    name: `user`,
    size: 24,
    node: [
      [`path`, { d: `M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`, key: `975kel` }],
      [`circle`, { cx: `12`, cy: `7`, r: `4`, key: `17ys0d` }],
    ],
  };
zn.node;
var Bn = F(zn),
  Vn = {
    name: `users`,
    size: 24,
    node: [
      [`path`, { d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`, key: `1yyitq` }],
      [`path`, { d: `M16 3.128a4 4 0 0 1 0 7.744`, key: `16gr8j` }],
      [`path`, { d: `M22 21v-2a4 4 0 0 0-3-3.87`, key: `kshegd` }],
      [`circle`, { cx: `9`, cy: `7`, r: `4`, key: `nufk8` }],
    ],
  };
Vn.node;
var Hn = F(Vn),
  Un = {
    name: `wallet`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`,
          key: `18etb6`,
        },
      ],
      [`path`, { d: `M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`, key: `xoc0q4` }],
    ],
  };
Un.node;
var Wn = F(Un),
  Gn = {
    name: `x`,
    size: 24,
    node: [
      [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
      [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
    ],
  };
Gn.node;
var Kn = F(Gn),
  qn = {
    name: `zap`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z`,
          key: `1ozidm`,
        },
      ],
    ],
  };
qn.node;
var Jn = F(qn),
  Yn = {
    primary: `bg-pine text-white hover:bg-pine-dark shadow-sm`,
    wine: `bg-wine text-white hover:bg-wine-dark shadow-sm`,
    outline: `border border-ink/25 text-ink hover:border-ink hover:bg-white`,
    light: `bg-white text-ink border border-line hover:border-ink/40`,
    ghost: `text-ink hover:bg-sand`,
    danger: `bg-[#9B2C2C] text-white hover:bg-[#7f2323]`,
    link: `text-wine underline-offset-4 hover:underline px-0`,
  },
  Xn = { sm: `h-9 px-3.5 text-sm`, md: `h-11 px-5 text-[15px]`, lg: `h-12 px-6 text-base` };
function R({ variant: e = `primary`, size: t = `md`, className: n = ``, as: r, href: i, children: a, ...o }) {
  let s = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap ${Yn[e]} ${e === `link` ? `h-auto` : Xn[t]} ${n}`;
  return i && !o.disabled
    ? (0, j.jsx)(`a`, { href: i, className: s, ...o, children: a })
    : (0, j.jsx)(`button`, { type: `button`, className: s, ...o, children: a });
}
function Zn({ label: e, children: t, className: n = ``, badge: r, ...i }) {
  return (0, j.jsxs)(`button`, {
    type: `button`,
    "aria-label": e,
    title: e,
    className: `relative grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-sand ${n}`,
    ...i,
    children: [
      t,
      r > 0 &&
        (0, j.jsx)(
          `span`,
          {
            className: `pop absolute right-0.5 top-0.5 grid h-[19px] min-w-[19px] place-items-center rounded-full bg-wine px-1 text-[11px] font-semibold text-white num`,
            children: r,
          },
          r,
        ),
    ],
  });
}
function z({ label: e, error: t, hint: n, children: r, className: i = ``, required: a }) {
  return (0, j.jsxs)(`label`, {
    className: `block ` + i,
    children: [
      (0, j.jsxs)(`span`, {
        className: `mb-1.5 block text-sm font-medium text-ink`,
        children: [e, a && (0, j.jsx)(`span`, { className: `text-wine`, children: ` *` })],
      }),
      r,
      t
        ? (0, j.jsxs)(`span`, {
            className: `mt-1 flex items-center gap-1 text-[13px] text-[#9B2C2C]`,
            children: [(0, j.jsx)(tt, { size: 14 }), t],
          })
        : n
          ? (0, j.jsx)(`span`, { className: `mt-1 block text-[13px] text-ink-faint`, children: n })
          : null,
    ],
  });
}
var Qn = (e) =>
    `w-full rounded-xl border bg-white px-3.5 py-2.5 text-ink placeholder:text-ink-faint/70 outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/15 ${e ? `border-[#9B2C2C]/70` : `border-line`}`,
  B = ({ error: e, className: t = ``, ...n }) =>
    (0, j.jsx)(`input`, { className: Qn(e) + ` h-11 ` + t, "aria-invalid": !!e, ...n }),
  $n = ({ error: e, className: t = ``, ...n }) =>
    (0, j.jsx)(`textarea`, { className: Qn(e) + ` min-h-[110px] ` + t, "aria-invalid": !!e, ...n }),
  er = ({ error: e, className: t = ``, children: n, ...r }) =>
    (0, j.jsx)(`select`, { className: Qn(e) + ` h-11 pr-8 ` + t, "aria-invalid": !!e, ...r, children: n }),
  tr = {
    neutral: `bg-sand text-ink-soft`,
    green: `bg-[#E3EDE6] text-pine`,
    wine: `bg-[#F3E4E5] text-wine`,
    amber: `bg-[#F6EAD3] text-[#7A5414]`,
    red: `bg-[#F5DEDE] text-[#9B2C2C]`,
    blue: `bg-[#E2EAF1] text-[#2D4D6A]`,
    dark: `bg-ink text-paper`,
  },
  nr = ({ tone: e = `neutral`, children: t, className: n = `` }) =>
    (0, j.jsx)(`span`, {
      className: `inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${tr[e]} ${n}`,
      children: t,
    }),
  rr = {
    Pending: `amber`,
    Confirmed: `blue`,
    Processing: `blue`,
    Packed: `blue`,
    Shipped: `wine`,
    Delivered: `green`,
    Cancelled: `neutral`,
    Refunded: `red`,
  },
  ir = ({ status: e }) => (0, j.jsx)(nr, { tone: rr[e], children: e });
function ar({ stock: e, low: t = 5 }) {
  return e <= 0
    ? (0, j.jsx)(nr, { tone: `red`, children: `Out of stock` })
    : e <= t
      ? (0, j.jsxs)(nr, { tone: `amber`, children: [`Only `, e, ` left`] })
      : (0, j.jsx)(nr, { tone: `green`, children: `In stock` });
}
function or({ price: e, mrp: t, size: n = `md` }) {
  let r = t > e ? Math.round(((t - e) / t) * 100) : 0,
    i = n === `lg`;
  return (0, j.jsxs)(`span`, {
    className: `inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5`,
    children: [
      (0, j.jsx)(`span`, {
        className: `price font-semibold text-ink ${i ? `text-[28px]` : `text-[17px]`}`,
        children: M(e),
      }),
      r > 0 &&
        (0, j.jsxs)(j.Fragment, {
          children: [
            (0, j.jsx)(`s`, {
              className: `price text-ink-faint ${i ? `text-base` : `text-sm`}`,
              children: M(t),
            }),
            (0, j.jsxs)(`span`, {
              className: `font-medium text-pine ${i ? `text-base` : `text-[13px]`}`,
              children: [r, `% off`],
            }),
          ],
        }),
    ],
  });
}
function sr({ value: e, size: t = 15 }) {
  return (0, j.jsx)(`span`, {
    className: `inline-flex items-center gap-0.5`,
    "aria-label": `${e.toFixed(1)} out of 5`,
    children: [1, 2, 3, 4, 5].map((n) =>
      (0, j.jsx)(
        wn,
        { size: t, className: n <= Math.round(e) ? `fill-[#C08A2E] text-[#C08A2E]` : `text-line` },
        n,
      ),
    ),
  });
}
function cr({ value: e, onChange: t, max: n = 99, min: r = 1, small: i }) {
  let a = i ? `h-9` : `h-11`;
  return (0, j.jsxs)(`div`, {
    className: `inline-flex ${a} items-center rounded-full border border-line bg-white`,
    children: [
      (0, j.jsx)(`button`, {
        type: `button`,
        "aria-label": `Decrease quantity`,
        className: `grid ${a} w-10 place-items-center rounded-l-full hover:bg-sand disabled:opacity-35`,
        disabled: e <= r,
        onClick: () => t(e - 1),
        children: (0, j.jsx)(Zt, { size: 15 }),
      }),
      (0, j.jsx)(`span`, {
        className: `w-8 text-center font-medium num`,
        "aria-live": `polite`,
        children: e,
      }),
      (0, j.jsx)(`button`, {
        type: `button`,
        "aria-label": `Increase quantity`,
        className: `grid ${a} w-10 place-items-center rounded-r-full hover:bg-sand disabled:opacity-35`,
        disabled: e >= n,
        onClick: () => t(e + 1),
        children: (0, j.jsx)(on, { size: 15 }),
      }),
    ],
  });
}
function lr({ open: e, onClose: t, title: n, children: r, wide: i, footer: a, bare: o }) {
  let s = (0, g.useRef)();
  return (
    (0, g.useEffect)(() => {
      if (!e) return;
      let n = document.activeElement,
        r = (e) => e.key === `Escape` && t();
      return (
        document.addEventListener(`keydown`, r),
        (document.body.style.overflow = `hidden`),
        setTimeout(() => s.current?.querySelector(`input,select,textarea,button`)?.focus(), 30),
        () => {
          (document.removeEventListener(`keydown`, r), (document.body.style.overflow = ``), n?.focus?.());
        }
      );
    }, [e, t]),
    e
      ? (0, j.jsx)(`div`, {
          className: `fixed inset-0 z-[80] flex items-end justify-center bg-ink/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-6`,
          onMouseDown: (e) => e.target === e.currentTarget && t(),
          children: (0, j.jsxs)(`div`, {
            ref: s,
            role: `dialog`,
            "aria-modal": `true`,
            "aria-label": n,
            className: `fade-up flex max-h-[94vh] w-full flex-col overflow-hidden rounded-t-3xl bg-paper shadow-2xl sm:rounded-3xl ${i ? `sm:max-w-4xl` : `sm:max-w-lg`}`,
            children: [
              !o &&
                (0, j.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-7`,
                  children: [
                    (0, j.jsx)(`h3`, { className: `text-xl`, children: n }),
                    (0, j.jsx)(Zn, { label: `Close`, onClick: t, children: (0, j.jsx)(Kn, { size: 20 }) }),
                  ],
                }),
              (0, j.jsx)(`div`, { className: `overflow-y-auto`, children: r }),
              a &&
                (0, j.jsx)(`div`, {
                  className: `flex flex-wrap justify-end gap-2 border-t border-line bg-white/60 px-5 py-4 sm:px-7`,
                  children: a,
                }),
            ],
          }),
        })
      : null
  );
}
function ur({
  open: e,
  title: t,
  body: n,
  confirmLabel: r = `Confirm`,
  danger: i,
  onConfirm: a,
  onClose: o,
}) {
  return (0, j.jsx)(lr, {
    open: e,
    onClose: o,
    title: t,
    footer: (0, j.jsxs)(j.Fragment, {
      children: [
        (0, j.jsx)(R, { variant: `outline`, onClick: o, children: `Keep it` }),
        (0, j.jsx)(R, {
          variant: i ? `danger` : `primary`,
          onClick: () => {
            (a(), o());
          },
          children: r,
        }),
      ],
    }),
    children: (0, j.jsx)(`p`, { className: `px-5 py-5 text-ink-soft sm:px-7`, children: n }),
  });
}
function dr() {
  let { toasts: e, dismiss: t } = P();
  return (0, j.jsx)(`div`, {
    className: `pointer-events-none fixed inset-x-0 bottom-4 z-[90] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:items-end sm:px-6`,
    "aria-live": `polite`,
    children: e.map((e) =>
      (0, j.jsxs)(
        `div`,
        {
          className: `fade-up pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl bg-ink px-4 py-3 text-[15px] text-paper shadow-xl`,
          children: [
            e.kind === `error`
              ? (0, j.jsx)(tt, { size: 19, className: `mt-0.5 shrink-0 text-[#F2A7A7]` })
              : e.kind === `info`
                ? (0, j.jsx)(Ot, { size: 19, className: `mt-0.5 shrink-0 text-[#B9CCE0]` })
                : (0, j.jsx)($e, { size: 19, className: `mt-0.5 shrink-0 text-[#9FD0B3]` }),
            (0, j.jsx)(`div`, { className: `flex-1`, children: e.msg }),
            e.action &&
              (0, j.jsx)(`a`, {
                href: e.action.href,
                onClick: () => t(e.id),
                className: `shrink-0 font-medium text-[#E8C9A0] underline-offset-4 hover:underline`,
                children: e.action.label,
              }),
            (0, j.jsx)(`button`, {
              "aria-label": `Dismiss`,
              onClick: () => t(e.id),
              className: `shrink-0 text-paper/60 hover:text-paper`,
              children: (0, j.jsx)(Kn, { size: 16 }),
            }),
          ],
        },
        e.id,
      ),
    ),
  });
}
function fr({ icon: e, title: t, body: n, action: r }) {
  return (0, j.jsxs)(`div`, {
    className: `rounded-3xl border border-dashed border-line bg-white/50 px-6 py-14 text-center`,
    children: [
      e && (0, j.jsx)(e, { className: `mx-auto mb-4 text-ink-faint`, size: 34, strokeWidth: 1.4 }),
      (0, j.jsx)(`h3`, { className: `text-2xl`, children: t }),
      n && (0, j.jsx)(`p`, { className: `mx-auto mt-2 max-w-md text-ink-soft`, children: n }),
      r && (0, j.jsx)(`div`, { className: `mt-6`, children: r }),
    ],
  });
}
function pr({ children: e = `Sample content`, className: t = `` }) {
  return (0, j.jsx)(`span`, {
    className: `inline-flex items-center gap-1.5 rounded-full border border-dashed border-ink/25 px-2.5 py-0.5 text-[12px] text-ink-faint ${t}`,
    children: e,
  });
}
function mr({ items: e }) {
  return (0, j.jsx)(`nav`, {
    "aria-label": `Breadcrumb`,
    className: `mb-6 flex flex-wrap items-center gap-1.5 text-sm text-ink-faint`,
    children: e.map((e, t) =>
      (0, j.jsxs)(
        g.Fragment,
        {
          children: [
            t > 0 && (0, j.jsx)(`span`, { "aria-hidden": !0, children: `/` }),
            e.href
              ? (0, j.jsx)(`a`, { href: e.href, className: `hover:text-wine`, children: e.label })
              : (0, j.jsx)(`span`, { className: `text-ink`, children: e.label }),
          ],
        },
        t,
      ),
    ),
  });
}
var hr = ({ kind: e, size: t = 18 }) => {
  let n = {
    width: t,
    height: t,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 1.7,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": !0,
  };
  return e === `instagram`
    ? (0, j.jsxs)(`svg`, {
        ...n,
        children: [
          (0, j.jsx)(`rect`, { x: `3`, y: `3`, width: `18`, height: `18`, rx: `5` }),
          (0, j.jsx)(`circle`, { cx: `12`, cy: `12`, r: `4` }),
          (0, j.jsx)(`circle`, { cx: `17.5`, cy: `6.5`, r: `.8`, fill: `currentColor` }),
        ],
      })
    : e === `linkedin`
      ? (0, j.jsxs)(`svg`, {
          ...n,
          children: [
            (0, j.jsx)(`rect`, { x: `3`, y: `3`, width: `18`, height: `18`, rx: `3` }),
            (0, j.jsx)(`path`, { d: `M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7` }),
          ],
        })
      : e === `youtube`
        ? (0, j.jsxs)(`svg`, {
            ...n,
            children: [
              (0, j.jsx)(`rect`, { x: `2.5`, y: `5`, width: `19`, height: `14`, rx: `4` }),
              (0, j.jsx)(`path`, { d: `M10 9.5v5l4.5-2.5z`, fill: `currentColor` }),
            ],
          })
        : e === `facebook`
          ? (0, j.jsx)(`svg`, {
              ...n,
              children: (0, j.jsx)(`path`, { d: `M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8z` }),
            })
          : (0, j.jsx)(`svg`, { ...n, children: (0, j.jsx)(`path`, { d: `M4 4l16 16M20 4L4 20` }) });
};
function gr({ eyebrow: e, title: t, sub: n, action: r, center: i }) {
  return (0, j.jsxs)(`div`, {
    className: `mb-10 flex flex-wrap items-end justify-between gap-4 ${i ? `flex-col items-center text-center` : ``}`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `max-w-2xl`,
        children: [
          e && (0, j.jsx)(`p`, { className: `mb-2 font-serif text-lg italic text-wine`, children: e }),
          (0, j.jsx)(`h2`, { className: `text-[clamp(30px,4vw,44px)]`, children: t }),
          n && (0, j.jsx)(`p`, { className: `mt-3 text-[17px] text-ink-soft`, children: n }),
        ],
      }),
      r,
    ],
  });
}
function _r(e, t) {
  let n = e.split(` `),
    r = [],
    i = ``;
  for (let e of n) (i + ` ` + e).trim().length > t && i ? (r.push(i), (i = e)) : (i = (i + ` ` + e).trim());
  return (i && r.push(i), r);
}
function vr({ kind: e, a: t, ink: n }) {
  switch (e) {
    case `arch`:
      return (0, j.jsxs)(`g`, {
        fill: `none`,
        stroke: t,
        strokeWidth: `2`,
        children: [
          [0, 1, 2, 3, 4].map((e) =>
            (0, j.jsx)(
              `path`,
              {
                d: `M${90 + e * 12} 230 V${150 + e * 6} a${60 - e * 12} ${60 - e * 12} 0 0 1 ${120 - e * 24} 0 V230`,
                opacity: 1 - e * 0.15,
              },
              e,
            ),
          ),
          (0, j.jsx)(`line`, { x1: `70`, y1: `230`, x2: `230`, y2: `230`, strokeWidth: `1.5` }),
        ],
      });
    case `grid`:
      return (0, j.jsxs)(`g`, {
        children: [
          (0, j.jsxs)(`g`, {
            stroke: n,
            strokeOpacity: `.14`,
            strokeWidth: `1`,
            children: [
              Array.from({ length: 11 }, (e, t) =>
                (0, j.jsx)(`line`, { x1: 50 + t * 20, y1: `60`, x2: 50 + t * 20, y2: `240` }, `v` + t),
              ),
              Array.from({ length: 10 }, (e, t) =>
                (0, j.jsx)(`line`, { x1: `50`, y1: 60 + t * 20, x2: `250`, y2: 60 + t * 20 }, `h` + t),
              ),
            ],
          }),
          (0, j.jsx)(`path`, { d: `M60 230 Q150 -10 240 230`, fill: `none`, stroke: t, strokeWidth: `3` }),
          (0, j.jsx)(`text`, {
            x: `150`,
            y: `200`,
            textAnchor: `middle`,
            fontFamily: `Playfair Display, Georgia, serif`,
            fontStyle: `italic`,
            fontSize: `64`,
            fill: t,
            children: `x`,
          }),
        ],
      });
    case `envelope`:
      return (0, j.jsxs)(`g`, {
        fill: `none`,
        stroke: t,
        strokeWidth: `2`,
        children: [
          (0, j.jsx)(`rect`, { x: `70`, y: `95`, width: `160`, height: `110`, rx: `3` }),
          (0, j.jsx)(`path`, { d: `M70 95 L150 160 L230 95` }),
          (0, j.jsx)(`path`, { d: `M70 205 L130 145 M230 205 L170 145`, opacity: `.6` }),
          (0, j.jsx)(`circle`, { cx: `150`, cy: `160`, r: `13`, fill: t, stroke: `none` }),
        ],
      });
    case `rain`:
      return (0, j.jsxs)(`g`, {
        stroke: t,
        strokeLinecap: `round`,
        children: [
          Array.from({ length: 42 }, (e, t) => {
            let n = 40 + ((t * 53) % 220),
              r = 55 + ((t * 37) % 140);
            return (0, j.jsx)(
              `line`,
              { x1: n, y1: r, x2: n - 4, y2: r + 16, strokeWidth: `1.6`, opacity: `.75` },
              t,
            );
          }),
          [0, 1, 2].map((e) =>
            (0, j.jsx)(
              `path`,
              {
                d: `M40 ${215 + e * 10} q22 -8 44 0 t44 0 t44 0 t44 0 t44 0`,
                fill: `none`,
                strokeWidth: `1.5`,
                opacity: 0.9 - e * 0.25,
              },
              `w` + e,
            ),
          ),
        ],
      });
    case `circles`:
      return (0, j.jsxs)(`g`, {
        fill: `none`,
        stroke: t,
        strokeWidth: `1.6`,
        children: [
          [78, 62, 46, 30].map((e, t) =>
            (0, j.jsx)(`circle`, { cx: `150`, cy: `150`, r: e, opacity: 0.4 + t * 0.2 }, e),
          ),
          (0, j.jsx)(`ellipse`, { cx: `150`, cy: `150`, rx: `11`, ry: `16`, strokeWidth: `3` }),
        ],
      });
    case `lines`:
      return (0, j.jsxs)(`g`, {
        children: [
          (0, j.jsx)(`g`, {
            stroke: t,
            strokeOpacity: `.35`,
            children: Array.from({ length: 9 }, (e, t) =>
              (0, j.jsx)(`line`, { x1: `40`, y1: 70 + t * 20, x2: `260`, y2: 70 + t * 20 }, t),
            ),
          }),
          (0, j.jsx)(`line`, {
            x1: `72`,
            y1: `55`,
            x2: `72`,
            y2: `245`,
            stroke: `#9B4A52`,
            strokeOpacity: `.55`,
          }),
          (0, j.jsx)(`path`, {
            d: `M95 128 c20 -26 40 26 60 0 s40 26 60 0`,
            fill: `none`,
            stroke: n,
            strokeWidth: `2.2`,
            strokeLinecap: `round`,
          }),
          (0, j.jsx)(`path`, {
            d: `M95 168 h120`,
            stroke: n,
            strokeWidth: `2.2`,
            strokeLinecap: `round`,
            strokeOpacity: `.6`,
          }),
        ],
      });
    case `sun`:
      return (0, j.jsxs)(`g`, {
        children: [
          Array.from({ length: 13 }, (e, n) => {
            let r = Math.PI + (n * Math.PI) / 12;
            return (0, j.jsx)(
              `line`,
              {
                x1: 150 + Math.cos(r) * 70,
                y1: 210 + Math.sin(r) * 70,
                x2: 150 + Math.cos(r) * 108,
                y2: 210 + Math.sin(r) * 108,
                stroke: t,
                strokeWidth: `2.2`,
                strokeLinecap: `round`,
              },
              n,
            );
          }),
          (0, j.jsx)(`path`, { d: `M95 210 a55 55 0 0 1 110 0 Z`, fill: t }),
          (0, j.jsx)(`line`, { x1: `50`, y1: `211`, x2: `250`, y2: `211`, stroke: n, strokeWidth: `1.5` }),
        ],
      });
    case `river`:
      return (0, j.jsx)(`g`, {
        fill: `none`,
        stroke: t,
        strokeLinecap: `round`,
        children: [0, 1, 2, 3, 4].map((e) =>
          (0, j.jsx)(
            `path`,
            {
              d: `M30 ${80 + e * 34} C 100 ${40 + e * 34}, 170 ${130 + e * 34}, 270 ${86 + e * 34}`,
              strokeWidth: 3 - e * 0.4,
              opacity: 1 - e * 0.14,
            },
            e,
          ),
        ),
      });
    case `orbit`:
      return (0, j.jsxs)(`g`, {
        fill: `none`,
        stroke: t,
        strokeWidth: `1.6`,
        children: [
          (0, j.jsx)(`ellipse`, {
            cx: `150`,
            cy: `150`,
            rx: `95`,
            ry: `34`,
            transform: `rotate(-20 150 150)`,
          }),
          (0, j.jsx)(`ellipse`, {
            cx: `150`,
            cy: `150`,
            rx: `95`,
            ry: `34`,
            transform: `rotate(40 150 150)`,
            opacity: `.7`,
          }),
          (0, j.jsx)(`circle`, { cx: `150`, cy: `150`, r: `16`, fill: t, stroke: `none` }),
          (0, j.jsx)(`circle`, { cx: `236`, cy: `118`, r: `6`, fill: n, stroke: `none` }),
          (0, j.jsx)(`circle`, { cx: `104`, cy: `74`, r: `4.5`, fill: n, stroke: `none` }),
        ],
      });
    case `columns`:
      return (0, j.jsxs)(`g`, {
        stroke: t,
        strokeWidth: `2`,
        fill: `none`,
        children: [
          (0, j.jsx)(`path`, { d: `M70 100 L150 62 L230 100 Z` }),
          (0, j.jsx)(`line`, { x1: `66`, y1: `108`, x2: `234`, y2: `108` }),
          [88, 124, 160, 196].map((e) =>
            (0, j.jsxs)(
              `g`,
              {
                children: [
                  (0, j.jsx)(`line`, { x1: e, y1: `116`, x2: e, y2: `224` }),
                  (0, j.jsx)(`line`, { x1: e + 16, y1: `116`, x2: e + 16, y2: `224` }),
                ],
              },
              e,
            ),
          ),
          (0, j.jsx)(`line`, { x1: `60`, y1: `232`, x2: `240`, y2: `232` }),
          (0, j.jsx)(`line`, { x1: `52`, y1: `242`, x2: `248`, y2: `242` }),
        ],
      });
    default:
      return (0, j.jsxs)(`g`, {
        fill: `none`,
        stroke: t,
        strokeWidth: `2`,
        children: [
          (0, j.jsx)(`rect`, { x: `95`, y: `90`, width: `110`, height: `130` }),
          (0, j.jsx)(`rect`, { x: `110`, y: `105`, width: `80`, height: `100`, opacity: `.6` }),
          (0, j.jsx)(`path`, { d: `M150 120 l18 35 -18 35 -18 -35 Z`, fill: t }),
        ],
      });
  }
}
function yr({ book: e, className: t = ``, showSpine: n = !0 }) {
  let r = (0, g.useId)().replace(/:/g, ``),
    i = P(),
    a = (e.author || i?.content?.author?.name || `Author`).replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i, ``);
  if (e.coverImage)
    return (0, j.jsxs)(`div`, {
      className: `relative overflow-hidden rounded-[3px] bg-sand ` + t,
      style: { aspectRatio: `2 / 3` },
      children: [
        (0, j.jsx)(`img`, {
          src: e.coverImage,
          alt: `Cover of ${e.title}`,
          className: `h-full w-full object-cover`,
        }),
        n &&
          (0, j.jsx)(`div`, {
            className: `pointer-events-none absolute inset-y-0 left-0 w-[6%] bg-gradient-to-r from-black/30 via-white/10 to-transparent`,
          }),
      ],
    });
  let o = e.cover || { bg: `#304C40`, ink: `#F3EDE2`, accent: `#D9B26F`, motif: `frame` },
    s = _r(e.title, 14).slice(0, 4),
    c = s.length > 3 ? 26 : s.length > 2 ? 29 : 32,
    l = 300 - (s.length - 1) * c * 0.55;
  return (0, j.jsxs)(`svg`, {
    viewBox: `0 0 300 450`,
    className: `block w-full rounded-[3px] ` + t,
    role: `img`,
    "aria-label": `Cover of ${e.title}`,
    children: [
      (0, j.jsxs)(`defs`, {
        children: [
          (0, j.jsxs)(`linearGradient`, {
            id: `sp${r}`,
            x1: `0`,
            x2: `1`,
            children: [
              (0, j.jsx)(`stop`, { offset: `0`, stopColor: `#000`, stopOpacity: `.38` }),
              (0, j.jsx)(`stop`, { offset: `.045`, stopColor: `#fff`, stopOpacity: `.16` }),
              (0, j.jsx)(`stop`, { offset: `.07`, stopColor: `#000`, stopOpacity: `.12` }),
              (0, j.jsx)(`stop`, { offset: `.2`, stopColor: `#000`, stopOpacity: `0` }),
              (0, j.jsx)(`stop`, { offset: `.85`, stopColor: `#fff`, stopOpacity: `0` }),
              (0, j.jsx)(`stop`, { offset: `1`, stopColor: `#000`, stopOpacity: `.1` }),
            ],
          }),
          (0, j.jsxs)(`linearGradient`, {
            id: `sh${r}`,
            x1: `0`,
            y1: `0`,
            x2: `1`,
            y2: `1`,
            children: [
              (0, j.jsx)(`stop`, { offset: `0`, stopColor: `#fff`, stopOpacity: `.14` }),
              (0, j.jsx)(`stop`, { offset: `.5`, stopColor: `#fff`, stopOpacity: `0` }),
              (0, j.jsx)(`stop`, { offset: `1`, stopColor: `#000`, stopOpacity: `.08` }),
            ],
          }),
        ],
      }),
      (0, j.jsx)(`rect`, { width: `300`, height: `450`, fill: o.bg }),
      (0, j.jsx)(`rect`, {
        x: `22`,
        y: `22`,
        width: `256`,
        height: `406`,
        fill: `none`,
        stroke: o.ink,
        strokeOpacity: `.28`,
      }),
      (0, j.jsx)(vr, { kind: o.motif, a: o.accent, ink: o.ink }),
      s.map((e, t) =>
        (0, j.jsx)(
          `text`,
          {
            x: `150`,
            y: l + t * c * 1.1,
            textAnchor: `middle`,
            fontFamily: `Playfair Display, Georgia, serif`,
            fontWeight: `600`,
            fontSize: c,
            fill: o.ink,
            children: e,
          },
          t,
        ),
      ),
      e.subtitle &&
        s.length < 4 &&
        (0, j.jsx)(`text`, {
          x: `150`,
          y: l + s.length * c * 1.1 + 6,
          textAnchor: `middle`,
          fontFamily: `Cormorant Garamond, Georgia, serif`,
          fontStyle: `italic`,
          fontSize: `15`,
          fill: o.ink,
          fillOpacity: `.85`,
          children: e.subtitle.length > 36 ? e.subtitle.slice(0, 34) + `…` : e.subtitle,
        }),
      (0, j.jsx)(`line`, {
        x1: `130`,
        y1: `384`,
        x2: `170`,
        y2: `384`,
        stroke: o.accent,
        strokeWidth: `1.5`,
      }),
      (0, j.jsx)(`text`, {
        x: `150`,
        y: `408`,
        textAnchor: `middle`,
        fontFamily: `Inter, sans-serif`,
        fontSize: `11`,
        letterSpacing: `3`,
        fill: o.ink,
        fillOpacity: `.9`,
        children: a.toUpperCase(),
      }),
      n && (0, j.jsx)(`rect`, { width: `300`, height: `450`, fill: `url(#sp${r})` }),
      (0, j.jsx)(`rect`, { width: `300`, height: `450`, fill: `url(#sh${r})` }),
    ],
  });
}
var br = [
  { to: `home`, label: `Home` },
  { to: `books`, label: `Books` },
  { to: `about`, label: `About the Author` },
  { to: `articles`, label: `Articles & Insights` },
  { to: `contact`, label: `Contact` },
];
function xr({ small: e, light: t }) {
  return (0, j.jsxs)(`a`, {
    href: `#home`,
    className: `group flex items-center gap-2.5`,
    "aria-label": `${w.brand} — home`,
    children: [
      (0, j.jsxs)(`svg`, {
        width: e ? 28 : 34,
        height: e ? 28 : 34,
        viewBox: `0 0 34 34`,
        "aria-hidden": !0,
        children: [
          (0, j.jsx)(`rect`, {
            x: `1`,
            y: `1`,
            width: `32`,
            height: `32`,
            rx: `9`,
            fill: t ? `#F8F6F0` : `#783F46`,
          }),
          (0, j.jsx)(`path`, {
            d: `M10 9h9.5a4.5 4.5 0 0 1 4.5 4.5V25H14.5A4.5 4.5 0 0 1 10 20.5z`,
            fill: `none`,
            stroke: t ? `#783F46` : `#F8F6F0`,
            strokeWidth: `1.8`,
          }),
          (0, j.jsx)(`path`, {
            d: `M14 14h6M14 18h6`,
            stroke: t ? `#783F46` : `#F8F6F0`,
            strokeWidth: `1.6`,
            strokeLinecap: `round`,
          }),
        ],
      }),
      (0, j.jsxs)(`span`, {
        className: `leading-none`,
        children: [
          (0, j.jsx)(`span`, {
            className: `block whitespace-nowrap font-display text-[19px] font-semibold tracking-tight ${t ? `text-paper` : `text-ink`}`,
            children: w.brand,
          }),
          !e &&
            (0, j.jsx)(`span`, {
              className: `mt-1 hidden whitespace-nowrap font-serif sm:block text-[13px] italic ${t ? `text-paper/70` : `text-ink-faint`}`,
              children: w.tagline,
            }),
        ],
      }),
    ],
  });
}
function Sr() {
  return (0, j.jsx)(`div`, {
    className: `bg-ink text-[13px] text-paper/85`,
    children: (0, j.jsxs)(`div`, {
      className: `wrap flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-2 text-center`,
      children: [
        (0, j.jsxs)(`span`, {
          className: `inline-flex items-center gap-1.5`,
          children: [
            (0, j.jsx)(_t, { size: 14, className: `text-[#E8C9A0]` }),
            ` `,
            (0, j.jsx)(`span`, {
              className: `sm:hidden`,
              children: `Prototype — payments & sign-in are simulated.`,
            }),
            (0, j.jsx)(`span`, {
              className: `hidden sm:inline`,
              children: `Prototype: payments, delivery and sign-in are simulated. Data stays in this browser.`,
            }),
          ],
        }),
        (0, j.jsx)(`a`, {
          href: `#admin`,
          className: `font-medium text-[#E8C9A0] underline-offset-4 hover:underline`,
          children: `Open admin demo →`,
        }),
      ],
    }),
  });
}
function Cr({ route: e }) {
  let { cartCount: t, me: n } = P(),
    [r, i] = (0, g.useState)(!1),
    [a, o] = (0, g.useState)(!1),
    [s, c] = (0, g.useState)(!1);
  ((0, g.useEffect)(() => {
    let e = () => c(window.scrollY > 8);
    return (
      e(),
      window.addEventListener(`scroll`, e, { passive: !0 }),
      () => window.removeEventListener(`scroll`, e)
    );
  }, []),
    (0, g.useEffect)(() => {
      (i(!1), o(!1));
    }, [e.name, e.param]),
    (0, g.useEffect)(() => {
      let e = (e) => {
        (e.key === `/` || (e.key === `k` && (e.metaKey || e.ctrlKey))) &&
          !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) &&
          (e.preventDefault(), o(!0));
      };
      return (window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e));
    }, []));
  let l = (t) =>
    e.name === t || (t === `books` && e.name === `book`) || (t === `articles` && e.name === `article`);
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(`header`, {
        className: `sticky top-0 z-50 border-b transition-colors ${s ? `border-line bg-paper/92 backdrop-blur-md` : `border-transparent bg-paper`}`,
        children: (0, j.jsxs)(`div`, {
          className: `wrap flex h-[72px] items-center justify-between gap-4`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `flex items-center gap-1`,
              children: [
                (0, j.jsx)(Zn, {
                  label: `Open menu`,
                  className: `-ml-2 lg:hidden`,
                  onClick: () => i(!0),
                  children: (0, j.jsx)(qt, { size: 22 }),
                }),
                (0, j.jsx)(xr, {}),
              ],
            }),
            (0, j.jsx)(`nav`, {
              "aria-label": `Main`,
              className: `hidden items-center gap-1 lg:flex`,
              children: br.map((e) =>
                (0, j.jsxs)(
                  `a`,
                  {
                    href: `#` + e.to,
                    "aria-current": l(e.to) ? `page` : void 0,
                    className: `relative whitespace-nowrap rounded-full px-2.5 py-2 text-[15px] transition-colors hover:text-wine xl:px-3.5 ${l(e.to) ? `text-wine` : `text-ink`}`,
                    children: [
                      e.label,
                      l(e.to) &&
                        (0, j.jsx)(`span`, { className: `absolute inset-x-2.5 -bottom-0.5 h-px bg-wine xl:inset-x-3.5` }),
                    ],
                  },
                  e.to,
                ),
              ),
            }),
            (0, j.jsxs)(`div`, {
              className: `flex items-center gap-0.5`,
              children: [
                (0, j.jsx)(Zn, {
                  label: `Search books (press /)`,
                  onClick: () => o(!0),
                  children: (0, j.jsx)(mn, { size: 21 }),
                }),
                (0, j.jsxs)(`a`, {
                  href: `#account`,
                  "aria-label": n ? `My account (${n.name})` : `My account`,
                  title: `My account`,
                  className: `relative grid h-11 w-11 place-items-center rounded-full hover:bg-sand`,
                  children: [
                    (0, j.jsx)(Bn, { size: 21 }),
                    n &&
                      (0, j.jsx)(`span`, {
                        className: `absolute bottom-2 right-2 h-2.5 w-2.5 rounded-full border-2 border-paper bg-pine`,
                      }),
                  ],
                }),
                (0, j.jsxs)(`a`, {
                  href: `#cart`,
                  "aria-label": `Shopping bag, ${t} items`,
                  title: `Shopping bag`,
                  className: `relative grid h-11 w-11 place-items-center rounded-full hover:bg-sand`,
                  children: [
                    (0, j.jsx)(vn, { size: 21 }),
                    t > 0 &&
                      (0, j.jsx)(
                        `span`,
                        {
                          className: `pop absolute right-0.5 top-0.5 grid h-[19px] min-w-[19px] place-items-center rounded-full bg-wine px-1 text-[11px] font-semibold text-white num`,
                          children: t,
                        },
                        t,
                      ),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      r &&
        (0, j.jsx)(`div`, {
          className: `fixed inset-0 z-[70] bg-ink/40 lg:hidden`,
          onMouseDown: (e) => e.target === e.currentTarget && i(!1),
          children: (0, j.jsxs)(`div`, {
            className: `fade-up flex h-full w-[min(86vw,360px)] flex-col bg-paper shadow-2xl`,
            children: [
              (0, j.jsxs)(`div`, {
                className: `flex h-[72px] items-center justify-between border-b border-line px-5`,
                children: [
                  (0, j.jsx)(xr, { small: !0 }),
                  (0, j.jsx)(Zn, {
                    label: `Close menu`,
                    onClick: () => i(!1),
                    children: (0, j.jsx)(Kn, { size: 22 }),
                  }),
                ],
              }),
              (0, j.jsxs)(`nav`, {
                "aria-label": `Mobile`,
                className: `flex-1 overflow-y-auto px-3 py-4`,
                children: [
                  br.map((e) =>
                    (0, j.jsxs)(
                      `a`,
                      {
                        href: `#` + e.to,
                        className: `flex items-center justify-between rounded-xl px-3 py-3.5 font-display text-[22px] ${l(e.to) ? `bg-sand text-wine` : `text-ink`}`,
                        children: [e.label, (0, j.jsx)(Le, { size: 18, className: `text-ink-faint` })],
                      },
                      e.to,
                    ),
                  ),
                  (0, j.jsxs)(`div`, {
                    className: `mt-5 border-t border-line px-3 pt-5`,
                    children: [
                      (0, j.jsx)(`p`, {
                        className: `mb-2 text-xs font-medium uppercase tracking-wide text-ink-faint`,
                        children: `Browse by category`,
                      }),
                      (0, j.jsx)(`div`, {
                        className: `flex flex-wrap gap-2`,
                        children: T.map((e) =>
                          (0, j.jsx)(
                            `button`,
                            {
                              onClick: () => {
                                (S({ category: e.id }), x(`books`), i(!1));
                              },
                              className: `rounded-full border border-line bg-white px-3 py-1.5 text-sm`,
                              children: e.name,
                            },
                            e.id,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              (0, j.jsxs)(`div`, {
                className: `grid grid-cols-2 gap-2 border-t border-line p-4`,
                children: [
                  (0, j.jsxs)(`a`, {
                    href: `#account`,
                    className: `flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-white text-sm font-medium`,
                    children: [(0, j.jsx)(Bn, { size: 17 }), n ? `My account` : `Sign in`],
                  }),
                  (0, j.jsxs)(`a`, {
                    href: `#cart`,
                    className: `flex h-11 items-center justify-center gap-2 rounded-full bg-pine text-sm font-medium text-white`,
                    children: [(0, j.jsx)(vn, { size: 17 }), `Bag (`, t, `)`],
                  }),
                ],
              }),
            ],
          }),
        }),
      a && (0, j.jsx)(wr, { onClose: () => o(!1) }),
    ],
  });
}
function wr({ onClose: e }) {
  let { books: t, content: n } = P(),
    [r, i] = (0, g.useState)(``),
    a = (0, g.useRef)();
  (0, g.useEffect)(() => {
    a.current?.focus();
    let t = (t) => t.key === `Escape` && e();
    return (
      document.addEventListener(`keydown`, t),
      (document.body.style.overflow = `hidden`),
      () => {
        (document.removeEventListener(`keydown`, t), (document.body.style.overflow = ``));
      }
    );
  }, [e]);
  let o = r.trim().toLowerCase(),
    s = (0, g.useMemo)(() => {
      if (!o) return { books: [], articles: [] };
      let e = (e) => T.find((t) => t.id === e)?.name || ``;
      return {
        books: t
          .filter(
            (t) =>
              t.active &&
              [t.title, t.subtitle, e(t.category), t.isbn, t.synopsis].join(` `).toLowerCase().includes(o),
          )
          .slice(0, 6),
        articles: n.articles
          .filter((e) => [e.title, e.excerpt, e.tag].join(` `).toLowerCase().includes(o))
          .slice(0, 3),
      };
    }, [o, t, n.articles]),
    c = (t) => {
      (t.preventDefault(), S({ q: r }), x(`books`), e());
    };
  return (0, j.jsx)(`div`, {
    className: `fixed inset-0 z-[75] bg-ink/45 backdrop-blur-[2px]`,
    onMouseDown: (t) => t.target === t.currentTarget && e(),
    children: (0, j.jsxs)(`div`, {
      className: `fade-up mx-auto mt-0 w-full max-w-2xl bg-paper shadow-2xl sm:mt-[10vh] sm:rounded-3xl`,
      role: `dialog`,
      "aria-label": `Search`,
      children: [
        (0, j.jsxs)(`form`, {
          onSubmit: c,
          className: `flex items-center gap-3 border-b border-line px-5 py-3`,
          children: [
            (0, j.jsx)(mn, { size: 20, className: `text-ink-faint` }),
            (0, j.jsx)(`input`, {
              ref: a,
              value: r,
              onChange: (e) => i(e.target.value),
              placeholder: `Search by title, subject or ISBN`,
              className: `h-12 flex-1 bg-transparent text-lg outline-none placeholder:text-ink-faint/70`,
              "aria-label": `Search books and articles`,
            }),
            (0, j.jsx)(Zn, { label: `Close search`, onClick: e, children: (0, j.jsx)(Kn, { size: 20 }) }),
          ],
        }),
        (0, j.jsxs)(`div`, {
          className: `max-h-[65vh] overflow-y-auto px-3 py-3`,
          children: [
            !o &&
              (0, j.jsxs)(`div`, {
                className: `px-2 py-3`,
                children: [
                  (0, j.jsx)(`p`, {
                    className: `mb-3 text-sm text-ink-faint`,
                    children: `Try searching for`,
                  }),
                  (0, j.jsx)(`div`, {
                    className: `flex flex-wrap gap-2`,
                    children: [`Algebra`, `Teaching`, `Novel`, `Research`, `Habits`].map((e) =>
                      (0, j.jsx)(
                        `button`,
                        {
                          onClick: () => i(e),
                          className: `rounded-full border border-line bg-white px-3.5 py-1.5 text-sm hover:border-wine hover:text-wine`,
                          children: e,
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
            o &&
              !s.books.length &&
              !s.articles.length &&
              (0, j.jsxs)(`p`, {
                className: `px-3 py-8 text-center text-ink-soft`,
                children: [`No books or articles match “`, r, `”.`],
              }),
            s.books.length > 0 &&
              (0, j.jsx)(`p`, {
                className: `px-3 pb-1 pt-2 text-xs font-medium uppercase tracking-wide text-ink-faint`,
                children: `Books`,
              }),
            s.books.map((t) =>
              (0, j.jsxs)(
                `a`,
                {
                  href: `#book-` + t.slug,
                  onClick: e,
                  className: `flex items-center gap-4 rounded-2xl px-3 py-2.5 hover:bg-sand`,
                  children: [
                    (0, j.jsx)(`div`, { className: `w-11 shrink-0`, children: (0, j.jsx)(yr, { book: t }) }),
                    (0, j.jsxs)(`div`, {
                      className: `flex-1`,
                      children: [
                        (0, j.jsx)(`p`, {
                          className: `font-display text-[17px] leading-snug`,
                          children: t.title,
                        }),
                        (0, j.jsx)(`p`, {
                          className: `text-sm text-ink-faint`,
                          children: T.find((e) => e.id === t.category)?.name,
                        }),
                      ],
                    }),
                    (0, j.jsx)(`span`, { className: `price text-sm font-medium`, children: M(t.price) }),
                  ],
                },
                t.id,
              ),
            ),
            s.articles.length > 0 &&
              (0, j.jsx)(`p`, {
                className: `px-3 pb-1 pt-3 text-xs font-medium uppercase tracking-wide text-ink-faint`,
                children: `Articles`,
              }),
            s.articles.map((t) =>
              (0, j.jsxs)(
                `a`,
                {
                  href: `#article-` + t.slug,
                  onClick: e,
                  className: `block rounded-2xl px-3 py-2.5 hover:bg-sand`,
                  children: [
                    (0, j.jsx)(`p`, { className: `font-display text-[17px]`, children: t.title }),
                    (0, j.jsx)(`p`, {
                      className: `line-clamp-1 text-sm text-ink-faint`,
                      children: t.excerpt,
                    }),
                  ],
                },
                t.id,
              ),
            ),
            o &&
              s.books.length > 0 &&
              (0, j.jsx)(`button`, {
                onClick: c,
                className: `mx-3 my-2 text-sm font-medium text-wine hover:underline`,
                children: `See all results in the catalogue →`,
              }),
          ],
        }),
      ],
    }),
  });
}
function Tr() {
  let { content: e } = P(),
    t = e.contact,
    n = `mb-4 font-display text-lg text-paper`,
    r = `block py-1 text-paper/75 transition-colors hover:text-paper`;
  return (0, j.jsxs)(`footer`, {
    className: `bg-ink text-[15px] text-paper`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]`,
        children: [
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsx)(xr, { light: !0 }),
              (0, j.jsx)(`p`, {
                className: `mt-5 max-w-xs text-paper/70`,
                children: `Thoughtful books for students, teachers and readers — written, edited and published independently.`,
              }),
              (0, j.jsx)(`div`, {
                className: `mt-6 flex gap-2`,
                children: [`instagram`, `facebook`, `linkedin`, `youtube`].map((e) =>
                  (0, j.jsx)(
                    `a`,
                    {
                      href: `#contact`,
                      "aria-label": `${e} (placeholder link)`,
                      className: `grid h-10 w-10 place-items-center rounded-full border border-paper/20 text-paper/80 hover:border-paper hover:text-paper`,
                      children: (0, j.jsx)(hr, { kind: e }),
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsx)(`p`, { className: n, children: `Quick links` }),
              br.map((e) => (0, j.jsx)(`a`, { href: `#` + e.to, className: r, children: e.label }, e.to)),
              (0, j.jsx)(`a`, { href: `#track`, className: r, children: `Track an order` }),
            ],
          }),
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsx)(`p`, { className: n, children: `Books` }),
              T.map((e) =>
                (0, j.jsx)(
                  `button`,
                  {
                    onClick: () => {
                      (S({ category: e.id }), x(`books`));
                    },
                    className: r + ` text-left`,
                    children: e.name,
                  },
                  e.id,
                ),
              ),
            ],
          }),
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsx)(`p`, { className: n, children: `Policies` }),
              (0, j.jsx)(`a`, { href: `#policy-privacy`, className: r, children: `Privacy Policy` }),
              (0, j.jsx)(`a`, { href: `#policy-terms`, className: r, children: `Terms & Conditions` }),
              (0, j.jsx)(`a`, { href: `#policy-shipping`, className: r, children: `Shipping & Delivery` }),
              (0, j.jsx)(`a`, { href: `#policy-returns`, className: r, children: `Return & Refund` }),
            ],
          }),
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsx)(`p`, { className: n, children: `Get in touch` }),
              (0, j.jsxs)(`p`, {
                className: `flex gap-2.5 py-1 text-paper/75`,
                children: [
                  (0, j.jsx)(Wt, { size: 17, className: `mt-1 shrink-0` }),
                  (0, j.jsx)(`span`, { className: `[overflow-wrap:anywhere]`, children: t.email }),
                ],
              }),
              (0, j.jsxs)(`p`, {
                className: `flex gap-2.5 py-1 text-paper/75`,
                children: [
                  (0, j.jsx)(rn, { size: 17, className: `mt-1 shrink-0` }),
                  (0, j.jsx)(`span`, { className: `whitespace-nowrap`, children: t.phone }),
                ],
              }),
              (0, j.jsxs)(`p`, {
                className: `flex gap-2.5 py-1 text-paper/75`,
                children: [(0, j.jsx)(Gt, { size: 17, className: `mt-1 shrink-0` }), t.address],
              }),
            ],
          }),
        ],
      }),
      (0, j.jsx)(`div`, {
        className: `border-t border-paper/12`,
        children: (0, j.jsxs)(`div`, {
          className: `wrap flex flex-wrap items-center justify-between gap-3 py-5 text-[13px] text-paper/60`,
          children: [
            (0, j.jsxs)(`p`, {
              children: [
                `© `,
                new Date().getFullYear(),
                ` `,
                w.publisher,
                `. Sample content for demonstration.`,
              ],
            }),
            (0, j.jsxs)(`p`, {
              className: `flex items-center gap-4`,
              children: [
                (0, j.jsx)(`a`, { href: `#admin`, className: `hover:text-paper`, children: `Admin` }),
                (0, j.jsx)(`a`, { href: `#account`, className: `hover:text-paper`, children: `My account` }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
var Er = (e) => T.find((t) => t.id === e)?.name || `General`;
function Dr() {
  let { addToCart: e, toast: t } = P();
  return (n, r = 1, i) => {
    let a = e(n.id, r);
    return (
      a === !1
        ? t(`“${n.title}” is out of stock right now.`, { kind: `error` })
        : a === `capped`
          ? t(`We only have ${n.stock} ${n.stock === 1 ? `copy` : `copies`} — your bag has them all.`, {
              kind: `info`,
              action: { label: `View bag`, href: `#cart` },
            })
          : i || t(`Added “${n.title}” to your bag.`, { action: { label: `View bag`, href: `#cart` } }),
      a
    );
  };
}
function Or({ book: e, className: t = `` }) {
  let { wishlist: n, toggleWish: r, toast: i } = P(),
    a = n.includes(e.id);
  return (0, j.jsx)(`button`, {
    type: `button`,
    "aria-pressed": a,
    "aria-label": a ? `Remove from wishlist` : `Save to wishlist`,
    title: a ? `Saved to wishlist` : `Save to wishlist`,
    onClick: (t) => {
      (t.preventDefault(),
        r(e.id),
        i(a ? `Removed from your wishlist.` : `Saved to your wishlist.`, {
          kind: `info`,
          action: a ? void 0 : { label: `View`, href: `#account-wishlist` },
        }));
    },
    className: `grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-105 ${t}`,
    children: (0, j.jsx)(bt, { size: 18, className: a ? `fill-wine text-wine` : `text-ink` }),
  });
}
function kr({ book: e, compact: t }) {
  let { settings: n } = P(),
    r = Dr(),
    i = `#book-` + e.slug;
  return (0, j.jsxs)(`article`, {
    className: `group flex flex-col`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `relative rounded-2xl bg-sand px-[16%] pb-[12%] pt-[14%] transition-colors group-hover:bg-sand-deep`,
        children: [
          (0, j.jsx)(`a`, {
            href: i,
            className: `lift block book-shadow`,
            "aria-label": `View ${e.title}`,
            children: (0, j.jsx)(yr, { book: e }),
          }),
          (0, j.jsx)(Or, { book: e, className: `absolute right-2 top-2 sm:right-3 sm:top-3` }),
          e.stock <= 0 &&
            (0, j.jsx)(`span`, {
              className: `absolute left-2 top-2 rounded-full bg-ink px-2 py-0.5 text-[11px] sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-xs font-medium text-paper`,
              children: `Out of stock`,
            }),
          e.stock > 0 &&
            e.mrp > e.price &&
            (0, j.jsxs)(`span`, {
              className: `absolute left-2 top-2 rounded-full bg-paper px-2 py-0.5 text-[11px] sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-xs font-medium text-pine`,
              children: [Math.round(((e.mrp - e.price) / e.mrp) * 100), `% off`],
            }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `flex flex-1 flex-col pt-4`,
        children: [
          (0, j.jsx)(`p`, { className: `mb-1 text-[13px] font-medium text-wine`, children: Er(e.category) }),
          (0, j.jsx)(`h3`, {
            className: `text-[18px] leading-snug sm:text-[21px]`,
            children: (0, j.jsx)(`a`, { href: i, className: `hover:text-wine`, children: e.title }),
          }),
          !t &&
            (0, j.jsx)(`p`, {
              className: `mt-1.5 line-clamp-2 hidden text-[15px] text-ink-soft sm:block`,
              children: e.synopsis,
            }),
          (0, j.jsxs)(`div`, {
            className: `mt-2.5 flex flex-wrap items-center justify-between gap-2`,
            children: [
              (0, j.jsx)(or, { price: e.price, mrp: e.mrp }),
              e.stock > 0 && e.stock <= n.lowStockAt && (0, j.jsx)(ar, { stock: e.stock, low: n.lowStockAt }),
            ],
          }),
          (0, j.jsxs)(`div`, {
            className: `mt-auto flex flex-col gap-2 pt-4 sm:flex-row`,
            children: [
              (0, j.jsx)(R, {
                variant: `outline`,
                size: `sm`,
                href: i,
                className: `sm:flex-1`,
                children: `View details`,
              }),
              (0, j.jsxs)(R, {
                size: `sm`,
                className: `sm:flex-1`,
                disabled: e.stock <= 0,
                onClick: () => r(e),
                children: [(0, j.jsx)(vn, { size: 15 }), e.stock <= 0 ? `Sold out` : `Add to bag`],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Ar({ art: e, className: t = `` }) {
  let n = (0, g.useId)().replace(/:/g, ``);
  return (0, j.jsxs)(`svg`, {
    viewBox: `0 0 400 260`,
    className: `block w-full ` + t,
    role: `img`,
    "aria-label": `Article illustration`,
    children: [
      (0, j.jsx)(`defs`, {
        children: (0, j.jsxs)(`radialGradient`, {
          id: `l${n}`,
          cx: `80%`,
          cy: `10%`,
          r: `90%`,
          children: [
            (0, j.jsx)(`stop`, { offset: `0`, stopColor: `#fff`, stopOpacity: `.22` }),
            (0, j.jsx)(`stop`, { offset: `1`, stopColor: `#000`, stopOpacity: `.12` }),
          ],
        }),
      }),
      (0, j.jsx)(`rect`, { width: `400`, height: `260`, fill: e.bg }),
      (0, j.jsx)(`g`, {
        stroke: e.ink,
        strokeOpacity: `.22`,
        children: Array.from({ length: 9 }, (e, t) =>
          (0, j.jsx)(
            `line`,
            {
              x1: `190`,
              x2: t % 3 == 2 ? 310 : 360,
              y1: 62 + t * 18,
              y2: 62 + t * 18,
              strokeWidth: `5`,
              strokeLinecap: `round`,
            },
            t,
          ),
        ),
      }),
      (0, j.jsx)(`text`, {
        x: `40`,
        y: `200`,
        fontFamily: `Playfair Display, Georgia, serif`,
        fontSize: `190`,
        fontWeight: `600`,
        fill: e.ink,
        fillOpacity: `.92`,
        children: e.letter,
      }),
      (0, j.jsx)(`rect`, {
        x: `20`,
        y: `20`,
        width: `360`,
        height: `220`,
        fill: `none`,
        stroke: e.ink,
        strokeOpacity: `.25`,
      }),
      (0, j.jsx)(`rect`, { width: `400`, height: `260`, fill: `url(#l${n})` }),
    ],
  });
}
function jr({ name: e, className: t = `` }) {
  let n = e
    .replace(/^(Dr|Prof)\.?\s+/i, ``)
    .split(` `)
    .map((e) => e[0])
    .slice(0, 2)
    .join(``);
  return (0, j.jsxs)(`figure`, {
    className: `relative ` + t,
    children: [
      (0, j.jsxs)(`div`, {
        className: `relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#D8CDBB]`,
        children: [
          (0, j.jsxs)(`svg`, {
            viewBox: `0 0 400 500`,
            className: `absolute inset-0 h-full w-full`,
            "aria-hidden": !0,
            children: [
              (0, j.jsxs)(`defs`, {
                children: [
                  (0, j.jsxs)(`linearGradient`, {
                    id: `pw`,
                    x1: `0`,
                    y1: `0`,
                    x2: `1`,
                    y2: `1`,
                    children: [
                      (0, j.jsx)(`stop`, { offset: `0`, stopColor: `#EFE6D6` }),
                      (0, j.jsx)(`stop`, { offset: `1`, stopColor: `#C9BBA4` }),
                    ],
                  }),
                  (0, j.jsxs)(`linearGradient`, {
                    id: `pl`,
                    x1: `1`,
                    y1: `0`,
                    x2: `0`,
                    y2: `1`,
                    children: [
                      (0, j.jsx)(`stop`, { offset: `0`, stopColor: `#fff`, stopOpacity: `.45` }),
                      (0, j.jsx)(`stop`, { offset: `.5`, stopColor: `#fff`, stopOpacity: `0` }),
                    ],
                  }),
                ],
              }),
              (0, j.jsx)(`rect`, { width: `400`, height: `500`, fill: `url(#pw)` }),
              [0, 1, 2].map((e) =>
                (0, j.jsxs)(
                  `g`,
                  {
                    transform: `translate(0 ${70 + e * 120})`,
                    children: [
                      Array.from({ length: 16 }, (t, n) => {
                        let r = 14 + ((n * 7 + e * 5) % 11),
                          i = 70 + ((n * 13 + e * 3) % 30),
                          a = 10 + n * 25,
                          o = [`#783F46`, `#304C40`, `#B98C5E`, `#5E2F36`, `#8A9A86`, `#2F3B45`, `#C9B48E`];
                        return (0, j.jsx)(
                          `rect`,
                          {
                            x: a,
                            y: 100 - i,
                            width: r,
                            height: i,
                            rx: `1.5`,
                            fill: o[(n + e * 2) % o.length],
                            opacity: `.55`,
                          },
                          n,
                        );
                      }),
                      (0, j.jsx)(`rect`, {
                        x: `0`,
                        y: `100`,
                        width: `400`,
                        height: `8`,
                        fill: `#7C6247`,
                        opacity: `.55`,
                      }),
                    ],
                  },
                  e,
                ),
              ),
              (0, j.jsx)(`rect`, { width: `400`, height: `500`, fill: `url(#pl)` }),
              (0, j.jsxs)(`g`, {
                fill: `#3A322B`,
                opacity: `.82`,
                children: [
                  (0, j.jsx)(`circle`, { cx: `200`, cy: `220`, r: `62` }),
                  (0, j.jsx)(`path`, { d: `M80 500c0-96 54-162 120-162s120 66 120 162z` }),
                ],
              }),
            ],
          }),
          (0, j.jsx)(`span`, {
            className: `absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1 text-xs text-ink-soft backdrop-blur`,
            children: `Portrait placeholder`,
          }),
        ],
      }),
      (0, j.jsx)(`div`, {
        className: `absolute -right-3 -top-3 grid h-20 w-20 place-items-center rounded-full bg-wine font-display text-2xl text-paper shadow-lg sm:-right-5 sm:-top-5 sm:h-24 sm:w-24 sm:text-3xl`,
        children: n,
      }),
    ],
  });
}
function Mr({ books: e }) {
  let [t, n, r] = e;
  return (0, j.jsxs)(`div`, {
    className: `relative aspect-[5/4.4] w-full overflow-hidden rounded-[32px] bg-sand sm:aspect-[5/4]`,
    children: [
      (0, j.jsx)(`div`, {
        className: `absolute inset-0`,
        style: {
          background: `linear-gradient(115deg, rgba(255,255,255,.0) 30%, rgba(255,255,255,.55) 31%, rgba(255,255,255,.55) 45%, rgba(255,255,255,0) 46%, rgba(255,255,255,0) 52%, rgba(255,255,255,.4) 53%, rgba(255,255,255,.4) 63%, rgba(255,255,255,0) 64%)`,
        },
      }),
      (0, j.jsx)(`div`, {
        className: `absolute inset-0`,
        style: {
          background: `radial-gradient(120% 80% at 85% 0%, rgba(255,250,238,.9), rgba(237,231,220,0) 60%)`,
        },
      }),
      (0, j.jsx)(`div`, { className: `absolute inset-x-0 bottom-[22%] h-[22%] bg-[#E0D5C3]` }),
      (0, j.jsx)(`div`, {
        className: `absolute inset-x-[-2%] bottom-[16%] h-[6.5%] rounded-sm bg-[#8B6B4A] shadow-[0_18px_30px_-8px_rgba(60,40,20,.45)]`,
        children: (0, j.jsx)(`div`, { className: `absolute inset-x-0 top-0 h-[28%] bg-[#A9845E]` }),
      }),
      (0, j.jsx)(`div`, {
        className: `absolute bottom-[22.5%] left-[6%] flex w-[30%] flex-col-reverse items-start`,
        children: [
          { w: 86, color: `#304C40`, t: `NOTES` },
          { w: 78, color: `#B98C5E`, t: `ESSAYS` },
          { w: 92, color: `#783F46`, t: `LETTERS` },
          { w: 70, color: `#2F3B45`, t: `POEMS` },
        ].map((e, t) =>
          (0, j.jsxs)(
            `div`,
            {
              className: `relative flex items-center justify-center rounded-[2px] shadow-[0_2px_3px_rgba(0,0,0,.2)]`,
              style: {
                width: `${e.w}%`,
                height: `clamp(16px,3.6vw,30px)`,
                background: e.color,
                marginLeft: `${(t % 2) * 5}%`,
              },
              children: [
                (0, j.jsx)(`span`, { className: `absolute inset-y-0 left-0 w-[6%] bg-black/15` }),
                (0, j.jsx)(`span`, {
                  className: `text-[clamp(6px,0.9vw,9px)] tracking-[.25em] text-white/80`,
                  children: e.t,
                }),
              ],
            },
            t,
          ),
        ),
      }),
      r &&
        (0, j.jsx)(`div`, {
          className: `absolute bottom-[22.5%] left-[36%] w-[24%] origin-bottom-left -rotate-[7deg] book-shadow`,
          children: (0, j.jsx)(yr, { book: r }),
        }),
      n &&
        (0, j.jsx)(`div`, {
          className: `absolute bottom-[22.5%] right-[7%] w-[24%] origin-bottom-right rotate-[5deg] book-shadow`,
          children: (0, j.jsx)(yr, { book: n }),
        }),
      t &&
        (0, j.jsx)(`div`, {
          className: `absolute bottom-[22.5%] left-[50%] w-[31%] -translate-x-[22%] book-shadow`,
          children: (0, j.jsx)(yr, { book: t }),
        }),
      (0, j.jsx)(`div`, {
        className: `absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-b from-[#D9CDB9] to-[#E6DCCB]`,
      }),
    ],
  });
}
function Nr() {
  let { books: e, content: t, settings: n } = P(),
    r = e.filter((e) => e.active),
    i = t.featuredIds.map((e) => r.find((t) => t.id === e)).filter(Boolean),
    a = [i[0] || r[0], i[1] || r[1], i[2] || r[2]].filter(Boolean),
    o = t.hero;
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(`section`, {
        className: `relative overflow-hidden`,
        children: (0, j.jsxs)(`div`, {
          className: `wrap grid items-center gap-10 pb-14 pt-8 md:pt-14 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-24`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `fade-up order-1`,
              children: [
                (0, j.jsxs)(`p`, {
                  className: `mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-sm text-ink-soft`,
                  children: [(0, j.jsx)(Ve, { size: 15, className: `text-wine` }), o.eyebrow],
                }),
                (0, j.jsx)(`h1`, {
                  className: `text-[clamp(38px,6vw,68px)] leading-[1.04]`,
                  children: o.headline,
                }),
                (0, j.jsx)(`div`, { className: `mt-7 lg:hidden`, children: (0, j.jsx)(Mr, { books: a }) }),
                (0, j.jsx)(`p`, {
                  className: `mt-6 max-w-xl text-[clamp(17px,1.6vw,19px)] leading-relaxed text-ink-soft`,
                  children: o.sub,
                }),
                (0, j.jsxs)(`div`, {
                  className: `mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap`,
                  children: [
                    (0, j.jsxs)(R, {
                      size: `lg`,
                      href: `#books`,
                      className: `!px-4 sm:!px-6`,
                      children: [`Explore Books `, (0, j.jsx)(Le, { size: 18 })],
                    }),
                    (0, j.jsx)(R, {
                      size: `lg`,
                      variant: `outline`,
                      href: `#about`,
                      className: `!px-4 sm:!px-6`,
                      children: `Meet the Author`,
                    }),
                  ],
                }),
                (0, j.jsxs)(`dl`, {
                  className: `mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6`,
                  children: [
                    (0, j.jsxs)(`div`, {
                      children: [
                        (0, j.jsx)(`dt`, { className: `text-[13px] text-ink-faint`, children: `Titles` }),
                        (0, j.jsx)(`dd`, { className: `font-display text-2xl`, children: r.length }),
                      ],
                    }),
                    (0, j.jsxs)(`div`, {
                      children: [
                        (0, j.jsx)(`dt`, {
                          className: `text-[13px] text-ink-faint`,
                          children: `Years teaching`,
                        }),
                        (0, j.jsx)(`dd`, { className: `font-display text-2xl`, children: `22` }),
                      ],
                    }),
                    (0, j.jsxs)(`div`, {
                      children: [
                        (0, j.jsx)(`dt`, {
                          className: `text-[13px] text-ink-faint`,
                          children: `Free delivery`,
                        }),
                        (0, j.jsxs)(`dd`, {
                          className: `font-display text-2xl price`,
                          children: [M(n.freeShippingAbove), `+`],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, j.jsx)(`div`, {
              className: `order-2 hidden lg:block`,
              children: (0, j.jsx)(Mr, { books: a }),
            }),
          ],
        }),
      }),
      (0, j.jsx)(`section`, {
        className: `border-y border-line bg-white/60`,
        children: (0, j.jsx)(`div`, {
          className: `wrap grid gap-4 py-5 text-[15px] sm:grid-cols-3`,
          children: [
            [In, `Doorstep delivery across India`, `Free over ${M(n.freeShippingAbove)}`],
            [gn, `Cash on Delivery`, `Pay when your books arrive`],
            [fn, `7-day replacement`, `For damaged or defective copies`],
          ].map(([e, t, n]) =>
            (0, j.jsxs)(
              `div`,
              {
                className: `flex items-center gap-3`,
                children: [
                  (0, j.jsx)(`span`, {
                    className: `grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand text-pine`,
                    children: (0, j.jsx)(e, { size: 19 }),
                  }),
                  (0, j.jsxs)(`span`, {
                    children: [
                      (0, j.jsx)(`span`, { className: `block font-medium`, children: t }),
                      (0, j.jsx)(`span`, { className: `text-sm text-ink-faint`, children: n }),
                    ],
                  }),
                ],
              },
              t,
            ),
          ),
        }),
      }),
      (0, j.jsx)(`section`, {
        className: `band`,
        children: (0, j.jsxs)(`div`, {
          className: `wrap`,
          children: [
            (0, j.jsx)(gr, {
              eyebrow: `Featured this season`,
              title: `Books readers return to`,
              sub: `A few titles students, teachers and book clubs recommend most often.`,
              action: (0, j.jsxs)(R, {
                variant: `link`,
                href: `#books`,
                children: [`View all books `, (0, j.jsx)(Le, { size: 16 })],
              }),
            }),
            (0, j.jsx)(`div`, {
              className: `grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4`,
              children: i.map((e) => (0, j.jsx)(kr, { book: e }, e.id)),
            }),
          ],
        }),
      }),
      (0, j.jsx)(Pr, { books: r }),
      (0, j.jsx)(Fr, {}),
      (0, j.jsx)(Ir, {}),
      (0, j.jsx)(Rr, {}),
      (0, j.jsx)(zr, {}),
    ],
  });
}
function Pr({ books: e }) {
  let [t, n] = (0, g.useState)(`all`),
    [r, i] = (0, g.useState)(!1),
    a = (0, g.useMemo)(
      () => e.filter((e) => (t === `all` || e.category === t) && (!r || e.stock > 0)),
      [e, t, r],
    ),
    o = (t) => e.filter((e) => e.category === t).length;
  return (0, j.jsx)(`section`, {
    className: `band bg-sand/70`,
    children: (0, j.jsxs)(`div`, {
      className: `wrap`,
      children: [
        (0, j.jsx)(gr, {
          eyebrow: `Explore the collection`,
          title: `Find the right book for you`,
          sub: `Browse by subject — from classroom practice and academic writing to novels and short stories.`,
        }),
        (0, j.jsxs)(`div`, {
          className: `mb-8 flex flex-wrap items-center justify-between gap-3`,
          children: [
            (0, j.jsx)(`div`, {
              className: `no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1`,
              role: `tablist`,
              "aria-label": `Categories`,
              children: [{ id: `all`, name: `All books` }, ...T].map((r) =>
                (0, j.jsxs)(
                  `button`,
                  {
                    role: `tab`,
                    "aria-selected": t === r.id,
                    onClick: () => n(r.id),
                    className: `shrink-0 rounded-full border px-4 py-2 text-[15px] transition-colors ${t === r.id ? `border-ink bg-ink text-paper` : `border-line bg-white text-ink hover:border-ink/40`}`,
                    children: [
                      r.name,
                      ` `,
                      (0, j.jsx)(`span`, {
                        className: `num ${t === r.id ? `text-paper/60` : `text-ink-faint`}`,
                        children: r.id === `all` ? e.length : o(r.id),
                      }),
                    ],
                  },
                  r.id,
                ),
              ),
            }),
            (0, j.jsxs)(`label`, {
              className: `flex cursor-pointer items-center gap-2 text-[15px] text-ink-soft`,
              children: [
                (0, j.jsx)(`input`, {
                  type: `checkbox`,
                  checked: r,
                  onChange: (e) => i(e.target.checked),
                  className: `h-4 w-4 accent-[#304C40]`,
                }),
                ` In stock only`,
              ],
            }),
          ],
        }),
        t !== `all` &&
          (0, j.jsx)(`p`, {
            className: `-mt-3 mb-8 font-serif text-xl italic text-ink-soft`,
            children: T.find((e) => e.id === t)?.blurb,
          }),
        (0, j.jsx)(`div`, {
          className: `grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4`,
          children: a.slice(0, 8).map((e) => (0, j.jsx)(kr, { book: e, compact: !0 }, e.id)),
        }),
        !a.length &&
          (0, j.jsx)(`p`, {
            className: `py-10 text-center text-ink-soft`,
            children: `No books in this category are in stock right now.`,
          }),
        (0, j.jsx)(`div`, {
          className: `mt-12 text-center`,
          children: (0, j.jsxs)(R, {
            variant: `outline`,
            onClick: () => {
              (S({ category: t === `all` ? `` : t, inStock: r }), x(`books`));
            },
            children: [`Open the full catalogue with filters `, (0, j.jsx)(Le, { size: 16 })],
          }),
        }),
      ],
    }),
  });
}
function Fr() {
  let { content: e } = P(),
    t = e.author,
    n = [
      [`Professional background`, t.background],
      [`Teaching experience`, t.teaching],
      [`Writing journey`, t.journey],
    ];
  return (0, j.jsx)(`section`, {
    className: `band`,
    id: `author`,
    children: (0, j.jsxs)(`div`, {
      className: `wrap grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20`,
      children: [
        (0, j.jsx)(`div`, {
          className: `mx-auto w-full max-w-[420px] pr-4 lg:sticky lg:top-28`,
          children: (0, j.jsx)(jr, { name: t.name }),
        }),
        (0, j.jsxs)(`div`, {
          children: [
            (0, j.jsx)(`p`, {
              className: `mb-2 font-serif text-lg italic text-wine`,
              children: `About the author`,
            }),
            (0, j.jsx)(`h2`, { className: `text-[clamp(32px,4.4vw,50px)]`, children: t.name }),
            (0, j.jsx)(`p`, { className: `mt-1 text-ink-faint`, children: t.role }),
            (0, j.jsx)(`p`, {
              className: `mt-6 text-[18px] leading-relaxed text-ink-soft`,
              children: t.intro,
            }),
            (0, j.jsxs)(`div`, {
              className: `mt-8 divide-y divide-line border-y border-line`,
              children: [
                n.map(([e, t]) =>
                  (0, j.jsxs)(
                    `div`,
                    {
                      className: `grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6`,
                      children: [
                        (0, j.jsx)(`h3`, { className: `font-sans text-[15px] font-semibold`, children: e }),
                        (0, j.jsx)(`p`, { className: `text-ink-soft`, children: t }),
                      ],
                    },
                    e,
                  ),
                ),
                (0, j.jsxs)(`div`, {
                  className: `grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6`,
                  children: [
                    (0, j.jsx)(`h3`, {
                      className: `font-sans text-[15px] font-semibold`,
                      children: `Achievements`,
                    }),
                    (0, j.jsx)(`ul`, {
                      className: `space-y-1.5 text-ink-soft`,
                      children: t.achievements.map((e) =>
                        (0, j.jsxs)(
                          `li`,
                          {
                            className: `flex gap-2`,
                            children: [(0, j.jsx)(qe, { size: 17, className: `mt-1 shrink-0 text-pine` }), e],
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            }),
            (0, j.jsxs)(`blockquote`, {
              className: `mt-8 rounded-3xl bg-wine px-7 py-7 text-paper sm:px-9`,
              children: [
                (0, j.jsx)(cn, { size: 26, className: `mb-3 text-[#E8C9A0]` }),
                (0, j.jsx)(`p`, {
                  className: `font-serif text-[clamp(22px,2.4vw,27px)] italic leading-snug`,
                  children: t.philosophy,
                }),
                (0, j.jsx)(`footer`, {
                  className: `mt-4 text-sm text-paper/70`,
                  children: `— Literary philosophy`,
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              className: `mt-7 flex flex-wrap items-center gap-4`,
              children: [
                (0, j.jsxs)(R, {
                  href: `#about`,
                  children: [`Read the full story `, (0, j.jsx)(Le, { size: 16 })],
                }),
                (0, j.jsx)(pr, { children: `Placeholder profile — replace with the author's details` }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function Ir() {
  return (0, j.jsx)(`section`, {
    className: `band bg-pine text-paper`,
    children: (0, j.jsx)(`div`, {
      className: `wrap`,
      children: (0, j.jsxs)(`div`, {
        className: `grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20`,
        children: [
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsx)(`p`, {
                className: `mb-2 font-serif text-lg italic text-[#E8C9A0]`,
                children: `Why read these books?`,
              }),
              (0, j.jsx)(`h2`, {
                className: `text-[clamp(30px,4vw,46px)] text-paper`,
                children: `Learning should feel like a good conversation.`,
              }),
              (0, j.jsx)(`p`, {
                className: `mt-5 text-[17px] leading-relaxed text-paper/80`,
                children: `The approach is simple: write the way a patient teacher speaks. Explain slowly, give real examples, ask good questions and leave room for the reader to think. Whether it is algebra, academic writing or a novel, each book is built to be understood — and remembered.`,
              }),
            ],
          }),
          (0, j.jsx)(`div`, {
            className: `grid gap-px overflow-hidden rounded-3xl bg-paper/15 sm:grid-cols-2`,
            children: [
              [
                It,
                `Clarity first`,
                `Every idea is introduced with an example before a definition, so readers understand before they memorise.`,
              ],
              [
                yt,
                `Tested in real classrooms`,
                `Chapters began as lessons and handouts, refined over years with real students and teachers.`,
              ],
              [
                pt,
                `Written with care`,
                `Short chapters, plain language and honest stories — books that respect a reader's time and intelligence.`,
              ],
              [
                Pt,
                `Made to be reread`,
                `Exercises, reflection prompts and discussion guides turn a single reading into a lasting resource.`,
              ],
            ].map(([e, t, n]) =>
              (0, j.jsxs)(
                `div`,
                {
                  className: `bg-pine p-7`,
                  children: [
                    (0, j.jsx)(e, { size: 26, strokeWidth: 1.5, className: `text-[#E8C9A0]` }),
                    (0, j.jsx)(`h3`, { className: `mt-4 text-[22px] text-paper`, children: t }),
                    (0, j.jsx)(`p`, { className: `mt-2 text-paper/75`, children: n }),
                  ],
                },
                t,
              ),
            ),
          }),
        ],
      }),
    }),
  });
}
function Lr({ a: e }) {
  return (0, j.jsxs)(`article`, {
    className: `group flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(37,37,37,.35)]`,
    children: [
      (0, j.jsx)(`a`, {
        href: `#article-` + e.slug,
        className: `block overflow-hidden`,
        tabIndex: -1,
        "aria-hidden": !0,
        children: (0, j.jsx)(`div`, {
          className: `transition-transform duration-500 group-hover:scale-[1.03]`,
          children: (0, j.jsx)(Ar, { art: e.art }),
        }),
      }),
      (0, j.jsxs)(`div`, {
        className: `flex flex-1 flex-col p-6`,
        children: [
          (0, j.jsxs)(`p`, {
            className: `text-[13px] text-ink-faint`,
            children: [
              (0, j.jsx)(`span`, { className: `font-medium text-wine`, children: e.tag }),
              ` · `,
              N(e.date),
              ` · `,
              e.readMins,
              ` min read`,
            ],
          }),
          (0, j.jsx)(`h3`, {
            className: `mt-2 text-[23px] leading-snug`,
            children: (0, j.jsx)(`a`, {
              href: `#article-` + e.slug,
              className: `hover:text-wine`,
              children: e.title,
            }),
          }),
          (0, j.jsx)(`p`, { className: `mt-2 flex-1 text-ink-soft`, children: e.excerpt }),
          (0, j.jsxs)(`a`, {
            href: `#article-` + e.slug,
            className: `mt-5 inline-flex items-center gap-1.5 font-medium text-wine`,
            children: [
              `Read more `,
              (0, j.jsx)(Le, { size: 16, className: `transition-transform group-hover:translate-x-1` }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Rr() {
  let { content: e } = P(),
    t = [...e.articles].sort((e, t) => t.date.localeCompare(e.date)).slice(0, 3);
  return (0, j.jsx)(`section`, {
    className: `band`,
    children: (0, j.jsxs)(`div`, {
      className: `wrap`,
      children: [
        (0, j.jsx)(gr, {
          eyebrow: `Articles & insights`,
          title: `From the author's desk`,
          sub: `Short essays on reading, teaching and the craft of writing.`,
          action: (0, j.jsxs)(R, {
            variant: `link`,
            href: `#articles`,
            children: [`All articles `, (0, j.jsx)(Le, { size: 16 })],
          }),
        }),
        (0, j.jsx)(`div`, {
          className: `grid gap-6 md:grid-cols-3`,
          children: t.map((e) => (0, j.jsx)(Lr, { a: e }, e.id)),
        }),
      ],
    }),
  });
}
function zr() {
  let { subscribe: e } = P(),
    [t, n] = (0, g.useState)(``),
    [r, i] = (0, g.useState)(null);
  return (0, j.jsx)(`section`, {
    className: `pb-[clamp(48px,7vw,96px)]`,
    children: (0, j.jsx)(`div`, {
      className: `wrap`,
      children: (0, j.jsxs)(`div`, {
        className: `relative overflow-hidden rounded-[32px] bg-sand px-6 py-12 sm:px-12 lg:px-16 lg:py-16`,
        children: [
          (0, j.jsxs)(`svg`, {
            className: `pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-wine/10`,
            viewBox: `0 0 100 100`,
            "aria-hidden": !0,
            children: [
              (0, j.jsx)(`circle`, {
                cx: `50`,
                cy: `50`,
                r: `48`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1`,
              }),
              (0, j.jsx)(`circle`, {
                cx: `50`,
                cy: `50`,
                r: `36`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1`,
              }),
              (0, j.jsx)(`circle`, {
                cx: `50`,
                cy: `50`,
                r: `24`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1`,
              }),
            ],
          }),
          (0, j.jsxs)(`div`, {
            className: `relative grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]`,
            children: [
              (0, j.jsxs)(`div`, {
                children: [
                  (0, j.jsx)(Wt, { className: `mb-4 text-wine`, size: 28, strokeWidth: 1.5 }),
                  (0, j.jsx)(`h2`, {
                    className: `text-[clamp(28px,3.6vw,40px)]`,
                    children: `Letters from the reading desk`,
                  }),
                  (0, j.jsx)(`p`, {
                    className: `mt-3 max-w-lg text-[17px] text-ink-soft`,
                    children: `One thoughtful email a month: new books, essays, sample chapters and early-reader offers. No noise.`,
                  }),
                ],
              }),
              (0, j.jsxs)(`form`, {
                onSubmit: (r) => {
                  if ((r.preventDefault(), !/^\S+@\S+\.\S+$/.test(t.trim())))
                    return i({ err: `Please enter a valid email address.` });
                  let a = e(t.trim());
                  (i({
                    ok: a
                      ? `You're already on the list — thank you!`
                      : `Thank you! You'll hear from us when the next book or essay is out.`,
                  }),
                    n(``));
                },
                noValidate: !0,
                children: [
                  (0, j.jsxs)(`div`, {
                    className: `flex flex-col gap-3 sm:flex-row`,
                    children: [
                      (0, j.jsx)(B, {
                        type: `email`,
                        value: t,
                        onChange: (e) => {
                          (n(e.target.value), i(null));
                        },
                        placeholder: `Your email address`,
                        "aria-label": `Email address`,
                        error: r?.err,
                        className: `sm:flex-1`,
                      }),
                      (0, j.jsx)(R, {
                        type: `submit`,
                        size: `md`,
                        variant: `wine`,
                        className: `h-11`,
                        children: `Subscribe`,
                      }),
                    ],
                  }),
                  r?.err && (0, j.jsx)(`p`, { className: `mt-2 text-sm text-[#9B2C2C]`, children: r.err }),
                  r?.ok &&
                    (0, j.jsxs)(`p`, {
                      className: `mt-2 flex items-center gap-1.5 text-sm text-pine`,
                      children: [(0, j.jsx)(qe, { size: 16 }), r.ok],
                    }),
                  (0, j.jsx)(`p`, {
                    className: `mt-3 text-[13px] text-ink-faint`,
                    children: `Unsubscribe any time. Prototype: addresses are stored only in this browser.`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
var Br = [
  [`featured`, `Featured first`],
  [`newest`, `Newest`],
  [`price-asc`, `Price: low to high`],
  [`price-desc`, `Price: high to low`],
  [`title`, `Title A–Z`],
];
function Vr() {
  let { books: e, content: t } = P(),
    n = (0, g.useMemo)(() => C() || {}, []),
    [r, i] = (0, g.useState)(n.q || ``),
    [a, o] = (0, g.useState)(n.category ? [n.category] : []),
    [s, c] = (0, g.useState)(`all`),
    [l, u] = (0, g.useState)(!!n.inStock),
    [d, f] = (0, g.useState)(`featured`),
    [p, m] = (0, g.useState)(!1);
  ((0, g.useEffect)(() => {
    let e = () => {
      let e = C();
      e && (i(e.q || ``), o(e.category ? [e.category] : []), u(!!e.inStock), c(`all`));
    };
    return (
      window.addEventListener(`catalogue-filter`, e),
      () => window.removeEventListener(`catalogue-filter`, e)
    );
  }, []),
    (0, g.useEffect)(
      () => (
        (document.body.style.overflow = p ? `hidden` : ``),
        () => {
          document.body.style.overflow = ``;
        }
      ),
      [p],
    ));
  let h = e.filter((e) => e.active),
    _ = (0, g.useMemo)(() => {
      let e = r.trim().toLowerCase(),
        n = te.find((e) => e.id === s),
        i = h.filter(
          (t) =>
            (!e || [t.title, t.subtitle, t.isbn, t.synopsis].join(` `).toLowerCase().includes(e)) &&
            (!a.length || a.includes(t.category)) &&
            t.price >= n.min &&
            t.price <= n.max &&
            (!l || t.stock > 0),
        ),
        o = (e) => +!t.featuredIds.includes(e.id),
        c = {
          featured: (e, t) =>
            o(e) - o(t) || (t.stock > 0) - (e.stock > 0) || t.publishedAt.localeCompare(e.publishedAt),
          newest: (e, t) => t.publishedAt.localeCompare(e.publishedAt),
          "price-asc": (e, t) => e.price - t.price,
          "price-desc": (e, t) => t.price - e.price,
          title: (e, t) => e.title.localeCompare(t.title),
        };
      return [...i].sort(c[d]);
    }, [h, r, a, s, l, d, t.featuredIds]),
    v = +!!r + a.length + (s === `all` ? 0 : 1) + +!!l,
    y = () => {
      (i(``), o([]), c(`all`), u(!1));
    },
    b = (e) => o((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e])),
    x = (0, j.jsxs)(`div`, {
      className: `space-y-8`,
      children: [
        (0, j.jsxs)(`fieldset`, {
          children: [
            (0, j.jsx)(`legend`, { className: `mb-3 font-display text-lg`, children: `Category` }),
            (0, j.jsx)(`div`, {
              className: `space-y-1`,
              children: T.map((e) =>
                (0, j.jsxs)(
                  `label`,
                  {
                    className: `flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-1.5 hover:bg-sand`,
                    children: [
                      (0, j.jsxs)(`span`, {
                        className: `flex items-center gap-2.5`,
                        children: [
                          (0, j.jsx)(`input`, {
                            type: `checkbox`,
                            checked: a.includes(e.id),
                            onChange: () => b(e.id),
                            className: `h-4 w-4 accent-[#304C40]`,
                          }),
                          e.name,
                        ],
                      }),
                      (0, j.jsx)(`span`, {
                        className: `text-sm text-ink-faint num`,
                        children: h.filter((t) => t.category === e.id).length,
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
          ],
        }),
        (0, j.jsxs)(`fieldset`, {
          children: [
            (0, j.jsx)(`legend`, { className: `mb-3 font-display text-lg`, children: `Price` }),
            (0, j.jsx)(`div`, {
              className: `space-y-1`,
              children: te.map((e) =>
                (0, j.jsxs)(
                  `label`,
                  {
                    className: `flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-sand`,
                    children: [
                      (0, j.jsx)(`input`, {
                        type: `radio`,
                        name: `price`,
                        checked: s === e.id,
                        onChange: () => c(e.id),
                        className: `h-4 w-4 accent-[#304C40]`,
                      }),
                      e.label,
                    ],
                  },
                  e.id,
                ),
              ),
            }),
          ],
        }),
        (0, j.jsxs)(`fieldset`, {
          children: [
            (0, j.jsx)(`legend`, { className: `mb-3 font-display text-lg`, children: `Availability` }),
            (0, j.jsxs)(`label`, {
              className: `flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-sand`,
              children: [
                (0, j.jsx)(`input`, {
                  type: `checkbox`,
                  checked: l,
                  onChange: (e) => u(e.target.checked),
                  className: `h-4 w-4 accent-[#304C40]`,
                }),
                `In stock only`,
              ],
            }),
          ],
        }),
        v > 0 && (0, j.jsx)(R, { variant: `outline`, size: `sm`, onClick: y, children: `Clear all filters` }),
      ],
    });
  return (0, j.jsxs)(`div`, {
    className: `wrap pb-24 pt-8`,
    children: [
      (0, j.jsx)(mr, { items: [{ label: `Home`, href: `#home` }, { label: `Books` }] }),
      (0, j.jsxs)(`div`, {
        className: `mb-10 grid items-end gap-6 lg:grid-cols-[1fr_auto]`,
        children: [
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsx)(`h1`, { className: `text-[clamp(36px,5vw,56px)]`, children: `The bookshop` }),
              (0, j.jsx)(`p`, {
                className: `mt-3 max-w-2xl text-[17px] text-ink-soft`,
                children: `Every title, in one place. Search, filter by subject or price, and read a sample before you buy.`,
              }),
            ],
          }),
          (0, j.jsxs)(`div`, {
            className: `relative w-full lg:w-[380px]`,
            children: [
              (0, j.jsx)(mn, {
                size: 18,
                className: `pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint`,
              }),
              (0, j.jsx)(`input`, {
                value: r,
                onChange: (e) => i(e.target.value),
                placeholder: `Search by book title or ISBN`,
                "aria-label": `Search by book title`,
                className: `h-12 w-full rounded-full border border-line bg-white pl-11 pr-10 outline-none focus:border-pine focus:ring-2 focus:ring-pine/15`,
              }),
              r &&
                (0, j.jsx)(`button`, {
                  "aria-label": `Clear search`,
                  onClick: () => i(``),
                  className: `absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full hover:bg-sand`,
                  children: (0, j.jsx)(Kn, { size: 16 }),
                }),
            ],
          }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `grid gap-10 lg:grid-cols-[240px_1fr]`,
        children: [
          (0, j.jsx)(`aside`, {
            className: `hidden lg:block`,
            children: (0, j.jsx)(`div`, { className: `sticky top-28`, children: x }),
          }),
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsxs)(`div`, {
                className: `mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4`,
                children: [
                  (0, j.jsxs)(`p`, {
                    className: `text-ink-soft`,
                    children: [
                      (0, j.jsx)(`span`, { className: `font-medium text-ink num`, children: _.length }),
                      ` `,
                      _.length === 1 ? `book` : `books`,
                      v > 0 &&
                        (0, j.jsxs)(j.Fragment, {
                          children: [
                            ` · `,
                            (0, j.jsx)(`button`, {
                              onClick: y,
                              className: `text-wine hover:underline`,
                              children: `clear filters`,
                            }),
                          ],
                        }),
                    ],
                  }),
                  (0, j.jsxs)(`div`, {
                    className: `flex items-center gap-2`,
                    children: [
                      (0, j.jsxs)(R, {
                        variant: `light`,
                        size: `sm`,
                        className: `lg:hidden`,
                        onClick: () => m(!0),
                        children: [
                          (0, j.jsx)(bn, { size: 16 }),
                          `Filters`,
                          v > 0 &&
                            (0, j.jsx)(`span`, {
                              className: `grid h-5 min-w-5 place-items-center rounded-full bg-wine px-1 text-[11px] text-white`,
                              children: v,
                            }),
                        ],
                      }),
                      (0, j.jsxs)(`label`, {
                        className: `flex items-center gap-2 text-sm text-ink-soft`,
                        children: [
                          (0, j.jsx)(`span`, { className: `hidden sm:inline`, children: `Sort by` }),
                          (0, j.jsx)(er, {
                            value: d,
                            onChange: (e) => f(e.target.value),
                            className: `!h-9 !w-auto !rounded-full !py-0 text-sm`,
                            "aria-label": `Sort books`,
                            children: Br.map(([e, t]) => (0, j.jsx)(`option`, { value: e, children: t }, e)),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              a.length > 0 &&
                (0, j.jsx)(`div`, {
                  className: `mb-6 flex flex-wrap gap-2`,
                  children: a.map((e) =>
                    (0, j.jsxs)(
                      `button`,
                      {
                        onClick: () => b(e),
                        className: `inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-sm text-paper`,
                        children: [T.find((t) => t.id === e)?.name, (0, j.jsx)(Kn, { size: 14 })],
                      },
                      e,
                    ),
                  ),
                }),
              _.length
                ? (0, j.jsx)(`div`, {
                    className: `grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 xl:grid-cols-3`,
                    children: _.map((e) => (0, j.jsx)(kr, { book: e }, e.id)),
                  })
                : (0, j.jsx)(fr, {
                    icon: Ve,
                    title: `No books match those filters`,
                    body: `Try a different search term or remove a filter.`,
                    action: (0, j.jsx)(R, { variant: `outline`, onClick: y, children: `Clear all filters` }),
                  }),
            ],
          }),
        ],
      }),
      p &&
        (0, j.jsx)(`div`, {
          className: `fixed inset-0 z-[70] flex justify-end bg-ink/40 lg:hidden`,
          onMouseDown: (e) => e.target === e.currentTarget && m(!1),
          children: (0, j.jsxs)(`div`, {
            className: `slide-in flex h-full w-[min(88vw,380px)] flex-col bg-paper`,
            children: [
              (0, j.jsxs)(`div`, {
                className: `flex h-16 items-center justify-between border-b border-line px-5`,
                children: [
                  (0, j.jsx)(`h2`, { className: `text-xl`, children: `Filters` }),
                  (0, j.jsx)(`button`, {
                    "aria-label": `Close filters`,
                    onClick: () => m(!1),
                    className: `grid h-11 w-11 place-items-center rounded-full hover:bg-sand`,
                    children: (0, j.jsx)(Kn, { size: 20 }),
                  }),
                ],
              }),
              (0, j.jsx)(`div`, { className: `flex-1 overflow-y-auto p-5`, children: x }),
              (0, j.jsx)(`div`, {
                className: `border-t border-line p-4`,
                children: (0, j.jsxs)(R, {
                  className: `w-full`,
                  onClick: () => m(!1),
                  children: [`Show `, _.length, ` `, _.length === 1 ? `book` : `books`],
                }),
              }),
            ],
          }),
        }),
    ],
  });
}
function Hr({ slug: e }) {
  let { books: t, content: n, settings: r, cart: i } = P(),
    a = t.find((t) => t.slug === e),
    [o, s] = (0, g.useState)(1),
    [c, l] = (0, g.useState)(!1),
    u = Dr();
  if (
    ((0, g.useEffect)(() => {
      (s(1), l(!1));
    }, [e]),
    !a || !a.active)
  )
    return (0, j.jsx)(`div`, {
      className: `wrap py-24`,
      children: (0, j.jsx)(fr, {
        icon: Ve,
        title: `This book isn't available`,
        body: `It may have been unpublished or the link is out of date.`,
        action: (0, j.jsx)(R, { href: `#books`, children: `Browse all books` }),
      }),
    });
  let d = i.find((e) => e.bookId === a.id)?.qty || 0,
    f = Math.max(1, a.stock - d),
    p = a.reviews.length ? a.reviews.reduce((e, t) => e + t.rating, 0) / a.reviews.length : 0,
    m = [
      ...t.filter((e) => e.active && e.id !== a.id && e.category === a.category),
      ...t.filter((e) => e.active && e.id !== a.id && e.category !== a.category),
    ].slice(0, 4),
    h = a.stock <= 0,
    _ = !h && d >= a.stock,
    v = [
      [`Author`, n.author.name],
      [`Category`, Er(a.category)],
      [`ISBN`, a.isbn],
      [`Pages`, a.pages],
      [`Language`, a.language],
      [`Publisher`, a.publisher || `Inkwell & Chalk Press`],
      [`Edition`, a.edition],
      [`Format`, a.format || `Paperback`],
      [`Published`, N(a.publishedAt)],
      [`SKU`, a.sku],
    ];
  return (0, j.jsxs)(`div`, {
    className: `pb-24 pt-8`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `wrap`,
        children: [
          (0, j.jsx)(mr, {
            items: [{ label: `Home`, href: `#home` }, { label: `Books`, href: `#books` }, { label: a.title }],
          }),
          (0, j.jsxs)(`div`, {
            className: `grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`,
            children: [
              (0, j.jsx)(`div`, {
                children: (0, j.jsxs)(`div`, {
                  className: `lg:sticky lg:top-28`,
                  children: [
                    (0, j.jsxs)(`div`, {
                      className: `relative rounded-[32px] bg-sand px-[18%] py-[11%]`,
                      children: [
                        (0, j.jsx)(`div`, {
                          className: `book-shadow`,
                          children: (0, j.jsx)(yr, { book: a }),
                        }),
                        (0, j.jsx)(Or, { book: a, className: `absolute right-4 top-4` }),
                      ],
                    }),
                    (0, j.jsxs)(`button`, {
                      onClick: () => l(!0),
                      className: `mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-line bg-white py-3.5 font-medium transition-colors hover:border-wine hover:text-wine`,
                      children: [(0, j.jsx)(Ve, { size: 18 }), `Read a sample chapter`],
                    }),
                  ],
                }),
              }),
              (0, j.jsxs)(`div`, {
                children: [
                  (0, j.jsx)(`p`, {
                    className: `text-[15px] font-medium text-wine`,
                    children: Er(a.category),
                  }),
                  (0, j.jsx)(`h1`, { className: `mt-2 text-[clamp(34px,4.6vw,54px)]`, children: a.title }),
                  a.subtitle &&
                    (0, j.jsx)(`p`, {
                      className: `mt-2 font-serif text-[clamp(20px,2.2vw,25px)] italic text-ink-soft`,
                      children: a.subtitle,
                    }),
                  (0, j.jsxs)(`p`, {
                    className: `mt-4 text-ink-soft`,
                    children: [
                      `by `,
                      (0, j.jsx)(`a`, {
                        href: `#about`,
                        className: `font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-wine`,
                        children: n.author.name,
                      }),
                    ],
                  }),
                  a.reviews.length > 0 &&
                    (0, j.jsxs)(`a`, {
                      href: `#reviews`,
                      onClick: (e) => {
                        (e.preventDefault(),
                          document.getElementById(`reviews`)?.scrollIntoView({ behavior: `smooth` }));
                      },
                      className: `mt-3 inline-flex items-center gap-2 text-sm text-ink-soft hover:text-wine`,
                      children: [
                        (0, j.jsx)(sr, { value: p }),
                        p.toFixed(1),
                        ` · `,
                        a.reviews.length,
                        ` `,
                        a.reviews.length === 1 ? `review` : `reviews`,
                      ],
                    }),
                  (0, j.jsxs)(`div`, {
                    className: `mt-7 rounded-3xl border border-line bg-card p-6 sm:p-7`,
                    children: [
                      (0, j.jsxs)(`div`, {
                        className: `flex flex-wrap items-center justify-between gap-3`,
                        children: [
                          (0, j.jsxs)(`div`, {
                            children: [
                              (0, j.jsxs)(`p`, {
                                className: `mb-1 text-[13px] text-ink-faint`,
                                children: [`Selling price · MRP `, M(a.mrp)],
                              }),
                              (0, j.jsx)(or, { price: a.price, mrp: a.mrp, size: `lg` }),
                            ],
                          }),
                          (0, j.jsx)(ar, { stock: a.stock, low: r.lowStockAt }),
                        ],
                      }),
                      (0, j.jsxs)(`p`, {
                        className: `mt-1 text-[13px] text-ink-faint`,
                        children: [
                          `Inclusive of all taxes. `,
                          a.price >= r.freeShippingAbove
                            ? `Free delivery.`
                            : `Free delivery on orders over ${M(r.freeShippingAbove)}.`,
                        ],
                      }),
                      !h &&
                        (0, j.jsxs)(`div`, {
                          className: `mt-6 flex flex-wrap items-center gap-3`,
                          children: [
                            (0, j.jsx)(`span`, { className: `text-sm font-medium`, children: `Quantity` }),
                            (0, j.jsx)(cr, { value: Math.min(o, f), onChange: s, max: f }),
                            d > 0 &&
                              (0, j.jsxs)(`span`, {
                                className: `text-sm text-ink-faint`,
                                children: [d, ` already in your bag`],
                              }),
                          ],
                        }),
                      (0, j.jsxs)(`div`, {
                        className: `mt-6 grid gap-3 sm:grid-cols-2`,
                        children: [
                          (0, j.jsxs)(R, {
                            size: `lg`,
                            disabled: h || _,
                            onClick: () => {
                              (u(a, Math.min(o, f)), s(1));
                            },
                            children: [
                              (0, j.jsx)(vn, { size: 18 }),
                              h ? `Out of stock` : _ ? `All copies in bag` : `Add to Cart`,
                            ],
                          }),
                          (0, j.jsxs)(R, {
                            size: `lg`,
                            variant: `wine`,
                            disabled: h,
                            onClick: () => {
                              (_ || u(a, Math.min(o, f), !0), x(`checkout`));
                            },
                            children: [(0, j.jsx)(Jn, { size: 18 }), `Buy Now`],
                          }),
                        ],
                      }),
                      h &&
                        (0, j.jsx)(`p`, {
                          className: `mt-4 rounded-xl bg-sand px-4 py-3 text-sm text-ink-soft`,
                          children: `This title is being reprinted. Save it to your wishlist and check back soon.`,
                        }),
                      (0, j.jsxs)(`ul`, {
                        className: `mt-6 grid gap-2 border-t border-line pt-5 text-sm text-ink-soft sm:grid-cols-3`,
                        children: [
                          (0, j.jsxs)(`li`, {
                            className: `flex items-center gap-2`,
                            children: [
                              (0, j.jsx)(In, { size: 16, className: `text-pine` }),
                              `Ships in 1–2 days`,
                            ],
                          }),
                          (0, j.jsxs)(`li`, {
                            className: `flex items-center gap-2`,
                            children: [
                              (0, j.jsx)(fn, { size: 16, className: `text-pine` }),
                              `7-day replacement`,
                            ],
                          }),
                          (0, j.jsxs)(`li`, {
                            className: `flex items-center gap-2`,
                            children: [
                              (0, j.jsx)(gn, { size: 16, className: `text-pine` }),
                              `Secure checkout`,
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, j.jsxs)(`section`, {
                    className: `mt-10`,
                    children: [
                      (0, j.jsx)(`h2`, { className: `text-2xl`, children: `Synopsis` }),
                      (0, j.jsx)(`p`, {
                        className: `mt-3 font-serif text-[22px] leading-snug text-ink`,
                        children: a.synopsis,
                      }),
                    ],
                  }),
                  (0, j.jsxs)(`section`, {
                    className: `mt-10`,
                    children: [
                      (0, j.jsx)(`h2`, { className: `text-2xl`, children: `About this book` }),
                      (0, j.jsx)(`div`, {
                        className: `mt-3 space-y-4 text-[17px] leading-relaxed text-ink-soft`,
                        children: a.description.map((e, t) => (0, j.jsx)(`p`, { children: e }, t)),
                      }),
                    ],
                  }),
                  (0, j.jsxs)(`div`, {
                    className: `mt-10 grid gap-6 md:grid-cols-2`,
                    children: [
                      (0, j.jsxs)(`section`, {
                        className: `rounded-3xl bg-sand/70 p-6`,
                        children: [
                          (0, j.jsx)(`h2`, { className: `text-xl`, children: `Key learning outcomes` }),
                          (0, j.jsx)(`ul`, {
                            className: `mt-4 space-y-2.5`,
                            children: a.outcomes.map((e) =>
                              (0, j.jsxs)(
                                `li`,
                                {
                                  className: `flex gap-2.5 text-ink-soft`,
                                  children: [
                                    (0, j.jsx)(qe, { size: 18, className: `mt-0.5 shrink-0 text-pine` }),
                                    e,
                                  ],
                                },
                                e,
                              ),
                            ),
                          }),
                        ],
                      }),
                      (0, j.jsxs)(`section`, {
                        className: `rounded-3xl bg-sand/70 p-6`,
                        children: [
                          (0, j.jsx)(`h2`, { className: `text-xl`, children: `Who it's for` }),
                          (0, j.jsx)(`p`, { className: `mt-4 text-ink-soft`, children: a.audience }),
                        ],
                      }),
                    ],
                  }),
                  (0, j.jsxs)(`section`, {
                    className: `mt-10`,
                    children: [
                      (0, j.jsx)(`h2`, { className: `text-2xl`, children: `Book details` }),
                      (0, j.jsx)(`dl`, {
                        className: `mt-4 grid border-t border-line sm:grid-cols-2 sm:gap-x-10`,
                        children: v.map(([e, t]) =>
                          (0, j.jsxs)(
                            `div`,
                            {
                              className: `flex justify-between gap-4 border-b border-line py-3`,
                              children: [
                                (0, j.jsx)(`dt`, { className: `text-ink-faint`, children: e }),
                                (0, j.jsx)(`dd`, { className: `text-right font-medium`, children: t }),
                              ],
                            },
                            e,
                          ),
                        ),
                      }),
                      (0, j.jsx)(`p`, {
                        className: `mt-3 text-[13px] text-ink-faint`,
                        children: `ISBN and publication details are placeholders for the prototype.`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, j.jsx)(Ur, { book: a, avg: p }),
      m.length > 0 &&
        (0, j.jsxs)(`section`, {
          className: `wrap mt-20`,
          children: [
            (0, j.jsx)(`h2`, {
              className: `mb-8 text-[clamp(28px,3.4vw,38px)]`,
              children: `You may also like`,
            }),
            (0, j.jsx)(`div`, {
              className: `grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4`,
              children: m.map((e) => (0, j.jsx)(kr, { book: e, compact: !0 }, e.id)),
            }),
          ],
        }),
      c &&
        (0, j.jsx)(Wr, {
          book: a,
          author: n.author.name,
          onClose: () => l(!1),
          onAdd: () => {
            (u(a), l(!1));
          },
        }),
    ],
  });
}
function Ur({ book: e, avg: t }) {
  let { addReview: n, me: r, toast: i } = P(),
    [a, o] = (0, g.useState)(null),
    s = [5, 4, 3, 2, 1].map((t) => [t, e.reviews.filter((e) => e.rating === t).length]);
  return (0, j.jsx)(`section`, {
    id: `reviews`,
    className: `wrap mt-20`,
    children: (0, j.jsxs)(`div`, {
      className: `grid gap-10 rounded-[32px] border border-line bg-card p-6 sm:p-10 lg:grid-cols-[300px_1fr]`,
      children: [
        (0, j.jsxs)(`div`, {
          children: [
            (0, j.jsx)(`h2`, { className: `text-[clamp(26px,3vw,34px)]`, children: `Reader reviews` }),
            (0, j.jsx)(pr, { className: `mt-2`, children: `Sample reviews for the prototype` }),
            e.reviews.length > 0
              ? (0, j.jsxs)(j.Fragment, {
                  children: [
                    (0, j.jsxs)(`p`, {
                      className: `mt-6 flex items-baseline gap-2`,
                      children: [
                        (0, j.jsx)(`span`, { className: `font-display text-5xl`, children: t.toFixed(1) }),
                        (0, j.jsx)(`span`, { className: `text-ink-faint`, children: `out of 5` }),
                      ],
                    }),
                    (0, j.jsx)(sr, { value: t, size: 18 }),
                    (0, j.jsx)(`div`, {
                      className: `mt-5 space-y-1.5`,
                      children: s.map(([t, n]) =>
                        (0, j.jsxs)(
                          `div`,
                          {
                            className: `flex items-center gap-3 text-sm`,
                            children: [
                              (0, j.jsx)(`span`, { className: `w-3 num`, children: t }),
                              (0, j.jsx)(wn, { size: 13, className: `fill-[#C08A2E] text-[#C08A2E]` }),
                              (0, j.jsx)(`div`, {
                                className: `h-2 flex-1 overflow-hidden rounded-full bg-sand`,
                                children: (0, j.jsx)(`div`, {
                                  className: `h-full rounded-full bg-[#C08A2E]`,
                                  style: { width: `${(n / e.reviews.length) * 100}%` },
                                }),
                              }),
                              (0, j.jsx)(`span`, {
                                className: `w-4 text-right text-ink-faint num`,
                                children: n,
                              }),
                            ],
                          },
                          t,
                        ),
                      ),
                    }),
                  ],
                })
              : (0, j.jsx)(`p`, { className: `mt-4 text-ink-soft`, children: `No reviews yet.` }),
            !a &&
              (0, j.jsx)(R, {
                variant: `outline`,
                className: `mt-6`,
                onClick: () => o({ name: r?.name || ``, rating: 0, text: ``, errs: {} }),
                children: `Write a review`,
              }),
          ],
        }),
        (0, j.jsxs)(`div`, {
          children: [
            a &&
              (0, j.jsxs)(`form`, {
                onSubmit: (t) => {
                  t.preventDefault();
                  let r = {};
                  if (
                    (a.name.trim() || (r.name = `Please add your name.`),
                    a.rating || (r.rating = `Choose a rating.`),
                    a.text.trim().length < 10 && (r.text = `Please write at least a sentence.`),
                    Object.keys(r).length)
                  )
                    return o({ ...a, errs: r });
                  (n(e.id, {
                    name: a.name.trim(),
                    rating: a.rating,
                    text: a.text.trim(),
                    date: new Date().toISOString().slice(0, 10),
                    mine: !0,
                  }),
                    o(null),
                    i(`Thank you — your review has been added.`));
                },
                className: `mb-8 rounded-3xl bg-sand/60 p-5 sm:p-6`,
                noValidate: !0,
                children: [
                  (0, j.jsxs)(`div`, {
                    className: `mb-4 flex items-center justify-between`,
                    children: [
                      (0, j.jsx)(`h3`, { className: `text-xl`, children: `Your review` }),
                      (0, j.jsx)(`button`, {
                        type: `button`,
                        "aria-label": `Cancel review`,
                        onClick: () => o(null),
                        className: `grid h-9 w-9 place-items-center rounded-full hover:bg-sand`,
                        children: (0, j.jsx)(Kn, { size: 18 }),
                      }),
                    ],
                  }),
                  (0, j.jsxs)(`div`, {
                    className: `grid gap-4 sm:grid-cols-2`,
                    children: [
                      (0, j.jsx)(z, {
                        label: `Your name`,
                        error: a.errs.name,
                        children: (0, j.jsx)(B, {
                          value: a.name,
                          onChange: (e) => o({ ...a, name: e.target.value }),
                        }),
                      }),
                      (0, j.jsx)(z, {
                        label: `Rating`,
                        error: a.errs.rating,
                        children: (0, j.jsx)(`div`, {
                          className: `flex h-11 items-center gap-1`,
                          children: [1, 2, 3, 4, 5].map((e) =>
                            (0, j.jsx)(
                              `button`,
                              {
                                type: `button`,
                                "aria-label": `${e} star${e > 1 ? `s` : ``}`,
                                onClick: () => o({ ...a, rating: e }),
                                className: `grid h-10 w-10 place-items-center rounded-full hover:bg-white`,
                                children: (0, j.jsx)(wn, {
                                  size: 22,
                                  className:
                                    e <= a.rating ? `fill-[#C08A2E] text-[#C08A2E]` : `text-ink-faint`,
                                }),
                              },
                              e,
                            ),
                          ),
                        }),
                      }),
                    ],
                  }),
                  (0, j.jsx)(z, {
                    label: `Review`,
                    error: a.errs.text,
                    className: `mt-4`,
                    children: (0, j.jsx)($n, {
                      value: a.text,
                      onChange: (e) => o({ ...a, text: e.target.value }),
                      placeholder: `What did you find useful or memorable?`,
                    }),
                  }),
                  (0, j.jsx)(R, { type: `submit`, className: `mt-4`, children: `Post review` }),
                ],
              }),
            (0, j.jsx)(`ul`, {
              className: `divide-y divide-line`,
              children: e.reviews.map((e, t) =>
                (0, j.jsxs)(
                  `li`,
                  {
                    className: `py-5 first:pt-0`,
                    children: [
                      (0, j.jsxs)(`div`, {
                        className: `flex flex-wrap items-center justify-between gap-2`,
                        children: [
                          (0, j.jsxs)(`p`, {
                            className: `font-medium`,
                            children: [
                              e.name,
                              e.mine &&
                                (0, j.jsx)(`span`, {
                                  className: `ml-2 text-xs font-normal text-ink-faint`,
                                  children: `(added in this browser)`,
                                }),
                            ],
                          }),
                          (0, j.jsx)(`span`, { className: `text-sm text-ink-faint`, children: N(e.date) }),
                        ],
                      }),
                      (0, j.jsx)(sr, { value: e.rating, size: 14 }),
                      (0, j.jsx)(`p`, { className: `mt-2 text-ink-soft`, children: e.text }),
                    ],
                  },
                  t,
                ),
              ),
            }),
          ],
        }),
      ],
    }),
  });
}
function Wr({ book: e, author: t, onClose: n, onAdd: r }) {
  let [i, a] = (0, g.useState)(0),
    [o, s] = (0, g.useState)(19),
    [c, l] = (0, g.useState)(`paper`),
    [u, d] = (0, g.useState)(() => window.innerWidth >= 900);
  (0, g.useEffect)(() => {
    let e = () => d(window.innerWidth >= 900);
    window.addEventListener(`resize`, e);
    let t = (e) => {
      (e.key === `Escape` && n(), e.key === `ArrowRight` && h(), e.key === `ArrowLeft` && _());
    };
    return (
      document.addEventListener(`keydown`, t),
      (document.body.style.overflow = `hidden`),
      () => {
        (window.removeEventListener(`resize`, e),
          document.removeEventListener(`keydown`, t),
          (document.body.style.overflow = ``));
      }
    );
  });
  let f = (0, g.useMemo)(
      () => [...e.sample.pages.map((e, t) => ({ paras: e, first: t === 0 })), { end: !0 }],
      [e],
    ),
    p = u ? 2 : 1,
    m = Math.max(0, f.length - p),
    h = () => a((e) => Math.min(m, e + p)),
    _ = () => a((e) => Math.max(0, e - p)),
    v = f.slice(i, i + p),
    y = {
      paper: `bg-[#FBF8F1] text-[#252525]`,
      sepia: `bg-[#F1E5CF] text-[#3A2E22]`,
      night: `bg-[#22201D] text-[#E9E2D4]`,
    };
  return (0, j.jsxs)(`div`, {
    className: `fixed inset-0 z-[85] flex flex-col bg-[#2A2724]/92 backdrop-blur-sm`,
    role: `dialog`,
    "aria-modal": `true`,
    "aria-label": `Sample of ${e.title}`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-paper sm:px-6`,
        children: [
          (0, j.jsxs)(`div`, {
            className: `min-w-0`,
            children: [
              (0, j.jsx)(`p`, { className: `truncate font-display text-lg`, children: e.title }),
              (0, j.jsxs)(`p`, {
                className: `text-sm text-paper/60`,
                children: [`Free sample · `, e.sample.chapter],
              }),
            ],
          }),
          (0, j.jsxs)(`div`, {
            className: `flex items-center gap-1.5`,
            children: [
              (0, j.jsxs)(`div`, {
                className: `flex rounded-full bg-white/10 p-1`,
                children: [
                  (0, j.jsx)(`button`, {
                    "aria-label": `Smaller text`,
                    onClick: () => s((e) => Math.max(15, e - 1)),
                    className: `grid h-9 w-9 place-items-center rounded-full hover:bg-white/15`,
                    children: (0, j.jsx)(Zt, { size: 15 }),
                  }),
                  (0, j.jsx)(`span`, { className: `grid w-8 place-items-center text-sm`, children: `Aa` }),
                  (0, j.jsx)(`button`, {
                    "aria-label": `Larger text`,
                    onClick: () => s((e) => Math.min(25, e + 1)),
                    className: `grid h-9 w-9 place-items-center rounded-full hover:bg-white/15`,
                    children: (0, j.jsx)(on, { size: 15 }),
                  }),
                ],
              }),
              (0, j.jsx)(`div`, {
                className: `hidden rounded-full bg-white/10 p-1 sm:flex`,
                children: Object.keys(y).map((e) =>
                  (0, j.jsx)(
                    `button`,
                    {
                      onClick: () => l(e),
                      "aria-pressed": c === e,
                      className: `h-9 rounded-full px-3 text-sm capitalize ${c === e ? `bg-paper text-ink` : `hover:bg-white/15`}`,
                      children: e,
                    },
                    e,
                  ),
                ),
              }),
              (0, j.jsx)(`button`, {
                "aria-label": `Close sample`,
                onClick: n,
                className: `grid h-11 w-11 place-items-center rounded-full hover:bg-white/15`,
                children: (0, j.jsx)(Kn, { size: 22 }),
              }),
            ],
          }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `flex flex-1 items-center justify-center gap-2 overflow-hidden px-2 pb-4 sm:gap-4 sm:px-6`,
        children: [
          (0, j.jsx)(`button`, {
            "aria-label": `Previous page`,
            onClick: _,
            disabled: i === 0,
            className: `hidden h-12 w-12 shrink-0 place-items-center rounded-full text-paper hover:bg-white/10 disabled:opacity-25 sm:grid`,
            children: (0, j.jsx)(Ye, { size: 26 }),
          }),
          (0, j.jsx)(`div`, {
            className: `grid h-full max-h-[760px] w-full max-w-[1080px] overflow-hidden rounded-md shadow-[0_30px_80px_rgba(0,0,0,.5)] ${u ? `grid-cols-2` : `grid-cols-1`}`,
            children: v.map((a, s) =>
              (0, j.jsx)(
                `div`,
                {
                  className: `fade-up relative overflow-y-auto px-[clamp(24px,5vw,64px)] py-[clamp(28px,5vh,60px)] ${y[c]} ${u && s === 0 ? `border-r border-black/10 shadow-[inset_-18px_0_30px_-24px_rgba(0,0,0,.35)]` : ``}`,
                  children: a.end
                    ? (0, j.jsxs)(`div`, {
                        className: `flex h-full flex-col items-center justify-center text-center`,
                        children: [
                          (0, j.jsx)(`p`, {
                            className: `font-serif text-lg italic opacity-70`,
                            children: `End of sample`,
                          }),
                          (0, j.jsxs)(`h3`, {
                            className: `mt-3 text-[30px]`,
                            children: [`Enjoying `, e.title, `?`],
                          }),
                          (0, j.jsxs)(`p`, {
                            className: `mt-3 max-w-sm opacity-75`,
                            children: [
                              `Continue reading in print — `,
                              e.pages,
                              ` pages, delivered to your door.`,
                            ],
                          }),
                          (0, j.jsxs)(`div`, {
                            className: `mt-7 flex flex-wrap justify-center gap-3`,
                            children: [
                              (0, j.jsxs)(R, {
                                disabled: e.stock <= 0,
                                onClick: r,
                                children: [
                                  (0, j.jsx)(vn, { size: 17 }),
                                  e.stock <= 0 ? `Out of stock` : `Add to bag · ${M(e.price)}`,
                                ],
                              }),
                              (0, j.jsx)(R, {
                                variant: `outline`,
                                className: c === `night` ? `!border-white/30 !text-paper` : ``,
                                onClick: n,
                                children: `Back to book`,
                              }),
                            ],
                          }),
                        ],
                      })
                    : (0, j.jsxs)(`article`, {
                        style: { fontSize: o, lineHeight: 1.7 },
                        className: `font-serif`,
                        children: [
                          a.first &&
                            (0, j.jsxs)(`header`, {
                              className: `mb-8 text-center`,
                              children: [
                                (0, j.jsx)(`p`, {
                                  className: `text-[13px] font-sans uppercase tracking-[.2em] opacity-60`,
                                  children: t,
                                }),
                                (0, j.jsx)(`h3`, {
                                  className: `mt-3 text-[1.5em]`,
                                  children: e.sample.chapter,
                                }),
                                (0, j.jsx)(`div`, {
                                  className: `mx-auto mt-4 h-px w-12 bg-current opacity-40`,
                                }),
                              ],
                            }),
                          (0, j.jsx)(`div`, {
                            className: a.first ? `prose-book` : ``,
                            children: a.paras.map((e, t) =>
                              (0, j.jsx)(
                                `p`,
                                { className: `mb-[1em] text-justify [hyphens:auto]`, children: e },
                                t,
                              ),
                            ),
                          }),
                          (0, j.jsx)(`p`, {
                            className: `mt-6 text-center font-sans text-xs opacity-45`,
                            children: i + s + 1,
                          }),
                        ],
                      }),
                },
                i + s,
              ),
            ),
          }),
          (0, j.jsx)(`button`, {
            "aria-label": `Next page`,
            onClick: h,
            disabled: i >= m,
            className: `hidden h-12 w-12 shrink-0 place-items-center rounded-full text-paper hover:bg-white/10 disabled:opacity-25 sm:grid`,
            children: (0, j.jsx)(Ze, { size: 26 }),
          }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `flex items-center justify-center gap-4 pb-5 text-paper sm:hidden`,
        children: [
          (0, j.jsx)(`button`, {
            "aria-label": `Previous page`,
            onClick: _,
            disabled: i === 0,
            className: `grid h-11 w-11 place-items-center rounded-full bg-white/10 disabled:opacity-30`,
            children: (0, j.jsx)(Ye, { size: 22 }),
          }),
          (0, j.jsxs)(`span`, { className: `text-sm num`, children: [i + 1, ` / `, f.length] }),
          (0, j.jsx)(`button`, {
            "aria-label": `Next page`,
            onClick: h,
            disabled: i >= m,
            className: `grid h-11 w-11 place-items-center rounded-full bg-white/10 disabled:opacity-30`,
            children: (0, j.jsx)(Ze, { size: 22 }),
          }),
        ],
      }),
    ],
  });
}
function Gr({ lines: e, payment: t, children: n, compact: r }) {
  let { settings: i, coupon: a } = P(),
    o = de(e, i, a, t),
    s = (e, t, n = ``) =>
      (0, j.jsxs)(`div`, {
        className: `flex justify-between gap-4 ${n}`,
        children: [(0, j.jsx)(`dt`, { children: e }), (0, j.jsx)(`dd`, { className: `price`, children: t })],
      });
  return (0, j.jsxs)(`dl`, {
    className: `space-y-2.5 text-[15px]`,
    children: [
      s(`Subtotal (${o.count} ${o.count === 1 ? `item` : `items`})`, M(o.subtotal)),
      o.discount > 0 && s(`Discount (${o.coupon.code})`, `− ` + M(o.discount), `text-pine`),
      s(`Shipping`, o.shipping === 0 ? `Free` : M(o.shipping), o.shipping === 0 ? `[&>dd]:text-pine` : ``),
      o.codFee > 0 && s(`Cash on Delivery fee`, M(o.codFee)),
      (0, j.jsxs)(`div`, {
        className: `flex items-baseline justify-between gap-4 border-t border-line pt-3.5`,
        children: [
          (0, j.jsx)(`dt`, { className: `font-medium`, children: `Total payable` }),
          (0, j.jsx)(`dd`, { className: `price font-display text-[26px]`, children: M(o.total) }),
        ],
      }),
      !r &&
        o.count > 0 &&
        (o.toFree > 0
          ? (0, j.jsxs)(`p`, {
              className: `flex items-start gap-2 rounded-xl bg-sand px-3.5 py-2.5 text-sm text-ink-soft`,
              children: [
                (0, j.jsx)(In, { size: 16, className: `mt-0.5 shrink-0 text-pine` }),
                `Add `,
                M(o.toFree),
                ` more for free delivery.`,
              ],
            })
          : (0, j.jsxs)(`p`, {
              className: `flex items-start gap-2 rounded-xl bg-[#E3EDE6] px-3.5 py-2.5 text-sm text-pine`,
              children: [
                (0, j.jsx)(In, { size: 16, className: `mt-0.5 shrink-0` }),
                `You've unlocked free delivery.`,
              ],
            })),
      n,
    ],
  });
}
function Kr() {
  let { coupon: e, setCoupon: t, settings: n, cartLines: r, toast: i } = P(),
    [a, o] = (0, g.useState)(``),
    [s, c] = (0, g.useState)(``),
    l = (e) => {
      if ((e.preventDefault(), !a.trim())) return;
      let s = de(r, n, a.trim(), null);
      s.couponError
        ? c(s.couponError)
        : (t(s.coupon.code), o(``), c(``), i(`${s.coupon.code} applied — you save ${M(s.discount)}.`));
    };
  if (e) {
    let i = de(r, n, e, null);
    return (0, j.jsxs)(`div`, {
      className: `flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm ${i.couponError ? `border-[#9B2C2C]/40 bg-[#F5DEDE]` : `border-pine/30 bg-[#E3EDE6]`}`,
      children: [
        (0, j.jsxs)(`span`, {
          className: `flex items-center gap-2`,
          children: [
            (0, j.jsx)(On, { size: 16, className: `text-pine` }),
            (0, j.jsxs)(`span`, {
              children: [
                (0, j.jsx)(`b`, { children: e }),
                ` `,
                i.couponError
                  ? (0, j.jsxs)(`span`, { className: `text-[#7f2323]`, children: [`— `, i.couponError] })
                  : `· ${i.coupon.note}`,
              ],
            }),
          ],
        }),
        (0, j.jsx)(`button`, {
          "aria-label": `Remove coupon`,
          onClick: () => t(``),
          className: `grid h-8 w-8 place-items-center rounded-full hover:bg-white/70`,
          children: (0, j.jsx)(Kn, { size: 15 }),
        }),
      ],
    });
  }
  return (0, j.jsxs)(`form`, {
    onSubmit: l,
    children: [
      (0, j.jsxs)(`div`, {
        className: `flex gap-2`,
        children: [
          (0, j.jsx)(B, {
            value: a,
            onChange: (e) => {
              (o(e.target.value.toUpperCase()), c(``));
            },
            placeholder: `Coupon code`,
            "aria-label": `Coupon code`,
            error: s,
            className: `uppercase`,
          }),
          (0, j.jsx)(R, {
            type: `submit`,
            variant: `outline`,
            className: `h-11 shrink-0`,
            children: `Apply`,
          }),
        ],
      }),
      s
        ? (0, j.jsx)(`p`, { className: `mt-1.5 text-[13px] text-[#9B2C2C]`, children: s })
        : (0, j.jsxs)(`p`, {
            className: `mt-1.5 text-[13px] text-ink-faint`,
            children: [`Sample codes: `, n.coupons.map((e) => e.code).join(`, `)],
          }),
    ],
  });
}
function qr() {
  let { cartLines: e, setQty: t, removeFromCart: n, toast: r, addToCart: i, books: a, settings: o } = P();
  if (!e.length) {
    let e = a.filter((e) => e.active && e.stock > 0).slice(0, 4);
    return (0, j.jsxs)(`div`, {
      className: `wrap pb-24 pt-8`,
      children: [
        (0, j.jsx)(mr, { items: [{ label: `Home`, href: `#home` }, { label: `Shopping bag` }] }),
        (0, j.jsx)(fr, {
          icon: vn,
          title: `Your bag is empty`,
          body: `Find something worth reading — every book has a free sample chapter.`,
          action: (0, j.jsxs)(R, {
            href: `#books`,
            children: [`Browse books `, (0, j.jsx)(Le, { size: 16 })],
          }),
        }),
        (0, j.jsx)(`h2`, { className: `mb-8 mt-16 text-3xl`, children: `Popular right now` }),
        (0, j.jsx)(`div`, {
          className: `grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4`,
          children: e.map((e) => (0, j.jsx)(kr, { book: e, compact: !0 }, e.id)),
        }),
      ],
    });
  }
  let s = (e) => {
    (n(e.bookId), r(`Removed “${e.book.title}”.`, { kind: `info` }));
  };
  return (0, j.jsxs)(`div`, {
    className: `wrap pb-24 pt-8`,
    children: [
      (0, j.jsx)(mr, { items: [{ label: `Home`, href: `#home` }, { label: `Shopping bag` }] }),
      (0, j.jsx)(`h1`, { className: `mb-8 text-[clamp(34px,4.6vw,50px)]`, children: `Your bag` }),
      (0, j.jsxs)(`div`, {
        className: `grid items-start gap-10 lg:grid-cols-[1fr_380px]`,
        children: [
          (0, j.jsx)(`ul`, {
            className: `divide-y divide-line border-y border-line`,
            children: e.map((e) => {
              let n = e.qty > e.book.stock;
              return (0, j.jsxs)(
                `li`,
                {
                  className: `grid grid-cols-[84px_1fr] gap-5 py-6 sm:grid-cols-[100px_1fr_auto]`,
                  children: [
                    (0, j.jsx)(`a`, {
                      href: `#book-` + e.book.slug,
                      className: `book-shadow`,
                      children: (0, j.jsx)(yr, { book: e.book }),
                    }),
                    (0, j.jsxs)(`div`, {
                      children: [
                        (0, j.jsx)(`p`, {
                          className: `text-[13px] text-wine`,
                          children: Er(e.book.category),
                        }),
                        (0, j.jsx)(`h2`, {
                          className: `text-[21px] leading-snug`,
                          children: (0, j.jsx)(`a`, {
                            href: `#book-` + e.book.slug,
                            className: `hover:text-wine`,
                            children: e.book.title,
                          }),
                        }),
                        (0, j.jsxs)(`p`, {
                          className: `mt-1 text-sm text-ink-faint`,
                          children: [
                            e.book.format || `Paperback`,
                            ` · `,
                            (0, j.jsx)(`span`, { className: `price`, children: M(e.price) }),
                            ` each`,
                          ],
                        }),
                        e.book.stock <= o.lowStockAt &&
                          e.book.stock > 0 &&
                          (0, j.jsxs)(`p`, {
                            className: `mt-1 text-sm text-[#7A5414]`,
                            children: [`Only `, e.book.stock, ` left in stock`],
                          }),
                        (n || !e.book.active || e.book.stock <= 0) &&
                          (0, j.jsx)(`p`, {
                            className: `mt-1 text-sm text-[#9B2C2C]`,
                            children:
                              e.book.stock <= 0 || !e.book.active
                                ? `No longer available — please remove it.`
                                : `Only ${e.book.stock} available.`,
                          }),
                        (0, j.jsxs)(`div`, {
                          className: `mt-4 flex flex-wrap items-center gap-3`,
                          children: [
                            (0, j.jsx)(cr, {
                              small: !0,
                              value: e.qty,
                              max: Math.max(1, e.book.stock),
                              onChange: (n) => t(e.bookId, n),
                            }),
                            (0, j.jsxs)(`button`, {
                              onClick: () => s(e),
                              className: `inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm text-ink-soft hover:bg-sand hover:text-[#9B2C2C]`,
                              children: [(0, j.jsx)(An, { size: 15 }), `Remove`],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, j.jsx)(`p`, {
                      className: `price col-start-2 text-lg font-semibold sm:col-start-3 sm:text-right`,
                      children: M(e.price * e.qty),
                    }),
                  ],
                },
                e.bookId,
              );
            }),
          }),
          (0, j.jsxs)(`aside`, {
            className: `rounded-3xl border border-line bg-card p-6 lg:sticky lg:top-28`,
            children: [
              (0, j.jsx)(`h2`, { className: `mb-5 text-2xl`, children: `Order summary` }),
              (0, j.jsx)(`div`, { className: `mb-5`, children: (0, j.jsx)(Kr, {}) }),
              (0, j.jsx)(Gr, { lines: e }),
              (0, j.jsxs)(R, {
                size: `lg`,
                className: `mt-6 w-full`,
                href: `#checkout`,
                disabled: e.some((e) => e.qty > e.book.stock || e.book.stock <= 0),
                children: [(0, j.jsx)(Bt, { size: 16 }), `Proceed to checkout`],
              }),
              (0, j.jsxs)(R, {
                variant: `link`,
                className: `mt-4 w-full`,
                href: `#books`,
                children: [(0, j.jsx)(Fe, { size: 16 }), `Continue shopping`],
              }),
              (0, j.jsxs)(`p`, {
                className: `mt-4 text-center text-[13px] text-ink-faint`,
                children: [
                  `Shipping: `,
                  M(o.baseShipping),
                  ` + `,
                  M(o.perExtraBook),
                  `/extra book · free over `,
                  M(o.freeShippingAbove),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var Jr = [`Your details`, `Delivery`, `Review`, `Payment`],
  Yr = [
    { id: `cod`, label: `Cash on Delivery`, icon: Wn, hint: `Pay when your books arrive` },
  ],
  Xr = [
    `State Bank of India`,
    `HDFC Bank`,
    `ICICI Bank`,
    `Axis Bank`,
    `Kotak Mahindra Bank`,
    `Bank of Baroda`,
    `Other bank`,
  ],
  Zr = { house: ``, street: ``, city: ``, state: ``, pin: ``, country: `India`, instructions: `` },
  Qr = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim()),
  $r = (e) => /^(\+91[\s-]?)?[6-9]\d{9}$/.test(e.replace(/\s/g, ``));
function ei(e) {
  let t = {};
  return (
    e.house.trim() || (t.house = `Enter your house or flat number.`),
    e.street.trim() || (t.street = `Enter the street or area.`),
    e.city.trim() || (t.city = `Enter your city.`),
    e.state || (t.state = `Choose your state.`),
    /^[1-9]\d{5}$/.test(e.pin.trim()) || (t.pin = `PIN code should be 6 digits.`),
    e.country.trim() || (t.country = `Enter your country.`),
    t
  );
}
function ti({ a: e, set: t, errs: n = {}, withInstructions: r }) {
  let i = (r) => ({
    value: e[r] || ``,
    onChange: (n) =>
      t({ ...e, [r]: r === `pin` ? n.target.value.replace(/\D/g, ``).slice(0, 6) : n.target.value }),
    error: n[r],
  });
  return (0, j.jsxs)(`div`, {
    className: `grid gap-5 sm:grid-cols-2`,
    children: [
      (0, j.jsx)(z, {
        label: `House / flat number`,
        required: !0,
        error: n.house,
        children: (0, j.jsx)(B, {
          ...i(`house`),
          autoComplete: `address-line1`,
          placeholder: `Flat 302, Lotus Residency`,
        }),
      }),
      (0, j.jsx)(z, {
        label: `Street / area`,
        required: !0,
        error: n.street,
        children: (0, j.jsx)(B, { ...i(`street`), autoComplete: `address-line2`, placeholder: `Baner Road` }),
      }),
      (0, j.jsx)(z, {
        label: `City`,
        required: !0,
        error: n.city,
        children: (0, j.jsx)(B, { ...i(`city`), autoComplete: `address-level2` }),
      }),
      (0, j.jsx)(z, {
        label: `State`,
        required: !0,
        error: n.state,
        children: (0, j.jsxs)(er, {
          ...i(`state`),
          autoComplete: `address-level1`,
          children: [
            (0, j.jsx)(`option`, { value: ``, children: `Select state` }),
            D.map((e) => (0, j.jsx)(`option`, { children: e }, e)),
          ],
        }),
      }),
      (0, j.jsx)(z, {
        label: `PIN code`,
        required: !0,
        error: n.pin,
        children: (0, j.jsx)(B, {
          ...i(`pin`),
          inputMode: `numeric`,
          autoComplete: `postal-code`,
          placeholder: `6 digits`,
        }),
      }),
      (0, j.jsx)(z, {
        label: `Country`,
        required: !0,
        error: n.country,
        children: (0, j.jsx)(B, { ...i(`country`), autoComplete: `country-name` }),
      }),
      r &&
        (0, j.jsx)(z, {
          label: `Delivery instructions`,
          hint: `Optional — landmark, preferred time, gate code`,
          className: `sm:col-span-2`,
          children: (0, j.jsx)($n, { rows: 3, className: `!min-h-[80px]`, ...i(`instructions`) }),
        }),
    ],
  });
}
var ni = (e) => [e.house, e.street, e.city, e.state, e.pin, e.country].filter(Boolean).join(`, `);
function ri() {
  let { cartLines: e, me: t, settings: n, coupon: r, login: i, placeOrder: a, toast: o } = P(),
    [s, c] = (0, g.useState)(0),
    [l, u] = (0, g.useState)({ name: t?.name || ``, email: t?.email || ``, mobile: t?.mobile || `` }),
    [d, f] = (0, g.useState)(t ? `member` : `guest`),
    [p, m] = (0, g.useState)({ email: ``, password: ``, err: `` }),
    [h, _] = (0, g.useState)(t?.addresses?.[0]?.id || `new`),
    [v, y] = (0, g.useState)(Zr),
    [b, ee] = (0, g.useState)(``),
    [S, C] = (0, g.useState)(!0),
    [w, T] = (0, g.useState)(`cod`),
    [te, ne] = (0, g.useState)(Xr[0]),
    [E, re] = (0, g.useState)({}),
    [D, O] = (0, g.useState)(!1),
    [k, A] = (0, g.useState)(``);
  ((0, g.useEffect)(() => {
    t &&
      (u({ name: t.name, email: t.email, mobile: t.mobile }),
      f(`member`),
      t.addresses[0] && _(t.addresses[0].id));
  }, [t?.id]),
    (0, g.useEffect)(() => {
      (window.scrollTo({ top: 0, behavior: `smooth` }), A(``));
    }, [s]));
  let ie = de(e, n, r, w),
    ae = (0, g.useMemo)(() => (h !== `new` && t ? t.addresses.find((e) => e.id === h) : null), [h, t]),
    oe = ae ? { ...ae, instructions: b } : v;
  if (!e.length && !D)
    return (0, j.jsx)(`div`, {
      className: `wrap py-20`,
      children: (0, j.jsx)(fr, {
        icon: vn,
        title: `Nothing to check out yet`,
        body: `Your bag is empty. Add a book or two and come back.`,
        action: (0, j.jsx)(R, { href: `#books`, children: `Browse books` }),
      }),
    });
  let se = () => {
      let e = {};
      (s === 0 &&
        (l.name.trim().length < 2 && (e.name = `Enter your full name.`),
        Qr(l.email) || (e.email = `Enter a valid email address.`),
        $r(l.mobile) || (e.mobile = `Enter a valid 10-digit Indian mobile number.`)),
        s === 1 && !ae && (e = ei(v)),
        re(e),
        Object.keys(e).length
          ? o(`Please check the highlighted fields.`, { kind: `error` })
          : c((e) => e + 1));
    },
    ce = (e) => {
      e.preventDefault();
      let t = i(p.email, p.password);
      t ? m({ ...p, err: t }) : o(`Signed in — your details are filled in.`);
    },
    le = (t) => {
      A(``);
      let n = e.find((e) => e.qty > e.book.stock || !e.book.active);
      n
        ? A(`Only ${n.book.stock} of “${n.book.title}” left. Please update your bag.`)
        : (O(!0),
          setTimeout(() => {
            if (t) {
              (O(!1),
                A(
                  `The simulated payment was declined. No money was taken and your bag is unchanged — try again or pick another method.`,
                ));
              return;
            }
            let e = Yr.find((e) => e.id === w),
              n = a({
                customer: { name: l.name.trim(), email: l.email.trim(), mobile: l.mobile.replace(/\s/g, ``) },
                address: {
                  house: oe.house,
                  street: oe.street,
                  city: oe.city,
                  state: oe.state,
                  pin: oe.pin,
                  country: oe.country,
                },
                notes: (ae ? b : v.instructions || ``).trim(),
                payment: { method: w, label: w === `netbanking` ? `Net banking · ${te}` : e.label },
                saveAddress: !ae && S,
              });
            n.error ? (O(!1), A(n.error)) : x(`order-` + n.id);
          }, 1300));
    };
  return (0, j.jsxs)(`div`, {
    className: `wrap pb-24 pt-8`,
    children: [
      (0, j.jsx)(mr, { items: [{ label: `Bag`, href: `#cart` }, { label: `Checkout` }] }),
      (0, j.jsxs)(`div`, {
        className: `mb-8 flex flex-wrap items-end justify-between gap-4`,
        children: [
          (0, j.jsx)(`h1`, { className: `text-[clamp(32px,4.4vw,48px)]`, children: `Checkout` }),
          (0, j.jsxs)(`p`, {
            className: `flex items-center gap-2 text-sm text-ink-faint`,
            children: [(0, j.jsx)(Bt, { size: 15 }), `Cash on Delivery — pay when your books arrive`],
          }),
        ],
      }),
      (0, j.jsx)(`ol`, {
        className: `mb-10 grid grid-cols-4 gap-2`,
        "aria-label": `Checkout progress`,
        children: Jr.map((e, t) =>
          (0, j.jsx)(
            `li`,
            {
              children: (0, j.jsxs)(`button`, {
                type: `button`,
                disabled: t > s,
                onClick: () => t < s && c(t),
                className: `group w-full text-left disabled:cursor-default`,
                "aria-current": t === s ? `step` : void 0,
                children: [
                  (0, j.jsx)(`span`, {
                    className: `block h-1 rounded-full ${t <= s ? `bg-pine` : `bg-line`}`,
                  }),
                  (0, j.jsxs)(`span`, {
                    className: `mt-2.5 flex items-center gap-2 text-sm ${t === s ? `font-medium text-ink` : t < s ? `text-pine group-hover:underline` : `text-ink-faint`}`,
                    children: [
                      (0, j.jsx)(`span`, {
                        className: `grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs ${t < s ? `bg-pine text-white` : t === s ? `bg-ink text-paper` : `bg-sand text-ink-faint`}`,
                        children: t < s ? (0, j.jsx)(qe, { size: 13 }) : t + 1,
                      }),
                      (0, j.jsx)(`span`, { className: `hidden sm:inline`, children: e }),
                    ],
                  }),
                ],
              }),
            },
            e,
          ),
        ),
      }),
      (0, j.jsxs)(`div`, {
        className: `grid items-start gap-10 lg:grid-cols-[1fr_380px]`,
        children: [
          (0, j.jsxs)(`div`, {
            className: `rounded-[28px] border border-line bg-card p-5 sm:p-8`,
            children: [
              s === 0 &&
                (0, j.jsxs)(`div`, {
                  className: `fade-up`,
                  children: [
                    (0, j.jsx)(`h2`, { className: `text-[26px]`, children: `Your details` }),
                    !t &&
                      (0, j.jsx)(`div`, {
                        className: `mt-5 inline-flex rounded-full bg-sand p-1`,
                        children: [
                          [`guest`, `Checkout as guest`],
                          [`login`, `Sign in`],
                        ].map(([e, t]) =>
                          (0, j.jsx)(
                            `button`,
                            {
                              type: `button`,
                              onClick: () => f(e),
                              "aria-pressed": d === e,
                              className: `h-10 rounded-full px-4 text-sm font-medium ${d === e ? `bg-white shadow-sm` : `text-ink-soft`}`,
                              children: t,
                            },
                            e,
                          ),
                        ),
                      }),
                    t &&
                      (0, j.jsxs)(`p`, {
                        className: `mt-3 flex items-center gap-2 rounded-xl bg-[#E3EDE6] px-4 py-3 text-sm text-pine`,
                        children: [
                          (0, j.jsx)($e, { size: 17 }),
                          `Signed in as `,
                          t.email,
                          `. This order will appear in your account.`,
                        ],
                      }),
                    d === `login` && !t
                      ? (0, j.jsxs)(`form`, {
                          onSubmit: ce,
                          className: `mt-6 grid gap-5 sm:grid-cols-2`,
                          noValidate: !0,
                          children: [
                            (0, j.jsx)(z, {
                              label: `Email`,
                              children: (0, j.jsx)(B, {
                                type: `email`,
                                value: p.email,
                                onChange: (e) => m({ ...p, email: e.target.value, err: `` }),
                                autoComplete: `email`,
                              }),
                            }),
                            (0, j.jsx)(z, {
                              label: `Password`,
                              children: (0, j.jsx)(B, {
                                type: `password`,
                                value: p.password,
                                onChange: (e) => m({ ...p, password: e.target.value, err: `` }),
                                autoComplete: `current-password`,
                              }),
                            }),
                            p.err &&
                              (0, j.jsxs)(`p`, {
                                className: `flex items-center gap-1.5 text-sm text-[#9B2C2C] sm:col-span-2`,
                                children: [(0, j.jsx)(tt, { size: 15 }), p.err],
                              }),
                            (0, j.jsxs)(`div`, {
                              className: `flex flex-wrap items-center gap-4 sm:col-span-2`,
                              children: [
                                (0, j.jsx)(R, { type: `submit`, children: `Sign in` }),
                                (0, j.jsx)(`span`, {
                                  className: `text-[13px] text-ink-faint`,
                                  children: `Demo customer: reader@inkwell.test / reader123`,
                                }),
                              ],
                            }),
                          ],
                        })
                      : (0, j.jsxs)(`div`, {
                          className: `mt-6 grid gap-5 sm:grid-cols-2`,
                          children: [
                            (0, j.jsx)(z, {
                              label: `Full name`,
                              required: !0,
                              error: E.name,
                              className: `sm:col-span-2`,
                              children: (0, j.jsx)(B, {
                                value: l.name,
                                onChange: (e) => u({ ...l, name: e.target.value }),
                                autoComplete: `name`,
                              }),
                            }),
                            (0, j.jsx)(z, {
                              label: `Email`,
                              required: !0,
                              error: E.email,
                              hint: `Your confirmation and tracking updates go here.`,
                              children: (0, j.jsx)(B, {
                                type: `email`,
                                value: l.email,
                                onChange: (e) => u({ ...l, email: e.target.value }),
                                autoComplete: `email`,
                              }),
                            }),
                            (0, j.jsx)(z, {
                              label: `Mobile number`,
                              required: !0,
                              error: E.mobile,
                              hint: `For delivery updates from the courier.`,
                              children: (0, j.jsx)(B, {
                                type: `tel`,
                                inputMode: `tel`,
                                value: l.mobile,
                                onChange: (e) => u({ ...l, mobile: e.target.value }),
                                autoComplete: `tel`,
                                placeholder: `98765 43210`,
                              }),
                            }),
                          ],
                        }),
                  ],
                }),
              s === 1 &&
                (0, j.jsxs)(`div`, {
                  className: `fade-up`,
                  children: [
                    (0, j.jsx)(`h2`, { className: `text-[26px]`, children: `Delivery address` }),
                    t &&
                      t.addresses.length > 0 &&
                      (0, j.jsxs)(`div`, {
                        className: `mt-5 grid gap-3 sm:grid-cols-2`,
                        role: `radiogroup`,
                        "aria-label": `Saved addresses`,
                        children: [
                          t.addresses.map((e) =>
                            (0, j.jsxs)(
                              `label`,
                              {
                                className: `cursor-pointer rounded-2xl border p-4 transition ${h === e.id ? `border-pine bg-[#F1F6F2] ring-1 ring-pine` : `border-line hover:border-ink/30`}`,
                                children: [
                                  (0, j.jsxs)(`span`, {
                                    className: `flex items-center gap-2 font-medium`,
                                    children: [
                                      (0, j.jsx)(`input`, {
                                        type: `radio`,
                                        name: `addr`,
                                        checked: h === e.id,
                                        onChange: () => _(e.id),
                                        className: `accent-[#304C40]`,
                                      }),
                                      e.label || `Saved address`,
                                    ],
                                  }),
                                  (0, j.jsx)(`span`, {
                                    className: `mt-1 block pl-6 text-sm text-ink-soft`,
                                    children: ni(e),
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                          (0, j.jsxs)(`label`, {
                            className: `flex cursor-pointer items-center gap-2 rounded-2xl border p-4 font-medium ${h === `new` ? `border-pine bg-[#F1F6F2] ring-1 ring-pine` : `border-line hover:border-ink/30`}`,
                            children: [
                              (0, j.jsx)(`input`, {
                                type: `radio`,
                                name: `addr`,
                                checked: h === `new`,
                                onChange: () => _(`new`),
                                className: `accent-[#304C40]`,
                              }),
                              `Use a new address`,
                            ],
                          }),
                        ],
                      }),
                    h === `new` || !t
                      ? (0, j.jsxs)(`div`, {
                          className: `mt-6`,
                          children: [
                            (0, j.jsx)(ti, { a: v, set: y, errs: E, withInstructions: !0 }),
                            t &&
                              (0, j.jsxs)(`label`, {
                                className: `mt-5 flex items-center gap-2.5 text-[15px]`,
                                children: [
                                  (0, j.jsx)(`input`, {
                                    type: `checkbox`,
                                    checked: S,
                                    onChange: (e) => C(e.target.checked),
                                    className: `h-4 w-4 accent-[#304C40]`,
                                  }),
                                  `Save this address to my account`,
                                ],
                              }),
                          ],
                        })
                      : (0, j.jsx)(z, {
                          label: `Delivery instructions`,
                          hint: `Optional — landmark, preferred time, gate code`,
                          className: `mt-6`,
                          children: (0, j.jsx)($n, {
                            rows: 3,
                            className: `!min-h-[80px]`,
                            value: b,
                            onChange: (e) => ee(e.target.value),
                          }),
                        }),
                  ],
                }),
              s === 2 &&
                (0, j.jsxs)(`div`, {
                  className: `fade-up`,
                  children: [
                    (0, j.jsx)(`h2`, { className: `text-[26px]`, children: `Review your order` }),
                    (0, j.jsx)(`ul`, {
                      className: `mt-5 divide-y divide-line border-y border-line`,
                      children: e.map((e) =>
                        (0, j.jsxs)(
                          `li`,
                          {
                            className: `flex items-center gap-4 py-4`,
                            children: [
                              (0, j.jsx)(`div`, {
                                className: `w-12 shrink-0`,
                                children: (0, j.jsx)(yr, { book: e.book }),
                              }),
                              (0, j.jsxs)(`div`, {
                                className: `flex-1`,
                                children: [
                                  (0, j.jsx)(`p`, {
                                    className: `font-display text-lg leading-snug`,
                                    children: e.book.title,
                                  }),
                                  (0, j.jsxs)(`p`, {
                                    className: `text-sm text-ink-faint`,
                                    children: [
                                      `Qty `,
                                      e.qty,
                                      ` × `,
                                      (0, j.jsx)(`span`, { className: `price`, children: M(e.price) }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, j.jsx)(`p`, {
                                className: `price font-medium`,
                                children: M(e.qty * e.price),
                              }),
                            ],
                          },
                          e.bookId,
                        ),
                      ),
                    }),
                    (0, j.jsxs)(`a`, {
                      href: `#cart`,
                      className: `mt-3 inline-flex items-center gap-1.5 text-sm text-wine hover:underline`,
                      children: [(0, j.jsx)(tn, { size: 14 }), `Edit bag`],
                    }),
                    (0, j.jsxs)(`div`, {
                      className: `mt-6 grid gap-4 sm:grid-cols-2`,
                      children: [
                        (0, j.jsxs)(`div`, {
                          className: `rounded-2xl bg-sand/70 p-4`,
                          children: [
                            (0, j.jsxs)(`div`, {
                              className: `flex items-center justify-between`,
                              children: [
                                (0, j.jsx)(`p`, { className: `text-sm font-medium`, children: `Contact` }),
                                (0, j.jsx)(`button`, {
                                  className: `text-sm text-wine hover:underline`,
                                  onClick: () => c(0),
                                  children: `Change`,
                                }),
                              ],
                            }),
                            (0, j.jsxs)(`p`, {
                              className: `mt-1.5 text-[15px] text-ink-soft`,
                              children: [
                                l.name,
                                (0, j.jsx)(`br`, {}),
                                l.email,
                                (0, j.jsx)(`br`, {}),
                                l.mobile,
                              ],
                            }),
                          ],
                        }),
                        (0, j.jsxs)(`div`, {
                          className: `rounded-2xl bg-sand/70 p-4`,
                          children: [
                            (0, j.jsxs)(`div`, {
                              className: `flex items-center justify-between`,
                              children: [
                                (0, j.jsx)(`p`, { className: `text-sm font-medium`, children: `Deliver to` }),
                                (0, j.jsx)(`button`, {
                                  className: `text-sm text-wine hover:underline`,
                                  onClick: () => c(1),
                                  children: `Change`,
                                }),
                              ],
                            }),
                            (0, j.jsx)(`p`, {
                              className: `mt-1.5 text-[15px] text-ink-soft`,
                              children: ni(oe),
                            }),
                            (ae ? b : v.instructions) &&
                              (0, j.jsxs)(`p`, {
                                className: `mt-1 text-sm italic text-ink-faint`,
                                children: [`“`, ae ? b : v.instructions, `”`],
                              }),
                          ],
                        }),
                      ],
                    }),
                    (0, j.jsxs)(`p`, {
                      className: `mt-5 flex items-center gap-2 text-sm text-ink-soft`,
                      children: [
                        (0, j.jsx)(In, { size: 16, className: `text-pine` }),
                        `Estimated delivery: `,
                        N(Date.now() + 3456e5, { day: `numeric`, month: `short` }),
                        ` – `,
                        N(Date.now() + 6048e5, { day: `numeric`, month: `short` }),
                      ],
                    }),
                  ],
                }),
              s === 3 &&
                (0, j.jsxs)(`div`, {
                  className: `fade-up`,
                  children: [
                    (0, j.jsx)(`h2`, { className: `text-[26px]`, children: `Payment` }),
                    (0, j.jsx)(`div`, {
                      className: `mt-5 grid gap-3`,
                      role: `radiogroup`,
                      "aria-label": `Payment method`,
                      children: Yr.map((e) =>
                        (0, j.jsxs)(
                          `label`,
                          {
                            className: `flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition ${w === e.id ? `border-pine bg-[#F1F6F2] ring-1 ring-pine` : `border-line hover:border-ink/30`}`,
                            children: [
                              (0, j.jsx)(`input`, {
                                type: `radio`,
                                name: `pay`,
                                checked: w === e.id,
                                onChange: () => {
                                  (T(e.id), A(``));
                                },
                                className: `accent-[#304C40]`,
                              }),
                              (0, j.jsx)(`span`, {
                                className: `grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-pine shadow-sm`,
                                children: (0, j.jsx)(e.icon, { size: 19 }),
                              }),
                              (0, j.jsxs)(`span`, {
                                className: `flex-1`,
                                children: [
                                  (0, j.jsx)(`span`, { className: `block font-medium`, children: e.label }),
                                  (0, j.jsx)(`span`, {
                                    className: `text-sm text-ink-faint`,
                                    children: e.hint,
                                  }),
                                ],
                              }),
                              e.id === `cod` &&
                                (0, j.jsxs)(`span`, {
                                  className: `price text-sm text-ink-faint`,
                                  children: [`+`, M(n.codFee)],
                                }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    }),
                    (0, j.jsxs)(`div`, {
                      className: `mt-5 rounded-2xl bg-sand/70 p-5`,
                      children: [
                        w === `upi` &&
                          (0, j.jsx)(ii, {
                            title: `Simulated UPI request`,
                            body: `In the live site, a UPI collect request or QR code from the payment gateway appears here.`,
                            qr: !0,
                          }),
                        w === `card` &&
                          (0, j.jsx)(ii, {
                            title: `Simulated card gateway`,
                            body: `In the live site, the payment gateway's secure card form opens here. This prototype never asks for card numbers.`,
                          }),
                        w === `netbanking` &&
                          (0, j.jsx)(`div`, {
                            children: (0, j.jsx)(z, {
                              label: `Choose your bank`,
                              hint: `You'd be redirected to your bank's login page in the live site.`,
                              children: (0, j.jsx)(er, {
                                value: te,
                                onChange: (e) => ne(e.target.value),
                                children: Xr.map((e) => (0, j.jsx)(`option`, { children: e }, e)),
                              }),
                            }),
                          }),
                        w === `cod` &&
                          (0, j.jsx)(ii, {
                            title: `Cash on Delivery`,
                            body: `Pay ${M(ie.total)} in cash or UPI to the courier when your books arrive. A ${M(n.codFee)} handling fee applies.`,
                          }),
                      ],
                    }),
                    k &&
                      (0, j.jsxs)(`p`, {
                        role: `alert`,
                        className: `mt-5 flex items-start gap-2 rounded-xl bg-[#F5DEDE] px-4 py-3 text-sm text-[#7f2323]`,
                        children: [(0, j.jsx)(tt, { size: 17, className: `mt-0.5 shrink-0` }), k],
                      }),
                    (0, j.jsxs)(`div`, {
                      className: `mt-6 flex flex-wrap items-center gap-3`,
                      children: [
                        (0, j.jsx)(R, {
                          size: `lg`,
                          variant: `wine`,
                          disabled: D,
                          onClick: () => le(!1),
                          children: D
                            ? (0, j.jsxs)(j.Fragment, {
                                children: [
                                  (0, j.jsx)(Rt, { size: 18, className: `animate-spin` }),
                                  `Processing…`,
                                ],
                              })
                            : w === `cod`
                              ? (0, j.jsxs)(j.Fragment, { children: [`Place order · `, M(ie.total)] })
                              : (0, j.jsxs)(j.Fragment, {
                                  children: [
                                    (0, j.jsx)(Bt, { size: 17 }),
                                    `Pay `,
                                    M(ie.total),
                                    ` (simulated)`,
                                  ],
                                }),
                        }),
                        w !== `cod` &&
                          (0, j.jsx)(`button`, {
                            type: `button`,
                            disabled: D,
                            onClick: () => le(!0),
                            className: `text-sm text-ink-faint underline-offset-4 hover:text-ink hover:underline`,
                            children: `Simulate a failed payment`,
                          }),
                      ],
                    }),
                  ],
                }),
              s < 3 &&
                (0, j.jsxs)(`div`, {
                  className: `mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6`,
                  children: [
                    s > 0
                      ? (0, j.jsxs)(R, {
                          variant: `ghost`,
                          onClick: () => c(s - 1),
                          children: [(0, j.jsx)(Ye, { size: 17 }), `Back`],
                        })
                      : (0, j.jsxs)(R, {
                          variant: `ghost`,
                          href: `#cart`,
                          children: [(0, j.jsx)(Ye, { size: 17 }), `Back to bag`],
                        }),
                    !(s === 0 && d === `login` && !t) &&
                      (0, j.jsxs)(R, {
                        size: `lg`,
                        onClick: se,
                        children: [
                          `Continue to `,
                          Jr[s + 1].toLowerCase(),
                          ` `,
                          (0, j.jsx)(Le, { size: 17 }),
                        ],
                      }),
                  ],
                }),
            ],
          }),
          (0, j.jsxs)(`aside`, {
            className: `rounded-3xl border border-line bg-card p-6 lg:sticky lg:top-28`,
            children: [
              (0, j.jsx)(`h2`, { className: `mb-4 text-xl`, children: `Order summary` }),
              (0, j.jsx)(`ul`, {
                className: `mb-5 space-y-3`,
                children: e.map((e) =>
                  (0, j.jsxs)(
                    `li`,
                    {
                      className: `flex items-center gap-3`,
                      children: [
                        (0, j.jsxs)(`div`, {
                          className: `relative w-10 shrink-0`,
                          children: [
                            (0, j.jsx)(yr, { book: e.book }),
                            (0, j.jsx)(`span`, {
                              className: `absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] text-paper num`,
                              children: e.qty,
                            }),
                          ],
                        }),
                        (0, j.jsx)(`p`, {
                          className: `flex-1 text-[15px] leading-snug`,
                          children: e.book.title,
                        }),
                        (0, j.jsx)(`p`, { className: `price text-sm`, children: M(e.price * e.qty) }),
                      ],
                    },
                    e.bookId,
                  ),
                ),
              }),
              s < 3 && (0, j.jsx)(`div`, { className: `mb-5`, children: (0, j.jsx)(Kr, {}) }),
              (0, j.jsx)(Gr, { lines: e, payment: s === 3 ? w : null, compact: !0 }),
            ],
          }),
        ],
      }),
    ],
  });
}
function ii({ title: e, body: t, qr: n }) {
  return (0, j.jsxs)(`div`, {
    className: `flex items-center gap-5`,
    children: [
      n &&
        (0, j.jsx)(`svg`, {
          viewBox: `0 0 21 21`,
          className: `h-20 w-20 shrink-0 rounded-lg bg-white p-1.5`,
          "aria-label": `Placeholder QR code`,
          shapeRendering: `crispEdges`,
          children: Array.from({ length: 441 }, (e, t) => {
            let n = t % 21,
              r = Math.floor(t / 21);
            return (
              (n < 7 && r < 7) || (n > 13 && r < 7) || (n < 7 && r > 13)
                ? n % 20 == 0 ||
                  r % 20 == 0 ||
                  n === 6 ||
                  r === 6 ||
                  n === 14 ||
                  r === 14 ||
                  (n % 14 >= 2 && n % 14 <= 4 && r % 14 >= 2 && r % 14 <= 4)
                : (n * 7 + r * 13 + n * r) % 5 < 2
            )
              ? (0, j.jsx)(`rect`, { x: n, y: r, width: `1`, height: `1`, fill: `#252525` }, t)
              : null;
          }),
        }),
      (0, j.jsxs)(`div`, {
        children: [
          (0, j.jsx)(`p`, { className: `font-medium`, children: e }),
          (0, j.jsx)(`p`, { className: `mt-1 text-sm text-ink-soft`, children: t }),
        ],
      }),
    ],
  });
}
function ai({ id: e }) {
  let { orders: t, me: n, toast: r } = P(),
    i = t.find((t) => t.id === e);
  if (!i)
    return (0, j.jsx)(`div`, {
      className: `wrap py-20`,
      children: (0, j.jsx)(fr, {
        icon: $t,
        title: `Order not found`,
        body: `Check the order number, or find it in your account.`,
        action: (0, j.jsx)(R, { href: `#account-orders`, children: `My orders` }),
      }),
    });
  let a = async () => {
      try {
        (await navigator.clipboard.writeText(i.id), r(`Order number copied.`));
      } catch {
        r(`Copy isn't available here — note it down: ` + i.id, { kind: `info` });
      }
    },
    o = [
      N(i.date + 3456e5, { weekday: `short`, day: `numeric`, month: `short` }),
      N(i.date + 6048e5, { weekday: `short`, day: `numeric`, month: `short` }),
    ];
  return (0, j.jsxs)(`div`, {
    className: `wrap max-w-[920px] pb-24 pt-10`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `fade-up text-center`,
        children: [
          (0, j.jsx)(`span`, {
            className: `mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#E3EDE6] text-pine`,
            children: (0, j.jsx)($e, { size: 42, strokeWidth: 1.6 }),
          }),
          (0, j.jsxs)(`p`, {
            className: `mt-6 font-serif text-xl italic text-wine`,
            children: [`Thank you, `, i.customer.name.split(` `)[0]],
          }),
          (0, j.jsxs)(`h1`, {
            className: `mt-2 text-[clamp(34px,5vw,52px)]`,
            children: [`Your order is `, i.status === `Pending` ? `placed` : `confirmed`],
          }),
          (0, j.jsxs)(`p`, {
            className: `mx-auto mt-3 max-w-lg text-ink-soft`,
            children: [
              `A confirmation would be sent to `,
              (0, j.jsx)(`b`, { className: `font-medium text-ink`, children: i.customer.email }),
              ` in the live site. Your books will be packed and dispatched within 1–2 working days.`,
            ],
          }),
          (0, j.jsxs)(`div`, {
            className: `mt-6 inline-flex items-center gap-3 rounded-full border border-line bg-card py-2 pl-5 pr-2`,
            children: [
              (0, j.jsx)(`span`, { className: `text-sm text-ink-faint`, children: `Order number` }),
              (0, j.jsx)(`span`, {
                className: `font-mono text-[17px] font-semibold tracking-wide`,
                children: i.id,
              }),
              (0, j.jsx)(`button`, {
                onClick: a,
                "aria-label": `Copy order number`,
                className: `grid h-9 w-9 place-items-center rounded-full hover:bg-sand`,
                children: (0, j.jsx)(at, { size: 16 }),
              }),
            ],
          }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `mt-12 grid gap-6 md:grid-cols-[1.2fr_1fr]`,
        children: [
          (0, j.jsxs)(`section`, {
            className: `rounded-3xl border border-line bg-card p-6`,
            children: [
              (0, j.jsx)(`h2`, { className: `text-xl`, children: `What you ordered` }),
              (0, j.jsx)(`ul`, {
                className: `mt-4 divide-y divide-line`,
                children: i.items.map((e) =>
                  (0, j.jsxs)(
                    `li`,
                    {
                      className: `flex justify-between gap-4 py-3`,
                      children: [
                        (0, j.jsxs)(`span`, {
                          children: [
                            e.title,
                            ` `,
                            (0, j.jsxs)(`span`, { className: `text-ink-faint`, children: [`× `, e.qty] }),
                          ],
                        }),
                        (0, j.jsx)(`span`, { className: `price`, children: M(e.price * e.qty) }),
                      ],
                    },
                    e.bookId,
                  ),
                ),
              }),
              (0, j.jsxs)(`dl`, {
                className: `mt-3 space-y-1.5 border-t border-line pt-4 text-[15px]`,
                children: [
                  (0, j.jsxs)(`div`, {
                    className: `flex justify-between`,
                    children: [
                      (0, j.jsx)(`dt`, { className: `text-ink-soft`, children: `Subtotal` }),
                      (0, j.jsx)(`dd`, { className: `price`, children: M(i.subtotal) }),
                    ],
                  }),
                  i.discount > 0 &&
                    (0, j.jsxs)(`div`, {
                      className: `flex justify-between text-pine`,
                      children: [
                        (0, j.jsxs)(`dt`, { children: [`Discount (`, i.coupon, `)`] }),
                        (0, j.jsxs)(`dd`, { className: `price`, children: [`− `, M(i.discount)] }),
                      ],
                    }),
                  (0, j.jsxs)(`div`, {
                    className: `flex justify-between`,
                    children: [
                      (0, j.jsx)(`dt`, { className: `text-ink-soft`, children: `Shipping` }),
                      (0, j.jsx)(`dd`, { className: `price`, children: i.shipping ? M(i.shipping) : `Free` }),
                    ],
                  }),
                  i.codFee > 0 &&
                    (0, j.jsxs)(`div`, {
                      className: `flex justify-between`,
                      children: [
                        (0, j.jsx)(`dt`, { className: `text-ink-soft`, children: `COD fee` }),
                        (0, j.jsx)(`dd`, { className: `price`, children: M(i.codFee) }),
                      ],
                    }),
                  (0, j.jsxs)(`div`, {
                    className: `flex justify-between pt-2 text-lg font-semibold`,
                    children: [
                      (0, j.jsx)(`dt`, {
                        children: i.payment.method === `cod` ? `To pay on delivery` : `Paid (simulated)`,
                      }),
                      (0, j.jsx)(`dd`, { className: `price`, children: M(i.total) }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, j.jsxs)(`section`, {
            className: `space-y-6`,
            children: [
              (0, j.jsxs)(`div`, {
                className: `rounded-3xl border border-line bg-card p-6`,
                children: [
                  (0, j.jsx)(`h2`, { className: `text-xl`, children: `Delivery` }),
                  (0, j.jsxs)(`p`, {
                    className: `mt-3 text-ink-soft`,
                    children: [
                      i.customer.name,
                      (0, j.jsx)(`br`, {}),
                      ni(i.address),
                      (0, j.jsx)(`br`, {}),
                      i.customer.mobile,
                    ],
                  }),
                  (0, j.jsxs)(`p`, {
                    className: `mt-4 flex items-center gap-2 rounded-xl bg-sand px-3.5 py-2.5 text-sm`,
                    children: [
                      (0, j.jsx)(In, { size: 16, className: `text-pine` }),
                      `Expected `,
                      o[0],
                      ` – `,
                      o[1],
                    ],
                  }),
                ],
              }),
              (0, j.jsxs)(`div`, {
                className: `rounded-3xl border border-line bg-card p-6`,
                children: [
                  (0, j.jsx)(`h2`, { className: `text-xl`, children: `Payment` }),
                  (0, j.jsx)(`p`, { className: `mt-2 text-ink-soft`, children: i.payment.label }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, j.jsx)(`ol`, {
        className: `mt-10 grid gap-4 sm:grid-cols-3`,
        children: [
          [$e, `Confirmed`, `We've received your order.`],
          [$t, `Packed & shipped`, `Tracking details by email.`],
          [St, `Delivered`, `Right to your doorstep.`],
        ].map(([e, t, n], r) =>
          (0, j.jsxs)(
            `li`,
            {
              className: `rounded-2xl p-5 ${r === 0 ? `bg-pine text-paper` : `bg-sand/70`}`,
              children: [
                (0, j.jsx)(e, { size: 22, className: r === 0 ? `text-[#E8C9A0]` : `text-pine` }),
                (0, j.jsx)(`p`, { className: `mt-3 font-medium`, children: t }),
                (0, j.jsx)(`p`, {
                  className: `text-sm ${r === 0 ? `text-paper/75` : `text-ink-soft`}`,
                  children: n,
                }),
              ],
            },
            t,
          ),
        ),
      }),
      !n &&
        (0, j.jsxs)(`div`, {
          className: `mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-dashed border-wine/40 bg-[#F9F1F1] p-6`,
          children: [
            (0, j.jsxs)(`div`, {
              children: [
                (0, j.jsx)(`p`, {
                  className: `font-display text-xl`,
                  children: `Create an account to track this order`,
                }),
                (0, j.jsxs)(`p`, {
                  className: `text-sm text-ink-soft`,
                  children: [`Use `, i.customer.email, ` and this order will be linked automatically.`],
                }),
              ],
            }),
            (0, j.jsx)(R, {
              variant: `wine`,
              href: `#account`,
              onClick: () => si(i),
              children: `Create account`,
            }),
          ],
        }),
      (0, j.jsxs)(`div`, {
        className: `mt-10 flex flex-wrap justify-center gap-3`,
        children: [
          n
            ? (0, j.jsx)(R, { href: `#account-orders`, children: `View my orders` })
            : (0, j.jsx)(R, { href: `#track`, children: `Track this order` }),
          (0, j.jsx)(R, { variant: `outline`, href: `#books`, children: `Continue shopping` }),
        ],
      }),
    ],
  });
}
var oi = null;
function si(e) {
  oi = { name: e.customer.name, email: e.customer.email, mobile: e.customer.mobile };
}
var V = () => {
    let e = oi;
    return ((oi = null), e);
  },
  ci = [`Pending`, `Confirmed`, `Processing`, `Packed`, `Shipped`, `Delivered`];
function li({ order: e }) {
  let t = [`Cancelled`, `Refunded`].includes(e.status),
    n = ci.indexOf(e.status),
    r = (t) => e.history.find((e) => e.status === t)?.date;
  return t
    ? (0, j.jsxs)(`div`, {
        className: `rounded-2xl bg-sand/70 p-4`,
        children: [
          (0, j.jsxs)(`p`, {
            className: `flex items-center gap-2 font-medium`,
            children: [
              (0, j.jsx)(tt, { size: 18, className: `text-wine` }),
              `Order `,
              e.status.toLowerCase(),
            ],
          }),
          (0, j.jsxs)(`p`, {
            className: `mt-1 text-sm text-ink-soft`,
            children: [
              e.status === `Refunded`
                ? `A refund was issued to the original payment method`
                : `This order was cancelled`,
              ` on `,
              N(r(e.status) || e.date),
              `.`,
            ],
          }),
        ],
      })
    : (0, j.jsx)(`ol`, {
        className: `grid grid-cols-6 gap-1`,
        "aria-label": `Order progress`,
        children: ci.map((e, t) =>
          (0, j.jsxs)(
            `li`,
            {
              className: `text-center`,
              children: [
                (0, j.jsxs)(`div`, {
                  className: `relative flex items-center justify-center`,
                  children: [
                    t > 0 &&
                      (0, j.jsx)(`span`, {
                        className: `absolute right-1/2 top-1/2 h-0.5 w-full -translate-y-1/2 ${t <= n ? `bg-pine` : `bg-line`}`,
                      }),
                    (0, j.jsx)(`span`, {
                      className: `relative z-[1] grid h-7 w-7 place-items-center rounded-full border-2 ${t < n ? `border-pine bg-pine text-white` : t === n ? `border-pine bg-white text-pine` : `border-line bg-white text-line`}`,
                      children:
                        t <= n
                          ? (0, j.jsx)(qe, { size: 14, strokeWidth: 3 })
                          : (0, j.jsx)(`span`, { className: `h-1.5 w-1.5 rounded-full bg-current` }),
                    }),
                  ],
                }),
                (0, j.jsx)(`p`, {
                  className: `mt-2 text-[11px] leading-tight sm:text-[13px] ${t <= n ? `font-medium text-ink` : `text-ink-faint`}`,
                  children: e,
                }),
                r(e) &&
                  (0, j.jsx)(`p`, {
                    className: `hidden text-[11px] text-ink-faint sm:block`,
                    children: N(r(e), { day: `numeric`, month: `short` }),
                  }),
              ],
            },
            e,
          ),
        ),
      });
}
function ui({ order: e }) {
  let { content: t } = P();
  return (0, j.jsxs)(`div`, {
    className: `bg-white p-6 text-[14px] text-ink sm:p-10`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `flex flex-wrap items-start justify-between gap-6 border-b-2 border-ink pb-6`,
        children: [
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsx)(`p`, { className: `font-display text-2xl`, children: w.publisher }),
              (0, j.jsx)(`p`, { className: `mt-1 max-w-xs text-ink-soft`, children: t.contact.address }),
              (0, j.jsx)(`p`, { className: `text-ink-soft`, children: t.contact.email }),
            ],
          }),
          (0, j.jsxs)(`div`, {
            className: `text-right`,
            children: [
              (0, j.jsx)(`p`, { className: `font-display text-3xl text-wine`, children: `Invoice` }),
              (0, j.jsxs)(`p`, { className: `mt-1`, children: [`No. INV-`, e.id.slice(3)] }),
              (0, j.jsxs)(`p`, { className: `text-ink-soft`, children: [`Date `, N(e.date)] }),
              (0, j.jsxs)(`p`, { className: `text-ink-soft`, children: [`Order `, e.id] }),
            ],
          }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `grid gap-6 py-6 sm:grid-cols-2`,
        children: [
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsx)(`p`, {
                className: `mb-1 text-xs font-semibold uppercase tracking-wide text-ink-faint`,
                children: `Billed & shipped to`,
              }),
              (0, j.jsx)(`p`, { className: `font-medium`, children: e.customer.name }),
              (0, j.jsxs)(`p`, {
                className: `text-ink-soft`,
                children: [
                  [e.address.house, e.address.street].join(`, `),
                  (0, j.jsx)(`br`, {}),
                  e.address.city,
                  `, `,
                  e.address.state,
                  ` `,
                  e.address.pin,
                  (0, j.jsx)(`br`, {}),
                  e.address.country,
                ],
              }),
              (0, j.jsxs)(`p`, {
                className: `text-ink-soft`,
                children: [e.customer.mobile, ` · `, e.customer.email],
              }),
            ],
          }),
          (0, j.jsxs)(`div`, {
            className: `sm:text-right`,
            children: [
              (0, j.jsx)(`p`, {
                className: `mb-1 text-xs font-semibold uppercase tracking-wide text-ink-faint`,
                children: `Payment`,
              }),
              (0, j.jsx)(`p`, { children: e.payment.label }),
              (0, j.jsxs)(`p`, { className: `text-ink-soft`, children: [`Status: `, e.status] }),
            ],
          }),
        ],
      }),
      (0, j.jsxs)(`table`, {
        className: `w-full border-collapse`,
        children: [
          (0, j.jsx)(`thead`, {
            children: (0, j.jsxs)(`tr`, {
              className: `border-y border-ink/20 text-left text-xs uppercase tracking-wide text-ink-faint`,
              children: [
                (0, j.jsx)(`th`, { className: `py-2 font-semibold`, children: `Item` }),
                (0, j.jsx)(`th`, { className: `py-2 text-right font-semibold`, children: `Qty` }),
                (0, j.jsx)(`th`, { className: `py-2 text-right font-semibold`, children: `Rate` }),
                (0, j.jsx)(`th`, { className: `py-2 text-right font-semibold`, children: `Amount` }),
              ],
            }),
          }),
          (0, j.jsx)(`tbody`, {
            children: e.items.map((e) =>
              (0, j.jsxs)(
                `tr`,
                {
                  className: `border-b border-line`,
                  children: [
                    (0, j.jsx)(`td`, { className: `py-2.5 pr-3`, children: e.title }),
                    (0, j.jsx)(`td`, { className: `py-2.5 text-right num`, children: e.qty }),
                    (0, j.jsx)(`td`, { className: `price py-2.5 text-right`, children: M(e.price) }),
                    (0, j.jsx)(`td`, { className: `price py-2.5 text-right`, children: M(e.qty * e.price) }),
                  ],
                },
                e.bookId,
              ),
            ),
          }),
        ],
      }),
      (0, j.jsxs)(`dl`, {
        className: `ml-auto mt-4 max-w-xs space-y-1.5`,
        children: [
          (0, j.jsxs)(`div`, {
            className: `flex justify-between`,
            children: [
              (0, j.jsx)(`dt`, { children: `Subtotal` }),
              (0, j.jsx)(`dd`, { className: `price`, children: M(e.subtotal) }),
            ],
          }),
          e.discount > 0 &&
            (0, j.jsxs)(`div`, {
              className: `flex justify-between`,
              children: [
                (0, j.jsxs)(`dt`, { children: [`Discount (`, e.coupon, `)`] }),
                (0, j.jsxs)(`dd`, { className: `price`, children: [`− `, M(e.discount)] }),
              ],
            }),
          (0, j.jsxs)(`div`, {
            className: `flex justify-between`,
            children: [
              (0, j.jsx)(`dt`, { children: `Shipping` }),
              (0, j.jsx)(`dd`, { className: `price`, children: e.shipping ? M(e.shipping) : `Free` }),
            ],
          }),
          e.codFee > 0 &&
            (0, j.jsxs)(`div`, {
              className: `flex justify-between`,
              children: [
                (0, j.jsx)(`dt`, { children: `COD fee` }),
                (0, j.jsx)(`dd`, { className: `price`, children: M(e.codFee) }),
              ],
            }),
          (0, j.jsxs)(`div`, {
            className: `flex justify-between border-t-2 border-ink pt-2 text-base font-semibold`,
            children: [
              (0, j.jsx)(`dt`, { children: `Total` }),
              (0, j.jsx)(`dd`, { className: `price`, children: M(e.total) }),
            ],
          }),
        ],
      }),
      (0, j.jsxs)(`p`, {
        className: `mt-8 border-t border-line pt-4 text-xs text-ink-faint`,
        children: [
          `Printed books are exempt from GST (HSN 4901).`,
          ` Sample invoice generated by the prototype — not a tax document.`,
        ],
      }),
    ],
  });
}
function di({ order: e, onClose: t }) {
  let { books: n } = P(),
    [r, i] = (0, g.useState)(!1);
  return e
    ? (0, j.jsxs)(j.Fragment, {
        children: [
          (0, j.jsx)(lr, {
            open: !!e && !r,
            onClose: t,
            title: `Order ${e.id}`,
            wide: !0,
            footer: (0, j.jsxs)(j.Fragment, {
              children: [
                (0, j.jsxs)(R, {
                  variant: `outline`,
                  onClick: () => i(!0),
                  children: [(0, j.jsx)(un, { size: 16 }), `Invoice preview`],
                }),
                (0, j.jsx)(R, { onClick: t, children: `Done` }),
              ],
            }),
            children: (0, j.jsxs)(`div`, {
              className: `space-y-6 px-5 py-6 sm:px-7`,
              children: [
                (0, j.jsxs)(`div`, {
                  className: `flex flex-wrap items-center justify-between gap-2`,
                  children: [
                    (0, j.jsxs)(`p`, { className: `text-ink-soft`, children: [`Placed `, se(e.date)] }),
                    (0, j.jsx)(ir, { status: e.status }),
                  ],
                }),
                (0, j.jsx)(li, { order: e }),
                (0, j.jsx)(`ul`, {
                  className: `divide-y divide-line rounded-2xl border border-line bg-card px-4`,
                  children: e.items.map((e) => {
                    let t = n.find((t) => t.id === e.bookId);
                    return (0, j.jsxs)(
                      `li`,
                      {
                        className: `flex items-center gap-4 py-3`,
                        children: [
                          (0, j.jsx)(`div`, {
                            className: `w-10 shrink-0`,
                            children: t
                              ? (0, j.jsx)(yr, { book: t })
                              : (0, j.jsx)(`div`, { className: `aspect-[2/3] rounded bg-sand` }),
                          }),
                          (0, j.jsxs)(`div`, {
                            className: `flex-1`,
                            children: [
                              (0, j.jsx)(`p`, { className: `font-medium`, children: e.title }),
                              (0, j.jsxs)(`p`, {
                                className: `text-sm text-ink-faint`,
                                children: [`Qty `, e.qty, ` × `, M(e.price)],
                              }),
                            ],
                          }),
                          (0, j.jsx)(`p`, { className: `price`, children: M(e.qty * e.price) }),
                        ],
                      },
                      e.bookId,
                    );
                  }),
                }),
                (0, j.jsxs)(`div`, {
                  className: `grid gap-4 sm:grid-cols-3`,
                  children: [
                    (0, j.jsxs)(`div`, {
                      className: `rounded-2xl bg-sand/70 p-4 text-sm`,
                      children: [
                        (0, j.jsx)(`p`, { className: `font-medium`, children: `Delivery address` }),
                        (0, j.jsxs)(`p`, {
                          className: `mt-1 text-ink-soft`,
                          children: [
                            e.customer.name,
                            `, `,
                            [
                              e.address.house,
                              e.address.street,
                              e.address.city,
                              e.address.state,
                              e.address.pin,
                            ].join(`, `),
                          ],
                        }),
                        e.notes &&
                          (0, j.jsxs)(`p`, {
                            className: `mt-1 italic text-ink-faint`,
                            children: [`“`, e.notes, `”`],
                          }),
                      ],
                    }),
                    (0, j.jsxs)(`div`, {
                      className: `rounded-2xl bg-sand/70 p-4 text-sm`,
                      children: [
                        (0, j.jsx)(`p`, { className: `font-medium`, children: `Payment` }),
                        (0, j.jsx)(`p`, { className: `mt-1 text-ink-soft`, children: e.payment.label }),
                      ],
                    }),
                    (0, j.jsxs)(`div`, {
                      className: `rounded-2xl bg-sand/70 p-4 text-sm`,
                      children: [
                        (0, j.jsx)(`p`, { className: `font-medium`, children: `Total` }),
                        (0, j.jsx)(`p`, {
                          className: `price mt-1 font-display text-2xl`,
                          children: M(e.total),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
          (0, j.jsx)(lr, {
            open: r,
            onClose: () => i(!1),
            title: `Invoice preview`,
            wide: !0,
            footer: (0, j.jsx)(R, { variant: `outline`, onClick: () => i(!1), children: `Back to order` }),
            children: (0, j.jsx)(`div`, {
              className: `p-3 sm:p-6`,
              children: (0, j.jsx)(`div`, {
                className: `overflow-hidden rounded-xl border border-line shadow-sm`,
                children: (0, j.jsx)(ui, { order: e }),
              }),
            }),
          }),
        ],
      })
    : null;
}
function fi() {
  let { login: e, register: t, toast: n } = P(),
    r = g.useMemo(() => V(), []),
    [i, a] = (0, g.useState)(r ? `register` : `login`),
    [o, s] = (0, g.useState)({
      name: r?.name || ``,
      email: r?.email || ``,
      mobile: r?.mobile || ``,
      password: ``,
      confirm: ``,
    }),
    [c, l] = (0, g.useState)({}),
    [u, d] = (0, g.useState)(``),
    f = (e) => ({
      value: o[e],
      onChange: (t) => {
        (s({ ...o, [e]: t.target.value }), d(``));
      },
    });
  return (0, j.jsxs)(`div`, {
    className: `wrap grid max-w-[1040px] items-center gap-10 pb-24 pt-10 lg:grid-cols-2 lg:gap-16`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `hidden lg:block`,
        children: [
          (0, j.jsx)(`p`, {
            className: `font-serif text-xl italic text-wine`,
            children: `Your reading shelf`,
          }),
          (0, j.jsx)(`h1`, {
            className: `mt-2 text-[48px]`,
            children: `Sign in to see your orders, wishlist and saved addresses.`,
          }),
          (0, j.jsx)(`ul`, {
            className: `mt-8 space-y-3 text-ink-soft`,
            children: [
              `Track every order from packing to doorstep`,
              `Save addresses for one-tap checkout`,
              `Keep a wishlist of books to read next`,
              `Download-ready invoice previews`,
            ].map((e) =>
              (0, j.jsxs)(
                `li`,
                {
                  className: `flex gap-2.5`,
                  children: [(0, j.jsx)(qe, { size: 18, className: `mt-1 text-pine` }), e],
                },
                e,
              ),
            ),
          }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `rounded-[28px] border border-line bg-card p-6 sm:p-9`,
        children: [
          (0, j.jsx)(`div`, {
            className: `mb-6 inline-flex w-full rounded-full bg-sand p-1`,
            children: [
              [`login`, `Sign in`],
              [`register`, `Create account`],
            ].map(([e, t]) =>
              (0, j.jsx)(
                `button`,
                {
                  onClick: () => {
                    (a(e), l({}), d(``));
                  },
                  "aria-pressed": i === e,
                  className: `h-10 flex-1 rounded-full text-sm font-medium ${i === e ? `bg-white shadow-sm` : `text-ink-soft`}`,
                  children: t,
                },
                e,
              ),
            ),
          }),
          (0, j.jsxs)(`form`, {
            onSubmit: (r) => {
              r.preventDefault();
              let a = {};
              if (
                (i === `register` &&
                  (o.name.trim().length < 2 && (a.name = `Enter your full name.`),
                  $r(o.mobile) || (a.mobile = `Enter a valid 10-digit mobile number.`),
                  o.password.length < 6 && (a.password = `Use at least 6 characters.`),
                  o.confirm !== o.password && (a.confirm = `Passwords don't match.`)),
                Qr(o.email) || (a.email = `Enter a valid email address.`),
                i === `login` && !o.password && (a.password = `Enter your password.`),
                l(a),
                Object.keys(a).length)
              )
                return;
              let s = i === `login` ? e(o.email, o.password) : t(o);
              s
                ? d(s)
                : n(
                    i === `login`
                      ? `Welcome back!`
                      : `Your account is ready. Any earlier orders with this email are now linked.`,
                  );
            },
            noValidate: !0,
            className: `grid gap-4`,
            children: [
              i === `register` &&
                (0, j.jsx)(z, {
                  label: `Full name`,
                  required: !0,
                  error: c.name,
                  children: (0, j.jsx)(B, { ...f(`name`), autoComplete: `name` }),
                }),
              (0, j.jsx)(z, {
                label: `Email`,
                required: !0,
                error: c.email,
                children: (0, j.jsx)(B, { type: `email`, ...f(`email`), autoComplete: `email` }),
              }),
              i === `register` &&
                (0, j.jsx)(z, {
                  label: `Mobile number`,
                  required: !0,
                  error: c.mobile,
                  children: (0, j.jsx)(B, { type: `tel`, ...f(`mobile`), autoComplete: `tel` }),
                }),
              (0, j.jsx)(z, {
                label: `Password`,
                required: !0,
                error: c.password,
                children: (0, j.jsx)(B, {
                  type: `password`,
                  ...f(`password`),
                  autoComplete: i === `login` ? `current-password` : `new-password`,
                }),
              }),
              i === `register` &&
                (0, j.jsx)(z, {
                  label: `Confirm password`,
                  required: !0,
                  error: c.confirm,
                  children: (0, j.jsx)(B, {
                    type: `password`,
                    ...f(`confirm`),
                    autoComplete: `new-password`,
                  }),
                }),
              u &&
                (0, j.jsxs)(`p`, {
                  role: `alert`,
                  className: `flex items-center gap-2 rounded-xl bg-[#F5DEDE] px-3.5 py-2.5 text-sm text-[#7f2323]`,
                  children: [(0, j.jsx)(tt, { size: 16 }), u],
                }),
              (0, j.jsx)(R, {
                type: `submit`,
                size: `lg`,
                className: `mt-1`,
                children: i === `login` ? `Sign in` : `Create account`,
              }),
            ],
          }),
          i === `login` &&
            (0, j.jsxs)(`p`, {
              className: `mt-5 rounded-xl bg-sand/70 px-4 py-3 text-[13px] text-ink-soft`,
              children: [
                `Demo customer with order history: `,
                (0, j.jsx)(`b`, { className: `font-medium text-ink`, children: `reader@inkwell.test` }),
                ` / `,
                (0, j.jsx)(`b`, { className: `font-medium text-ink`, children: `reader123` }),
              ],
            }),
          (0, j.jsxs)(`p`, {
            className: `mt-4 text-center text-[13px] text-ink-faint`,
            children: [
              `Prototype sign-in — accounts are stored only in this browser. Prefer not to sign up? `,
              (0, j.jsx)(`a`, {
                href: `#cart`,
                className: `text-wine hover:underline`,
                children: `Guest checkout`,
              }),
              ` works too.`,
            ],
          }),
        ],
      }),
    ],
  });
}
var pi = [
  [``, `Overview`, Bn],
  [`orders`, `Orders`, $t],
  [`wishlist`, `Wishlist`, bt],
  [`addresses`, `Addresses`, Gt],
  [`profile`, `Personal info`, tn],
];
function mi({ tab: e = `` }) {
  let { me: t, logout: n, toast: r } = P();
  if (!t) return (0, j.jsx)(fi, {});
  let i = pi.find((t) => t[0] === e) ? e : ``;
  return (0, j.jsxs)(`div`, {
    className: `wrap pb-24 pt-8`,
    children: [
      (0, j.jsx)(mr, {
        items: [
          { label: `Home`, href: `#home` },
          { label: `My account`, href: `#account` },
          ...(i ? [{ label: pi.find((e) => e[0] === i)[1] }] : []),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `mb-8 flex flex-wrap items-center justify-between gap-4`,
        children: [
          (0, j.jsxs)(`div`, {
            className: `flex items-center gap-4`,
            children: [
              (0, j.jsx)(`span`, {
                className: `grid h-14 w-14 place-items-center rounded-full bg-wine font-display text-xl text-paper`,
                children: t.name
                  .split(` `)
                  .map((e) => e[0])
                  .slice(0, 2)
                  .join(``),
              }),
              (0, j.jsxs)(`div`, {
                children: [
                  (0, j.jsxs)(`h1`, {
                    className: `text-[clamp(28px,3.6vw,40px)]`,
                    children: [`Hello, `, t.name.split(` `)[0]],
                  }),
                  (0, j.jsx)(`p`, { className: `text-ink-faint`, children: t.email }),
                ],
              }),
            ],
          }),
          (0, j.jsxs)(R, {
            variant: `outline`,
            size: `sm`,
            onClick: () => {
              (n(), r(`You've been signed out.`, { kind: `info` }), x(`home`));
            },
            children: [(0, j.jsx)(Ht, { size: 15 }), `Log out`],
          }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `grid items-start gap-8 lg:grid-cols-[220px_1fr]`,
        children: [
          (0, j.jsx)(`nav`, {
            "aria-label": `Account`,
            className: `no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 lg:sticky lg:top-28 lg:flex-col lg:gap-1`,
            children: pi.map(([e, t, n]) =>
              (0, j.jsxs)(
                `a`,
                {
                  href: `#account` + (e ? `-` + e : ``),
                  "aria-current": i === e ? `page` : void 0,
                  className: `flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2.5 text-[15px] lg:rounded-xl ${i === e ? `bg-ink text-paper` : `bg-white text-ink hover:bg-sand lg:bg-transparent`}`,
                  children: [(0, j.jsx)(n, { size: 17 }), t],
                },
                e,
              ),
            ),
          }),
          (0, j.jsxs)(`div`, {
            className: `min-w-0`,
            children: [
              i === `` && (0, j.jsx)(_i, {}),
              i === `orders` && (0, j.jsx)(vi, {}),
              i === `wishlist` && (0, j.jsx)(yi, {}),
              i === `addresses` && (0, j.jsx)(bi, {}),
              i === `profile` && (0, j.jsx)(xi, {}),
            ],
          }),
        ],
      }),
    ],
  });
}
function hi() {
  let { orders: e, me: t } = P();
  return e
    .filter((e) => e.customerId === t.id || e.customer.email.toLowerCase() === t.email.toLowerCase())
    .sort((e, t) => t.date - e.date);
}
function gi({ o: e, onOpen: t }) {
  let { books: n } = P();
  return (0, j.jsxs)(`button`, {
    onClick: () => t(e),
    className: `group flex w-full flex-wrap items-center gap-4 rounded-2xl border border-line bg-card p-4 text-left transition hover:border-ink/30 sm:flex-nowrap sm:p-5`,
    children: [
      (0, j.jsx)(`div`, {
        className: `flex -space-x-4`,
        children: e.items.slice(0, 3).map((e) => {
          let t = n.find((t) => t.id === e.bookId);
          return (0, j.jsx)(
            `div`,
            {
              className: `w-10 shrink-0 rounded-sm ring-2 ring-card`,
              children: t
                ? (0, j.jsx)(yr, { book: t })
                : (0, j.jsx)(`div`, { className: `aspect-[2/3] bg-sand` }),
            },
            e.bookId,
          );
        }),
      }),
      (0, j.jsxs)(`div`, {
        className: `min-w-[160px] flex-1`,
        children: [
          (0, j.jsx)(`p`, { className: `font-mono text-[15px] font-semibold`, children: e.id }),
          (0, j.jsxs)(`p`, {
            className: `text-sm text-ink-faint`,
            children: [
              N(e.date),
              ` · `,
              e.items.reduce((e, t) => e + t.qty, 0),
              ` `,
              e.items.reduce((e, t) => e + t.qty, 0) === 1 ? `book` : `books`,
            ],
          }),
        ],
      }),
      (0, j.jsx)(ir, { status: e.status }),
      (0, j.jsx)(`p`, { className: `price w-20 text-right font-medium`, children: M(e.total) }),
      (0, j.jsx)(Ze, {
        size: 18,
        className: `hidden text-ink-faint transition group-hover:translate-x-0.5 sm:block`,
      }),
    ],
  });
}
function _i() {
  let { me: e, wishlist: t } = P(),
    n = hi(),
    [r, i] = (0, g.useState)(null),
    a = n.filter((e) => ![`Delivered`, `Cancelled`, `Refunded`].includes(e.status)),
    o = n.filter((e) => ![`Cancelled`, `Refunded`].includes(e.status)).reduce((e, t) => e + t.total, 0);
  return (0, j.jsxs)(`div`, {
    className: `space-y-8`,
    children: [
      (0, j.jsx)(`div`, {
        className: `grid gap-4 sm:grid-cols-3`,
        children: [
          [`Orders placed`, n.length, `#account-orders`],
          [`In progress`, a.length, `#account-orders`],
          [`Wishlist`, t.length, `#account-wishlist`],
        ].map(([e, t, n]) =>
          (0, j.jsxs)(
            `a`,
            {
              href: n,
              className: `rounded-2xl border border-line bg-card p-5 hover:border-ink/30`,
              children: [
                (0, j.jsx)(`p`, { className: `text-sm text-ink-faint`, children: e }),
                (0, j.jsx)(`p`, { className: `mt-1 font-display text-4xl num`, children: t }),
              ],
            },
            e,
          ),
        ),
      }),
      a[0] &&
        (0, j.jsxs)(`section`, {
          className: `rounded-3xl border border-line bg-card p-6`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `mb-5 flex flex-wrap items-center justify-between gap-2`,
              children: [
                (0, j.jsx)(`h2`, { className: `text-xl`, children: `Latest order in progress` }),
                (0, j.jsx)(`button`, {
                  onClick: () => i(a[0]),
                  className: `text-sm text-wine hover:underline`,
                  children: `Details`,
                }),
              ],
            }),
            (0, j.jsxs)(`p`, {
              className: `mb-5 text-ink-soft`,
              children: [
                (0, j.jsx)(`span`, { className: `font-mono font-semibold text-ink`, children: a[0].id }),
                ` · `,
                a[0].items.map((e) => e.title).join(`, `),
              ],
            }),
            (0, j.jsx)(li, { order: a[0] }),
          ],
        }),
      (0, j.jsxs)(`section`, {
        children: [
          (0, j.jsxs)(`div`, {
            className: `mb-4 flex items-center justify-between`,
            children: [
              (0, j.jsx)(`h2`, { className: `text-xl`, children: `Recent orders` }),
              (0, j.jsx)(`a`, {
                href: `#account-orders`,
                className: `text-sm text-wine hover:underline`,
                children: `View all`,
              }),
            ],
          }),
          n.length
            ? (0, j.jsx)(`div`, {
                className: `space-y-3`,
                children: n.slice(0, 3).map((e) => (0, j.jsx)(gi, { o: e, onOpen: i }, e.id)),
              })
            : (0, j.jsx)(fr, {
                icon: $t,
                title: `No orders yet`,
                action: (0, j.jsx)(R, { href: `#books`, children: `Start shopping` }),
              }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `grid gap-4 sm:grid-cols-2`,
        children: [
          (0, j.jsxs)(`div`, {
            className: `rounded-2xl bg-sand/70 p-5`,
            children: [
              (0, j.jsx)(`p`, { className: `text-sm text-ink-faint`, children: `Member since` }),
              (0, j.jsx)(`p`, {
                className: `font-medium`,
                children: N(e.createdAt, { month: `long`, year: `numeric` }),
              }),
            ],
          }),
          (0, j.jsxs)(`div`, {
            className: `rounded-2xl bg-sand/70 p-5`,
            children: [
              (0, j.jsx)(`p`, { className: `text-sm text-ink-faint`, children: `Total spent` }),
              (0, j.jsx)(`p`, { className: `price font-medium`, children: M(o) }),
            ],
          }),
        ],
      }),
      (0, j.jsx)(di, { order: r, onClose: () => i(null) }),
    ],
  });
}
function vi() {
  let e = hi(),
    [t, n] = (0, g.useState)(`All`),
    [r, i] = (0, g.useState)(null),
    a = e.filter(
      (e) =>
        t === `All` ||
        (t === `Active` ? ![`Delivered`, `Cancelled`, `Refunded`].includes(e.status) : e.status === t),
    );
  return (0, j.jsxs)(`div`, {
    children: [
      (0, j.jsxs)(`div`, {
        className: `mb-5 flex flex-wrap items-center justify-between gap-3`,
        children: [
          (0, j.jsx)(`h2`, { className: `text-2xl`, children: `Order history` }),
          (0, j.jsx)(`div`, {
            className: `flex flex-wrap gap-2`,
            children: [`All`, `Active`, `Delivered`, `Cancelled`].map((e) =>
              (0, j.jsx)(
                `button`,
                {
                  onClick: () => n(e),
                  "aria-pressed": t === e,
                  className: `rounded-full border px-3.5 py-1.5 text-sm ${t === e ? `border-ink bg-ink text-paper` : `border-line bg-white`}`,
                  children: e,
                },
                e,
              ),
            ),
          }),
        ],
      }),
      a.length
        ? (0, j.jsx)(`div`, {
            className: `space-y-3`,
            children: a.map((e) => (0, j.jsx)(gi, { o: e, onOpen: i }, e.id)),
          })
        : (0, j.jsx)(fr, {
            icon: $t,
            title: e.length ? `No orders in this view` : `No orders yet`,
            body: e.length ? `` : `When you buy a book, it will show up here with live status.`,
            action: !e.length && (0, j.jsx)(R, { href: `#books`, children: `Browse books` }),
          }),
      (0, j.jsx)(di, { order: r, onClose: () => i(null) }),
    ],
  });
}
function yi() {
  let { wishlist: e, books: t } = P(),
    n = e.map((e) => t.find((t) => t.id === e && t.active)).filter(Boolean);
  return (0, j.jsxs)(`div`, {
    children: [
      (0, j.jsx)(`h2`, { className: `mb-6 text-2xl`, children: `Wishlist` }),
      n.length
        ? (0, j.jsx)(`div`, {
            className: `grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 xl:grid-cols-3`,
            children: n.map((e) => (0, j.jsx)(kr, { book: e, compact: !0 }, e.id)),
          })
        : (0, j.jsx)(fr, {
            icon: bt,
            title: `Your wishlist is empty`,
            body: `Tap the heart on any book to save it for later.`,
            action: (0, j.jsx)(R, { href: `#books`, children: `Browse books` }),
          }),
    ],
  });
}
function bi() {
  let { me: e, saveAddress: t, deleteAddress: n, toast: r } = P(),
    [i, a] = (0, g.useState)(null),
    [o, s] = (0, g.useState)({}),
    [c, l] = (0, g.useState)(null);
  return (0, j.jsxs)(`div`, {
    children: [
      (0, j.jsxs)(`div`, {
        className: `mb-6 flex items-center justify-between`,
        children: [
          (0, j.jsx)(`h2`, { className: `text-2xl`, children: `Saved addresses` }),
          (0, j.jsxs)(R, {
            size: `sm`,
            onClick: () => {
              (s({}),
                a({
                  id: ``,
                  label: `Home`,
                  house: ``,
                  street: ``,
                  city: ``,
                  state: ``,
                  pin: ``,
                  country: `India`,
                }));
            },
            children: [(0, j.jsx)(on, { size: 15 }), `Add address`],
          }),
        ],
      }),
      e.addresses.length
        ? (0, j.jsx)(`div`, {
            className: `grid gap-4 sm:grid-cols-2`,
            children: e.addresses.map((e) =>
              (0, j.jsxs)(
                `div`,
                {
                  className: `rounded-2xl border border-line bg-card p-5`,
                  children: [
                    (0, j.jsxs)(`p`, {
                      className: `flex items-center gap-2 font-medium`,
                      children: [(0, j.jsx)(Gt, { size: 16, className: `text-wine` }), e.label || `Address`],
                    }),
                    (0, j.jsxs)(`p`, {
                      className: `mt-2 text-ink-soft`,
                      children: [
                        e.house,
                        `, `,
                        e.street,
                        (0, j.jsx)(`br`, {}),
                        e.city,
                        `, `,
                        e.state,
                        ` `,
                        e.pin,
                        (0, j.jsx)(`br`, {}),
                        e.country,
                      ],
                    }),
                    (0, j.jsxs)(`div`, {
                      className: `mt-4 flex gap-2`,
                      children: [
                        (0, j.jsxs)(R, {
                          size: `sm`,
                          variant: `outline`,
                          onClick: () => {
                            (s({}), a({ ...e }));
                          },
                          children: [(0, j.jsx)(tn, { size: 14 }), `Edit`],
                        }),
                        (0, j.jsxs)(R, {
                          size: `sm`,
                          variant: `ghost`,
                          onClick: () => l(e),
                          children: [(0, j.jsx)(An, { size: 14 }), `Delete`],
                        }),
                      ],
                    }),
                  ],
                },
                e.id,
              ),
            ),
          })
        : (0, j.jsx)(fr, {
            icon: Gt,
            title: `No saved addresses`,
            body: `Add one now, or save it during checkout.`,
          }),
      (0, j.jsx)(lr, {
        open: !!i,
        onClose: () => a(null),
        title: i?.id ? `Edit address` : `New address`,
        wide: !0,
        footer: (0, j.jsxs)(j.Fragment, {
          children: [
            (0, j.jsx)(R, { variant: `outline`, onClick: () => a(null), children: `Cancel` }),
            (0, j.jsx)(R, {
              onClick: () => {
                let e = ei(i);
                (s(e), Object.keys(e).length || (t(i), a(null), r(`Address saved.`)));
              },
              children: `Save address`,
            }),
          ],
        }),
        children:
          i &&
          (0, j.jsxs)(`div`, {
            className: `space-y-5 px-5 py-6 sm:px-7`,
            children: [
              (0, j.jsx)(z, {
                label: `Label`,
                hint: `e.g. Home, Office, Parents`,
                children: (0, j.jsx)(B, {
                  value: i.label,
                  onChange: (e) => a({ ...i, label: e.target.value }),
                }),
              }),
              (0, j.jsx)(ti, { a: i, set: a, errs: o }),
            ],
          }),
      }),
      (0, j.jsx)(ur, {
        open: !!c,
        onClose: () => l(null),
        title: `Delete this address?`,
        body: c ? `${c.house}, ${c.street}, ${c.city} will be removed from your account.` : ``,
        confirmLabel: `Delete address`,
        danger: !0,
        onConfirm: () => {
          (n(c.id), r(`Address deleted.`, { kind: `info` }));
        },
      }),
    ],
  });
}
function xi() {
  let { me: e, updateProfile: t, customers: n, toast: r } = P(),
    [i, a] = (0, g.useState)({ name: e.name, email: e.email, mobile: e.mobile }),
    [o, s] = (0, g.useState)({ current: ``, next: `` }),
    [c, l] = (0, g.useState)({});
  return (0, j.jsxs)(`div`, {
    className: `space-y-8`,
    children: [
      (0, j.jsxs)(`form`, {
        onSubmit: (a) => {
          a.preventDefault();
          let o = {};
          (i.name.trim().length < 2 && (o.name = `Enter your full name.`),
            Qr(i.email)
              ? n.some((t) => t.id !== e.id && t.email.toLowerCase() === i.email.trim().toLowerCase()) &&
                (o.email = `Another account uses this email.`)
              : (o.email = `Enter a valid email.`),
            $r(i.mobile) || (o.mobile = `Enter a valid 10-digit mobile number.`),
            l(o),
            Object.keys(o).length ||
              (t({ name: i.name.trim(), email: i.email.trim(), mobile: i.mobile.trim() }),
              r(`Personal information updated.`)));
        },
        noValidate: !0,
        className: `rounded-3xl border border-line bg-card p-6`,
        children: [
          (0, j.jsx)(`h2`, { className: `mb-5 text-2xl`, children: `Personal information` }),
          (0, j.jsxs)(`div`, {
            className: `grid gap-5 sm:grid-cols-2`,
            children: [
              (0, j.jsx)(z, {
                label: `Full name`,
                error: c.name,
                className: `sm:col-span-2`,
                children: (0, j.jsx)(B, {
                  value: i.name,
                  onChange: (e) => a({ ...i, name: e.target.value }),
                }),
              }),
              (0, j.jsx)(z, {
                label: `Email`,
                error: c.email,
                children: (0, j.jsx)(B, {
                  type: `email`,
                  value: i.email,
                  onChange: (e) => a({ ...i, email: e.target.value }),
                }),
              }),
              (0, j.jsx)(z, {
                label: `Mobile`,
                error: c.mobile,
                children: (0, j.jsx)(B, {
                  type: `tel`,
                  value: i.mobile,
                  onChange: (e) => a({ ...i, mobile: e.target.value }),
                }),
              }),
            ],
          }),
          (0, j.jsx)(R, { type: `submit`, className: `mt-6`, children: `Save changes` }),
        ],
      }),
      (0, j.jsxs)(`form`, {
        onSubmit: (n) => {
          n.preventDefault();
          let i = {};
          (o.current !== e.password && (i.current = `That isn't your current password.`),
            o.next.length < 6 && (i.next = `Use at least 6 characters.`),
            l(i),
            Object.keys(i).length ||
              (t({ password: o.next }), s({ current: ``, next: `` }), r(`Password changed.`)));
        },
        noValidate: !0,
        className: `rounded-3xl border border-line bg-card p-6`,
        children: [
          (0, j.jsx)(`h2`, { className: `mb-5 text-2xl`, children: `Change password` }),
          (0, j.jsxs)(`div`, {
            className: `grid gap-5 sm:grid-cols-2`,
            children: [
              (0, j.jsx)(z, {
                label: `Current password`,
                error: c.current,
                children: (0, j.jsx)(B, {
                  type: `password`,
                  value: o.current,
                  onChange: (e) => s({ ...o, current: e.target.value }),
                  autoComplete: `current-password`,
                }),
              }),
              (0, j.jsx)(z, {
                label: `New password`,
                error: c.next,
                children: (0, j.jsx)(B, {
                  type: `password`,
                  value: o.next,
                  onChange: (e) => s({ ...o, next: e.target.value }),
                  autoComplete: `new-password`,
                }),
              }),
            ],
          }),
          (0, j.jsx)(R, {
            type: `submit`,
            variant: `outline`,
            className: `mt-6`,
            children: `Update password`,
          }),
        ],
      }),
    ],
  });
}
function Si() {
  let { content: e, books: t } = P(),
    n = e.author,
    r = t.filter((e) => e.active),
    i = [
      [`2003`, `Begins teaching mathematics and English at a government secondary school.`],
      [`2011`, `Completes M.Ed.; starts training teachers in district-level workshops.`],
      [`2016`, `First book, a collection of classroom notes, is printed for 300 students.`],
      [`2021`, `Founds Inkwell & Chalk Press to publish independently.`],
      [
        `Today`,
        `${r.length} titles across education, academic writing, personal development and literature.`,
      ],
    ];
  return (0, j.jsxs)(`div`, {
    className: `pb-8 pt-8`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `wrap`,
        children: [
          (0, j.jsx)(mr, { items: [{ label: `Home`, href: `#home` }, { label: `About the Author` }] }),
          (0, j.jsxs)(`div`, {
            className: `grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20`,
            children: [
              (0, j.jsxs)(`div`, {
                children: [
                  (0, j.jsx)(`p`, {
                    className: `mb-3 font-serif text-xl italic text-wine`,
                    children: `About the author`,
                  }),
                  (0, j.jsx)(`h1`, { className: `text-[clamp(40px,5.6vw,64px)]`, children: n.name }),
                  (0, j.jsx)(`p`, { className: `mt-2 text-lg text-ink-faint`, children: n.role }),
                  (0, j.jsx)(`p`, {
                    className: `mt-7 text-[19px] leading-relaxed text-ink-soft`,
                    children: n.intro,
                  }),
                  (0, j.jsxs)(`div`, {
                    className: `mt-8 flex flex-wrap items-center gap-3`,
                    children: [
                      (0, j.jsxs)(R, {
                        href: `#books`,
                        children: [`Browse the books `, (0, j.jsx)(Le, { size: 16 })],
                      }),
                      (0, j.jsx)(R, { variant: `outline`, href: `#contact`, children: `Invite for a talk` }),
                    ],
                  }),
                  (0, j.jsx)(pr, {
                    className: `mt-6`,
                    children: `Placeholder biography — editable in Admin → Content`,
                  }),
                ],
              }),
              (0, j.jsx)(`div`, {
                className: `mx-auto w-full max-w-[400px] pr-4`,
                children: (0, j.jsx)(jr, { name: n.name }),
              }),
            ],
          }),
        ],
      }),
      (0, j.jsx)(`section`, {
        className: `band mt-12 bg-sand/70`,
        children: (0, j.jsx)(`div`, {
          className: `wrap grid gap-10 lg:grid-cols-3`,
          children: [
            [`Professional background`, n.background],
            [`Teaching experience`, n.teaching],
            [`Writing journey`, n.journey],
          ].map(([e, t]) =>
            (0, j.jsxs)(
              `div`,
              {
                className: `rounded-3xl bg-card p-7`,
                children: [
                  (0, j.jsx)(`h2`, { className: `text-[24px]`, children: e }),
                  (0, j.jsx)(`p`, { className: `mt-3 text-ink-soft`, children: t }),
                ],
              },
              e,
            ),
          ),
        }),
      }),
      (0, j.jsx)(`section`, {
        className: `band`,
        children: (0, j.jsxs)(`div`, {
          className: `wrap grid gap-14 lg:grid-cols-2`,
          children: [
            (0, j.jsxs)(`div`, {
              children: [
                (0, j.jsx)(`h2`, {
                  className: `text-[clamp(28px,3.4vw,40px)]`,
                  children: `A writing life, in brief`,
                }),
                (0, j.jsx)(`ol`, {
                  className: `mt-8 border-l border-line`,
                  children: i.map(([e, t]) =>
                    (0, j.jsxs)(
                      `li`,
                      {
                        className: `relative pb-7 pl-8 last:pb-0`,
                        children: [
                          (0, j.jsx)(`span`, {
                            className: `absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-paper bg-wine`,
                          }),
                          (0, j.jsx)(`p`, { className: `font-display text-xl text-wine`, children: e }),
                          (0, j.jsx)(`p`, { className: `mt-1 text-ink-soft`, children: t }),
                        ],
                      },
                      e,
                    ),
                  ),
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              children: [
                (0, j.jsx)(`h2`, { className: `text-[clamp(28px,3.4vw,40px)]`, children: `Achievements` }),
                (0, j.jsx)(`ul`, {
                  className: `mt-8 space-y-4`,
                  children: n.achievements.map((e) =>
                    (0, j.jsxs)(
                      `li`,
                      {
                        className: `flex gap-3 rounded-2xl border border-line bg-card px-5 py-4`,
                        children: [
                          (0, j.jsx)(qe, { size: 20, className: `mt-0.5 shrink-0 text-pine` }),
                          (0, j.jsx)(`span`, { children: e }),
                        ],
                      },
                      e,
                    ),
                  ),
                }),
                (0, j.jsxs)(`blockquote`, {
                  className: `mt-10 border-l-4 border-wine pl-6`,
                  children: [
                    (0, j.jsx)(cn, { size: 24, className: `mb-2 text-wine` }),
                    (0, j.jsx)(`p`, {
                      className: `font-serif text-[26px] italic leading-snug`,
                      children: n.philosophy,
                    }),
                    (0, j.jsx)(`footer`, {
                      className: `mt-3 text-sm text-ink-faint`,
                      children: `— On writing and teaching`,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      (0, j.jsx)(`section`, {
        className: `pb-20`,
        children: (0, j.jsxs)(`div`, {
          className: `wrap`,
          children: [
            (0, j.jsxs)(`h2`, {
              className: `mb-8 text-[clamp(28px,3.4vw,38px)]`,
              children: [`Books by `, n.name.replace(/^Dr\.\s*/, ``)],
            }),
            (0, j.jsx)(`div`, {
              className: `grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4`,
              children: r.slice(0, 4).map((e) => (0, j.jsx)(kr, { book: e, compact: !0 }, e.id)),
            }),
          ],
        }),
      }),
      (0, j.jsx)(zr, {}),
    ],
  });
}
function Ci() {
  let { content: e } = P(),
    [t, n] = (0, g.useState)(`All`),
    r = [...e.articles].sort((e, t) => t.date.localeCompare(e.date)),
    i = [`All`, ...new Set(r.map((e) => e.tag))],
    a = r.filter((e) => t === `All` || e.tag === t);
  return (0, j.jsxs)(`div`, {
    className: `wrap pb-24 pt-8`,
    children: [
      (0, j.jsx)(mr, { items: [{ label: `Home`, href: `#home` }, { label: `Articles & Insights` }] }),
      (0, j.jsx)(`h1`, { className: `text-[clamp(36px,5vw,56px)]`, children: `Articles & Insights` }),
      (0, j.jsx)(`p`, {
        className: `mt-3 max-w-2xl text-[17px] text-ink-soft`,
        children: `Essays on reading, teaching, learning and independent publishing.`,
      }),
      (0, j.jsx)(`div`, {
        className: `my-8 flex flex-wrap gap-2`,
        children: i.map((e) =>
          (0, j.jsx)(
            `button`,
            {
              onClick: () => n(e),
              "aria-pressed": t === e,
              className: `rounded-full border px-4 py-2 text-[15px] ${t === e ? `border-ink bg-ink text-paper` : `border-line bg-white hover:border-ink/40`}`,
              children: e,
            },
            e,
          ),
        ),
      }),
      a.length
        ? (0, j.jsx)(`div`, {
            className: `grid gap-6 md:grid-cols-2 lg:grid-cols-3`,
            children: a.map((e) => (0, j.jsx)(Lr, { a: e }, e.id)),
          })
        : (0, j.jsx)(fr, { icon: ht, title: `No articles yet` }),
    ],
  });
}
function wi({ slug: e }) {
  let { content: t, books: n } = P(),
    r = t.articles.find((t) => t.slug === e);
  if (!r)
    return (0, j.jsx)(`div`, {
      className: `wrap py-24`,
      children: (0, j.jsx)(fr, {
        icon: ht,
        title: `Article not found`,
        action: (0, j.jsx)(R, { href: `#articles`, children: `All articles` }),
      }),
    });
  let i = t.articles.filter((e) => e.id !== r.id).slice(0, 2),
    a = n.filter((e) => e.active)[r.title.length % n.filter((e) => e.active).length];
  return (0, j.jsxs)(`div`, {
    className: `pb-24 pt-8`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `wrap max-w-[860px]`,
        children: [
          (0, j.jsxs)(`a`, {
            href: `#articles`,
            className: `mb-8 inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-wine`,
            children: [(0, j.jsx)(Fe, { size: 16 }), `All articles`],
          }),
          (0, j.jsxs)(`p`, {
            className: `text-sm text-ink-faint`,
            children: [
              (0, j.jsx)(`span`, { className: `font-medium text-wine`, children: r.tag }),
              ` · `,
              N(r.date),
              ` · `,
              r.readMins,
              ` min read`,
            ],
          }),
          (0, j.jsx)(`h1`, { className: `mt-3 text-[clamp(36px,5vw,58px)]`, children: r.title }),
          (0, j.jsx)(`p`, {
            className: `mt-4 font-serif text-[24px] italic leading-snug text-ink-soft`,
            children: r.excerpt,
          }),
          (0, j.jsxs)(`p`, {
            className: `mt-6 text-sm`,
            children: [
              `By `,
              (0, j.jsx)(`a`, {
                href: `#about`,
                className: `font-medium hover:text-wine`,
                children: t.author.name,
              }),
            ],
          }),
        ],
      }),
      (0, j.jsx)(`div`, {
        className: `wrap mt-10 max-w-[1040px]`,
        children: (0, j.jsx)(`div`, {
          className: `overflow-hidden rounded-[28px]`,
          children: (0, j.jsx)(Ar, { art: r.art }),
        }),
      }),
      (0, j.jsx)(`article`, {
        className: `wrap prose-book mt-12 max-w-[720px] font-serif text-[21px] leading-[1.7]`,
        children: r.body.map((e, t) => (0, j.jsx)(`p`, { children: e }, t)),
      }),
      a &&
        (0, j.jsx)(`div`, {
          className: `wrap mt-14 max-w-[720px]`,
          children: (0, j.jsxs)(`a`, {
            href: `#book-` + a.slug,
            className: `flex items-center gap-5 rounded-3xl bg-sand p-5 transition-colors hover:bg-sand-deep`,
            children: [
              (0, j.jsx)(`div`, {
                className: `w-16 shrink-0 book-shadow`,
                children: (0, j.jsx)(Ti, { book: a }),
              }),
              (0, j.jsxs)(`div`, {
                className: `flex-1`,
                children: [
                  (0, j.jsx)(`p`, { className: `text-sm text-ink-faint`, children: `From the bookshop` }),
                  (0, j.jsx)(`p`, { className: `font-display text-xl`, children: a.title }),
                  (0, j.jsx)(`p`, { className: `text-sm text-ink-soft price`, children: M(a.price) }),
                ],
              }),
              (0, j.jsx)(Le, { className: `text-wine` }),
            ],
          }),
        }),
      i.length > 0 &&
        (0, j.jsxs)(`section`, {
          className: `wrap mt-20`,
          children: [
            (0, j.jsx)(`h2`, { className: `mb-8 text-3xl`, children: `Keep reading` }),
            (0, j.jsx)(`div`, {
              className: `grid gap-6 md:grid-cols-2`,
              children: i.map((e) => (0, j.jsx)(Lr, { a: e }, e.id)),
            }),
          ],
        }),
    ],
  });
}
var Ti = ({ book: e }) => (0, j.jsx)(yr, { book: e });
function Ei() {
  let { content: e, sendMessage: t } = P(),
    n = e.contact,
    r = { name: ``, email: ``, topic: `General enquiry`, message: `` },
    [i, a] = (0, g.useState)(r),
    [o, s] = (0, g.useState)({}),
    [c, l] = (0, g.useState)(!1);
  return (0, j.jsxs)(`div`, {
    className: `wrap pb-24 pt-8`,
    children: [
      (0, j.jsx)(mr, { items: [{ label: `Home`, href: `#home` }, { label: `Contact` }] }),
      (0, j.jsxs)(`div`, {
        className: `grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`,
        children: [
          (0, j.jsxs)(`div`, {
            children: [
              (0, j.jsx)(`h1`, { className: `text-[clamp(36px,5vw,56px)]`, children: `Let's talk books` }),
              (0, j.jsx)(`p`, {
                className: `mt-4 text-[17px] text-ink-soft`,
                children: `For orders, bulk purchases for schools and colleges, workshop invitations or a note about a book you've read — write in. Every message is read personally.`,
              }),
              (0, j.jsx)(`ul`, {
                className: `mt-10 space-y-5`,
                children: [
                  [Wt, `Email`, n.email],
                  [rn, `Phone`, n.phone],
                  [Gt, `Studio`, n.address],
                  [rt, `Hours`, n.hours],
                ].map(([e, t, n]) =>
                  (0, j.jsxs)(
                    `li`,
                    {
                      className: `flex gap-4`,
                      children: [
                        (0, j.jsx)(`span`, {
                          className: `grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand text-wine`,
                          children: (0, j.jsx)(e, { size: 19 }),
                        }),
                        (0, j.jsxs)(`span`, {
                          children: [
                            (0, j.jsx)(`span`, { className: `block text-sm text-ink-faint`, children: t }),
                            (0, j.jsx)(`span`, { className: `font-medium break-words`, children: n }),
                          ],
                        }),
                      ],
                    },
                    t,
                  ),
                ),
              }),
              (0, j.jsxs)(`div`, {
                className: `mt-10 rounded-3xl bg-pine p-7 text-paper`,
                children: [
                  (0, j.jsx)(`h2`, { className: `text-2xl text-paper`, children: `Schools & colleges` }),
                  (0, j.jsx)(`p`, {
                    className: `mt-2 text-paper/80`,
                    children: `Special pricing on 25+ copies, with invoices for institutions. Mention “bulk order” in your message.`,
                  }),
                ],
              }),
            ],
          }),
          (0, j.jsx)(`div`, {
            className: `rounded-[32px] border border-line bg-card p-6 sm:p-9`,
            children: c
              ? (0, j.jsxs)(`div`, {
                  className: `py-12 text-center`,
                  children: [
                    (0, j.jsx)(`span`, {
                      className: `mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#E3EDE6] text-pine`,
                      children: (0, j.jsx)(qe, { size: 30 }),
                    }),
                    (0, j.jsx)(`h2`, { className: `mt-5 text-3xl`, children: `Message received` }),
                    (0, j.jsx)(`p`, {
                      className: `mx-auto mt-3 max-w-sm text-ink-soft`,
                      children: `Thank you for writing. You can expect a reply within two working days. (Prototype: no email is actually sent.)`,
                    }),
                    (0, j.jsx)(R, {
                      variant: `outline`,
                      className: `mt-7`,
                      onClick: () => l(!1),
                      children: `Send another message`,
                    }),
                  ],
                })
              : (0, j.jsxs)(`form`, {
                  onSubmit: (e) => {
                    e.preventDefault();
                    let n = {};
                    (i.name.trim() || (n.name = `Please tell us your name.`),
                      /^\S+@\S+\.\S+$/.test(i.email.trim()) || (n.email = `Enter a valid email address.`),
                      i.message.trim().length < 10 && (n.message = `Your message is a little short.`),
                      s(n),
                      Object.keys(n).length || (t(i), l(!0), a(r)));
                  },
                  noValidate: !0,
                  className: `grid gap-5`,
                  children: [
                    (0, j.jsx)(`h2`, { className: `text-2xl`, children: `Send a message` }),
                    (0, j.jsxs)(`div`, {
                      className: `grid gap-5 sm:grid-cols-2`,
                      children: [
                        (0, j.jsx)(z, {
                          label: `Your name`,
                          required: !0,
                          error: o.name,
                          children: (0, j.jsx)(B, {
                            value: i.name,
                            onChange: (e) => a({ ...i, name: e.target.value }),
                            autoComplete: `name`,
                          }),
                        }),
                        (0, j.jsx)(z, {
                          label: `Email`,
                          required: !0,
                          error: o.email,
                          children: (0, j.jsx)(B, {
                            type: `email`,
                            value: i.email,
                            onChange: (e) => a({ ...i, email: e.target.value }),
                            autoComplete: `email`,
                          }),
                        }),
                      ],
                    }),
                    (0, j.jsx)(z, {
                      label: `Topic`,
                      children: (0, j.jsx)(er, {
                        value: i.topic,
                        onChange: (e) => a({ ...i, topic: e.target.value }),
                        children: [
                          `General enquiry`,
                          `An existing order`,
                          `Bulk / institutional order`,
                          `Workshop or talk invitation`,
                          `Feedback on a book`,
                        ].map((e) => (0, j.jsx)(`option`, { children: e }, e)),
                      }),
                    }),
                    (0, j.jsx)(z, {
                      label: `Message`,
                      required: !0,
                      error: o.message,
                      children: (0, j.jsx)($n, {
                        rows: 6,
                        value: i.message,
                        onChange: (e) => a({ ...i, message: e.target.value }),
                      }),
                    }),
                    (0, j.jsx)(R, {
                      type: `submit`,
                      size: `lg`,
                      className: `justify-self-start`,
                      children: `Send message`,
                    }),
                  ],
                }),
          }),
        ],
      }),
    ],
  });
}
function Di({ which: e }) {
  let { settings: t, content: n } = P(),
    r = ie[e];
  if (!r)
    return (0, j.jsx)(`div`, {
      className: `wrap py-24`,
      children: (0, j.jsx)(fr, {
        icon: ht,
        title: `Page not found`,
        action: (0, j.jsx)(R, { href: `#home`, children: `Go home` }),
      }),
    });
  let i =
    e === `shipping`
      ? [
          `Delivery is free on orders of ${M(t.freeShippingAbove)} or more after discounts. Below that, shipping is ${M(t.baseShipping)} for the first book plus ${M(t.perExtraBook)} for each additional book.`,
          `Cash on Delivery carries a handling fee of ${M(t.codFee)}.`,
        ]
      : [];
  return (0, j.jsxs)(`div`, {
    className: `wrap max-w-[780px] pb-24 pt-8`,
    children: [
      (0, j.jsx)(mr, { items: [{ label: `Home`, href: `#home` }, { label: r.title }] }),
      (0, j.jsx)(`h1`, { className: `text-[clamp(34px,4.6vw,50px)]`, children: r.title }),
      (0, j.jsx)(pr, { className: `mt-4`, children: `Sample policy text — have it reviewed before launch` }),
      (0, j.jsx)(`div`, {
        className: `mt-8 space-y-5 text-[17px] leading-relaxed text-ink-soft`,
        children: [...i, ...r.body].map((e, t) => (0, j.jsx)(`p`, { children: e }, t)),
      }),
      (0, j.jsxs)(`p`, {
        className: `mt-10 text-ink-soft`,
        children: [
          `Questions? Write to `,
          (0, j.jsx)(`span`, { className: `font-medium text-ink`, children: n.contact.email }),
          `.`,
        ],
      }),
    ],
  });
}
function Oi() {
  let { orders: e } = P(),
    [t, n] = (0, g.useState)(``),
    [r, i] = (0, g.useState)(``),
    [a, o] = (0, g.useState)(null);
  return (0, j.jsxs)(`div`, {
    className: `wrap max-w-[760px] pb-24 pt-8`,
    children: [
      (0, j.jsx)(mr, { items: [{ label: `Home`, href: `#home` }, { label: `Track an order` }] }),
      (0, j.jsx)(`h1`, { className: `text-[clamp(34px,4.6vw,50px)]`, children: `Track your order` }),
      (0, j.jsxs)(`p`, {
        className: `mt-3 text-ink-soft`,
        children: [
          `Enter the order number from your confirmation and the email you used at checkout. Signed-in customers can also see every order under `,
          (0, j.jsx)(`a`, {
            href: `#account-orders`,
            className: `text-wine hover:underline`,
            children: `My account`,
          }),
          `.`,
        ],
      }),
      (0, j.jsxs)(`form`, {
        onSubmit: (n) => {
          n.preventDefault();
          let i = e.find(
            (e) =>
              e.id.toUpperCase() === t.trim().toUpperCase() &&
              e.customer.email.toLowerCase() === r.trim().toLowerCase(),
          );
          o(i || `none`);
        },
        className: `mt-8 grid gap-4 rounded-3xl border border-line bg-card p-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end`,
        children: [
          (0, j.jsx)(z, {
            label: `Order number`,
            children: (0, j.jsx)(B, {
              value: t,
              onChange: (e) => n(e.target.value),
              placeholder: `IC-261210-AB12`,
              required: !0,
            }),
          }),
          (0, j.jsx)(z, {
            label: `Email`,
            children: (0, j.jsx)(B, {
              type: `email`,
              value: r,
              onChange: (e) => i(e.target.value),
              required: !0,
            }),
          }),
          (0, j.jsxs)(R, { type: `submit`, children: [(0, j.jsx)(mn, { size: 16 }), `Track`] }),
        ],
      }),
      a === `none` &&
        (0, j.jsx)(`p`, {
          className: `mt-6 rounded-2xl bg-[#F5DEDE] px-5 py-4 text-[#7f2323]`,
          children: `We couldn't find an order with those details. Check the order number and email and try again.`,
        }),
      a &&
        a !== `none` &&
        (0, j.jsxs)(`div`, {
          className: `mt-8 rounded-3xl border border-line bg-card p-6`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-2`,
              children: [
                (0, j.jsxs)(`p`, { className: `font-display text-2xl`, children: [`Order `, a.id] }),
                (0, j.jsxs)(`span`, {
                  className: `text-sm text-ink-faint`,
                  children: [`Placed `, N(a.date)],
                }),
              ],
            }),
            (0, j.jsx)(`p`, {
              className: `mt-1 text-ink-soft`,
              children: a.items.map((e) => `${e.title} × ${e.qty}`).join(`, `),
            }),
            (0, j.jsx)(`div`, { className: `mt-6`, children: (0, j.jsx)(li, { order: a }) }),
          ],
        }),
    ],
  });
}
function ki() {
  return (0, j.jsx)(`div`, {
    className: `wrap py-24`,
    children: (0, j.jsx)(fr, {
      icon: $t,
      title: `We couldn't find that page`,
      body: `The link may be out of date.`,
      action: (0, j.jsx)(R, { href: `#home`, children: `Back to the homepage` }),
    }),
  });
}
var H = `py-3 pr-4 text-left text-[13px] font-medium text-ink-faint whitespace-nowrap`,
  U = `py-3 pr-4 align-middle`;
function Ai({ children: e }) {
  return (0, j.jsx)(`div`, { className: `mb-5 flex flex-wrap items-center gap-3`, children: e });
}
function ji({ value: e, onChange: t, placeholder: n }) {
  return (0, j.jsxs)(`div`, {
    className: `relative min-w-[220px] flex-1 sm:max-w-sm`,
    children: [
      (0, j.jsx)(mn, {
        size: 17,
        className: `pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint`,
      }),
      (0, j.jsx)(`input`, {
        value: e,
        onChange: (e) => t(e.target.value),
        placeholder: n,
        "aria-label": n,
        className: `h-11 w-full rounded-xl border border-line bg-white pl-10 pr-3 outline-none focus:border-pine focus:ring-2 focus:ring-pine/15`,
      }),
    ],
  });
}
function Mi() {
  let { toast: e } = P();
  return async (t, n = `Data`) => {
    try {
      (await navigator.clipboard.writeText(t), e(`${n} copied as CSV — paste into Excel or Google Sheets.`));
    } catch {
      e(`Copying isn't allowed in this viewer.`, { kind: `error` });
    }
  };
}
var Ni = (e) =>
    e.map((e) =>
      e
        .map((e) => {
          let t = String(e ?? ``);
          return /[",\n]/.test(t) ? `"${t.replace(/"/g, `""`)}"` : t;
        })
        .join(`,`),
    ).join(`
`),
  Pi = [`arch`, `grid`, `envelope`, `rain`, `circles`, `lines`, `sun`, `river`, `orbit`, `columns`, `frame`],
  Fi = (e) =>
    e
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, `-`)
      .replace(/^-|-$/g, ``) || `book`;
function Ii() {
  return {
    id: ce(`b`),
    slug: ``,
    title: ``,
    subtitle: ``,
    category: `education`,
    price: ``,
    mrp: ``,
    isbn: `978-93-00000-`,
    pages: ``,
    language: `English`,
    edition: `First edition, ` + new Date().getFullYear(),
    publishedAt: new Date().toISOString().slice(0, 10),
    stock: 10,
    sku: ``,
    featured: !1,
    active: !0,
    format: `Paperback`,
    publisher: `Inkwell & Chalk Press`,
    cover: { bg: `#304C40`, ink: `#F3EDE2`, accent: `#D9B26F`, motif: `frame` },
    coverImage: null,
    synopsis: ``,
    description: [],
    outcomes: [],
    audience: ``,
    sample: { chapter: `Chapter One`, pages: [] },
    reviews: [],
  };
}
function Li(e) {
  return {
    ...e,
    publisher: e.publisher || `Inkwell & Chalk Press`,
    format: e.format || `Paperback`,
    descriptionText: e.description.join(`

`),
    outcomesText: e.outcomes.join(`
`),
    sampleText: e.sample.pages.flat().join(`

`),
    sampleChapter: e.sample.chapter,
  };
}
function Ri({ initial: e, onClose: t }) {
  let { saveBook: n, books: r, content: i, setContent: a, toast: o } = P(),
    [s, c] = (0, g.useState)(() => Li(e)),
    [l, u] = (0, g.useState)({}),
    d = !r.some((t) => t.id === e.id),
    f = (0, g.useRef)(),
    p = i.featuredIds.includes(s.id),
    [m, h] = (0, g.useState)(p),
    _ = (e, t) => ({
      value: s[e] ?? ``,
      onChange: (n) => c({ ...s, [e]: t ? n.target.value.replace(/[^\d]/g, ``) : n.target.value }),
    }),
    v = (e) => {
      let t = e.target.files?.[0];
      if (!t) return;
      if (!t.type.startsWith(`image/`)) return o(`Please choose an image file.`, { kind: `error` });
      let n = new FileReader();
      ((n.onload = () => {
        let e = new Image();
        ((e.onload = () => {
          let t = Math.min(480, e.width),
            n = Math.round((e.height / e.width) * t),
            r = document.createElement(`canvas`);
          ((r.width = t),
            (r.height = n),
            r.getContext(`2d`).drawImage(e, 0, 0, t, n),
            c((e) => ({ ...e, coverImage: r.toDataURL(`image/jpeg`, 0.82) })));
        }),
          (e.onerror = () => o(`That image couldn't be read.`, { kind: `error` })),
          (e.src = n.result));
      }),
        n.readAsDataURL(t),
        (e.target.value = ``));
    };
  return (0, j.jsx)(lr, {
    open: !0,
    onClose: t,
    title: d ? `Add a new book` : `Edit “${e.title}”`,
    wide: !0,
    footer: (0, j.jsxs)(j.Fragment, {
      children: [
        (0, j.jsx)(R, { variant: `outline`, onClick: t, children: `Cancel` }),
        (0, j.jsx)(R, {
          onClick: () => {
            let c = {};
            if (
              (s.title.trim() || (c.title = `A title is required.`),
              +s.price > 0 || (c.price = `Enter a selling price.`),
              +s.mrp > 0
                ? +s.mrp < +s.price && (c.mrp = `MRP can't be lower than the selling price.`)
                : (c.mrp = `Enter the MRP.`),
              (s.stock === `` || +s.stock < 0) && (c.stock = `Enter stock (0 or more).`),
              s.synopsis.trim() || (c.synopsis = `Add a short synopsis.`),
              /^[\d-]{10,17}$/.test(s.isbn.trim()) || (c.isbn = `Use digits and hyphens (ISBN-13).`),
              u(c),
              Object.keys(c).length)
            ) {
              o(`Please fix the highlighted fields.`, { kind: `error` });
              return;
            }
            let l = s.slug || Fi(s.title),
              f = 2,
              h = l;
            for (; r.some((e) => e.slug === l && e.id !== s.id);) l = `${h}-${f++}`;
            let g = s.sampleText
                .split(/\n\s*\n/)
                .map((e) => e.trim())
                .filter(Boolean),
              _ = [];
            for (let e = 0; e < g.length; e += 2) _.push(g.slice(e, e + 2));
            let v = {
              ...e,
              ...s,
              slug: l,
              title: s.title.trim(),
              subtitle: s.subtitle.trim(),
              price: +s.price,
              mrp: +s.mrp,
              stock: +s.stock,
              pages: +s.pages || 0,
              sku:
                s.sku.trim() ||
                `IC-${s.category.slice(0, 3).toUpperCase()}-${String(r.length + 1).padStart(3, `0`)}`,
              description: s.descriptionText
                .split(/\n\s*\n/)
                .map((e) => e.trim())
                .filter(Boolean),
              outcomes: s.outcomesText
                .split(
                  `
`,
                )
                .map((e) => e.trim())
                .filter(Boolean),
              sample: { chapter: s.sampleChapter.trim() || `Sample chapter`, pages: _ },
            };
            ([`descriptionText`, `outcomesText`, `sampleText`, `sampleChapter`].forEach((e) => delete v[e]),
              n(v),
              m !== p &&
                a({ featuredIds: m ? [...i.featuredIds, v.id] : i.featuredIds.filter((e) => e !== v.id) }),
              o(d ? `“${v.title}” added to the catalogue.` : `“${v.title}” updated.`),
              t());
          },
          children: d ? `Add book` : `Save changes`,
        }),
      ],
    }),
    children: (0, j.jsxs)(`div`, {
      className: `grid gap-8 px-5 py-6 sm:px-7 md:grid-cols-[200px_1fr]`,
      children: [
        (0, j.jsxs)(`div`, {
          children: [
            (0, j.jsx)(`p`, { className: `mb-2 text-sm font-medium`, children: `Cover` }),
            (0, j.jsx)(`div`, {
              className: `book-shadow`,
              children: (0, j.jsx)(yr, { book: { ...s, title: s.title || `Book title` } }),
            }),
            (0, j.jsx)(`input`, {
              ref: f,
              type: `file`,
              accept: `image/*`,
              className: `hidden`,
              onChange: v,
            }),
            (0, j.jsxs)(`div`, {
              className: `mt-4 grid gap-2`,
              children: [
                (0, j.jsxs)(R, {
                  size: `sm`,
                  variant: `outline`,
                  onClick: () => f.current.click(),
                  children: [(0, j.jsx)(Rn, { size: 15 }), `Upload cover image`],
                }),
                s.coverImage &&
                  (0, j.jsxs)(R, {
                    size: `sm`,
                    variant: `ghost`,
                    onClick: () => c({ ...s, coverImage: null }),
                    children: [(0, j.jsx)(wt, { size: 15 }), `Use designed cover`],
                  }),
              ],
            }),
            !s.coverImage &&
              (0, j.jsxs)(`div`, {
                className: `mt-4 space-y-3 rounded-xl bg-sand/70 p-3`,
                children: [
                  (0, j.jsx)(`p`, { className: `text-[13px] font-medium`, children: `Designed cover` }),
                  (0, j.jsx)(`div`, {
                    className: `flex gap-2`,
                    children: [
                      [`bg`, `Background`],
                      [`ink`, `Text`],
                      [`accent`, `Accent`],
                    ].map(([e, t]) =>
                      (0, j.jsxs)(
                        `label`,
                        {
                          className: `flex flex-1 flex-col items-center gap-1 text-[11px] text-ink-faint`,
                          children: [
                            (0, j.jsx)(`input`, {
                              type: `color`,
                              value: s.cover[e],
                              onChange: (t) => c({ ...s, cover: { ...s.cover, [e]: t.target.value } }),
                              className: `h-9 w-full cursor-pointer rounded border border-line bg-white`,
                              "aria-label": `${t} colour`,
                            }),
                            t,
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, j.jsx)(er, {
                    value: s.cover.motif,
                    onChange: (e) => c({ ...s, cover: { ...s.cover, motif: e.target.value } }),
                    "aria-label": `Cover motif`,
                    className: `!h-9 text-sm`,
                    children: Pi.map((e) =>
                      (0, j.jsxs)(
                        `option`,
                        { value: e, children: [e[0].toUpperCase() + e.slice(1), ` motif`] },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
            (0, j.jsxs)(`div`, {
              className: `mt-5 space-y-2.5 text-[15px]`,
              children: [
                (0, j.jsxs)(`label`, {
                  className: `flex items-center gap-2.5`,
                  children: [
                    (0, j.jsx)(`input`, {
                      type: `checkbox`,
                      checked: s.active,
                      onChange: (e) => c({ ...s, active: e.target.checked }),
                      className: `h-4 w-4 accent-[#304C40]`,
                    }),
                    `Published`,
                  ],
                }),
                (0, j.jsxs)(`label`, {
                  className: `flex items-center gap-2.5`,
                  children: [
                    (0, j.jsx)(`input`, {
                      type: `checkbox`,
                      checked: m,
                      onChange: (e) => h(e.target.checked),
                      className: `h-4 w-4 accent-[#304C40]`,
                    }),
                    `Featured on homepage`,
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, j.jsxs)(`div`, {
          className: `space-y-5`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: [
                (0, j.jsx)(z, {
                  label: `Title`,
                  required: !0,
                  error: l.title,
                  className: `sm:col-span-2`,
                  children: (0, j.jsx)(B, { ..._(`title`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Subtitle`,
                  className: `sm:col-span-2`,
                  children: (0, j.jsx)(B, { ..._(`subtitle`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Category`,
                  children: (0, j.jsx)(er, {
                    ..._(`category`),
                    children: T.map((e) => (0, j.jsx)(`option`, { value: e.id, children: e.name }, e.id)),
                  }),
                }),
                (0, j.jsx)(z, {
                  label: `Format`,
                  children: (0, j.jsx)(er, {
                    ..._(`format`),
                    children: [`Paperback`, `Hardcover`].map((e) => (0, j.jsx)(`option`, { children: e }, e)),
                  }),
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-3`,
              children: [
                (0, j.jsx)(z, {
                  label: `Selling price (₹)`,
                  required: !0,
                  error: l.price,
                  children: (0, j.jsx)(B, { inputMode: `numeric`, ..._(`price`, !0) }),
                }),
                (0, j.jsx)(z, {
                  label: `MRP (₹)`,
                  required: !0,
                  error: l.mrp,
                  children: (0, j.jsx)(B, { inputMode: `numeric`, ..._(`mrp`, !0) }),
                }),
                (0, j.jsx)(z, {
                  label: `Stock`,
                  required: !0,
                  error: l.stock,
                  children: (0, j.jsx)(B, { inputMode: `numeric`, ..._(`stock`, !0) }),
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-3`,
              children: [
                (0, j.jsx)(z, {
                  label: `ISBN`,
                  required: !0,
                  error: l.isbn,
                  children: (0, j.jsx)(B, { ..._(`isbn`) }),
                }),
                (0, j.jsx)(z, {
                  label: `SKU`,
                  hint: `Auto-filled if empty`,
                  children: (0, j.jsx)(B, { ..._(`sku`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Pages`,
                  children: (0, j.jsx)(B, { inputMode: `numeric`, ..._(`pages`, !0) }),
                }),
                (0, j.jsx)(z, { label: `Language`, children: (0, j.jsx)(B, { ..._(`language`) }) }),
                (0, j.jsx)(z, { label: `Edition`, children: (0, j.jsx)(B, { ..._(`edition`) }) }),
                (0, j.jsx)(z, {
                  label: `Publication date`,
                  children: (0, j.jsx)(B, { type: `date`, ..._(`publishedAt`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Publisher`,
                  className: `sm:col-span-3`,
                  children: (0, j.jsx)(B, { ..._(`publisher`) }),
                }),
              ],
            }),
            (0, j.jsx)(z, {
              label: `Synopsis`,
              required: !0,
              error: l.synopsis,
              hint: `One or two sentences shown on cards and at the top of the book page.`,
              children: (0, j.jsx)($n, { rows: 3, className: `!min-h-[84px]`, ..._(`synopsis`) }),
            }),
            (0, j.jsx)(z, {
              label: `Detailed description`,
              hint: `Separate paragraphs with a blank line.`,
              children: (0, j.jsx)($n, { rows: 5, ..._(`descriptionText`) }),
            }),
            (0, j.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: [
                (0, j.jsx)(z, {
                  label: `Key learning outcomes`,
                  hint: `One per line.`,
                  children: (0, j.jsx)($n, { rows: 4, ..._(`outcomesText`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Intended audience`,
                  children: (0, j.jsx)($n, { rows: 4, ..._(`audience`) }),
                }),
              ],
            }),
            (0, j.jsx)(z, {
              label: `Sample chapter title`,
              children: (0, j.jsx)(B, { ..._(`sampleChapter`) }),
            }),
            (0, j.jsx)(z, {
              label: `Sample text`,
              hint: `Shown in the “Read a Sample” preview. Separate paragraphs with a blank line; every two paragraphs make a page.`,
              children: (0, j.jsx)($n, { rows: 6, ..._(`sampleText`) }),
            }),
          ],
        }),
      ],
    }),
  });
}
function zi() {
  let {
      books: e,
      orders: t,
      content: n,
      patchBook: r,
      deleteBook: i,
      setContent: a,
      settings: o,
      toast: s,
    } = P(),
    [c, l] = (0, g.useState)(``),
    [u, d] = (0, g.useState)(``),
    [f, p] = (0, g.useState)(``),
    [m, h] = (0, g.useState)(null),
    [_, v] = (0, g.useState)(null),
    y = (0, g.useMemo)(() => {
      let e = {};
      return (
        qi(t).forEach((t) =>
          t.items.forEach((t) => {
            e[t.bookId] = (e[t.bookId] || 0) + t.qty;
          }),
        ),
        e
      );
    }, [t]),
    b = e.filter(
      (e) =>
        (!c || (e.title + e.isbn + e.sku).toLowerCase().includes(c.toLowerCase())) &&
        (!u || e.category === u) &&
        (!f || (f === `live` ? e.active : !e.active)),
    ),
    x = (e) => {
      let t = n.featuredIds.includes(e.id);
      (a({ featuredIds: t ? n.featuredIds.filter((t) => t !== e.id) : [...n.featuredIds, e.id] }),
        s(t ? `Removed from homepage features.` : `Featured on the homepage.`, { kind: `info` }));
    };
  return (0, j.jsxs)(`div`, {
    children: [
      (0, j.jsxs)(Ai, {
        children: [
          (0, j.jsx)(ji, { value: c, onChange: l, placeholder: `Search title, ISBN or SKU` }),
          (0, j.jsxs)(er, {
            value: u,
            onChange: (e) => d(e.target.value),
            className: `!w-auto`,
            "aria-label": `Filter by category`,
            children: [
              (0, j.jsx)(`option`, { value: ``, children: `All categories` }),
              T.map((e) => (0, j.jsx)(`option`, { value: e.id, children: e.name }, e.id)),
            ],
          }),
          (0, j.jsxs)(er, {
            value: f,
            onChange: (e) => p(e.target.value),
            className: `!w-auto`,
            "aria-label": `Filter by status`,
            children: [
              (0, j.jsx)(`option`, { value: ``, children: `All statuses` }),
              (0, j.jsx)(`option`, { value: `live`, children: `Published` }),
              (0, j.jsx)(`option`, { value: `draft`, children: `Unpublished` }),
            ],
          }),
          (0, j.jsxs)(R, {
            className: `ml-auto`,
            onClick: () => h(Ii()),
            children: [(0, j.jsx)(on, { size: 17 }), `Add book`],
          }),
        ],
      }),
      (0, j.jsx)(K, {
        children: (0, j.jsxs)(`div`, {
          className: `-mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6`,
          children: [
            (0, j.jsxs)(`table`, {
              className: `w-full min-w-[860px] text-[14px]`,
              children: [
                (0, j.jsx)(`thead`, {
                  children: (0, j.jsxs)(`tr`, {
                    className: `border-b border-line`,
                    children: [
                      (0, j.jsx)(`th`, { className: H, children: `Book` }),
                      (0, j.jsx)(`th`, { className: H, children: `Category` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Price` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `MRP` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Stock` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Sold` }),
                      (0, j.jsx)(`th`, { className: H, children: `Status` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Actions` }),
                    ],
                  }),
                }),
                (0, j.jsx)(`tbody`, {
                  children: b.map((e) => {
                    let t = n.featuredIds.includes(e.id);
                    return (0, j.jsxs)(
                      `tr`,
                      {
                        className: `border-b border-line last:border-0 ${e.active ? `` : `opacity-60`}`,
                        children: [
                          (0, j.jsx)(`td`, {
                            className: U,
                            children: (0, j.jsxs)(`div`, {
                              className: `flex items-center gap-3`,
                              children: [
                                (0, j.jsx)(`div`, {
                                  className: `w-9 shrink-0`,
                                  children: (0, j.jsx)(yr, { book: e, showSpine: !1 }),
                                }),
                                (0, j.jsxs)(`div`, {
                                  children: [
                                    (0, j.jsx)(`a`, {
                                      href: `#book-` + e.slug,
                                      className: `font-medium hover:text-wine`,
                                      children: e.title,
                                    }),
                                    (0, j.jsxs)(`p`, {
                                      className: `text-[12px] text-ink-faint`,
                                      children: [e.sku, ` · ISBN `, e.isbn],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                          (0, j.jsx)(`td`, { className: U, children: Er(e.category) }),
                          (0, j.jsx)(`td`, { className: U + ` price text-right`, children: M(e.price) }),
                          (0, j.jsx)(`td`, {
                            className: U + ` price text-right text-ink-faint`,
                            children: M(e.mrp),
                          }),
                          (0, j.jsx)(`td`, {
                            className: U + ` text-right`,
                            children:
                              e.stock <= 0
                                ? (0, j.jsx)(nr, { tone: `red`, children: `0` })
                                : e.stock <= o.lowStockAt
                                  ? (0, j.jsx)(nr, { tone: `amber`, children: e.stock })
                                  : (0, j.jsx)(`span`, { className: `num`, children: e.stock }),
                          }),
                          (0, j.jsx)(`td`, { className: U + ` text-right num`, children: y[e.id] || 0 }),
                          (0, j.jsx)(`td`, {
                            className: U,
                            children: e.active
                              ? (0, j.jsx)(nr, { tone: `green`, children: `Published` })
                              : (0, j.jsx)(nr, { children: `Unpublished` }),
                          }),
                          (0, j.jsx)(`td`, {
                            className: U + ` text-right`,
                            children: (0, j.jsxs)(`div`, {
                              className: `flex justify-end gap-0.5`,
                              children: [
                                (0, j.jsx)(`button`, {
                                  title: t ? `Unfeature` : `Feature on homepage`,
                                  "aria-label": t ? `Unfeature` : `Feature on homepage`,
                                  onClick: () => x(e),
                                  className: `grid h-9 w-9 place-items-center rounded-full hover:bg-sand`,
                                  children: (0, j.jsx)(wn, {
                                    size: 16,
                                    className: t ? `fill-[#C08A2E] text-[#C08A2E]` : `text-ink-faint`,
                                  }),
                                }),
                                (0, j.jsx)(`button`, {
                                  title: e.active ? `Unpublish` : `Publish`,
                                  "aria-label": e.active ? `Unpublish` : `Publish`,
                                  onClick: () => {
                                    (r(e.id, { active: !e.active }),
                                      s(
                                        e.active
                                          ? `“${e.title}” is now hidden from the store.`
                                          : `“${e.title}” is live.`,
                                        { kind: `info` },
                                      ));
                                  },
                                  className: `grid h-9 w-9 place-items-center rounded-full hover:bg-sand`,
                                  children: e.active
                                    ? (0, j.jsx)(lt, { size: 16 })
                                    : (0, j.jsx)(dt, { size: 16 }),
                                }),
                                (0, j.jsx)(`button`, {
                                  title: `Edit`,
                                  "aria-label": `Edit`,
                                  onClick: () => h(e),
                                  className: `grid h-9 w-9 place-items-center rounded-full hover:bg-sand`,
                                  children: (0, j.jsx)(tn, { size: 16 }),
                                }),
                                (0, j.jsx)(`button`, {
                                  title: `Delete`,
                                  "aria-label": `Delete`,
                                  onClick: () => v(e),
                                  className: `grid h-9 w-9 place-items-center rounded-full text-[#9B2C2C] hover:bg-[#F5DEDE]`,
                                  children: (0, j.jsx)(An, { size: 16 }),
                                }),
                              ],
                            }),
                          }),
                        ],
                      },
                      e.id,
                    );
                  }),
                }),
              ],
            }),
            !b.length &&
              (0, j.jsx)(`p`, { className: `py-10 text-center text-ink-soft`, children: `No books match.` }),
          ],
        }),
      }),
      m && (0, j.jsx)(Ri, { initial: m, onClose: () => h(null) }),
      (0, j.jsx)(ur, {
        open: !!_,
        onClose: () => v(null),
        danger: !0,
        title: `Delete this book?`,
        confirmLabel: `Delete book`,
        body: _
          ? `“${_.title}” will be removed from the catalogue, carts and homepage features. Past orders keep their record. Unpublishing is a gentler alternative.`
          : ``,
        onConfirm: () => {
          (i(_.id), s(`“${_.title}” deleted.`, { kind: `info` }));
        },
      }),
    ],
  });
}
function Bi({ order: e, onClose: t }) {
  let { setOrderStatus: n, customers: r, toast: i } = P(),
    [a, o] = (0, g.useState)(!1),
    [s, c] = (0, g.useState)(e.status),
    l = r.find((t) => t.id === e.customerId);
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(lr, {
        open: !a,
        onClose: t,
        title: `Order ${e.id}`,
        wide: !0,
        footer: (0, j.jsxs)(j.Fragment, {
          children: [
            (0, j.jsxs)(R, {
              variant: `outline`,
              onClick: () => o(!0),
              children: [(0, j.jsx)(un, { size: 16 }), `Invoice`],
            }),
            (0, j.jsx)(R, { onClick: t, children: `Close` }),
          ],
        }),
        children: (0, j.jsxs)(`div`, {
          className: `space-y-6 px-5 py-6 sm:px-7`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-3`,
              children: [
                (0, j.jsxs)(`p`, {
                  className: `text-ink-soft`,
                  children: [`Placed `, se(e.date), ` · `, e.payment.label],
                }),
                (0, j.jsx)(ir, { status: e.status }),
              ],
            }),
            (0, j.jsx)(li, { order: e }),
            (0, j.jsxs)(`div`, {
              className: `flex flex-wrap items-end gap-3 rounded-2xl bg-sand/70 p-4`,
              children: [
                (0, j.jsx)(z, {
                  label: `Update status`,
                  className: `min-w-[200px] flex-1`,
                  children: (0, j.jsx)(er, {
                    value: s,
                    onChange: (e) => c(e.target.value),
                    children: E.map((e) => (0, j.jsx)(`option`, { children: e }, e)),
                  }),
                }),
                (0, j.jsx)(R, {
                  onClick: () => {
                    s !== e.status &&
                      (n(e.id, s),
                      i(
                        `Order ${e.id} marked ${s}.${(s === `Cancelled` || s === `Refunded`) && re.includes(e.status) ? ` Stock returned to inventory.` : ``}`,
                      ));
                  },
                  disabled: s === e.status,
                  children: `Save status`,
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: [
                (0, j.jsxs)(`div`, {
                  className: `rounded-2xl border border-line p-4 text-sm`,
                  children: [
                    (0, j.jsx)(`p`, { className: `mb-1 font-medium`, children: `Customer` }),
                    (0, j.jsxs)(`p`, {
                      children: [
                        e.customer.name,
                        ` `,
                        l
                          ? (0, j.jsx)(nr, { tone: `green`, children: `Account` })
                          : (0, j.jsx)(nr, { children: `Guest` }),
                      ],
                    }),
                    (0, j.jsxs)(`p`, {
                      className: `text-ink-soft`,
                      children: [e.customer.email, (0, j.jsx)(`br`, {}), e.customer.mobile],
                    }),
                  ],
                }),
                (0, j.jsxs)(`div`, {
                  className: `rounded-2xl border border-line p-4 text-sm`,
                  children: [
                    (0, j.jsx)(`p`, { className: `mb-1 font-medium`, children: `Ship to` }),
                    (0, j.jsx)(`p`, {
                      className: `text-ink-soft`,
                      children: [
                        e.address.house,
                        e.address.street,
                        e.address.city,
                        e.address.state,
                        e.address.pin,
                        e.address.country,
                      ].join(`, `),
                    }),
                    e.notes &&
                      (0, j.jsxs)(`p`, {
                        className: `mt-1 italic text-ink-faint`,
                        children: [`“`, e.notes, `”`],
                      }),
                  ],
                }),
              ],
            }),
            (0, j.jsxs)(`table`, {
              className: `w-full text-[14px]`,
              children: [
                (0, j.jsx)(`thead`, {
                  children: (0, j.jsxs)(`tr`, {
                    className: `border-b border-line`,
                    children: [
                      (0, j.jsx)(`th`, { className: H, children: `Book` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Qty` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Price` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right !pr-0`, children: `Amount` }),
                    ],
                  }),
                }),
                (0, j.jsx)(`tbody`, {
                  children: e.items.map((e) =>
                    (0, j.jsxs)(
                      `tr`,
                      {
                        className: `border-b border-line`,
                        children: [
                          (0, j.jsx)(`td`, { className: U, children: e.title }),
                          (0, j.jsx)(`td`, { className: U + ` text-right num`, children: e.qty }),
                          (0, j.jsx)(`td`, { className: U + ` price text-right`, children: M(e.price) }),
                          (0, j.jsx)(`td`, {
                            className: U + ` price text-right !pr-0`,
                            children: M(e.price * e.qty),
                          }),
                        ],
                      },
                      e.bookId,
                    ),
                  ),
                }),
                (0, j.jsxs)(`tfoot`, {
                  className: `text-[14px]`,
                  children: [
                    e.discount > 0 &&
                      (0, j.jsxs)(`tr`, {
                        children: [
                          (0, j.jsxs)(`td`, {
                            colSpan: 3,
                            className: `pt-3 text-right text-ink-soft`,
                            children: [`Discount (`, e.coupon, `)`],
                          }),
                          (0, j.jsxs)(`td`, {
                            className: `price pt-3 text-right`,
                            children: [`− `, M(e.discount)],
                          }),
                        ],
                      }),
                    (0, j.jsxs)(`tr`, {
                      children: [
                        (0, j.jsxs)(`td`, {
                          colSpan: 3,
                          className: `pt-1 text-right text-ink-soft`,
                          children: [`Shipping`, e.codFee ? ` + COD fee` : ``],
                        }),
                        (0, j.jsx)(`td`, {
                          className: `price pt-1 text-right`,
                          children: M(e.shipping + (e.codFee || 0)),
                        }),
                      ],
                    }),
                    (0, j.jsxs)(`tr`, {
                      children: [
                        (0, j.jsx)(`td`, {
                          colSpan: 3,
                          className: `pt-1 text-right font-semibold`,
                          children: `Total`,
                        }),
                        (0, j.jsx)(`td`, {
                          className: `price pt-1 text-right font-semibold`,
                          children: M(e.total),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              children: [
                (0, j.jsx)(`p`, { className: `mb-2 text-sm font-medium`, children: `Status history` }),
                (0, j.jsx)(`ul`, {
                  className: `space-y-1 text-sm text-ink-soft`,
                  children: [...e.history]
                    .reverse()
                    .map((e, t) =>
                      (0, j.jsxs)(
                        `li`,
                        {
                          className: `flex justify-between gap-4`,
                          children: [
                            (0, j.jsx)(`span`, { children: e.status }),
                            (0, j.jsx)(`span`, { className: `text-ink-faint`, children: se(e.date) }),
                          ],
                        },
                        t,
                      ),
                    ),
                }),
              ],
            }),
          ],
        }),
      }),
      (0, j.jsx)(lr, {
        open: a,
        onClose: () => o(!1),
        title: `Invoice preview`,
        wide: !0,
        footer: (0, j.jsx)(R, { variant: `outline`, onClick: () => o(!1), children: `Back` }),
        children: (0, j.jsx)(`div`, {
          className: `p-3 sm:p-6`,
          children: (0, j.jsx)(`div`, {
            className: `overflow-hidden rounded-xl border border-line`,
            children: (0, j.jsx)(ui, { order: e }),
          }),
        }),
      }),
    ],
  });
}
function Vi() {
  let { orders: e, setOrderStatus: t, toast: n } = P(),
    [r, i] = (0, g.useState)(``),
    [a, o] = (0, g.useState)(`All`),
    [s, c] = (0, g.useState)(null),
    l = Mi(),
    u = Object.fromEntries(E.map((t) => [t, e.filter((e) => e.status === t).length])),
    d = e.filter(
      (e) =>
        (a === `All` || e.status === a) &&
        (!r ||
          [e.id, e.customer.name, e.customer.email, e.customer.mobile]
            .join(` `)
            .toLowerCase()
            .includes(r.toLowerCase().trim())),
    ),
    f = e.find((e) => e.id === s);
  return (0, j.jsxs)(`div`, {
    children: [
      (0, j.jsxs)(Ai, {
        children: [
          (0, j.jsx)(ji, { value: r, onChange: i, placeholder: `Search order number, name or email` }),
          (0, j.jsxs)(R, {
            variant: `light`,
            className: `ml-auto`,
            onClick: () =>
              l(
                Ni([
                  [
                    `Order`,
                    `Date`,
                    `Customer`,
                    `Email`,
                    `Mobile`,
                    `City`,
                    `Items`,
                    `Total`,
                    `Payment`,
                    `Status`,
                  ],
                  ...d.map((e) => [
                    e.id,
                    N(e.date),
                    e.customer.name,
                    e.customer.email,
                    e.customer.mobile,
                    e.address.city,
                    e.items.map((e) => `${e.title} x${e.qty}`).join(`; `),
                    e.total,
                    e.payment.label,
                    e.status,
                  ]),
                ]),
                `Orders`,
              ),
            children: [(0, j.jsx)(at, { size: 16 }), `Copy CSV`],
          }),
        ],
      }),
      (0, j.jsx)(`div`, {
        className: `no-scrollbar -mx-1 mb-5 flex gap-2 overflow-x-auto px-1 pb-1`,
        children: [`All`, ...E].map((t) =>
          (0, j.jsxs)(
            `button`,
            {
              onClick: () => o(t),
              "aria-pressed": a === t,
              className: `shrink-0 rounded-full border px-3.5 py-1.5 text-sm ${a === t ? `border-ink bg-ink text-paper` : `border-line bg-white hover:border-ink/30`}`,
              children: [
                t,
                ` `,
                (0, j.jsx)(`span`, {
                  className: `num ${a === t ? `text-paper/60` : `text-ink-faint`}`,
                  children: t === `All` ? e.length : u[t],
                }),
              ],
            },
            t,
          ),
        ),
      }),
      (0, j.jsx)(K, {
        children: (0, j.jsxs)(`div`, {
          className: `-mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6`,
          children: [
            (0, j.jsxs)(`table`, {
              className: `w-full min-w-[900px] text-[14px]`,
              children: [
                (0, j.jsx)(`thead`, {
                  children: (0, j.jsxs)(`tr`, {
                    className: `border-b border-line`,
                    children: [
                      (0, j.jsx)(`th`, { className: H, children: `Order` }),
                      (0, j.jsx)(`th`, { className: H, children: `Date` }),
                      (0, j.jsx)(`th`, { className: H, children: `Customer` }),
                      (0, j.jsx)(`th`, { className: H, children: `Books` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Total` }),
                      (0, j.jsx)(`th`, { className: H, children: `Payment` }),
                      (0, j.jsx)(`th`, { className: H, children: `Status` }),
                      (0, j.jsx)(`th`, { className: H }),
                    ],
                  }),
                }),
                (0, j.jsx)(`tbody`, {
                  children: d.map((e) =>
                    (0, j.jsxs)(
                      `tr`,
                      {
                        className: `border-b border-line last:border-0 hover:bg-paper`,
                        children: [
                          (0, j.jsx)(`td`, {
                            className: U,
                            children: (0, j.jsx)(`button`, {
                              onClick: () => c(e.id),
                              className: `font-mono text-[13px] font-semibold hover:text-wine`,
                              children: e.id,
                            }),
                          }),
                          (0, j.jsx)(`td`, {
                            className: U + ` whitespace-nowrap text-ink-soft`,
                            children: N(e.date, { day: `numeric`, month: `short`, year: `2-digit` }),
                          }),
                          (0, j.jsxs)(`td`, {
                            className: U,
                            children: [
                              (0, j.jsx)(`p`, { children: e.customer.name }),
                              (0, j.jsx)(`p`, {
                                className: `text-[12px] text-ink-faint`,
                                children: e.address.city,
                              }),
                            ],
                          }),
                          (0, j.jsx)(`td`, {
                            className: U + ` max-w-[220px]`,
                            children: (0, j.jsx)(`p`, {
                              className: `truncate`,
                              title: e.items.map((e) => e.title).join(`, `),
                              children: e.items
                                .map((e) => `${e.title}${e.qty > 1 ? ` ×` + e.qty : ``}`)
                                .join(`, `),
                            }),
                          }),
                          (0, j.jsx)(`td`, {
                            className: U + ` price text-right font-medium`,
                            children: M(e.total),
                          }),
                          (0, j.jsx)(`td`, {
                            className: U + ` whitespace-nowrap text-ink-soft`,
                            children:
                              e.payment.method === `cod`
                                ? `COD`
                                : e.payment.method === `netbanking`
                                  ? `Net banking`
                                  : e.payment.method === `upi`
                                    ? `UPI`
                                    : `Card`,
                          }),
                          (0, j.jsx)(`td`, {
                            className: U,
                            children: (0, j.jsx)(`select`, {
                              value: e.status,
                              "aria-label": `Status of ${e.id}`,
                              onChange: (r) => {
                                (t(e.id, r.target.value), n(`${e.id} → ${r.target.value}`));
                              },
                              className: `h-8 cursor-pointer rounded-full border-0 pl-3 pr-7 text-xs font-medium outline-none ring-1 ring-inset ring-line ${{ amber: `bg-[#F6EAD3] text-[#7A5414]`, blue: `bg-[#E2EAF1] text-[#2D4D6A]`, wine: `bg-[#F3E4E5] text-wine`, green: `bg-[#E3EDE6] text-pine`, neutral: `bg-sand text-ink-soft`, red: `bg-[#F5DEDE] text-[#9B2C2C]` }[rr[e.status]]}`,
                              children: E.map((e) => (0, j.jsx)(`option`, { children: e }, e)),
                            }),
                          }),
                          (0, j.jsx)(`td`, {
                            className: U + ` text-right`,
                            children: (0, j.jsx)(R, {
                              size: `sm`,
                              variant: `ghost`,
                              onClick: () => c(e.id),
                              children: `View`,
                            }),
                          }),
                        ],
                      },
                      e.id,
                    ),
                  ),
                }),
              ],
            }),
            !d.length &&
              (0, j.jsx)(`p`, { className: `py-10 text-center text-ink-soft`, children: `No orders match.` }),
          ],
        }),
      }),
      f && (0, j.jsx)(Bi, { order: f, onClose: () => c(null) }, f.id + f.status),
    ],
  });
}
function Hi() {
  let { books: e, orders: t, settings: n, patchBook: r, toast: i } = P(),
    [a, o] = (0, g.useState)(``),
    [s, c] = (0, g.useState)(!1),
    [l, u] = (0, g.useState)({}),
    d = e
      .map((e) => {
        let n = be(t, e.id);
        return { b: e, committed: n, onHand: e.stock + n };
      })
      .filter(
        ({ b: e }) =>
          (!a || (e.title + e.sku).toLowerCase().includes(a.toLowerCase())) &&
          (!s || e.stock <= n.lowStockAt),
      )
      .sort((e, t) => e.b.stock - t.b.stock),
    f = e.map((e) => e.stock),
    p = (e, t) => {
      let n = Math.max(0, Math.round(t));
      (r(e.id, { stock: n }), i(`${e.title}: available set to ${n}.`), u((t) => ({ ...t, [e.id]: void 0 })));
    };
  return (0, j.jsxs)(`div`, {
    children: [
      (0, j.jsx)(`div`, {
        className: `mb-6 grid gap-4 sm:grid-cols-4`,
        children: [
          [`Units available`, f.reduce((e, t) => e + Math.max(0, t), 0)],
          [`Committed to open orders`, e.reduce((e, n) => e + be(t, n.id), 0)],
          [`Low-stock titles`, e.filter((e) => e.stock > 0 && e.stock <= n.lowStockAt).length],
          [`Out of stock`, e.filter((e) => e.stock <= 0).length],
        ].map(([e, t], n) =>
          (0, j.jsxs)(
            `div`,
            {
              className: `rounded-2xl border border-line bg-card p-5`,
              children: [
                (0, j.jsx)(`p`, { className: `text-sm text-ink-faint`, children: e }),
                (0, j.jsx)(`p`, {
                  className: `mt-1 font-display text-3xl num ${n === 3 && t ? `text-[#9B2C2C]` : n === 2 && t ? `text-[#7A5414]` : ``}`,
                  children: t,
                }),
              ],
            },
            e,
          ),
        ),
      }),
      (0, j.jsxs)(Ai, {
        children: [
          (0, j.jsx)(ji, { value: a, onChange: o, placeholder: `Search book or SKU` }),
          (0, j.jsxs)(`label`, {
            className: `flex items-center gap-2 text-[15px]`,
            children: [
              (0, j.jsx)(`input`, {
                type: `checkbox`,
                checked: s,
                onChange: (e) => c(e.target.checked),
                className: `h-4 w-4 accent-[#304C40]`,
              }),
              `Low stock only`,
            ],
          }),
          (0, j.jsxs)(`p`, {
            className: `ml-auto text-[13px] text-ink-faint`,
            children: [`Low-stock warning at ≤ `, n.lowStockAt, ` copies · change in Content & settings`],
          }),
        ],
      }),
      (0, j.jsxs)(K, {
        children: [
          (0, j.jsx)(`div`, {
            className: `-mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6`,
            children: (0, j.jsxs)(`table`, {
              className: `w-full min-w-[860px] text-[14px]`,
              children: [
                (0, j.jsx)(`thead`, {
                  children: (0, j.jsxs)(`tr`, {
                    className: `border-b border-line`,
                    children: [
                      (0, j.jsx)(`th`, { className: H, children: `Book` }),
                      (0, j.jsx)(`th`, { className: H, children: `SKU` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Stock on hand` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Committed` }),
                      (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Available` }),
                      (0, j.jsx)(`th`, { className: H, children: `Alert` }),
                      (0, j.jsx)(`th`, { className: H, children: `Adjust available` }),
                    ],
                  }),
                }),
                (0, j.jsx)(`tbody`, {
                  children: d.map(({ b: e, committed: t, onHand: r }) =>
                    (0, j.jsxs)(
                      `tr`,
                      {
                        className: `border-b border-line last:border-0`,
                        children: [
                          (0, j.jsx)(`td`, {
                            className: U,
                            children: (0, j.jsxs)(`div`, {
                              className: `flex items-center gap-3`,
                              children: [
                                (0, j.jsx)(`div`, {
                                  className: `w-8 shrink-0`,
                                  children: (0, j.jsx)(yr, { book: e, showSpine: !1 }),
                                }),
                                (0, j.jsx)(`span`, { className: `font-medium`, children: e.title }),
                              ],
                            }),
                          }),
                          (0, j.jsx)(`td`, {
                            className: U + ` font-mono text-[12px] text-ink-soft`,
                            children: e.sku,
                          }),
                          (0, j.jsx)(`td`, { className: U + ` text-right num`, children: r }),
                          (0, j.jsx)(`td`, { className: U + ` text-right num text-ink-soft`, children: t }),
                          (0, j.jsx)(`td`, {
                            className: U + ` text-right font-semibold num`,
                            children: e.stock,
                          }),
                          (0, j.jsx)(`td`, {
                            className: U,
                            children:
                              e.stock <= 0
                                ? (0, j.jsxs)(nr, {
                                    tone: `red`,
                                    children: [(0, j.jsx)(Pn, { size: 12 }), `Out of stock`],
                                  })
                                : e.stock <= n.lowStockAt
                                  ? (0, j.jsxs)(nr, {
                                      tone: `amber`,
                                      children: [(0, j.jsx)(Pn, { size: 12 }), `Low stock`],
                                    })
                                  : (0, j.jsx)(nr, { tone: `green`, children: `OK` }),
                          }),
                          (0, j.jsx)(`td`, {
                            className: U,
                            children: (0, j.jsxs)(`div`, {
                              className: `flex items-center gap-1.5`,
                              children: [
                                (0, j.jsx)(`button`, {
                                  "aria-label": `Decrease by one`,
                                  onClick: () => p(e, e.stock - 1),
                                  className: `grid h-9 w-9 place-items-center rounded-full border border-line bg-white hover:bg-sand`,
                                  children: (0, j.jsx)(Zt, { size: 14 }),
                                }),
                                (0, j.jsx)(`input`, {
                                  "aria-label": `Available stock for ${e.title}`,
                                  value: l[e.id] ?? e.stock,
                                  onChange: (t) => u({ ...l, [e.id]: t.target.value.replace(/\D/g, ``) }),
                                  onBlur: () =>
                                    l[e.id] !== void 0 &&
                                    l[e.id] !== `` &&
                                    +l[e.id] !== e.stock &&
                                    p(e, +l[e.id]),
                                  onKeyDown: (e) => e.key === `Enter` && e.currentTarget.blur(),
                                  className: `h-9 w-16 rounded-lg border border-line bg-white text-center num outline-none focus:border-pine`,
                                }),
                                (0, j.jsx)(`button`, {
                                  "aria-label": `Increase by one`,
                                  onClick: () => p(e, e.stock + 1),
                                  className: `grid h-9 w-9 place-items-center rounded-full border border-line bg-white hover:bg-sand`,
                                  children: (0, j.jsx)(on, { size: 14 }),
                                }),
                                (0, j.jsx)(R, {
                                  size: `sm`,
                                  variant: `light`,
                                  onClick: () => p(e, e.stock + 25),
                                  children: `+25 restock`,
                                }),
                              ],
                            }),
                          }),
                        ],
                      },
                      e.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
          (0, j.jsx)(`p`, {
            className: `mt-4 text-[13px] text-ink-faint`,
            children: `Available drops automatically when an order is placed. Committed = copies in orders not yet shipped; on hand = available + committed. Cancelling an unshipped order returns its copies.`,
          }),
        ],
      }),
    ],
  });
}
function Ui() {
  let { customers: e, orders: t } = P();
  return (0, g.useMemo)(() => {
    let n = new Map();
    return (
      e.forEach((e) =>
        n.set(e.email.toLowerCase(), {
          key: e.email.toLowerCase(),
          name: e.name,
          email: e.email,
          mobile: e.mobile,
          account: !0,
          since: e.createdAt,
          orders: [],
        }),
      ),
      t.forEach((e) => {
        let t = e.customer.email.toLowerCase();
        (n.has(t) ||
          n.set(t, {
            key: t,
            name: e.customer.name,
            email: e.customer.email,
            mobile: e.customer.mobile,
            account: !1,
            since: e.date,
            orders: [],
          }),
          n.get(t).orders.push(e));
      }),
      [...n.values()].map((e) => ({
        ...e,
        value: qi(e.orders).reduce((e, t) => e + t.total, 0),
        last: e.orders.reduce((e, t) => Math.max(e, t.date), 0),
      }))
    );
  }, [e, t]);
}
function Wi() {
  let e = Ui(),
    [t, n] = (0, g.useState)(``),
    [r, i] = (0, g.useState)(``),
    [a, o] = (0, g.useState)(`value`),
    [s, c] = (0, g.useState)(null),
    [l, u] = (0, g.useState)(null),
    { orders: d } = P(),
    f = Mi(),
    p = e
      .filter(
        (e) =>
          (!t || (e.name + e.email + e.mobile).toLowerCase().includes(t.toLowerCase())) &&
          (!r || (r === `acct` ? e.account : !e.account)),
      )
      .sort((e, t) =>
        a === `value`
          ? t.value - e.value
          : a === `orders`
            ? t.orders.length - e.orders.length
            : a === `recent`
              ? t.last - e.last
              : e.name.localeCompare(t.name),
      ),
    m = d.find((e) => e.id === l);
  return (0, j.jsxs)(`div`, {
    children: [
      (0, j.jsxs)(Ai, {
        children: [
          (0, j.jsx)(ji, { value: t, onChange: n, placeholder: `Search name, email or mobile` }),
          (0, j.jsxs)(er, {
            value: r,
            onChange: (e) => i(e.target.value),
            className: `!w-auto`,
            "aria-label": `Customer type`,
            children: [
              (0, j.jsx)(`option`, { value: ``, children: `All customers` }),
              (0, j.jsx)(`option`, { value: `acct`, children: `With account` }),
              (0, j.jsx)(`option`, { value: `guest`, children: `Guests` }),
            ],
          }),
          (0, j.jsxs)(er, {
            value: a,
            onChange: (e) => o(e.target.value),
            className: `!w-auto`,
            "aria-label": `Sort customers`,
            children: [
              (0, j.jsx)(`option`, { value: `value`, children: `Highest value` }),
              (0, j.jsx)(`option`, { value: `orders`, children: `Most orders` }),
              (0, j.jsx)(`option`, { value: `recent`, children: `Most recent` }),
              (0, j.jsx)(`option`, { value: `name`, children: `Name A–Z` }),
            ],
          }),
          (0, j.jsxs)(R, {
            variant: `light`,
            className: `ml-auto`,
            onClick: () =>
              f(
                Ni([
                  [`Name`, `Email`, `Mobile`, `Type`, `Orders`, `Total purchase value`, `Last order`],
                  ...p.map((e) => [
                    e.name,
                    e.email,
                    e.mobile,
                    e.account ? `Account` : `Guest`,
                    e.orders.length,
                    e.value,
                    e.last ? N(e.last) : ``,
                  ]),
                ]),
                `Customers`,
              ),
            children: [(0, j.jsx)(at, { size: 16 }), `Copy CSV`],
          }),
        ],
      }),
      (0, j.jsx)(K, {
        children: (0, j.jsx)(`div`, {
          className: `-mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6`,
          children: (0, j.jsxs)(`table`, {
            className: `w-full min-w-[760px] text-[14px]`,
            children: [
              (0, j.jsx)(`thead`, {
                children: (0, j.jsxs)(`tr`, {
                  className: `border-b border-line`,
                  children: [
                    (0, j.jsx)(`th`, { className: H, children: `Customer` }),
                    (0, j.jsx)(`th`, { className: H, children: `Email` }),
                    (0, j.jsx)(`th`, { className: H, children: `Mobile` }),
                    (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Orders` }),
                    (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Total purchase value` }),
                    (0, j.jsx)(`th`, { className: H, children: `Last order` }),
                    (0, j.jsx)(`th`, { className: H }),
                  ],
                }),
              }),
              (0, j.jsx)(`tbody`, {
                children: p.map((e) =>
                  (0, j.jsxs)(
                    `tr`,
                    {
                      className: `border-b border-line last:border-0 hover:bg-paper`,
                      children: [
                        (0, j.jsx)(`td`, {
                          className: U,
                          children: (0, j.jsxs)(`div`, {
                            className: `flex items-center gap-2.5`,
                            children: [
                              (0, j.jsx)(`span`, {
                                className: `grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-xs font-semibold`,
                                children: e.name
                                  .split(` `)
                                  .map((e) => e[0])
                                  .slice(0, 2)
                                  .join(``),
                              }),
                              (0, j.jsxs)(`span`, {
                                children: [
                                  (0, j.jsx)(`span`, { className: `font-medium`, children: e.name }),
                                  (0, j.jsx)(`br`, {}),
                                  (0, j.jsx)(`span`, {
                                    className: `text-[12px] text-ink-faint`,
                                    children: e.account ? `Account` : `Guest`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        (0, j.jsx)(`td`, { className: U + ` text-ink-soft`, children: e.email }),
                        (0, j.jsx)(`td`, {
                          className: U + ` whitespace-nowrap text-ink-soft`,
                          children: e.mobile,
                        }),
                        (0, j.jsx)(`td`, { className: U + ` text-right num`, children: e.orders.length }),
                        (0, j.jsx)(`td`, {
                          className: U + ` price text-right font-medium`,
                          children: M(e.value),
                        }),
                        (0, j.jsx)(`td`, {
                          className: U + ` whitespace-nowrap text-ink-soft`,
                          children: e.last
                            ? N(e.last, { day: `numeric`, month: `short`, year: `2-digit` })
                            : `—`,
                        }),
                        (0, j.jsx)(`td`, {
                          className: U + ` text-right`,
                          children: (0, j.jsx)(R, {
                            size: `sm`,
                            variant: `ghost`,
                            onClick: () => c(e),
                            children: `History`,
                          }),
                        }),
                      ],
                    },
                    e.key,
                  ),
                ),
              }),
            ],
          }),
        }),
      }),
      (0, j.jsx)(lr, {
        open: !!s && !m,
        onClose: () => c(null),
        title: s ? s.name : ``,
        wide: !0,
        children:
          s &&
          (0, j.jsxs)(`div`, {
            className: `space-y-5 px-5 py-6 sm:px-7`,
            children: [
              (0, j.jsx)(`div`, {
                className: `grid gap-3 sm:grid-cols-4`,
                children: [
                  [`Email`, s.email],
                  [`Mobile`, s.mobile],
                  [`Orders`, s.orders.length],
                  [`Total value`, M(s.value)],
                ].map(([e, t]) =>
                  (0, j.jsxs)(
                    `div`,
                    {
                      className: `rounded-xl bg-sand/70 p-3`,
                      children: [
                        (0, j.jsx)(`p`, { className: `text-[12px] text-ink-faint`, children: e }),
                        (0, j.jsx)(`p`, { className: `break-all font-medium`, children: t }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
              (0, j.jsx)(`p`, {
                className: `text-sm text-ink-soft`,
                children: s.account ? `Account since ${N(s.since)}` : `Guest customer — no account yet`,
              }),
              s.orders.length
                ? (0, j.jsx)(`ul`, {
                    className: `divide-y divide-line rounded-2xl border border-line`,
                    children: [...s.orders]
                      .sort((e, t) => t.date - e.date)
                      .map((e) =>
                        (0, j.jsx)(
                          `li`,
                          {
                            children: (0, j.jsxs)(`button`, {
                              onClick: () => u(e.id),
                              className: `flex w-full flex-wrap items-center gap-3 px-4 py-3 text-left hover:bg-paper`,
                              children: [
                                (0, j.jsx)(`span`, {
                                  className: `font-mono text-[13px] font-semibold`,
                                  children: e.id,
                                }),
                                (0, j.jsx)(`span`, {
                                  className: `text-sm text-ink-faint`,
                                  children: N(e.date),
                                }),
                                (0, j.jsx)(`span`, {
                                  className: `min-w-0 flex-1 truncate text-sm`,
                                  children: e.items.map((e) => e.title).join(`, `),
                                }),
                                (0, j.jsx)(ir, { status: e.status }),
                                (0, j.jsx)(`span`, {
                                  className: `price w-16 text-right`,
                                  children: M(e.total),
                                }),
                              ],
                            }),
                          },
                          e.id,
                        ),
                      ),
                  })
                : (0, j.jsx)(`p`, { className: `text-ink-soft`, children: `No orders yet.` }),
            ],
          }),
      }),
      m && (0, j.jsx)(Bi, { order: m, onClose: () => u(null) }, m.id + m.status),
    ],
  });
}
function W() {
  let { orders: e, books: t } = P(),
    [n, r] = (0, g.useState)(30),
    i = Mi(),
    a = Ui(),
    o = qi(e),
    s = Date.now() - n * 864e5,
    c = o.filter((e) => e.date >= s),
    l = Xi(o, n),
    u = Zi(o, 6),
    d = t
      .map((e) => {
        let t = 0,
          n = 0;
        return (
          c.forEach((r) =>
            r.items.forEach((r) => {
              r.bookId === e.id && ((t += r.qty), (n += r.qty * r.price));
            }),
          ),
          { b: e, units: t, value: n }
        );
      })
      .sort((e, t) => t.value - e.value),
    f = d.reduce((e, t) => e + t.value, 0) || 1,
    p = E.map((t) => ({
      label: t,
      value: e.filter((e) => e.status === t).length,
      tone: {
        amber: `bg-[#C99A3E]`,
        blue: `bg-[#5A7A97]`,
        wine: `bg-wine`,
        green: `bg-pine`,
        neutral: `bg-ink-faint`,
        red: `bg-[#9B2C2C]`,
      }[rr[t]],
    })),
    m = [...a].sort((e, t) => t.value - e.value).slice(0, 8),
    h = c.reduce((e, t) => e + t.total, 0),
    _ = c.reduce((e, t) => e + t.items.reduce((e, t) => e + t.qty, 0), 0);
  return (0, j.jsxs)(`div`, {
    className: `space-y-6`,
    children: [
      (0, j.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-between gap-3`,
        children: [
          (0, j.jsx)(`div`, {
            className: `inline-flex rounded-full border border-line bg-white p-1`,
            children: [7, 30, 90, 180].map((e) =>
              (0, j.jsxs)(
                `button`,
                {
                  onClick: () => r(e),
                  "aria-pressed": n === e,
                  className: `h-9 rounded-full px-4 text-sm ${n === e ? `bg-ink text-paper` : `text-ink-soft hover:text-ink`}`,
                  children: [e, ` days`],
                },
                e,
              ),
            ),
          }),
          (0, j.jsx)(`p`, {
            className: `text-sm text-ink-faint`,
            children: `Revenue excludes cancelled and refunded orders.`,
          }),
        ],
      }),
      (0, j.jsx)(`div`, {
        className: `grid gap-4 sm:grid-cols-4`,
        children: [
          [`Revenue`, M(h)],
          [`Orders`, c.length],
          [`Books sold`, _],
          [`Average order value`, M(c.length ? h / c.length : 0)],
        ].map(([e, t]) =>
          (0, j.jsxs)(
            `div`,
            {
              className: `rounded-2xl border border-line bg-card p-5`,
              children: [
                (0, j.jsx)(`p`, { className: `text-sm text-ink-faint`, children: e }),
                (0, j.jsx)(`p`, { className: `price mt-1 font-display text-3xl`, children: t }),
              ],
            },
            e,
          ),
        ),
      }),
      (0, j.jsx)(K, {
        title: `Daily sales — last ${n} days`,
        action: (0, j.jsxs)(R, {
          size: `sm`,
          variant: `light`,
          onClick: () =>
            i(Ni([[`Date`, `Orders`, `Revenue`], ...l.map((e) => [e.key, e.count, e.value])]), `Daily sales`),
          children: [(0, j.jsx)(at, { size: 14 }), `Copy CSV`],
        }),
        children: (0, j.jsx)(Ji, { data: l, label: `Daily sales` }),
      }),
      (0, j.jsxs)(`div`, {
        className: `grid gap-6 xl:grid-cols-2`,
        children: [
          (0, j.jsx)(K, {
            title: `Monthly sales — last 6 months`,
            action: (0, j.jsxs)(R, {
              size: `sm`,
              variant: `light`,
              onClick: () =>
                i(
                  Ni([
                    [`Month`, `Orders`, `Books`, `Revenue`],
                    ...u.map((e) => [e.full, e.count, e.units, e.value]),
                  ]),
                  `Monthly sales`,
                ),
              children: [(0, j.jsx)(at, { size: 14 }), `Copy CSV`],
            }),
            children: (0, j.jsx)(Ji, { data: u, height: 240, label: `Monthly sales`, color: `#783F46` }),
          }),
          (0, j.jsx)(K, {
            title: `Order status report`,
            children: (0, j.jsx)(Yi, { rows: p, format: (e) => `${e} ${e === 1 ? `order` : `orders`}` }),
          }),
        ],
      }),
      (0, j.jsx)(K, {
        title: `Book-wise sales — last ${n} days`,
        action: (0, j.jsxs)(R, {
          size: `sm`,
          variant: `light`,
          onClick: () =>
            i(
              Ni([
                [`Book`, `SKU`, `Units`, `Revenue`],
                ...d.map((e) => [e.b.title, e.b.sku, e.units, e.value]),
              ]),
              `Book-wise sales`,
            ),
          children: [(0, j.jsx)(at, { size: 14 }), `Copy CSV`],
        }),
        children: (0, j.jsx)(`div`, {
          className: `-mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6`,
          children: (0, j.jsxs)(`table`, {
            className: `w-full min-w-[620px] text-[14px]`,
            children: [
              (0, j.jsx)(`thead`, {
                children: (0, j.jsxs)(`tr`, {
                  className: `border-b border-line`,
                  children: [
                    (0, j.jsx)(`th`, { className: H, children: `Book` }),
                    (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Units` }),
                    (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Revenue` }),
                    (0, j.jsx)(`th`, { className: H + ` w-[34%]`, children: `Share of revenue` }),
                  ],
                }),
              }),
              (0, j.jsx)(`tbody`, {
                children: d.map((e) =>
                  (0, j.jsxs)(
                    `tr`,
                    {
                      className: `border-b border-line last:border-0`,
                      children: [
                        (0, j.jsx)(`td`, { className: U, children: e.b.title }),
                        (0, j.jsx)(`td`, { className: U + ` text-right num`, children: e.units }),
                        (0, j.jsx)(`td`, { className: U + ` price text-right`, children: M(e.value) }),
                        (0, j.jsx)(`td`, {
                          className: U,
                          children: (0, j.jsxs)(`div`, {
                            className: `flex items-center gap-2`,
                            children: [
                              (0, j.jsx)(`div`, {
                                className: `h-2 flex-1 overflow-hidden rounded-full bg-sand`,
                                children: (0, j.jsx)(`div`, {
                                  className: `h-full rounded-full bg-pine`,
                                  style: { width: `${(e.value / f) * 100}%` },
                                }),
                              }),
                              (0, j.jsxs)(`span`, {
                                className: `w-10 text-right text-[12px] text-ink-faint num`,
                                children: [Math.round((e.value / f) * 100), `%`],
                              }),
                            ],
                          }),
                        }),
                      ],
                    },
                    e.b.id,
                  ),
                ),
              }),
            ],
          }),
        }),
      }),
      (0, j.jsx)(K, {
        title: `Customer purchase report — all time`,
        action: (0, j.jsxs)(R, {
          size: `sm`,
          variant: `light`,
          onClick: () =>
            i(
              Ni([
                [`Customer`, `Email`, `Type`, `Orders`, `Value`],
                ...a.map((e) => [e.name, e.email, e.account ? `Account` : `Guest`, e.orders.length, e.value]),
              ]),
              `Customer report`,
            ),
          children: [(0, j.jsx)(at, { size: 14 }), `Copy CSV`],
        }),
        children: (0, j.jsx)(`div`, {
          className: `-mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6`,
          children: (0, j.jsxs)(`table`, {
            className: `w-full min-w-[560px] text-[14px]`,
            children: [
              (0, j.jsx)(`thead`, {
                children: (0, j.jsxs)(`tr`, {
                  className: `border-b border-line`,
                  children: [
                    (0, j.jsx)(`th`, { className: H, children: `Customer` }),
                    (0, j.jsx)(`th`, { className: H, children: `Type` }),
                    (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Orders` }),
                    (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Average order` }),
                    (0, j.jsx)(`th`, { className: H + ` text-right`, children: `Total value` }),
                  ],
                }),
              }),
              (0, j.jsx)(`tbody`, {
                children: m.map((e) =>
                  (0, j.jsxs)(
                    `tr`,
                    {
                      className: `border-b border-line last:border-0`,
                      children: [
                        (0, j.jsxs)(`td`, {
                          className: U,
                          children: [
                            (0, j.jsx)(`p`, { className: `font-medium`, children: e.name }),
                            (0, j.jsx)(`p`, { className: `text-[12px] text-ink-faint`, children: e.email }),
                          ],
                        }),
                        (0, j.jsx)(`td`, {
                          className: U,
                          children: e.account
                            ? (0, j.jsx)(nr, { tone: `green`, children: `Account` })
                            : (0, j.jsx)(nr, { children: `Guest` }),
                        }),
                        (0, j.jsx)(`td`, { className: U + ` text-right num`, children: e.orders.length }),
                        (0, j.jsx)(`td`, {
                          className: U + ` price text-right`,
                          children: M(e.orders.length ? e.value / e.orders.length : 0),
                        }),
                        (0, j.jsx)(`td`, {
                          className: U + ` price text-right font-medium`,
                          children: M(e.value),
                        }),
                      ],
                    },
                    e.key,
                  ),
                ),
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
function G({ dirty: e, onSave: t, onReset: n }) {
  return (0, j.jsxs)(`div`, {
    className: `mt-5 flex items-center gap-3`,
    children: [
      (0, j.jsx)(R, { onClick: t, disabled: !e, children: `Save changes` }),
      e && (0, j.jsx)(R, { variant: `ghost`, onClick: n, children: `Discard` }),
      !e &&
        (0, j.jsxs)(`span`, {
          className: `flex items-center gap-1.5 text-sm text-ink-faint`,
          children: [(0, j.jsx)(qe, { size: 15 }), `Saved`],
        }),
    ],
  });
}
function Gi(e) {
  let [t, n] = (0, g.useState)(e);
  return [t, n, JSON.stringify(t) !== JSON.stringify(e), () => n(e)];
}
function Ki() {
  let { content: e, setContent: t, settings: n, setSettings: r, books: i, resetDemo: a, toast: o } = P(),
    [s, c, l, u] = Gi(e.hero),
    [d, f, p, m] = Gi({
      ...e.author,
      achievementsText: e.author.achievements.join(`
`),
    }),
    [h, _, v, y] = Gi(e.contact),
    [b, x, ee, S] = Gi(n),
    [C, w] = (0, g.useState)(null),
    [T, te] = (0, g.useState)(null),
    [ne, E] = (0, g.useState)(!1),
    re = [
      `Homepage banner`,
      `Author profile`,
      `Featured books`,
      `Articles`,
      `Contact details`,
      `Store settings`,
    ],
    [D, O] = (0, g.useState)(re[0]),
    k = (e, t, n, r) => ({
      value: e[n] ?? ``,
      onChange: (i) =>
        t({
          ...e,
          [n]: r
            ? i.target.value === ``
              ? ``
              : Math.max(0, +i.target.value.replace(/\D/g, ``))
            : i.target.value,
        }),
    }),
    A = () => {
      if (!C.title.trim() || !C.excerpt.trim()) return o(`Add a title and an excerpt.`, { kind: `error` });
      let n = {
        ...C,
        slug: C.slug || Fi(C.title),
        body: C.bodyText
          .split(/\n\s*\n/)
          .map((e) => e.trim())
          .filter(Boolean),
        readMins: Math.max(1, Math.round(C.bodyText.split(/\s+/).length / 200)),
        art: { ...C.art, letter: C.title.trim()[0].toUpperCase() },
      };
      (delete n.bodyText,
        t({
          articles: e.articles.some((e) => e.id === n.id)
            ? e.articles.map((e) => (e.id === n.id ? n : e))
            : [n, ...e.articles],
        }),
        w(null),
        o(`Article saved.`));
    };
  return (0, j.jsxs)(`div`, {
    children: [
      (0, j.jsx)(`div`, {
        className: `no-scrollbar -mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1`,
        children: re.map((e) =>
          (0, j.jsx)(
            `button`,
            {
              onClick: () => O(e),
              "aria-pressed": D === e,
              className: `shrink-0 rounded-full border px-4 py-2 text-sm ${D === e ? `border-ink bg-ink text-paper` : `border-line bg-white hover:border-ink/30`}`,
              children: e,
            },
            e,
          ),
        ),
      }),
      D === `Homepage banner` &&
        (0, j.jsxs)(K, {
          title: `Homepage banner`,
          action: (0, j.jsx)(`a`, {
            href: `#home`,
            className: `text-sm text-wine hover:underline`,
            children: `View homepage`,
          }),
          children: [
            (0, j.jsxs)(`div`, {
              className: `grid max-w-3xl gap-4`,
              children: [
                (0, j.jsx)(z, {
                  label: `Small label above headline`,
                  children: (0, j.jsx)(B, { ...k(s, c, `eyebrow`) }),
                }),
                (0, j.jsx)(z, { label: `Headline`, children: (0, j.jsx)(B, { ...k(s, c, `headline`) }) }),
                (0, j.jsx)(z, {
                  label: `Supporting text`,
                  children: (0, j.jsx)($n, { rows: 3, ...k(s, c, `sub`) }),
                }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              className: `mt-5 max-w-3xl rounded-2xl bg-paper p-6`,
              children: [
                (0, j.jsx)(`p`, { className: `text-[13px] text-ink-faint`, children: `Preview` }),
                (0, j.jsx)(`p`, { className: `mt-2 text-sm text-ink-soft`, children: s.eyebrow }),
                (0, j.jsx)(`p`, {
                  className: `mt-1 font-display text-3xl leading-tight`,
                  children: s.headline,
                }),
                (0, j.jsx)(`p`, { className: `mt-2 text-ink-soft`, children: s.sub }),
              ],
            }),
            (0, j.jsx)(G, {
              dirty: l,
              onReset: u,
              onSave: () => {
                (t({ hero: s }), o(`Homepage banner updated.`));
              },
            }),
          ],
        }),
      D === `Author profile` &&
        (0, j.jsxs)(K, {
          title: `Author profile`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `grid max-w-3xl gap-4 sm:grid-cols-2`,
              children: [
                (0, j.jsx)(z, { label: `Name`, children: (0, j.jsx)(B, { ...k(d, f, `name`) }) }),
                (0, j.jsx)(z, { label: `Role line`, children: (0, j.jsx)(B, { ...k(d, f, `role`) }) }),
                (0, j.jsx)(z, {
                  label: `Introduction`,
                  className: `sm:col-span-2`,
                  children: (0, j.jsx)($n, { rows: 3, ...k(d, f, `intro`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Professional background`,
                  className: `sm:col-span-2`,
                  children: (0, j.jsx)($n, { rows: 2, className: `!min-h-[70px]`, ...k(d, f, `background`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Teaching experience`,
                  className: `sm:col-span-2`,
                  children: (0, j.jsx)($n, { rows: 2, className: `!min-h-[70px]`, ...k(d, f, `teaching`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Writing journey`,
                  className: `sm:col-span-2`,
                  children: (0, j.jsx)($n, { rows: 3, ...k(d, f, `journey`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Achievements`,
                  hint: `One per line.`,
                  className: `sm:col-span-2`,
                  children: (0, j.jsx)($n, { rows: 4, ...k(d, f, `achievementsText`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Literary philosophy (quote)`,
                  className: `sm:col-span-2`,
                  children: (0, j.jsx)($n, { rows: 2, className: `!min-h-[70px]`, ...k(d, f, `philosophy`) }),
                }),
              ],
            }),
            (0, j.jsx)(G, {
              dirty: p,
              onReset: m,
              onSave: () => {
                let { achievementsText: e, ...n } = d;
                (t({
                  author: {
                    ...n,
                    achievements: e
                      .split(
                        `
`,
                      )
                      .map((e) => e.trim())
                      .filter(Boolean),
                  },
                }),
                  o(`Author profile updated.`));
              },
            }),
          ],
        }),
      D === `Featured books` &&
        (0, j.jsxs)(K, {
          title: `Featured books on the homepage`,
          children: [
            (0, j.jsx)(`p`, {
              className: `mb-4 text-sm text-ink-soft`,
              children: `Tick 3–4 books. They appear in this order; use the arrows to reorder. The first three also appear in the hero picture.`,
            }),
            (0, j.jsx)(`ul`, {
              className: `max-w-2xl divide-y divide-line rounded-2xl border border-line`,
              children: [
                ...e.featuredIds.map((e) => i.find((t) => t.id === e)).filter(Boolean),
                ...i.filter((t) => !e.featuredIds.includes(t.id)),
              ].map((n) => {
                let r = e.featuredIds.indexOf(n.id),
                  i = r >= 0,
                  a = (n) => {
                    let i = [...e.featuredIds],
                      a = r + n;
                    a < 0 || a >= i.length || (([i[r], i[a]] = [i[a], i[r]]), t({ featuredIds: i }));
                  };
                return (0, j.jsxs)(
                  `li`,
                  {
                    className: `flex items-center gap-3 px-4 py-2.5`,
                    children: [
                      (0, j.jsx)(`input`, {
                        type: `checkbox`,
                        checked: i,
                        onChange: () =>
                          t({
                            featuredIds: i
                              ? e.featuredIds.filter((e) => e !== n.id)
                              : [...e.featuredIds, n.id],
                          }),
                        className: `h-4 w-4 accent-[#304C40]`,
                        "aria-label": `Feature ${n.title}`,
                      }),
                      (0, j.jsx)(`div`, {
                        className: `w-8 shrink-0`,
                        children: (0, j.jsx)(yr, { book: n, showSpine: !1 }),
                      }),
                      (0, j.jsxs)(`span`, {
                        className: `flex-1`,
                        children: [
                          n.title,
                          !n.active &&
                            (0, j.jsx)(`span`, {
                              className: `ml-2 text-[12px] text-ink-faint`,
                              children: `(unpublished — hidden)`,
                            }),
                        ],
                      }),
                      i &&
                        (0, j.jsxs)(`span`, {
                          className: `flex items-center gap-1`,
                          children: [
                            (0, j.jsxs)(`span`, {
                              className: `mr-1 text-[12px] text-ink-faint num`,
                              children: [`#`, r + 1],
                            }),
                            (0, j.jsx)(`button`, {
                              "aria-label": `Move up`,
                              onClick: () => a(-1),
                              className: `grid h-8 w-8 place-items-center rounded-full hover:bg-sand`,
                              children: `↑`,
                            }),
                            (0, j.jsx)(`button`, {
                              "aria-label": `Move down`,
                              onClick: () => a(1),
                              className: `grid h-8 w-8 place-items-center rounded-full hover:bg-sand`,
                              children: `↓`,
                            }),
                          ],
                        }),
                    ],
                  },
                  n.id,
                );
              }),
            }),
            e.featuredIds.length > 4 &&
              (0, j.jsxs)(`p`, {
                className: `mt-3 flex items-center gap-1.5 text-sm text-[#7A5414]`,
                children: [
                  (0, j.jsx)(Pn, { size: 15 }),
                  `More than four featured books will make the homepage row wrap.`,
                ],
              }),
          ],
        }),
      D === `Articles` &&
        (0, j.jsx)(K, {
          title: `Articles & insights`,
          action: (0, j.jsxs)(R, {
            size: `sm`,
            onClick: () =>
              w({
                id: ce(`a`),
                slug: ``,
                title: ``,
                date: new Date().toISOString().slice(0, 10),
                tag: `Reading`,
                excerpt: ``,
                bodyText: ``,
                art: { bg: `#304C40`, ink: `#EFE7DA`, letter: `A` },
              }),
            children: [(0, j.jsx)(on, { size: 15 }), `New article`],
          }),
          children: (0, j.jsx)(`ul`, {
            className: `divide-y divide-line`,
            children: [...e.articles]
              .sort((e, t) => t.date.localeCompare(e.date))
              .map((e) =>
                (0, j.jsxs)(
                  `li`,
                  {
                    className: `flex flex-wrap items-center gap-3 py-3`,
                    children: [
                      (0, j.jsxs)(`div`, {
                        className: `flex-1`,
                        children: [
                          (0, j.jsx)(`p`, { className: `font-medium`, children: e.title }),
                          (0, j.jsxs)(`p`, {
                            className: `text-sm text-ink-faint`,
                            children: [e.tag, ` · `, N(e.date), ` · `, e.readMins, ` min`],
                          }),
                        ],
                      }),
                      (0, j.jsx)(R, {
                        size: `sm`,
                        variant: `ghost`,
                        href: `#article-` + e.slug,
                        children: `View`,
                      }),
                      (0, j.jsxs)(R, {
                        size: `sm`,
                        variant: `outline`,
                        onClick: () =>
                          w({
                            ...e,
                            bodyText: e.body.join(`

`),
                          }),
                        children: [(0, j.jsx)(tn, { size: 14 }), `Edit`],
                      }),
                      (0, j.jsx)(`button`, {
                        "aria-label": `Delete article`,
                        onClick: () => te(e),
                        className: `grid h-9 w-9 place-items-center rounded-full text-[#9B2C2C] hover:bg-[#F5DEDE]`,
                        children: (0, j.jsx)(An, { size: 15 }),
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
          }),
        }),
      D === `Contact details` &&
        (0, j.jsxs)(K, {
          title: `Contact details`,
          children: [
            (0, j.jsxs)(`div`, {
              className: `grid max-w-3xl gap-4 sm:grid-cols-2`,
              children: [
                (0, j.jsx)(z, { label: `Email`, children: (0, j.jsx)(B, { ...k(h, _, `email`) }) }),
                (0, j.jsx)(z, { label: `Phone`, children: (0, j.jsx)(B, { ...k(h, _, `phone`) }) }),
                (0, j.jsx)(z, {
                  label: `Address`,
                  className: `sm:col-span-2`,
                  children: (0, j.jsx)($n, { rows: 2, className: `!min-h-[70px]`, ...k(h, _, `address`) }),
                }),
                (0, j.jsx)(z, {
                  label: `Hours`,
                  className: `sm:col-span-2`,
                  children: (0, j.jsx)(B, { ...k(h, _, `hours`) }),
                }),
              ],
            }),
            (0, j.jsx)(G, {
              dirty: v,
              onReset: y,
              onSave: () => {
                (t({ contact: h }), o(`Contact details updated across the site.`));
              },
            }),
          ],
        }),
      D === `Store settings` &&
        (0, j.jsxs)(`div`, {
          className: `space-y-6`,
          children: [
            (0, j.jsxs)(K, {
              title: `Shipping & fees`,
              children: [
                (0, j.jsxs)(`div`, {
                  className: `grid max-w-3xl gap-4 sm:grid-cols-2`,
                  children: [
                    (0, j.jsx)(z, {
                      label: `Free shipping above (₹)`,
                      hint: `Applied after discounts.`,
                      children: (0, j.jsx)(B, { inputMode: `numeric`, ...k(b, x, `freeShippingAbove`, !0) }),
                    }),
                    (0, j.jsx)(z, {
                      label: `Shipping for the first book (₹)`,
                      children: (0, j.jsx)(B, { inputMode: `numeric`, ...k(b, x, `baseShipping`, !0) }),
                    }),
                    (0, j.jsx)(z, {
                      label: `Each additional book (₹)`,
                      children: (0, j.jsx)(B, { inputMode: `numeric`, ...k(b, x, `perExtraBook`, !0) }),
                    }),
                    (0, j.jsx)(z, {
                      label: `Cash on Delivery fee (₹)`,
                      children: (0, j.jsx)(B, { inputMode: `numeric`, ...k(b, x, `codFee`, !0) }),
                    }),
                    (0, j.jsx)(z, {
                      label: `Low-stock warning at (copies)`,
                      children: (0, j.jsx)(B, { inputMode: `numeric`, ...k(b, x, `lowStockAt`, !0) }),
                    }),
                  ],
                }),
                (0, j.jsx)(`h3`, {
                  className: `mb-3 mt-7 font-sans text-[15px] font-semibold`,
                  children: `Coupons`,
                }),
                (0, j.jsxs)(`div`, {
                  className: `max-w-3xl space-y-3`,
                  children: [
                    b.coupons.map((e, t) => {
                      let n = (e) =>
                        x({ ...b, coupons: b.coupons.map((n, r) => (r === t ? { ...n, ...e } : n)) });
                      return (0, j.jsxs)(
                        `div`,
                        {
                          className: `grid items-end gap-3 rounded-2xl border border-line p-3 sm:grid-cols-[1fr_1fr_0.8fr_0.8fr_0.9fr_auto]`,
                          children: [
                            (0, j.jsx)(z, {
                              label: `Code`,
                              children: (0, j.jsx)(B, {
                                value: e.code,
                                onChange: (e) => n({ code: e.target.value.toUpperCase().replace(/\s/g, ``) }),
                              }),
                            }),
                            (0, j.jsx)(z, {
                              label: `Type`,
                              children: (0, j.jsxs)(er, {
                                value: e.type,
                                onChange: (e) => n({ type: e.target.value }),
                                children: [
                                  (0, j.jsx)(`option`, { value: `percent`, children: `% off` }),
                                  (0, j.jsx)(`option`, { value: `flat`, children: `₹ off` }),
                                ],
                              }),
                            }),
                            (0, j.jsx)(z, {
                              label: `Value`,
                              children: (0, j.jsx)(B, {
                                inputMode: `numeric`,
                                value: e.value,
                                onChange: (e) => n({ value: +e.target.value.replace(/\D/g, ``) }),
                              }),
                            }),
                            (0, j.jsx)(z, {
                              label: `Max ₹`,
                              children: (0, j.jsx)(B, {
                                inputMode: `numeric`,
                                value: e.maxDiscount,
                                onChange: (e) => n({ maxDiscount: +e.target.value.replace(/\D/g, ``) }),
                              }),
                            }),
                            (0, j.jsx)(z, {
                              label: `Min order ₹`,
                              children: (0, j.jsx)(B, {
                                inputMode: `numeric`,
                                value: e.minOrder,
                                onChange: (e) => n({ minOrder: +e.target.value.replace(/\D/g, ``) }),
                              }),
                            }),
                            (0, j.jsx)(`button`, {
                              "aria-label": `Remove coupon`,
                              onClick: () => x({ ...b, coupons: b.coupons.filter((e, n) => n !== t) }),
                              className: `grid h-11 w-11 place-items-center rounded-full text-[#9B2C2C] hover:bg-[#F5DEDE]`,
                              children: (0, j.jsx)(An, { size: 16 }),
                            }),
                          ],
                        },
                        t,
                      );
                    }),
                    (0, j.jsxs)(R, {
                      size: `sm`,
                      variant: `light`,
                      onClick: () =>
                        x({
                          ...b,
                          coupons: [
                            ...b.coupons,
                            {
                              code: `NEWCODE`,
                              type: `percent`,
                              value: 5,
                              maxDiscount: 100,
                              minOrder: 0,
                              note: ``,
                            },
                          ],
                        }),
                      children: [(0, j.jsx)(on, { size: 14 }), `Add coupon`],
                    }),
                  ],
                }),
                (0, j.jsx)(G, {
                  dirty: ee,
                  onReset: S,
                  onSave: () => {
                    let e = {
                      ...b,
                      ...Object.fromEntries(
                        [`freeShippingAbove`, `baseShipping`, `perExtraBook`, `codFee`, `lowStockAt`].map(
                          (e) => [e, +b[e] || 0],
                        ),
                      ),
                      coupons: b.coupons
                        .filter((e) => e.code)
                        .map((e) => ({
                          ...e,
                          note:
                            e.type === `percent`
                              ? `${e.value}% off${e.maxDiscount ? `, up to ₹${e.maxDiscount}` : ``}${e.minOrder ? ` on orders above ₹${e.minOrder}` : ``}`
                              : `₹${e.value} off${e.minOrder ? ` orders above ₹${e.minOrder}` : ``}`,
                        })),
                    };
                    (r(e), x(e), o(`Store settings saved — cart and checkout now use the new rules.`));
                  },
                }),
              ],
            }),
            (0, j.jsxs)(K, {
              title: `Demo data`,
              children: [
                (0, j.jsx)(`p`, {
                  className: `max-w-2xl text-ink-soft`,
                  children: `Everything in this prototype — books, orders, accounts and content — is saved in this browser. Reset to restore the original sample catalogue and orders.`,
                }),
                (0, j.jsxs)(R, {
                  variant: `outline`,
                  className: `mt-4`,
                  onClick: () => E(!0),
                  children: [(0, j.jsx)(fn, { size: 16 }), `Reset demo data`],
                }),
              ],
            }),
          ],
        }),
      C &&
        (0, j.jsx)(lr, {
          open: !0,
          onClose: () => w(null),
          title: e.articles.some((e) => e.id === C.id) ? `Edit article` : `New article`,
          wide: !0,
          footer: (0, j.jsxs)(j.Fragment, {
            children: [
              (0, j.jsx)(R, { variant: `outline`, onClick: () => w(null), children: `Cancel` }),
              (0, j.jsx)(R, { onClick: A, children: `Save article` }),
            ],
          }),
          children: (0, j.jsxs)(`div`, {
            className: `grid gap-4 px-5 py-6 sm:grid-cols-3 sm:px-7`,
            children: [
              (0, j.jsx)(z, {
                label: `Title`,
                className: `sm:col-span-3`,
                children: (0, j.jsx)(B, {
                  value: C.title,
                  onChange: (e) => w({ ...C, title: e.target.value }),
                }),
              }),
              (0, j.jsx)(z, {
                label: `Tag`,
                children: (0, j.jsx)(B, { value: C.tag, onChange: (e) => w({ ...C, tag: e.target.value }) }),
              }),
              (0, j.jsx)(z, {
                label: `Date`,
                children: (0, j.jsx)(B, {
                  type: `date`,
                  value: C.date,
                  onChange: (e) => w({ ...C, date: e.target.value }),
                }),
              }),
              (0, j.jsx)(z, {
                label: `Image colour`,
                children: (0, j.jsx)(`input`, {
                  type: `color`,
                  value: C.art.bg,
                  onChange: (e) => w({ ...C, art: { ...C.art, bg: e.target.value } }),
                  className: `h-11 w-full cursor-pointer rounded-xl border border-line bg-white`,
                }),
              }),
              (0, j.jsx)(z, {
                label: `Excerpt`,
                className: `sm:col-span-3`,
                children: (0, j.jsx)($n, {
                  rows: 2,
                  className: `!min-h-[70px]`,
                  value: C.excerpt,
                  onChange: (e) => w({ ...C, excerpt: e.target.value }),
                }),
              }),
              (0, j.jsx)(z, {
                label: `Body`,
                hint: `Separate paragraphs with a blank line.`,
                className: `sm:col-span-3`,
                children: (0, j.jsx)($n, {
                  rows: 9,
                  value: C.bodyText,
                  onChange: (e) => w({ ...C, bodyText: e.target.value }),
                }),
              }),
            ],
          }),
        }),
      (0, j.jsx)(ur, {
        open: !!T,
        onClose: () => te(null),
        danger: !0,
        title: `Delete this article?`,
        body: T ? `“${T.title}” will be removed from the site.` : ``,
        confirmLabel: `Delete`,
        onConfirm: () => {
          (t({ articles: e.articles.filter((e) => e.id !== T.id) }), o(`Article deleted.`, { kind: `info` }));
        },
      }),
      (0, j.jsx)(ur, {
        open: ne,
        onClose: () => E(!1),
        danger: !0,
        title: `Reset all demo data?`,
        body: `Books, orders, customers, content and settings return to the original samples. Anything added in this browser will be lost.`,
        confirmLabel: `Reset everything`,
        onConfirm: () => {
          (a(), o(`Demo data restored.`));
        },
      }),
    ],
  });
}
var qi = (e) => e.filter((e) => ![`Cancelled`, `Refunded`].includes(e.status));
function Ji({ data: e, height: t = 260, format: n = M, label: r = `Revenue`, color: i = `#304C40` }) {
  let a = (0, g.useRef)(),
    [o, s] = (0, g.useState)(600),
    [c, l] = (0, g.useState)(null);
  (0, g.useEffect)(() => {
    let e = new ResizeObserver(([e]) => s(Math.max(260, e.contentRect.width)));
    return (a.current && e.observe(a.current), () => e.disconnect());
  }, []);
  let u = { l: o < 520 ? 44 : 56, r: 8, t: 12, b: 28 },
    d = Math.max(1, ...e.map((e) => e.value)),
    f = (() => {
      let e = 10 ** Math.floor(Math.log10(d)),
        t = d / e;
      return (t <= 1 ? 1 : t <= 2 ? 2 : t <= 5 ? 5 : 10) * e;
    })(),
    p = t - u.t - u.b,
    m = o - u.l - u.r,
    h = m / e.length,
    _ = [0, 0.25, 0.5, 0.75, 1].map((e) => e * f),
    v = Math.ceil(e.length / Math.max(2, Math.floor(m / (o < 520 ? 46 : 60)))),
    y = (e) =>
      e >= 1e5
        ? (e / 1e5).toFixed(1).replace(/\.0$/, ``) + `L`
        : e >= 1e3
          ? (e / 1e3).toFixed(e >= 1e4 ? 0 : 1).replace(/\.0$/, ``) + `k`
          : String(Math.round(e)),
    b = c == null ? null : e[c];
  return (0, j.jsxs)(`div`, {
    ref: a,
    className: `relative w-full`,
    style: { height: t },
    onMouseLeave: () => l(null),
    children: [
      (0, j.jsxs)(`svg`, {
        width: o,
        height: t,
        role: `img`,
        "aria-label": `${r} bar chart`,
        children: [
          _.map((e) => {
            let t = u.t + p - (e / f) * p;
            return (0, j.jsxs)(
              `g`,
              {
                children: [
                  (0, j.jsx)(`line`, {
                    x1: u.l,
                    x2: o - u.r,
                    y1: t,
                    y2: t,
                    stroke: `#E6DFD3`,
                    strokeDasharray: e === 0 ? `` : `3 4`,
                  }),
                  (0, j.jsx)(`text`, {
                    x: u.l - 8,
                    y: t + 4,
                    textAnchor: `end`,
                    fontSize: `12`,
                    fill: `#6F6A62`,
                    children: n === M ? `₹` + y(e) : y(e),
                  }),
                ],
              },
              e,
            );
          }),
          e.map((e, n) => {
            let r = (e.value / f) * p,
              a = u.l + n * h + Math.min(2, h * 0.1),
              o = Math.max(2, h - Math.max(2, h * 0.28)),
              s = u.t + p - r;
            return (0, j.jsxs)(
              `g`,
              {
                children: [
                  (0, j.jsx)(`rect`, {
                    x: u.l + n * h,
                    y: u.t,
                    width: h,
                    height: p,
                    fill: c === n ? `rgba(48,76,64,.06)` : `transparent`,
                    onMouseEnter: () => l(n),
                    onClick: () => l(n),
                  }),
                  r > 0 &&
                    (0, j.jsx)(`path`, {
                      pointerEvents: `none`,
                      d: `M${a} ${u.t + p} V${s + Math.min(4, r)} q0 -${Math.min(4, r)} ${Math.min(4, o / 2)} -${Math.min(4, r)} H${a + o - Math.min(4, o / 2)} q${Math.min(4, o / 2)} 0 ${Math.min(4, o / 2)} ${Math.min(4, r)} V${u.t + p} Z`,
                      fill: i,
                      opacity: c == null || c === n ? 1 : 0.55,
                    }),
                  n % v === 0 &&
                    (0, j.jsx)(`text`, {
                      x: u.l + n * h + h / 2,
                      y: t - 8,
                      textAnchor: `middle`,
                      fontSize: `12`,
                      fill: `#6F6A62`,
                      children: e.label,
                    }),
                ],
              },
              n,
            );
          }),
        ],
      }),
      b &&
        (0, j.jsxs)(`div`, {
          className: `pointer-events-none absolute z-10 -translate-x-1/2 rounded-xl bg-ink px-3 py-2 text-[13px] text-paper shadow-lg`,
          style: { left: Math.min(o - 70, Math.max(70, u.l + c * h + h / 2)), top: 0 },
          children: [
            (0, j.jsx)(`p`, { className: `text-paper/70`, children: b.full || b.label }),
            (0, j.jsx)(`p`, { className: `price font-semibold`, children: n(b.value) }),
            b.sub && (0, j.jsx)(`p`, { className: `text-paper/70`, children: b.sub }),
          ],
        }),
    ],
  });
}
function Yi({ rows: e, format: t = (e) => e, tone: n = `bg-pine` }) {
  let r = Math.max(1, ...e.map((e) => e.value));
  return (0, j.jsx)(`ul`, {
    className: `space-y-3`,
    children: e.map((e) =>
      (0, j.jsxs)(
        `li`,
        {
          children: [
            (0, j.jsxs)(`div`, {
              className: `mb-1 flex justify-between gap-3 text-sm`,
              children: [
                (0, j.jsx)(`span`, { className: `truncate`, children: e.label }),
                (0, j.jsxs)(`span`, {
                  className: `price font-medium`,
                  children: [
                    t(e.value),
                    e.note &&
                      (0, j.jsx)(`span`, {
                        className: `ml-1.5 font-normal text-ink-faint`,
                        children: e.note,
                      }),
                  ],
                }),
              ],
            }),
            (0, j.jsx)(`div`, {
              className: `h-2 overflow-hidden rounded-full bg-sand`,
              children: (0, j.jsx)(`div`, {
                className: `h-full rounded-full ${e.tone || n}`,
                style: { width: `${(e.value / r) * 100}%` },
              }),
            }),
          ],
        },
        e.label,
      ),
    ),
  });
}
function Xi(e, t) {
  let n = [],
    r = new Date();
  for (let i = t - 1; i >= 0; i--) {
    let t = new Date(r.getFullYear(), r.getMonth(), r.getDate() - i),
      a = le(t),
      o = e.filter((e) => le(e.date) === a);
    n.push({
      label: t.toLocaleDateString(`en-IN`, { day: `numeric`, month: `short` }),
      full: t.toLocaleDateString(`en-IN`, {
        weekday: `short`,
        day: `numeric`,
        month: `short`,
        year: `numeric`,
      }),
      value: o.reduce((e, t) => e + t.total, 0),
      sub: `${o.length} ${o.length === 1 ? `order` : `orders`}`,
      key: a,
      count: o.length,
    });
  }
  return n;
}
function Zi(e, t) {
  let n = [],
    r = new Date();
  for (let i = t - 1; i >= 0; i--) {
    let t = new Date(r.getFullYear(), r.getMonth() - i, 1),
      a = e.filter((e) => {
        let n = new Date(e.date);
        return n.getFullYear() === t.getFullYear() && n.getMonth() === t.getMonth();
      });
    n.push({
      label: t.toLocaleDateString(`en-IN`, { month: `short` }),
      full: t.toLocaleDateString(`en-IN`, { month: `long`, year: `numeric` }),
      value: a.reduce((e, t) => e + t.total, 0),
      sub: `${a.length} orders`,
      count: a.length,
      units: a.reduce((e, t) => e + t.items.reduce((e, t) => e + t.qty, 0), 0),
    });
  }
  return n;
}
var K = ({ title: e, action: t, children: n, className: r = `` }) =>
  (0, j.jsxs)(`section`, {
    className: `rounded-2xl border border-line bg-card p-5 sm:p-6 ${r}`,
    children: [
      (e || t) &&
        (0, j.jsxs)(`div`, {
          className: `mb-4 flex flex-wrap items-center justify-between gap-2`,
          children: [
            e && (0, j.jsx)(`h2`, { className: `font-sans text-[17px] font-semibold`, children: e }),
            t,
          ],
        }),
      n,
    ],
  });
function Qi() {
  let { adminLogin: e } = P(),
    [t, n] = (0, g.useState)({ email: ``, password: `` }),
    [r, i] = (0, g.useState)(``);
  return (0, j.jsx)(`div`, {
    className: `grid min-h-screen place-items-center bg-sand px-4 py-12`,
    children: (0, j.jsxs)(`div`, {
      className: `w-full max-w-md`,
      children: [
        (0, j.jsx)(`div`, { className: `mb-8 flex justify-center`, children: (0, j.jsx)(xr, {}) }),
        (0, j.jsxs)(`form`, {
          onSubmit: (n) => {
            n.preventDefault();
            let r = e(t.email, t.password);
            r && i(r);
          },
          className: `rounded-[28px] bg-card p-7 shadow-[0_30px_60px_-30px_rgba(37,37,37,.35)] sm:p-9`,
          noValidate: !0,
          children: [
            (0, j.jsxs)(`p`, {
              className: `flex items-center gap-2 text-sm font-medium text-wine`,
              children: [(0, j.jsx)(Bt, { size: 15 }), `Admin area`],
            }),
            (0, j.jsx)(`h1`, { className: `mt-2 text-[32px]`, children: `Publisher dashboard` }),
            (0, j.jsx)(`p`, {
              className: `mt-1 text-ink-soft`,
              children: `Manage books, orders, inventory and site content.`,
            }),
            (0, j.jsxs)(`div`, {
              className: `mt-7 grid gap-4`,
              children: [
                (0, j.jsx)(z, {
                  label: `Admin email`,
                  children: (0, j.jsx)(B, {
                    type: `email`,
                    value: t.email,
                    onChange: (e) => {
                      (n({ ...t, email: e.target.value }), i(``));
                    },
                    autoComplete: `username`,
                  }),
                }),
                (0, j.jsx)(z, {
                  label: `Password`,
                  children: (0, j.jsx)(B, {
                    type: `password`,
                    value: t.password,
                    onChange: (e) => {
                      (n({ ...t, password: e.target.value }), i(``));
                    },
                    autoComplete: `current-password`,
                  }),
                }),
                r &&
                  (0, j.jsxs)(`p`, {
                    role: `alert`,
                    className: `flex items-center gap-2 rounded-xl bg-[#F5DEDE] px-3.5 py-2.5 text-sm text-[#7f2323]`,
                    children: [(0, j.jsx)(tt, { size: 16 }), r],
                  }),
                (0, j.jsx)(R, { type: `submit`, size: `lg`, children: `Sign in to dashboard` }),
              ],
            }),
            (0, j.jsxs)(`div`, {
              className: `mt-6 rounded-xl border border-dashed border-ink/20 bg-sand/60 px-4 py-3 text-sm text-ink-soft`,
              children: [
                (0, j.jsx)(`p`, { className: `font-medium text-ink`, children: `Demo admin login` }),
                (0, j.jsxs)(`p`, {
                  children: [
                    `Email: `,
                    (0, j.jsx)(`span`, { className: `font-mono`, children: `admin@inkwell.test` }),
                  ],
                }),
                (0, j.jsxs)(`p`, {
                  children: [
                    `Password: `,
                    (0, j.jsx)(`span`, { className: `font-mono`, children: `demo1234` }),
                  ],
                }),
                (0, j.jsx)(`button`, {
                  type: `button`,
                  onClick: () => n({ email: `admin@inkwell.test`, password: `demo1234` }),
                  className: `mt-1 text-wine hover:underline`,
                  children: `Fill in demo details`,
                }),
              ],
            }),
            (0, j.jsx)(`p`, {
              className: `mt-5 text-center text-[13px] text-ink-faint`,
              children: `Simulated sign-in for the prototype — production would use secure authentication.`,
            }),
          ],
        }),
        (0, j.jsx)(`p`, {
          className: `mt-6 text-center`,
          children: (0, j.jsx)(`a`, {
            href: `#home`,
            className: `text-sm text-ink-soft hover:text-wine`,
            children: `← Back to the bookshop`,
          }),
        }),
      ],
    }),
  });
}
var AdminExtra = makeAdminExtra({
  useStore: P,
  useCopyCsv: Mi,
  Button: R,
  Badge: nr,
  Card: K,
  Empty: fr,
  SearchBox: ji,
  Toolbar: Ai,
  Confirm: ur,
  Stars: sr,
  Select: er,
  formatDate: N,
  formatDateTime: se,
  icons: { Mail: Wt, MessageSquare: Yt, Trash: An, Users: Hn, Star: wn, Copy: at, ArrowLeft: Fe, Check: qe },
});
var $i = [
  [``, `Dashboard`, Mt],
  [`books`, `Books`, ze],
  [`orders`, `Orders`, $t],
  [`inventory`, `Inventory`, Ue],
  [`customers`, `Customers`, Hn],
  [`messages`, `Messages`, Yt],
  [`reviews`, `Reviews`, wn],
  [`reports`, `Reports`, Ge],
  [`content`, `Content & settings`, ht],
];
function ea({ section: e = `` }) {
  let { admin: t, adminLogout: n, orders: r, books: i, settings: a, messages: adminMsgs } = P(),
    [o, s] = (0, g.useState)(!1);
  if (((0, g.useEffect)(() => s(!1), [e]), !t)) return (0, j.jsx)(Qi, {});
  let c = $i.find((t) => t[0] === e) ? e : ``,
    l = {
      orders: r.filter((e) => e.status === `Pending`).length,
      inventory: i.filter((e) => e.stock <= a.lowStockAt).length,
      messages: adminMsgs.filter((e) => !e.read).length,
    },
    u = (0, j.jsxs)(`div`, {
      className: `flex h-full flex-col`,
      children: [
        (0, j.jsx)(`div`, {
          className: `flex h-[72px] items-center border-b border-white/10 px-5`,
          children: (0, j.jsx)(xr, { small: !0, light: !0 }),
        }),
        (0, j.jsx)(`nav`, {
          "aria-label": `Admin`,
          className: `flex-1 space-y-0.5 overflow-y-auto p-3`,
          children: $i.map(([e, t, n]) =>
            (0, j.jsxs)(
              `a`,
              {
                href: `#admin` + (e ? `-` + e : ``),
                "aria-current": c === e ? `page` : void 0,
                className: `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${c === e ? `bg-paper text-ink` : `text-paper/75 hover:bg-white/10 hover:text-paper`}`,
                children: [
                  (0, j.jsx)(n, { size: 18 }),
                  t,
                  l[e] > 0 &&
                    (0, j.jsx)(`span`, {
                      className: `ml-auto grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] font-semibold num ${c === e ? `bg-wine text-white` : `bg-[#E8C9A0] text-ink`}`,
                      children: l[e],
                    }),
                ],
              },
              e,
            ),
          ),
        }),
        (0, j.jsxs)(`div`, {
          className: `space-y-1 border-t border-white/10 p-3`,
          children: [
            (0, j.jsxs)(`a`, {
              href: `#home`,
              className: `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] text-paper/75 hover:bg-white/10 hover:text-paper`,
              children: [(0, j.jsx)(En, { size: 18 }), `View storefront`],
            }),
            (0, j.jsxs)(`button`, {
              onClick: n,
              className: `flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] text-paper/75 hover:bg-white/10 hover:text-paper`,
              children: [(0, j.jsx)(Ht, { size: 18 }), `Log out`],
            }),
          ],
        }),
      ],
    });
  return (0, j.jsxs)(`div`, {
    className: `min-h-screen bg-[#F3F0E9] lg:grid lg:grid-cols-[248px_1fr]`,
    children: [
      (0, j.jsx)(`aside`, { className: `sticky top-0 hidden h-screen bg-pine-dark lg:block`, children: u }),
      o &&
        (0, j.jsx)(`div`, {
          className: `fixed inset-0 z-[70] bg-ink/45 lg:hidden`,
          onMouseDown: (e) => e.target === e.currentTarget && s(!1),
          children: (0, j.jsx)(`div`, { className: `fade-up h-full w-[260px] bg-pine-dark`, children: u }),
        }),
      (0, j.jsxs)(`div`, {
        className: `min-w-0`,
        children: [
          (0, j.jsxs)(`header`, {
            className: `sticky top-0 z-40 flex h-[64px] items-center justify-between gap-3 border-b border-line bg-[#F3F0E9]/92 px-4 backdrop-blur sm:px-8`,
            children: [
              (0, j.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  (0, j.jsx)(`button`, {
                    "aria-label": `Open admin menu`,
                    onClick: () => s(!0),
                    className: `grid h-11 w-11 place-items-center rounded-full hover:bg-sand lg:hidden`,
                    children: (0, j.jsx)(qt, { size: 21 }),
                  }),
                  (0, j.jsx)(`h1`, {
                    className: `font-display text-[22px]`,
                    children: $i.find((e) => e[0] === c)[1],
                  }),
                ],
              }),
              (0, j.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [
                  (0, j.jsx)(nr, { tone: `amber`, children: `Demo data` }),
                  (0, j.jsx)(`span`, {
                    className: `hidden h-9 w-9 place-items-center rounded-full bg-wine text-sm font-semibold text-white sm:grid`,
                    children: `AM`,
                  }),
                ],
              }),
            ],
          }),
          (0, j.jsxs)(`main`, {
            className: `px-4 py-6 sm:px-8 sm:py-8`,
            children: [
              c === `` && (0, j.jsx)(ta, {}),
              c === `books` && (0, j.jsx)(zi, {}),
              c === `orders` && (0, j.jsx)(Vi, {}),
              c === `inventory` && (0, j.jsx)(Hi, {}),
              c === `customers` && (0, j.jsx)(Wi, {}),
              c === `messages` && (0, j.jsx)(AdminExtra.AdminMessages, {}),
              c === `reviews` && (0, j.jsx)(AdminExtra.AdminReviews, {}),
              c === `reports` && (0, j.jsx)(W, {}),
              c === `content` && (0, j.jsx)(Ki, {}),
            ],
          }),
        ],
      }),
    ],
  });
}
function ta() {
  let { orders: e, books: t, customers: n, settings: r, subscribers: i, messages: a } = P(),
    o = qi(e),
    s = o.reduce((e, t) => e + t.total, 0),
    c = new Set([...n.map((e) => e.email.toLowerCase()), ...e.map((e) => e.customer.email.toLowerCase())]),
    l = t.reduce((e, t) => e + Math.max(0, t.stock), 0),
    u = e.filter((e) => re.includes(e.status)),
    d = Xi(o, 30),
    f = d.reduce((e, t) => e + t.value, 0),
    p = Xi(o, 60)
      .slice(0, 30)
      .reduce((e, t) => e + t.value, 0),
    m = p ? Math.round(((f - p) / p) * 100) : null,
    h = t.filter((e) => e.stock <= r.lowStockAt).sort((e, t) => e.stock - t.stock),
    g = {};
  o.forEach((e) =>
    e.items.forEach((e) => {
      g[e.bookId] = (g[e.bookId] || 0) + e.qty;
    }),
  );
  let _ = Object.entries(g)
      .sort((e, t) => t[1] - e[1])
      .slice(0, 5)
      .map(([e, n]) => ({
        label: t.find((t) => t.id === e)?.title || `Removed book`,
        value: n,
        note: `copies`,
      })),
    v = [
      [`Total revenue`, M(s), Et, `Excludes cancelled & refunded`],
      [`Total orders`, e.length, $t, `${o.length} fulfilled or in progress`],
      [`Total customers`, c.size, Hn, `${n.length} with accounts`],
      [`Total books`, t.length, ze, `${t.filter((e) => e.active).length} published`],
      [`Available inventory`, l, Ue, `${h.length} titles low or out`],
      [`Pending orders`, u.length, Pn, `Awaiting shipment`],
    ];
  return (0, j.jsxs)(`div`, {
    className: `space-y-6`,
    children: [
      (0, j.jsx)(`div`, {
        className: `grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-6`,
        children: v.map(([e, t, n, r], i) =>
          (0, j.jsxs)(
            `div`,
            {
              className: `rounded-2xl border p-4 sm:p-5 ${i === 0 ? `border-pine bg-pine text-paper` : `border-line bg-card`}`,
              children: [
                (0, j.jsxs)(`div`, {
                  className: `flex items-center justify-between`,
                  children: [
                    (0, j.jsx)(`p`, {
                      className: `text-sm ${i === 0 ? `text-paper/75` : `text-ink-faint`}`,
                      children: e,
                    }),
                    (0, j.jsx)(n, { size: 18, className: i === 0 ? `text-[#E8C9A0]` : `text-ink-faint` }),
                  ],
                }),
                (0, j.jsx)(`p`, {
                  className: `price mt-2 font-display text-[clamp(22px,2.6vw,32px)]`,
                  children: t,
                }),
                (0, j.jsx)(`p`, {
                  className: `mt-1 text-[13px] ${i === 0 ? `text-paper/70` : `text-ink-faint`}`,
                  children: r,
                }),
              ],
            },
            e,
          ),
        ),
      }),
      (0, j.jsxs)(`div`, {
        className: `grid gap-6 xl:grid-cols-[1.6fr_1fr]`,
        children: [
          (0, j.jsxs)(K, {
            title: `Sales, last 30 days`,
            action: (0, j.jsxs)(`p`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                (0, j.jsx)(`span`, { className: `price font-semibold`, children: M(f) }),
                m != null &&
                  (0, j.jsxs)(`span`, {
                    className: m >= 0 ? `text-pine` : `text-[#9B2C2C]`,
                    children: [
                      (0, j.jsx)(Mn, { size: 14, className: `inline ${m < 0 ? `rotate-180` : ``}` }),
                      ` `,
                      m >= 0 ? `+` : ``,
                      m,
                      `% vs previous 30 days`,
                    ],
                  }),
              ],
            }),
            children: [
              (0, j.jsx)(Ji, { data: d, label: `Daily revenue` }),
              (0, j.jsx)(`p`, {
                className: `mt-2 text-[13px] text-ink-faint`,
                children: `Daily order value in ₹, excluding cancelled and refunded orders. Hover a bar for details.`,
              }),
            ],
          }),
          (0, j.jsx)(K, {
            title: `Top sellers`,
            action: (0, j.jsx)(`a`, {
              href: `#admin-reports`,
              className: `text-sm text-wine hover:underline`,
              children: `Reports`,
            }),
            children: (0, j.jsx)(Yi, { rows: _ }),
          }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: `grid gap-6 xl:grid-cols-[1.6fr_1fr]`,
        children: [
          (0, j.jsx)(K, {
            title: `Recent orders`,
            action: (0, j.jsxs)(`a`, {
              href: `#admin-orders`,
              className: `inline-flex items-center gap-1 text-sm text-wine hover:underline`,
              children: [`All orders `, (0, j.jsx)(Le, { size: 14 })],
            }),
            children: (0, j.jsx)(`div`, {
              className: `-mx-5 overflow-x-auto sm:-mx-6`,
              children: (0, j.jsxs)(`table`, {
                className: `w-full min-w-[560px] text-[14px]`,
                children: [
                  (0, j.jsx)(`thead`, {
                    children: (0, j.jsxs)(`tr`, {
                      className: `border-b border-line text-left text-ink-faint`,
                      children: [
                        (0, j.jsx)(`th`, { className: `px-5 py-2 font-medium sm:px-6`, children: `Order` }),
                        (0, j.jsx)(`th`, { className: `py-2 font-medium`, children: `Customer` }),
                        (0, j.jsx)(`th`, { className: `py-2 font-medium`, children: `Date` }),
                        (0, j.jsx)(`th`, { className: `py-2 text-right font-medium`, children: `Total` }),
                        (0, j.jsx)(`th`, {
                          className: `px-5 py-2 text-right font-medium sm:px-6`,
                          children: `Status`,
                        }),
                      ],
                    }),
                  }),
                  (0, j.jsx)(`tbody`, {
                    children: e
                      .slice(0, 7)
                      .map((e) =>
                        (0, j.jsxs)(
                          `tr`,
                          {
                            className: `border-b border-line last:border-0`,
                            children: [
                              (0, j.jsx)(`td`, {
                                className: `px-5 py-2.5 font-mono text-[13px] font-semibold sm:px-6`,
                                children: (0, j.jsx)(`a`, {
                                  href: `#admin-orders`,
                                  className: `hover:text-wine`,
                                  children: e.id,
                                }),
                              }),
                              (0, j.jsx)(`td`, { className: `py-2.5`, children: e.customer.name }),
                              (0, j.jsx)(`td`, {
                                className: `py-2.5 text-ink-faint`,
                                children: N(e.date, { day: `numeric`, month: `short` }),
                              }),
                              (0, j.jsx)(`td`, {
                                className: `price py-2.5 text-right`,
                                children: M(e.total),
                              }),
                              (0, j.jsx)(`td`, {
                                className: `px-5 py-2.5 text-right sm:px-6`,
                                children: (0, j.jsx)(ir, { status: e.status }),
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                  }),
                ],
              }),
            }),
          }),
          (0, j.jsxs)(`div`, {
            className: `space-y-6`,
            children: [
              (0, j.jsx)(K, {
                title: `Stock alerts`,
                action: (0, j.jsx)(`a`, {
                  href: `#admin-inventory`,
                  className: `text-sm text-wine hover:underline`,
                  children: `Inventory`,
                }),
                children: h.length
                  ? (0, j.jsx)(`ul`, {
                      className: `space-y-3`,
                      children: h
                        .slice(0, 5)
                        .map((e) =>
                          (0, j.jsxs)(
                            `li`,
                            {
                              className: `flex items-center gap-3`,
                              children: [
                                (0, j.jsx)(`div`, {
                                  className: `w-8 shrink-0`,
                                  children: (0, j.jsx)(yr, { book: e, showSpine: !1 }),
                                }),
                                (0, j.jsx)(`span`, { className: `flex-1 text-sm`, children: e.title }),
                                e.stock <= 0
                                  ? (0, j.jsx)(nr, { tone: `red`, children: `Out` })
                                  : (0, j.jsxs)(nr, { tone: `amber`, children: [e.stock, ` left`] }),
                              ],
                            },
                            e.id,
                          ),
                        ),
                    })
                  : (0, j.jsx)(`p`, {
                      className: `text-sm text-ink-soft`,
                      children: `All titles are comfortably stocked.`,
                    }),
              }),
              (0, j.jsxs)(K, {
                title: `Audience`,
                children: [
                  (0, j.jsxs)(`div`, {
                    className: `grid grid-cols-2 gap-3 text-sm`,
                    children: [
                      (0, j.jsxs)(`a`, {
                        href: `#admin-messages`,
                        className: `block rounded-xl bg-sand/70 p-3 transition-colors hover:bg-sand`,
                        children: [
                          (0, j.jsx)(Wt, { size: 16, className: `text-wine` }),
                          (0, j.jsx)(`p`, {
                            className: `mt-1 font-display text-2xl num`,
                            children: i.length,
                          }),
                          (0, j.jsx)(`p`, { className: `text-ink-faint`, children: `Newsletter sign-ups` }),
                        ],
                      }),
                      (0, j.jsxs)(`a`, {
                        href: `#admin-messages`,
                        className: `block rounded-xl bg-sand/70 p-3 transition-colors hover:bg-sand`,
                        children: [
                          (0, j.jsx)(Yt, { size: 16, className: `text-wine` }),
                          (0, j.jsx)(`p`, {
                            className: `mt-1 font-display text-2xl num`,
                            children: a.length,
                          }),
                          (0, j.jsx)(`p`, { className: `text-ink-faint`, children: `Contact messages` }),
                        ],
                      }),
                    ],
                  }),
                  a[0] &&
                    (0, j.jsxs)(`p`, {
                      className: `mt-3 truncate text-sm text-ink-soft`,
                      children: [
                        `Latest: `,
                        (0, j.jsx)(`b`, { className: `font-medium text-ink`, children: a[0].name }),
                        ` — `,
                        a[0].topic,
                      ],
                    }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var na = {
  home: ``,
  books: `Books`,
  about: `About the Author`,
  articles: `Articles & Insights`,
  contact: `Contact`,
  cart: `Your bag`,
  checkout: `Checkout`,
  account: `My account`,
  track: `Track an order`,
  admin: `Admin`,
};
function ra() {
  let e = b(),
    { books: t, content: n } = P();
  if (
    ((0, g.useEffect)(() => {
      let r = na[e.name];
      (e.name === `book` && (r = t.find((t) => t.slug === e.param)?.title),
        e.name === `article` && (r = n.articles.find((t) => t.slug === e.param)?.title),
        e.name === `order` && (r = `Order confirmed`),
        (document.title = r ? `${r} · ${w.brand}` : `${w.brand} — Books by ${n.author.name}`));
    }, [e, t, n]),
    e.name === `admin`)
  )
    return (0, j.jsxs)(j.Fragment, { children: [(0, j.jsx)(ea, { section: e.param }), (0, j.jsx)(dr, {})] });
  let r;
  switch (e.name) {
    case `home`:
      r = (0, j.jsx)(Nr, {});
      break;
    case `books`:
      r = (0, j.jsx)(Vr, {});
      break;
    case `book`:
      r = (0, j.jsx)(Hr, { slug: e.param });
      break;
    case `about`:
      r = (0, j.jsx)(Si, {});
      break;
    case `articles`:
      r = (0, j.jsx)(Ci, {});
      break;
    case `article`:
      r = (0, j.jsx)(wi, { slug: e.param });
      break;
    case `contact`:
      r = (0, j.jsx)(Ei, {});
      break;
    case `cart`:
      r = (0, j.jsx)(qr, {});
      break;
    case `checkout`:
      r = (0, j.jsx)(ri, {});
      break;
    case `order`:
      r = (0, j.jsx)(ai, { id: e.param });
      break;
    case `account`:
    case `login`:
    case `register`:
      r = (0, j.jsx)(mi, { tab: e.param });
      break;
    case `policy`:
      r = (0, j.jsx)(Di, { which: e.param });
      break;
    case `track`:
      r = (0, j.jsx)(Oi, {});
      break;
    default:
      r = (0, j.jsx)(ki, {});
  }
  return (0, j.jsxs)(`div`, {
    className: `flex min-h-screen flex-col`,
    children: [
      (0, j.jsx)(`a`, {
        href: `#main`,
        onClick: (e) => {
          (e.preventDefault(), document.getElementById(`main`)?.focus());
        },
        className: `sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper`,
        children: `Skip to content`,
      }),
      (0, j.jsx)(Sr, {}),
      (0, j.jsx)(Cr, { route: e }),
      (0, j.jsx)(
        `main`,
        { id: `main`, tabIndex: -1, className: `flex-1 outline-none`, children: r },
        e.name + e.param,
      ),
      (0, j.jsx)(Tr, {}),
      (0, j.jsx)(dr, {}),
    ],
  });
}
(0, _.createRoot)(document.getElementById(`root`)).render((0, j.jsx)(ye, { children: (0, j.jsx)(ra, {}) }));
