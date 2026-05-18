export const CATEGORIES = ["All", "Technology", "Design", "Science", "Culture", "Travel"];

export const posts = [
  {
    id: 1,
    title: "The Quiet Revolution of Functional Programming",
    excerpt: "How a decades-old paradigm is reshaping the way we think about software architecture and state management.",
    content: `Functional programming has been around since the 1950s, yet it feels more relevant today than ever. The principles of immutability, pure functions, and referential transparency aren't just academic curiosities — they're practical tools for taming complexity in large codebases.

At its core, functional programming asks us to think differently about computation. Instead of describing *how* to do something step by step, we describe *what* we want. This declarative style leads to code that is easier to reason about, test, and maintain.

Consider the concept of immutability. When data cannot be changed after creation, an entire class of bugs simply cannot exist. Race conditions in concurrent code? Gone. Unexpected mutations from a distant function call? Impossible. The trade-off is that we create more objects, but modern garbage collectors handle this remarkably well.

Pure functions — functions whose output depends solely on their input, with no side effects — are the building blocks of functional programs. They're trivially testable: give them an input, check the output. No mocking, no setup, no teardown. Just a function and an assertion.

Languages like Haskell have championed these ideas for decades. But we're seeing them migrate into mainstream languages: React's functional components, Python's list comprehensions, Rust's iterator chains. Even Java now has streams and lambdas.

The revolution isn't about abandoning object-oriented programming. It's about borrowing the best ideas and applying them where they shine. A codebase that embraces immutability and pure functions alongside sensible abstractions is more robust than one that dogmatically follows any single paradigm.

The quiet revolution is already here. Look at your code — chances are, you're already a functional programmer.`,
    category: "Technology",
    author: "Maya Chen",
    date: "2024-03-15",
    readTime: "6 min read",
  },
  {
    id: 2,
    title: "White Space Is Not Empty Space",
    excerpt: "A meditation on negative space, breathing room, and why the best designs often feature what's not there.",
    content: `Every designer learns it eventually: white space is not wasted space. It is active space. It breathes, it separates, it directs the eye. The absence of elements is itself a design decision, and often the most powerful one.

Consider the layouts that feel instantly premium — Apple's product pages, Dieter Rams's product designs, Swiss typographic tradition. What they share is restraint. A single centered element on generous negative space commands more attention than a page cluttered with content competing for notice.

This principle extends far beyond visual design. In music, silence between notes creates tension and release. In writing, the paragraph break is a breath. In conversation, the pause holds more meaning than the words around it.

The difficulty with white space is that it requires confidence. It takes courage to leave space empty, to resist the urge to fill every corner with something "useful." Clients often mistake white space for laziness. Designers know it's the opposite — it takes more effort to say less.

Grid systems help. When elements snap to a rigorous underlying structure, the spaces between them feel intentional rather than accidental. The Müller-Brockmann grid system, developed in the 1950s, is still the foundation of most serious typographic design because it makes white space feel purposeful.

But grids can become crutches. The most interesting designs break their own rules at exactly the right moment. A single element that violates the grid creates surprise, emphasis, memorability.

Next time you design something, try removing one more thing. Then another. Keep going until the design breaks, then add back just enough. What remains will be better.`,
    category: "Design",
    author: "Jonas Weber",
    date: "2024-03-12",
    readTime: "5 min read",
  },
  {
    id: 3,
    title: "The Last Libraries of the Physical World",
    excerpt: "As digital archives grow, some institutions preserve the irreplaceable texture of physical knowledge.",
    content: `There is a library in Timbuktu that houses manuscripts so old their ink has faded to the color of the desert sand. Some date back to the 13th century. They contain mathematics, astronomy, philosophy, and poetry from a civilization that Europeans were just beginning to acknowledge existed.

The Ahmed Baba Institute has survived droughts, coups, and the 2012 occupation by jihadist forces who burned thousands of manuscripts they could not carry away. The remainder were smuggled out by donkey, hidden in trunks, carried across the desert to Bamako. Today, digitization efforts race against the decay of the physical documents.

This story repeats itself, with variations, across the world. In Sarajevo, the National Library was deliberately targeted and destroyed in 1992. In Alexandria, the ancient library was lost to fires over centuries. In monastery scriptoria across Europe, monks preserved texts that would otherwise have vanished when Rome fell.

The digital world offers something remarkable: perfect copies, instantly distributed, impossible to destroy entirely. A digital text backed up across servers on multiple continents laughs at fire and flood.

But something is lost in translation. The marginalia in a medieval manuscript — the doodles, the corrections, the reader's notes in the margins — tells us as much as the text itself. The physical object carries information that no scan fully captures: the texture of the vellum, the hesitation marks in the ink, the binding that shows which pages were read most.

Libraries are not just storage. They are arguments about what matters. The decisions of what to acquire, catalog, preserve, and display constitute a philosophy of knowledge. As we digitize, we must ask: who makes those decisions now? And what gets left behind?`,
    category: "Culture",
    author: "Amara Osei",
    date: "2024-03-10",
    readTime: "7 min read",
  },
  {
    id: 4,
    title: "How CRISPR Is Rewriting the Story of Heredity",
    excerpt: "Gene editing has moved from science fiction to clinical reality, and the ethical questions are just beginning.",
    content: `In 2012, Jennifer Doudna and Emmanuelle Charpentier published a paper describing a molecular tool that could cut DNA at a precise location. They borrowed it from bacteria, which had been using it for billions of years to defend against viruses. We call it CRISPR-Cas9, and it has changed biology forever.

The simplicity of the technique is what makes it revolutionary. Earlier gene editing tools were slow, expensive, and imprecise. CRISPR is cheap, fast, and accurate enough for clinical use. Within years of its discovery, researchers were using it to correct genetic diseases in animal models — sickle cell anemia, muscular dystrophy, certain forms of blindness.

In 2023, the FDA approved the first CRISPR-based therapy for sickle cell disease. Patients who had lived with debilitating pain crises could, after a single treatment, be functionally cured. The price tag — around $2 million — was staggering, but the proof of principle was undeniable.

The harder questions are now arriving. If we can edit out disease, can we edit in traits? Intelligence, height, athleticism? And who decides what counts as a disease versus a variation? The deaf community, for instance, has long resisted the idea that deafness is something to be fixed.

In 2018, He Jiankui announced that he had used CRISPR to edit human embryos that were carried to term — the first "designer babies." The global scientific community was horrified. He was imprisoned by the Chinese government. But his experiment proved the technology works in human embryos.

The genie is not going back in the bottle. The question is who will regulate its use, and whether we can build consensus fast enough to prevent a race to the bottom.`,
    category: "Science",
    author: "Dr. Priya Nair",
    date: "2024-03-08",
    readTime: "8 min read",
  },
  {
    id: 5,
    title: "The Mountains That Taught Me to Wait",
    excerpt: "A solo trek through the Ladakh plateau, and what the altitude does to your sense of time.",
    content: `At 5,000 meters, everything slows down. Your breath comes in shallow sips. Each step requires negotiation. The thin air strips away urgency, and what's left is the bare fact of the mountain.

I had arrived in Leh by flight from Delhi, the sudden altitude change giving me a headache that sat behind my eyes for two days. The guidebooks warn about this. What they don't warn about is what happens to your mind once the headache lifts and you're fully inhabiting a body that must work twice as hard for every ordinary action.

The Markha Valley trek took nine days. I walked alone, which I do not entirely recommend, but which taught me things that group travel cannot. Alone, there is no one to negotiate pace with. You walk at the speed your body sets, or you suffer.

The villages along the route are small and very old. Some have monasteries perched above them, their whitewashed walls blazing against the ochre rock. The monks there have been practicing the same rituals for centuries. They are not in a hurry. The mountains are not in a hurry. Gradually, you stop being in a hurry too.

On the sixth day, crossing the Kongmaru La pass at 5,260 meters, I sat for an hour at the summit cairn and watched clouds move through the valley below. I had nowhere to be. The next tea house was four hours away. The one behind me was four hours back. I was exactly where I was.

This is what travel gives you, when you let it: not escape from time, but a different relationship with it. The mountain doesn't care about your deadline. Eventually, neither do you.`,
    category: "Travel",
    author: "Ryo Tanaka",
    date: "2024-03-05",
    readTime: "6 min read",
  },
  {
    id: 6,
    title: "Building Accessible Interfaces from the Start",
    excerpt: "Accessibility isn't a checklist item — it's a design philosophy that makes products better for everyone.",
    content: `The curb cut effect is named for the sloped edges at street crossings that allow wheelchair users to move between sidewalk and road. When cities began installing them in the 1970s, the initial audience was small. But parents with strollers, delivery workers with hand trucks, cyclists, and elderly people all benefited. A feature designed for a specific accessibility need improved the experience for everyone.

Web accessibility works the same way. Screen reader support requires clear semantic HTML and ARIA labels — which also helps search engines crawl your content. Sufficient color contrast helps users with low vision — and also makes text readable in bright sunlight. Keyboard navigation assists users with motor disabilities — and power users who prefer their hands on the keyboard.

The mistake most teams make is treating accessibility as a retrofit. "We'll add it in the next sprint." That sprint never comes, or if it does, the work is far harder than it would have been from the start. Accessible design baked in from the beginning costs almost nothing. Accessible design grafted onto an inaccessible system costs a great deal.

Start with semantic HTML. Use heading levels correctly. Buttons should be buttons, not divs with click handlers. Form inputs should have associated labels. Images need alt text that describes their content, not just their filename.

Then layer in keyboard support. Every interactive element should be reachable and operable by keyboard alone. Focus indicators should be visible. The tab order should follow the visual flow.

Test with a screen reader. NVDA on Windows and VoiceOver on macOS are free. Spend thirty minutes navigating your application without a mouse. You will find problems immediately.

Accessibility is not a feature. It is quality. A product that excludes a significant portion of its potential users is a product that has failed, regardless of how polished it looks.`,
    category: "Technology",
    author: "Leila Ahmadi",
    date: "2024-03-02",
    readTime: "7 min read",
  },
  {
    id: 7,
    title: "The Fermi Paradox, Revisited",
    excerpt: "Given the vastness of the universe, where is everybody? Fifty years of searching has only deepened the silence.",
    content: `In 1950, Enrico Fermi was eating lunch with colleagues at Los Alamos when the conversation turned to recent UFO reports. Fermi, characteristically, cut to the heart of the matter with a single question: "But where is everybody?"

The universe is approximately 13.8 billion years old. The Milky Way contains somewhere between 200 and 400 billion stars. Many of those stars are older than our sun, meaning that if life arises with any regularity, there should be civilizations that predate ours by millions of years. Given enough time, a civilization could colonize the entire galaxy — even at sublight speeds — within a few tens of millions of years.

So where are they?

The decades since Fermi's lunch have produced a proliferation of possible answers. Perhaps intelligent life is extraordinarily rare — the "rare earth" hypothesis suggests that our combination of a stable star, a large moon, a protective gas giant, and plate tectonics may be exceptional. Perhaps intelligence arises often but civilizations tend to destroy themselves before reaching interstellar capability — the "great filter" hypothesis, which invites the unsettling question of whether our filter is behind us or ahead.

Perhaps they're here and we don't recognize them. Perhaps interstellar communication is possible but not with the electromagnetic signals we've been listening for. Perhaps the silence is the silence of a library, not a void — civilizations that have learned to be quiet.

The most disturbing possibility, articulated by Robin Hanson, is that the great filter lies ahead of us. If life and intelligence are common but galaxy-spanning civilizations don't exist, something must be stopping them. If we ever discover evidence of past life on Mars, it would suggest that life arises readily — and that the filter is not behind us.

We should hope, Hanson argues, that Mars is dead.`,
    category: "Science",
    author: "Dr. Priya Nair",
    date: "2024-02-28",
    readTime: "9 min read",
  },
  {
    id: 8,
    title: "Typography as Cultural Memory",
    excerpt: "Every typeface carries the history of its creation, encoding the values and aesthetics of its era.",
    content: `Helvetica was designed in 1957 in Switzerland, and it carries the optimism of that moment in every letter. The postwar West was rebuilding, rationalism was ascendant, and the international typographic style held that design could transcend language and culture — that clear, neutral forms could communicate universally. Helvetica embodied this belief. It wanted to be invisible, to let content speak without interference from form.

By the 1980s, that very neutrality had become a liability. The "just the facts" aesthetic felt cold. Postmodernism arrived and typography fractured into playfulness and irony. David Carson laid out Ray Gun magazine in typefaces that were barely legible because legibility itself had become suspect. The form was the content.

What we call "readability" is mostly familiarity. We find Roman letterforms easy to read because we grew up with them. Arabic speakers find their script equally natural. The conventions we call rules are mostly habits, and habits are cultural. When you choose a typeface, you are choosing a cultural inheritance.

Serif typefaces carry the memory of the chisel and the pen. The serifs themselves are vestigial marks from the tools that shaped letters before movable type. Garamond, designed in the 16th century, still reads as formal and scholarly because that's the context in which it was used for centuries.

Display faces encode personality more explicitly. Futura is a lesson in geometry, each letter reduced to its fundamental shapes. It feels modern even at nearly a century old because its modernity is structural, not stylistic. Blackletter still carries the weight of medieval manuscript culture — and, uncomfortably, its appropriation by 20th-century nationalism.

To choose a typeface thoughtfully is to choose where you stand in this history. Most of the time we don't think about it. We should.`,
    category: "Design",
    author: "Jonas Weber",
    date: "2024-02-24",
    readTime: "6 min read",
  },
  {
    id: 9,
    title: "The Silk Road's Hidden Cities",
    excerpt: "Along the ancient trade routes of Central Asia, cities bloom from the desert that most Westerners have never heard of.",
    content: `Samarkand sounds like a word invented by a fantasy novelist. It sits in the Zerafshan Valley of modern Uzbekistan, and it has been continuously inhabited for at least 2,700 years. Alexander the Great conquered it. Timur made it the capital of his empire and filled it with the finest craftsmen in the Islamic world, stolen from every city he razed. Marco Polo passed through and praised it.

The Registan, Samarkand's central square, is framed by three madrasahs covered in tilework of such intricate geometry that contemporary mathematicians have found aperiodic tiling patterns that predate their formal discovery in the West by centuries. The craftsmen who built these walls were encoding the universe in ceramic.

I arrived in October, which in Uzbekistan means warm afternoons and cold evenings and apricots drying in sheets on every roof. The tourists were sparse. I shared the Registan one morning with three pigeons and a groundskeeper who swept the same courtyard stones that had been swept for 600 years.

Further along the Silk Road, Bukhara is even older and better preserved. Its old town looks much as it did in the 10th century when it was the intellectual capital of the Islamic world. The scholar Avicenna was born nearby. His Canon of Medicine was a standard medical text in Europe for five centuries.

These cities existed before Europe had universities, before most Western capitals were more than villages. The Silk Road wasn't just a trade route — it was the internet of the ancient world, carrying not just goods but mathematics, astronomy, paper, printing, and the plague.

To stand in the Registan is to feel time differently. These places make the entire Western sense of history look provincial.`,
    category: "Travel",
    author: "Ryo Tanaka",
    date: "2024-02-20",
    readTime: "7 min read",
  },
  {
    id: 10,
    title: "Jazz and the Architecture of Improvisation",
    excerpt: "How jazz musicians think in real time, and what it reveals about creativity, memory, and collaboration.",
    content: `When John Coltrane played a solo, he was not making it up as he went. He was drawing on thousands of hours of practice, a vocabulary of phrases and patterns, a deep internalization of harmony, and an acute listening awareness of everything the other musicians were doing. Improvisation is not the absence of structure. It is structure applied in real time.

This distinction matters because "improvised" is often used to mean "unrehearsed" or "spontaneous" in a way that implies carelessness. Jazz improvisation is the opposite: it requires more preparation than most composed music, because the performer must be ready for any harmonic or rhythmic direction the music might take.

The language metaphor is apt. We improvise speech constantly. When you tell someone about your day, you are not reading from a script. You are drawing on a vocabulary, grammar, and set of storytelling conventions that you've internalized over years, and combining them in real time based on what you want to communicate and how your listener is responding. Jazz musicians do the same thing, but with pitch and rhythm instead of words.

What makes jazz collaboration remarkable is the level of real-time listening it requires. Every player must simultaneously hold their own line, respond to others, and maintain awareness of the whole structure. It is conversation at speed, in a language that allows more simultaneous voices than speech does.

Neuroscientists have studied jazz improvisation and found that it involves a characteristic pattern of brain activation: the prefrontal areas associated with self-censorship quiet down, while areas associated with self-expression become active. Something similar happens in other flow states.

The architecture of improvisation is freedom within structure, spontaneity within mastery. It's the oldest argument in aesthetics: you have to know the rules to break them.`,
    category: "Culture",
    author: "Amara Osei",
    date: "2024-02-16",
    readTime: "7 min read",
  },
  {
    id: 11,
    title: "The Promise and Peril of Quantum Computing",
    excerpt: "Quantum computers will break the cryptography that secures the internet. We have perhaps a decade to prepare.",
    content: `The internet runs on a mathematical assumption: that factoring large numbers into their prime components is computationally hard. RSA encryption, which secures your bank connection and email, relies on the fact that a classical computer would need millions of years to factor a number with thousands of digits.

A sufficiently powerful quantum computer could do it in hours. This isn't speculation — the algorithm, Shor's algorithm, was published in 1994. We have known for thirty years that quantum computing breaks our cryptographic infrastructure. What we didn't know was when.

The answer, increasingly, is: sooner than we'd like. IBM, Google, and a constellation of startups have been racing to build fault-tolerant quantum computers. Current machines are noisy and error-prone, but the trajectory is steep. Security researchers now speak of "harvest now, decrypt later" attacks — adversaries collecting encrypted data today, waiting for quantum computers capable of breaking it.

The cryptographic community has not been idle. NIST, the US standards body, has been running a competition for post-quantum cryptographic algorithms since 2016. In 2022, they announced the first batch of standards: CRYSTALS-Kyber for key encapsulation, CRYSTALS-Dilithium for digital signatures. These algorithms are based on mathematical problems that remain hard for both classical and quantum computers.

The transition is the hard part. The internet is vast and its cryptographic infrastructure is baked into hardware, firmware, and protocols that were not designed to be updated. Upgrading everything before capable quantum computers arrive is a coordination problem of extraordinary complexity.

We have done this before. Y2K was a real problem solved by a global engineering effort. The TLS version transitions have been slow and painful but ultimately successful. We can do it again. The question is whether we will start in time.`,
    category: "Technology",
    author: "Maya Chen",
    date: "2024-02-12",
    readTime: "8 min read",
  },
  {
    id: 12,
    title: "Soil: The Living Foundation Beneath Our Feet",
    excerpt: "A teaspoon of healthy soil contains more organisms than there are humans on Earth, and we're running out of it.",
    content: `Topsoil is one of the most important and least discussed resources on Earth. It takes approximately 500 years to form one inch of it naturally. Modern industrial agriculture can destroy it in decades. We have lost roughly half the world's topsoil since the beginning of large-scale farming, and we continue to lose it at a rate of around 24 billion tonnes per year.

A teaspoon of healthy soil contains approximately one billion bacteria, several yards of fungal networks, and thousands of other organisms: nematodes, protozoa, mites, springtails. These organisms form an ecosystem of extraordinary complexity, cycling nutrients, decomposing organic matter, suppressing pathogens, and building the physical structure of the soil itself.

Industrial monoculture treats soil as a substrate — an inert medium to hold plants while fertilizer and pesticide do the actual work. Tillage destroys fungal networks. Monocultures eliminate the diversity of root systems that maintain soil structure. Herbicides and fungicides kill the organisms that maintain fertility. Then comes the fertilizer: nitrogen, phosphorus, potassium in the exact amounts needed for the crop. The soil becomes dependent on inputs, its own biological fertility degraded.

The alternative — regenerative agriculture, no-till farming, cover crops, composting — treats soil as a living system to be tended rather than exploited. Farmers who practice it report increased yields over time as the soil biology recovers. They use less water, because healthy soil retains moisture. They use fewer inputs, because the organisms do the work.

The economics are difficult. Regenerative practices require knowledge, patience, and a willingness to accept lower yields during the transition period. And the market does not reward soil health.

But the accounting that excludes soil degradation is simply wrong. We are spending the principal while calling it income, and the bill will come due in our children's lifetimes.`,
    category: "Science",
    author: "Dr. Priya Nair",
    date: "2024-02-08",
    readTime: "8 min read",
  },
];
