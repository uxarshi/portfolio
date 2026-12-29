/* Book content — taken verbatim from
   "The Beautiful Names of Allah: A Combined Study of Meaning, Reflection, and Evidence".
   Add further Names to NAMES in the same shape; book.js lays out one spread per Name.
   `tone` picks the placeholder palette for that spread's image slots. */

window.BOOK = {
  title: "The Beautiful Names of Allah",
  arabicTitle: "الأسماء الحسنى",
  subtitle: "A Combined Study of Meaning, Reflection, and Evidence",

  sources: [
    { title: "The Beautiful Names of Allah: Knowing God by His Names", author: "Kamillah Khan", year: "2013" },
    { title: "Explanation to the Beautiful and Perfect Names of Allah", author: "Shaykh ‘Abdu-r-Rahman Nasir as-Sa‘di",
      note: "extracted from Taysir al-Karim ar-Rahman, trans. Abu Rumaysah, with additional Names compiled by Ibn ‘Uthaymin" }
  ],

  epigraph: {
    text: "And to Allah belong the Most Perfect Names, so call upon Him by them.",
    ref: "Qur’an 7:180"
  },

  /* Dedication spread: thanks to the author's parents (left), a dua for her child (right). */
  dedication: {
    author: "Arshi",
    parents: {
      eyebrow: "With Gratitude",
      title: "For My <em>Parents</em>",
      text: "To my mother and father, who first taught me His Name, and whose love was my earliest lesson in His mercy. Whatever good these pages hold is, by Allah’s leave, the fruit of what you planted.",
      ar: "رَّبِّ ٱرْحَمْهُمَا كَمَا رَبَّيَانِى صَغِيرًا",
      en: "My Lord, have mercy upon them as they brought me up when I was small.",
      ref: "Qur’an 17:24"
    },
    child: {
      eyebrow: "A Dua",
      title: "For My <em>Child</em>",
      text: "To my child: may you come to know your Lord through His Beautiful Names, call upon Him by them, and love Him above all else.",
      ar: "رَبِّ ٱجْعَلْنِى مُقِيمَ ٱلصَّلَوٰةِ وَمِن ذُرِّيَّتِى ۚ رَبَّنَا وَتَقَبَّلْ دُعَآءِ",
      en: "My Lord, make me an establisher of prayer, and from my descendants. Our Lord, and accept my supplication.",
      ref: "Qur’an 14:40"
    }
  },

  note: [
    "This book is a reflection on the ninety-nine Beautiful Names of Allah, Subhanahu wa Ta‘ala — an effort to understand each Name, and to let its meaning settle in the heart.",
    "Each entry gives the Name in Arabic and transliteration, a one-line meaning, a short summary, and a verse of the Qur’an or hadith of the Prophet ﷺ as evidence.",
    "The book is still a work in progress. Some Names are yet to be written, and its pages will continue to grow and be refined over time.",
    "Any shortcomings in these pages are mine alone. Should you find an error anywhere — in a Name, a meaning, a verse or a reference — it is my humble request that you write to <a href=\"mailto:uxarshi@gmail.com\">uxarshi@gmail.com</a>, so that it may be corrected."
  ],

  /* Order follows the traditional list exactly (nm99-table on 99namesofallah.name).
     "Allah" opens the book as an unnumbered spread before Name 1. */
  names: [
    {
      n: null, opening: true, tone: "sage",
      heading: "Allah", english: "Allah",
      translit: "Allah", arabic: "الله",
      phrase: "The One True God, deserving of all worship",
      summary: "Allah is the Name of God, the One God, and there is no god but Him. His other Names each describe an aspect of Him, while His Name Allah encompasses them all, with every attribute of pure perfection. He is the Creator of the heavens, the earth, and all they contain, the Lord of all the worlds. Whether we call Him Allah or God, He alone deserves the worship of all creation, for His Attributes are perfect and beautiful. Knowing this Name anchors the heart in pure monotheism, submitting sincerely and exclusively to Him.",
      reference: "“Say, ‘Call upon Allah or call upon The All-Merciful, whichever [Name] you invoke, then to Him belong the Most Perfect Names.’”",
      source: "Qur’an 17:110"
    },
    {
      n: 1, tone: "rose",
      heading: "Ar-Rahmaan", english: "The All-Merciful",
      translit: "Ar-Rahmaan", arabic: "الرَّحْمَنُ",
      phrase: "Whose mercy encompasses all of creation",
      summary: "Ar-Rahmaan describes Allah’s vast, all-encompassing mercy that reaches every part of creation — believer and disbeliever, human and animal alike — in this worldly life. His mercy dominates His wrath, and it is through this mercy that rain falls, the earth is sustained, and guidance is sent to mankind. As-Sa‘di notes that ar-Rahmaan taught the Qur’an and created mankind out of that same mercy. Reflecting on this Name draws the heart to hope in Allah rather than despair.",
      reference: "“Ar-Rahmaan. He taught the Qur’an and created mankind.”",
      source: "Qur’an 55:1–3"
    },
    {
      n: 2, tone: "dusk",
      heading: "Ar-Raheem", english: "The Most Merciful",
      translit: "Ar-Raheem", arabic: "الرَّحِيمُ",
      phrase: "Whose mercy is specific and everlasting for the believers",
      summary: "Ar-Raheem means Allah’s mercy specifically envelops the believers, both in this life and especially in the Hereafter, distinct from the general mercy denoted by ar-Rahmaan that reaches all creatures. This Name is repeated in every chapter of the Qur’an but one, in the opening basmalah, reminding believers at the start of every act that Allah’s mercy accompanies them. It is a Name of comfort in times of sin, reminding the believer never to despair of Allah’s specific mercy towards those who turn to Him.",
      reference: "“In the Name of Allah, ar-Rahmaan, ar-Raheem.”",
      source: "Qur’an 1:1"
    },
    {
      n: 3, tone: "sand",
      heading: "Al-Malik", english: "The King",
      translit: "Al-Malik", arabic: "الْمَلِكُ",
      phrase: "The true King over all creation",
      summary: "Al-Malik means Allah is the true and complete King, possessing total sovereignty, authority, and command over all of creation — everything is subservient to Him, owned by Him, and in continuous need of Him. As-Sa‘di notes this Name carries grandeur and majesty: Allah gives sovereignty to whom He wills and takes it from whom He wills, and He alone directs the affairs of creation, command, and recompense. Recognising this Name means recognising that no earthly ruler holds authority except by Allah’s leave.",
      reference: "“Say: O Allah! Malik of the kingdom, You give sovereignty to whom You will and You take sovereignty from whom You will…”",
      source: "Qur’an 3:26"
    },
    {
      n: 4, tone: "olive",
      heading: "Al-Quddoos", english: "The All Holy",
      translit: "Al-Quddoos", arabic: "الْقُدُّوسُ",
      phrase: "Utterly pure and free of every imperfection",
      summary: "Al-Quddoos means Allah is far greater and far removed from any imperfection or resemblance to His creation — there is nothing like Him in any respect, and He is free from every defect that could ever be imagined. Paired with as-Salaam, this Name negates all deficiency while affirming complete perfection remains for Allah alone. All of creation, from the heavens to the earth, glorifies Him by this holiness.",
      reference: "“Whatsoever is in the heavens and the earth glorifies Allah, al-Malik, al-Quddoos, the Almighty, the All-Wise.”",
      source: "Qur’an 62:1"
    },
    {
      n: 5, tone: "sage",
      heading: "As-Salaam", english: "The All Peaceful",
      translit: "As-Salaam", arabic: "السَّلَامُ",
      phrase: "Perfectly free of every flaw and harm",
      summary: "As-Salaam means Allah is entirely free from every imperfection, defect, or resemblance to His creation, and He is the source of true peace and safety for His servants. This Name is one of the greatest affirmations of Allah’s transcendence: whatever deficiency could be imagined, Allah is free from it, and whatever perfection could be imagined, it belongs to Him completely. It is also the greeting of peace exchanged among Muslims, and the very name of Paradise, Dar as-Salaam.",
      reference: "“He is Allah, other than whom none has the right to be worshipped. The King, The Holy, as-Salaam…”",
      source: "Qur’an 59:23"
    },
    {
      n: 6, tone: "rose",
      heading: "Al-Mu’min", english: "The Giver of Security",
      translit: "Al-Mu’min", arabic: "الْمُؤْمِنُ",
      phrase: "Who grants safety and confirms the truth",
      summary: "Al-Mu’min means Allah grants safety and security to His creation, and He is the One who confirmed the truthfulness of His Messengers by sending them clear signs and proofs. Because of this Name, Allah is the source of genuine safety in this life and the ultimate security promised to the believers in the Hereafter. It is closely tied to iman (faith) itself, since true security is found only in believing in and relying upon Allah.",
      reference: "“He is Allah, other than whom none has the right to be worshipped. The King, The Holy, as-Salaam, al-Mu’min…”",
      source: "Qur’an 59:23"
    },
    {
      n: 7, tone: "dusk",
      heading: "Al-Muhaymin", english: "The Overseer",
      translit: "Al-Muhaymin", arabic: "الْمُهَيْمِنُ",
      phrase: "Who watches over all that is hidden",
      summary: "Al-Muhaymin means Allah oversees and watches over everything — all the hidden matters within the hearts, and all that His creation conceals — with knowledge that encompasses every secret. This Name appears in Surah al-Hashr among a cluster of majestic Names describing Allah’s sovereignty: “The King, The Holy, As-Salaam, The Giver of Security, al-Muhaymin, The Almighty…” It reminds the believer that nothing, however private, is ever truly hidden from Allah.",
      reference: "“He is Allah, other than whom none has the right to be worshipped. The King, The Holy, as-Salaam, the Giver of Security, al-Muhaymin, the Almighty…”",
      source: "Qur’an 59:23"
    },
    {
      n: 8, tone: "sand",
      heading: "Al-‘Azeez", english: "The All Mighty",
      translit: "Al-‘Azeez", arabic: "الْعَزِيزُ",
      phrase: "Possessing might that nothing can overcome",
      summary: "Al-‘Azeez means Allah possesses complete might and honour — the might of strength, of conquest, and of prevention — such that nothing in creation can overpower or encompass Him, and the whole of creation yields before His greatness. This Name is often paired with al-Hakeem or al-Ghafoor, showing that Allah’s might is always exercised with wisdom and mercy, never as raw domination. It instils appropriate awe and reverence for the One whose power cannot be resisted.",
      reference: "“Blessed be He in Whose Hand is the dominion, and He is Able to do all things… He is al-‘Azeez, the Ever Forgiving.”",
      source: "Qur’an 67:1–2"
    },
    {
      n: 9, tone: "olive",
      heading: "Al-Jabbaar", english: "The Compeller",
      translit: "Al-Jabbaar", arabic: "الْجَبَّارُ",
      phrase: "Who enforces His will over all creation",
      summary: "Al-Jabbaar means Allah is the Compeller who fully enforces His will and has complete control over His creation — nothing occurs except by His will, and everything in the heavens and earth, willingly or unwillingly, is subject to His command. This Name also carries the sense of mending what is broken: Allah mends dejected hearts, strengthens the weak, and shelters those who seek refuge in Him. It humbles believers to recognise the limits of their own free will against Allah’s overriding decree.",
      reference: "“The Compeller will take His heavens and His earths in His Hands and say, ‘I am Allah, I am al-Malik.’”",
      source: "Sahih Muslim 6984"
    },
    {
      n: 10, tone: "sage",
      heading: "Al-Mutakabbir", english: "The Supreme",
      translit: "Al-Mutakabbir", arabic: "الْمُتَكَبِّرُ",
      phrase: "Above every evil or defect through His greatness",
      summary: "Al-Mutakabbir means Allah is supreme in all His attributes of perfection, having complete supremacy and dominance over creation, with nothing able to contend with Him or repel His decrees. As-Sa’di explains this Name affirms Allah is above any evil, defect, or deficiency due to His greatness and grandeur. It calls believers to increase in submission, fear, and obedience, knowing their Lord’s supremacy has no equal.",
      reference: "“He is Allah, other than whom none has the right to be worshipped… al-Mutakabbir. Glory be to Allah! [High is He] above all that they associate as partners with Him.”",
      source: "Qur’an 59:23"
    },
    {
      n: 11, tone: "rose",
      heading: "Al-Khaaliq", english: "The Creator",
      translit: "Al-Khaaliq", arabic: "الْخَالِقُ",
      phrase: "Who brings all things into being from nothing",
      summary: "Al-Khaaliq means Allah is the sole Creator of everything, bringing creation into existence after it had been nothing, without any partner or assistant. He alone chooses what and how to create, and everything in the heavens and the earth — every star, every grain of sand, every living thing — is His making. Recognising this Name draws the heart to worship the One who alone deserves it, since only the Creator has the right to be worshipped.",
      reference: "“He is Allah, The Creator, The Maker, The Fashioner. To Him belong The Most Perfect Names.”",
      source: "Qur’an 59:24"
    },
    {
      n: 12, tone: "dusk",
      heading: "Al-Baari’", english: "The Maker",
      translit: "Al-Baari’", arabic: "الْبَارِئُ",
      phrase: "Who brings creation into being in perfect order",
      summary: "Al-Baari’ means Allah is the Maker who brings forth creation with astonishing diversity and precision — from towering mountains and deep oceans to the smallest living creature — each fashioned exactly as He willed. As-Sa’di notes al-Khaaliq, al-Baari’, and al-Musawwir are usually mentioned together, describing Allah’s creating, originating, and shaping of all things. Marvelling at this variety in creation is itself an act of remembrance of this Name.",
      reference: "“He is Allah, The Creator, The Maker, The Fashioner. To Him belong The Most Perfect Names.”",
      source: "Qur’an 59:24"
    },
    {
      n: 13, tone: "sand",
      heading: "Al-Musawwir", english: "The Fashioner",
      translit: "Al-Musawwir", arabic: "الْمُصَوِّرُ",
      phrase: "Who gives every created thing its form",
      summary: "Al-Musawwir means Allah bestows shape and form upon His creation, fashioning each being with the particular attributes He chooses — the human form, the features of animals, the design of mountains and clouds. Every detail of design in the universe, down to the smallest blade of grass, testifies to this Name. Reflection on it draws the servant to prostrate before the One who fashioned them, as the Prophet ﷺ used to say in his own supplications.",
      reference: "“He is Allah, The Creator, The Maker, The Fashioner. To Him belong The Most Perfect Names.”",
      source: "Qur’an 59:24"
    },
    {
      n: 14, tone: "olive",
      heading: "Al-Ghaffaar", english: "The Oft Forgiving",
      translit: "Al-Ghaffaar", arabic: "الْغَفَّارُ",
      phrase: "Who forgives again and again, without limit",
      summary: "Al-Ghaffaar intensifies al-Ghafoor, describing Allah’s forgiveness as continuous and repeated — He is ever forgiving generation after generation, individual after individual, understanding the sincerity behind every request for forgiveness. Prophet Nuh (Noah) is recorded invoking this very Name while calling his people to seek their Lord’s forgiveness, “indeed He is ever al-Ghaffaar.” It reassures the believer that repeated sin followed by repeated repentance is still met with Allah’s forgiveness.",
      reference: "“Lord of the heavens and the earth and whatever is between them, The All Mighty, al-Ghaffaar.”",
      source: "Qur’an 38:66"
    },
    {
      n: 15, tone: "sage",
      heading: "Al-Qahhaar", english: "The Invincible",
      translit: "Al-Qahhaar", arabic: "الْقَهَّارُ",
      phrase: "Dominant over everything, with no rival",
      summary: "Al-Qahhaar intensifies al-Qaahir, meaning Allah is utterly prevailing and dominant over everything in existence — there are no equals or rivals with Him, and nothing can resist His authority or power. The Prophet Yusuf used this Name to challenge his fellow prisoners: “Are many different lords better, or Allah, al-Waahid, al-Qahhaar?” It calls believers to recognise that true dominance belongs to Allah alone, above every idol or false authority people might set up.",
      reference: "“Say, ‘Allah is The Creator of everything and He is The One, al-Qahhaar.’”",
      source: "Qur’an 13:16"
    },
    {
      n: 16, tone: "rose",
      heading: "Al-Wahhaab", english: "The Bestower",
      translit: "Al-Wahhaab", arabic: "الْوَهَّابُ",
      phrase: "Who gives generously without seeking return",
      summary: "Al-Wahhaab means Allah bestows gifts abundantly and repeatedly upon His creation without expecting anything in return, granting according to His mercy and generosity alone. This Name appears in the supplication of those firm in faith who ask Allah not to let their hearts deviate after guidance, and to grant them mercy, “for You are al-Wahhaab.” It is closely tied to al-Kareem and ar-Ra’oof as a description of Allah’s boundless giving.",
      reference: "“[They say]: Our Lord, let not our hearts deviate after You have guided us and grant us Mercy from You. Truly You are al-Wahhaab.”",
      source: "Qur’an 3:8"
    },
    {
      n: 17, tone: "dusk",
      heading: "Ar-Razzaaq", english: "The Oft Providing",
      translit: "Ar-Razzaaq", arabic: "الرَّزَّاقُ",
      phrase: "Who provides again and again, without end",
      summary: "Ar-Razzaaq intensifies ar-Raaziq, describing Allah as The Perpetual Provider who supplies His creation’s needs continuously, generation after generation, for as long as He keeps them in existence. Every creature’s provision has already been planned by His decree, whether it seeks it out or not. This Name is often mentioned alongside His strength and resolve, since providing for all of creation without fail requires immense power.",
      reference: "“Indeed Allah, He is The Oft Providing, Owner of strength, The Resolute.”",
      source: "Qur’an 51:58"
    },
    {
      n: 18, tone: "sand",
      heading: "Al-Fattaah", english: "The Opener",
      translit: "Al-Fattaah", arabic: "الْفَتَّاحُ",
      phrase: "Who opens what is closed and reveals what is hidden",
      summary: "Al-Fattaah means Allah is the only One who can open all things — He reveals what He wills and conceals what He wills, opening the hearts of the sincere to guidance and opening the doors of provision and mercy for His creation. He is also The Judge who will open and settle every case between His servants on the Day of Judgement. This Name is invoked when facing a matter that feels closed or blocked, trusting that Allah alone holds the true keys.",
      reference: "“Whatever mercy Allah may grant to mankind, none can withhold it; and whatever He withholds, none can grant it thereafter.”",
      source: "Qur’an 35:2"
    },
    {
      n: 19, tone: "olive",
      heading: "Al-‘Aleem", english: "The All Knowing",
      translit: "Al-‘Aleem", arabic: "الْعَلِيمُ",
      phrase: "Whose knowledge misses nothing",
      summary: "Al-‘Aleem means Allah’s knowledge is absolute and complete, encompassing every hidden and open matter, the past, present, and future, and everything possible or impossible. Nothing in the heavens or the earth, nor within the hearts of men, is concealed from Him. As-Sa’di notes this Name is frequently paired with al-Khabeer or al-Hakeem, since perfect knowledge accompanies perfect wisdom. Reflecting on this Name increases mindfulness that Allah fully knows every word and deed.",
      reference: "“Verily Allah [alone] has the knowledge of the Hour, He sends down the rain and knows what is in the wombs… Indeed Allah is All-Knowing, All-Aware.”",
      source: "Qur’an 31:34"
    },
    {
      n: 20, tone: "sage",
      heading: "Al-Qaabid", english: "The Constrictor",
      translit: "Al-Qaabid", arabic: "الْقَابِضُ",
      phrase: "Who withholds and restricts by His wisdom",
      summary: "Al-Qaabid means Allah constricts and withholds provision from whomever He wills, in accordance with His perfect wisdom — sometimes to test gratitude, sometimes to protect a servant from the harms of wealth, sometimes as a trial to be met with patience. This Name is always mentioned together with al-Baasit, since Allah both restricts and extends according to what benefits His creation. It reminds believers that this worldly life is a place of testing, not a final reward.",
      reference: "“The Messenger of Allah ﷺ said, ‘Indeed Allah is The Assigner of Value, The Constrictor, The Extender, The Provider.’”",
      source: "Sunan Abu Dawud 3451"
    },
    {
      n: 21, tone: "rose",
      heading: "Al-Baasit", english: "The Extender",
      translit: "Al-Baasit", arabic: "الْبَاسِطُ",
      phrase: "Who expands provision generously",
      summary: "Al-Baasit means Allah extends and gives provision generously to whomever He wills, expanding wealth, sustenance, and even the hearts of the believers with faith and contentment. Paired with al-Qaabid, this Name shows that both increase and decrease in a person’s provision come from Allah’s wisdom and mercy, never by chance. Recognising this Name encourages gratitude in times of ease and patience in times of restriction.",
      reference: "“The Messenger of Allah ﷺ said, ‘Indeed Allah is The Assigner of Value, The Constrictor, The Extender, The Provider.’”",
      source: "Sunan Abu Dawud 3451"
    },
    {
      n: 22, tone: "dusk", pending: true,   /* not covered by either source book */
      heading: "Al-Khaafid", english: "The Reducer",
      translit: "Al-Khaafid", arabic: "الْخَافِضُ",
      phrase: "The Reducer, The Abaser"
    },
    {
      n: 23, tone: "sand", pending: true,   /* not covered by either source book */
      heading: "Ar-Raafi‘", english: "The Exalter",
      translit: "Ar-Raafi‘", arabic: "الرَّافِعُ",
      phrase: "The Exalter, The Elevator"
    },
    {
      n: 24, tone: "olive", pending: true,   /* not covered by either source book */
      heading: "Al-Mu‘izz", english: "The Honourer",
      translit: "Al-Mu‘izz", arabic: "الْمُعِزُّ",
      phrase: "The Honourer, The Bestower of Honor"
    },
    {
      n: 25, tone: "sage", pending: true,   /* not covered by either source book */
      heading: "Al-Mudhil", english: "The Dishonourer",
      translit: "Al-Mudhil", arabic: "الْمُذِلُّ",
      phrase: "The Dishonourer, The Humiliator"
    },
    {
      n: 26, tone: "rose",
      heading: "As-Samee‘", english: "The All Hearing",
      translit: "As-Samee‘", arabic: "السَّمِيعُ",
      phrase: "Who hears every voice, spoken or silent",
      summary: "As-Samee‘ means Allah hears all sounds and voices in every language, whether spoken openly or whispered secretly, and nothing escapes His hearing. This Name appears constantly beside al-Baseer or al-‘Aleem throughout the Qur’an, affirming that Allah’s hearing is complete and unlimited. It reassures the believer that every supplication, however quietly spoken, reaches Him.",
      reference: "“Say, if they believe as you [O Prophet and Companions] believe then they are rightly guided… Allah will suffice you against them in hostility… and He is As-Samee‘, the All-Knowing.”",
      source: "Qur’an 2:137"
    },
    {
      n: 27, tone: "dusk",
      heading: "Al-Baseer", english: "The All Seeing",
      translit: "Al-Baseer", arabic: "الْبَصِيرُ",
      phrase: "Who sees all things, however small or hidden",
      summary: "Al-Baseer means Allah sees everything that exists, even the most insignificant or minute detail — He sees what is below the seventh earth and what is above the seventh heaven, and He is Seeing of those who deserve recompense according to His wisdom. This Name reminds believers that their good deeds, however small or unseen by others, are never lost or unnoticed before Allah.",
      reference: "“Say: Shall I inform you of things far better than that. For the pious and God-fearing are Gardens with their Lord… and the pleasure of Allah. Allah is Basir of His slaves.”",
      source: "Qur’an 3:15"
    },
    {
      n: 28, tone: "sand",
      heading: "Al-Hakam", english: "The Judge",
      translit: "Al-Hakam", arabic: "الْحَكَمُ",
      phrase: "Who judges with perfect fairness",
      summary: "Al-Hakam means Allah is the ultimate Judge who rules between His servants in this life and the Hereafter with complete justice and fairness — no soul will be wronged even by the weight of an atom, nor will anyone bear the burden of another’s sin. As-Sa’di pairs this Name with al-‘Adl, noting that Allah’s judgement is always upon the straight path. This Name reassures the believer that every dispute and wrong will ultimately be resolved with perfect justice.",
      reference: "“Indeed My Lord is upon a Straight Path.”",
      source: "Qur’an 11:56"
    },
    {
      n: 29, tone: "olive", pending: true,   /* not covered by either source book */
      heading: "Al-‘Adl", english: "The Utterly Just",
      translit: "Al-‘Adl", arabic: "الْعَدْلُ",
      phrase: "The Utterly Just"
    },
    {
      n: 30, tone: "sage",
      heading: "Al-Lateef", english: "The Most Subtle",
      translit: "Al-Lateef", arabic: "اللَّطِيفُ",
      phrase: "Aware of the finest, hidden details",
      summary: "Al-Lateef means Allah’s knowledge and kindness reach into the most minute and hidden details of creation — nothing, however small or concealed, escapes Him. He is subtle in the sense that no vision can perceive Him even as He perceives all vision, and He is kind to His believing servants, guiding them by means they may not even recognise as help. As-Sa’di links this Name to al-Khabeer, The All-Aware.",
      reference: "“No vision can perceive Him while He perceives all vision. And He is The Most Subtle, The All-Aware.”",
      source: "Qur’an 6:103"
    },
    {
      n: 31, tone: "rose",
      heading: "Al-Khabeer", english: "The All Aware",
      translit: "Al-Khabeer", arabic: "الْخَبِيرُ",
      phrase: "Fully aware of every hidden reality",
      summary: "Al-Khabeer means Allah is aware of all outward and hidden matters, of everything necessary, impossible, or merely possible, down to the smallest detail of the past, present, and future. This Name is frequently paired with al-‘Aleem or al-Lateef, showing that Allah’s awareness reaches beyond surface knowledge into the deepest realities of things. Believers find comfort knowing that whatever injustice or hidden matter troubles them, Allah is fully aware of it.",
      reference: "“O Mankind! We have created you from a male and a female… Verily Allah is ‘Alim, Khabir.”",
      source: "Qur’an 49:13"
    },
    {
      n: 32, tone: "dusk",
      heading: "Al-Haleem", english: "The Most Forbearing",
      translit: "Al-Haleem", arabic: "الْحَلِيمُ",
      phrase: "Who delays punishment out of patience and mercy",
      summary: "Al-Haleem means Allah is immensely patient and forbearing, not hastening to punish even when punishment is justified, instead giving every opportunity to repent. As-Sa’di notes this Name is closely linked to al-Ghafoor and al-‘Afuww, since Allah’s forbearance often precedes His forgiveness. This Name should never be mistaken for indifference — rather, it reflects Allah’s mercy giving sinners repeated chances to turn back to Him.",
      reference: "“The Messenger of Allah ﷺ would say during times of distress, ‘There is no god but Allah, The Magnificent, The Most Forbearing…’”",
      source: "Sahih Bukhari 6346"
    },
    {
      n: 33, tone: "sand",
      heading: "Al-‘Azeem", english: "The Most Magnificent",
      translit: "Al-‘Azeem", arabic: "الْعَظِيمُ",
      phrase: "Magnificent beyond all comparison",
      summary: "Al-‘Azeem means Allah possesses magnificence and greatness beyond anything that can be compared to Him, whether in His essence, His attributes, or the dominion He commands. This Name is recited at the end of ayat al-Kursi, “and He is al-‘Alee, al-‘Azeem,” summarising the completeness of His transcendence and majesty. Remembering this Name during prostration and glorification (“Subhana Rabbiyal-‘Adhim”) deepens humility before Allah’s magnificence.",
      reference: "“Then glorify with praises the Name of your Lord, al-‘Azeem.”",
      source: "Qur’an 56:74"
    },
    {
      n: 34, tone: "olive",
      heading: "Al-Ghafoor", english: "The Most Forgiving",
      translit: "Al-Ghafoor", arabic: "الْغَفُورُ",
      phrase: "Who forgives generously and repeatedly",
      summary: "Al-Ghafoor means Allah is the forgiver of sins who loves to forgive, covering the faults of His creation and forgiving all kinds of sin for those who sincerely seek His forgiveness. In a well-known hadith qudsi, Allah tells the son of Adam that were his sins to reach the clouds of the sky and he then sought Allah’s forgiveness, He would forgive him without concern. This Name removes despair from the heart of the repentant sinner, no matter how great their wrongdoing.",
      reference: "“And your Lord is al-Ghafoor, Owner of Mercy.”",
      source: "Qur’an 18:58"
    },
    {
      n: 35, tone: "sage",
      heading: "Ash-Shakoor", english: "The Most Appreciative",
      translit: "Ash-Shakoor", arabic: "الشَّكُورُ",
      phrase: "Whose gratitude to His servants exceeds their effort",
      summary: "Ash-Shakoor intensifies ash-Shaakir, describing Allah’s abundant appreciation for the deeds of His sincere servants — those who recite His Book, establish prayer, and spend from what He has provided are promised a reward that will never perish, with even more given out of His grace. This Name shows that Allah’s response to gratitude and good deeds is always more generous than what is deserved.",
      reference: "“Indeed those who recite the Book of Allah… hope for a sure trade-gain that will never perish. That He may pay them in full and give them even more out of His Grace. He is the Ever Forgiving, Shakur.”",
      source: "Qur’an 35:29–30"
    },
    {
      n: 36, tone: "rose",
      heading: "Al-‘Alee", english: "The Most High",
      translit: "Al-‘Alee", arabic: "الْعَلِيُّ",
      phrase: "The Highest, above every limitation",
      summary: "Al-‘Alee means Allah is the Most High, transcendent in His essence, attributes, and power over every part of creation, having risen above His Throne with complete supremacy. This Name is often paired with al-Kabeer, affirming that Allah’s rank far exceeds any comparison drawn from creation. Remembering this Name protects the heart from placing anyone or anything above proper regard for Allah.",
      reference: "“All-Knower of the unseen and the witnessed, al-Kabeer, The Most High.”",
      source: "Qur’an 13:9"
    },
    {
      n: 37, tone: "dusk",
      heading: "Al-Kabeer", english: "The Most Great",
      translit: "Al-Kabeer", arabic: "الْكَبِيرُ",
      phrase: "Greater than anything imaginable",
      summary: "Al-Kabeer means Allah is greater in every respect than anything that could be imagined or compared — greater in His essence, His attributes, and His majesty. As-Sa’di links this Name with al-‘Azeem and al-Jaleel, all describing the same overwhelming greatness that fills the hearts of Allah’s close friends with awe and humility. This Name is why the takbir (“Allahu Akbar” — Allah is greater) is repeated throughout the Muslim’s daily prayers.",
      reference: "“All-Knower of the unseen and the witnessed, al-Kabeer, The Most High.”",
      source: "Qur’an 13:9"
    },
    {
      n: 38, tone: "sand",
      heading: "Al-Hafeez", english: "The Guardian",
      translit: "Al-Hafeez", arabic: "الْحَفِيظُ",
      phrase: "Who preserves and protects all He has made",
      summary: "Al-Hafeez means Allah protects and preserves everything He has created, and His knowledge encompasses all that He brought into existence. He is kind to His close friends, guarding them from falling into destructive sins, and He keeps count of every action of His servants so that nothing is lost from His record. Reflecting on this Name gives comfort that Allah safeguards what is entrusted to Him far better than any created guardian could.",
      reference: "“…And your Lord is Hafiz over everything.”",
      source: "Qur’an 34:21"
    },
    {
      n: 39, tone: "olive",
      heading: "Al-Muqeet", english: "The Sustainer",
      translit: "Al-Muqeet", arabic: "الْمُقِيتُ",
      phrase: "Who nourishes and maintains every creature",
      summary: "Al-Muqeet means Allah supplies His creation with the nourishment and sustenance needed to remain alive, maintaining and preserving it for as long as He wills. He is the keeper who keeps creation in existence and the supporter who meets its every need, giving mankind food, water, and shelter as basic necessities of survival. This Name reassures the believer that Allah personally maintains what He creates rather than abandoning it.",
      reference: "“And ever is Allah over everything a Sustainer.”",
      source: "Qur’an 4:85"
    },
    {
      n: 40, tone: "sage",
      heading: "Al-Haseeb", english: "The Reckoner",
      translit: "Al-Haseeb", arabic: "الْحَسِيبُ",
      phrase: "Who reckons every deed with perfect precision",
      summary: "Al-Haseeb means Allah is fully knowing of His servants and sufficient for those who put their trust in Him, recompensing them for good or bad according to His wisdom and precise knowledge of every detail of their deeds. When greeted, Muslims are commanded to return an equal or better greeting, “Allah is Hasib of all things” — showing that even small social courtesies are accounted for by Him. This Name reassures that Allah’s reckoning is always exact and just.",
      reference: "“When you are greeted with a greeting, greet in return with what is better than it or at least return it equally. Allah is Hasib of all things.”",
      source: "Qur’an 4:86"
    },
    {
      n: 41, tone: "rose", pending: true,   /* not covered by either source book */
      heading: "Al-Jaleel", english: "The Majestic",
      translit: "Al-Jaleel", arabic: "الْجَلِيلُ",
      phrase: "The Majestic"
    },
    {
      n: 42, tone: "dusk",
      heading: "Al-Kareem", english: "The Most Generous",
      translit: "Al-Kareem", arabic: "الْكَرِيمُ",
      phrase: "Whose generosity is boundless",
      summary: "Al-Kareem means Allah is generous and noble beyond measure, giving abundantly to His creation even before being asked, and pardoning generously when His servants fall short. As-Sa’di groups this Name with al-Barr, al-Jawwaad, ar-Ra’oof, and al-Wahhaab as closely related descriptions of Allah’s expansive mercy and giving. His generosity has been specifically promised in full to the believers, who receive the best and most complete share of His bounty.",
      reference: "“O man! What has made you careless concerning your Lord, al-Kareem.”",
      source: "Qur’an 82:6"
    },
    {
      n: 43, tone: "sand",
      heading: "Ar-Raqeeb", english: "The Watcher",
      translit: "Ar-Raqeeb", arabic: "الرَّقِيبُ",
      phrase: "Who watches over every heart and deed",
      summary: "Ar-Raqeeb means Allah watches over everything in creation, sees what is hidden within the hearts, and charges every soul for what it has earned, preserving and regulating all of creation with perfect organisation. This awareness of being constantly watched by Allah is a central motivator for ihsan — worshipping Allah as though one sees Him, knowing that even if one does not see Him, He surely sees them.",
      reference: "“O Mankind! Be dutiful to your Lord… Surely Allah is Raqib over you.”",
      source: "Qur’an 4:1"
    },
    {
      n: 44, tone: "olive",
      heading: "Al-Mujeeb", english: "The Responsive",
      translit: "Al-Mujeeb", arabic: "الْمُجِيبُ",
      phrase: "Who answers the call of every servant",
      summary: "Al-Mujeeb means Allah responds to the prayers and supplications of His servants, in both a general sense — answering whoever calls upon Him under any condition — and a specific sense reserved for those who love Him and follow His guidance. This Name is often paired with al-Qareeb, since Allah’s nearness to His servants is what allows Him to answer their call so readily. It encourages constant supplication, since Allah has promised to respond to those who call upon Him sincerely.",
      reference: "“And when My slaves ask you concerning Me, I am indeed near to them. I respond to the invocations of the supplicant when he calls upon Me.”",
      source: "Qur’an 2:186"
    },
    {
      n: 45, tone: "sage",
      heading: "Al-Waasi‘", english: "The Vast",
      translit: "Al-Waasi‘", arabic: "الْوَاسِعُ",
      phrase: "Whose vastness has no limit in mercy or knowledge",
      summary: "Al-Waasi‘ means Allah is vast without limit in every aspect of His existence — vast in His mercy, which encompasses all of creation; vast in His knowledge, having no end to what He knows; and vast in His richness and generosity, His giving never diminishing His treasures. As-Sa’di explains this Name affirms Allah’s grandeur, authority, and dominion are vast and boundless in every sense.",
      reference: "“And ever is Allah Vast, All-Wise.”",
      source: "Qur’an 4:130"
    },
    {
      n: 46, tone: "rose",
      heading: "Al-Hakeem", english: "The All Wise",
      translit: "Al-Hakeem", arabic: "الْحَكِيمُ",
      phrase: "Placing everything precisely in its right place",
      summary: "Al-Hakeem means Allah possesses the highest, most complete wisdom in all that He creates, decrees, and legislates — nothing He does is frivolous or without purpose. As-Sa’di defines wisdom as “putting something in its correct place,” and explains Allah rules over creation, command, and recompense with this perfect wisdom. Even when a person cannot see the reason behind a decree or trial, this Name calls for trust that wisdom underlies it.",
      reference: "“And who is better than Allah in judgement for a people who have firm faith?”",
      source: "Qur’an 5:50"
    },
    {
      n: 47, tone: "dusk",
      heading: "Al-Wadood", english: "The Most Loving",
      translit: "Al-Wadood", arabic: "الْوَدُودُ",
      phrase: "Who loves His righteous servants and is loved by them",
      summary: "Al-Wadood means Allah loves His Prophets, His righteous servants, and those who follow them, and in turn He is more beloved to them than anything else — their hearts overflow with love for Him, their tongues remain moist with His praise. This mutual love is unlike any worldly love, since Allah’s love is the source of all true happiness and contentment in the believer’s heart. This Name calls the believer to seek closeness through sincere love, not fear alone.",
      reference: "“And ask forgiveness from your Lord and turn to Him in repentance. Verily my Lord is The Most Merciful, Wadud.”",
      source: "Qur’an 11:90"
    },
    {
      n: 48, tone: "sand",
      heading: "Al-Majeed", english: "The All Glorious",
      translit: "Al-Majeed", arabic: "الْمَجِيدُ",
      phrase: "Glorious in majesty and generosity combined",
      summary: "Al-Majeed means Allah is glorious in a way that unites supreme majesty with abundant generosity — He is the Owner of the Throne, al-Majeed, whose glory fills the hearts of His close friends with awe even as His generosity overwhelms them with gratitude. This Name reflects both the grandeur and the beneficence of Allah together, rather than either quality alone.",
      reference: "“Owner of the Throne, al-Majeed.”",
      source: "Qur’an 85:15"
    },
    {
      n: 49, tone: "olive", pending: true,   /* not covered by either source book */
      heading: "Al-Baa‘ith", english: "The Infuser of New Life",
      translit: "Al-Baa‘ith", arabic: "الْبَاعِثُ",
      phrase: "The Infuser of New Life, The Resurrector"
    },
    {
      n: 50, tone: "sage",
      heading: "Ash-Shaheed", english: "The All Witness",
      translit: "Ash-Shaheed", arabic: "الشَّهِيدُ",
      phrase: "Who witnesses everything that occurs",
      summary: "Ash-Shaheed means Allah is aware of and witnesses everything in existence, hearing every voice and seeing every act, whether great or small, and He will testify for or against His servants on the Day of Judgement according to what they did. This Name grounds accountability: nothing a person does escapes the awareness of the One who is present as Witness over all things.",
      reference: "“Say: What thing is the greatest witness? Say: Allah is Shahid between you and I; this Qur’an has been revealed to me that I may warn therewith — you and whomsoever it may reach.”",
      source: "Qur’an 6:19"
    },
    {
      n: 51, tone: "rose",
      heading: "Al-Haqq", english: "The Truth",
      translit: "Al-Haqq", arabic: "الْحَقُّ",
      phrase: "The Absolute, unshakeable Reality",
      summary: "Al-Haqq means Allah is the ultimate and only Truth — His existence, His words, His promise, and His religion are all true, while everything worshipped besides Him is falsehood. As-Sa’di explains that Allah is truth in His Person and Attributes, the most necessary of all existence, upon whom the whole of existence depends. The Qur’an, Paradise, Hellfire, and the Day of Resurrection are all true because they come from Him. Believing in this Name removes all doubt about the reality of God.",
      reference: "“That is because Allah is The Truth, and that which they invoke other than Him is falsehood.”",
      source: "Qur’an 22:62"
    },
    {
      n: 52, tone: "dusk",
      heading: "Al-Wakeel", english: "The Disposer of Affairs",
      translit: "Al-Wakeel", arabic: "الْوَكِيلُ",
      phrase: "Who is sufficient for those who rely on Him",
      summary: "Al-Wakeel means Allah takes charge of the affairs of His creation in accordance with His perfect knowledge and wisdom, looking after those who place their trust in Him and sufficing them in every matter. As-Sa’di explains that whoever takes Allah as their Wakil finds Him sufficient, guiding them from darkness into light. This Name calls for tawakkul — placing complete reliance upon Allah after taking the proper means.",
      reference: "“And put your trust in Allah, for Allah is sufficient as Wakil.”",
      source: "Qur’an 33:3"
    },
    {
      n: 53, tone: "sand",
      heading: "Al-Qawee", english: "The All Strong",
      translit: "Al-Qawee", arabic: "الْقَوِيُّ",
      phrase: "Possessing power nothing can resist",
      summary: "Al-Qawee describes Allah’s immense strength and power — nothing wearies Him and nothing can overpower Him. His strength never dissipates, and He created the heavens and earth without any fatigue. As-Sa’di notes this Name is closely tied to al-‘Azeez, since true might and strength belong to Allah alone, protecting those who take refuge in Him.",
      reference: "“Indeed your Lord, He is The All-Strong, The All-Mighty.”",
      source: "Qur’an 11:66"
    },
    {
      n: 54, tone: "olive",
      heading: "Al-Mateen", english: "The Resolute",
      translit: "Al-Mateen", arabic: "الْمَتِينُ",
      phrase: "Firm and unwavering in every decree",
      summary: "Al-Mateen means Allah is resolute and firm in carrying out His decrees, commands, and will — nothing He decrees ever fails to come to pass, and He never wavers or reverses His decision. As-Sa’di links this Name with al-Qawee, describing Allah’s strength and firmness as owner of both power and resolve. This Name gives the believer confidence that Allah’s promises, once made, are unshakably certain to be fulfilled.",
      reference: "“Indeed Allah, He is The Oft Providing, Owner of strength, al-Mateen.”",
      source: "Qur’an 51:58"
    },
    {
      n: 55, tone: "sage",
      heading: "Al-Walee", english: "The Ally",
      translit: "Al-Walee", arabic: "الْوَلِيُّ",
      phrase: "The true Ally and Friend of the believers",
      summary: "Al-Walee means Allah is the true Ally, Friend, and Protector of His believing servants, guiding them from darkness into light and taking charge of their affairs when they turn to Him sincerely. This Name is the root of the word wali (a close friend of Allah), showing that true closeness to Allah comes through righteousness rather than lineage or status. This Name calls the believer to seek no protector or ally besides Him.",
      reference: "“Allah is the Friend of those who believe, He guides them from the darknesses into the light.”",
      source: "Qur’an 2:257"
    },
    {
      n: 56, tone: "rose",
      heading: "Al-Hameed", english: "The All Praiseworthy",
      translit: "Al-Hameed", arabic: "الْحَمِيدُ",
      phrase: "Deserving of all praise, in every respect",
      summary: "Al-Hameed means Allah is praiseworthy in His Person, His Names, His Attributes, and His Actions — He possesses the best of Names, the most perfect of Attributes, and His actions are always rooted in grace and justice. Whoever is grateful is only grateful for the benefit of their own soul, for Allah’s praiseworthiness does not depend on the gratitude of His creation. This Name calls for constant praise (“Alhamdulillah”) as the natural response to recognising His perfection.",
      reference: "“And indeed We bestowed upon Luqman wisdom saying, ‘Give thanks to Allah’… And whoever is ungrateful then verily Allah is All-Rich, al-Hameed.”",
      source: "Qur’an 31:12"
    },
    {
      n: 57, tone: "dusk", pending: true,   /* not covered by either source book */
      heading: "Al-Muhsee", english: "The All-Enumerating",
      translit: "Al-Muhsee", arabic: "الْمُحْصِي",
      phrase: "The All-Enumerating, The Counter"
    },
    {
      n: 58, tone: "sand", pending: true,   /* not covered by either source book */
      heading: "Al-Mubdi’", english: "The Originator",
      translit: "Al-Mubdi’", arabic: "الْمُبْدِئُ",
      phrase: "The Originator, The Initiator"
    },
    {
      n: 59, tone: "olive", pending: true,   /* not covered by either source book */
      heading: "Al-Mu‘eed", english: "The Restorer",
      translit: "Al-Mu‘eed", arabic: "الْمُعِيدُ",
      phrase: "The Restorer, The Reviver"
    },
    {
      n: 60, tone: "sage", pending: true,   /* not covered by either source book */
      heading: "Al-Muhyi", english: "The Giver of Life",
      translit: "Al-Muhyi", arabic: "الْمُحْيِي",
      phrase: "The Giver of Life"
    },
    {
      n: 61, tone: "rose", pending: true,   /* not covered by either source book */
      heading: "Al-Mumeet", english: "The Taker of Life",
      translit: "Al-Mumeet", arabic: "الْمُمِيتُ",
      phrase: "The Taker of Life, The Causer of Death"
    },
    {
      n: 62, tone: "dusk",
      heading: "Al-Hayy", english: "The Living",
      translit: "Al-Hayy", arabic: "الْحَيُّ",
      phrase: "Possessing perfect, unending life",
      summary: "Al-Hayy means Allah is alive with a perfect and complete life that has no beginning and no end — He is not a lifeless force or abstract concept, but The Living God whose life is unlike any created life. This Name is always paired with al-Qayyoom in the Qur’an, and together, as as-Sa’di notes, they contain all the Attributes of Allah’s Self and His Actions. Knowing Allah as al-Hayy increases awareness that He watches, hears, and sees all that His servants do.",
      reference: "“Allah! There is no deity except Him, The Ever-Living, The Self-Sustaining.”",
      source: "Qur’an 2:255"
    },
    {
      n: 63, tone: "sand",
      heading: "Al-Qayyoom", english: "The Self-Sustaining",
      translit: "Al-Qayyoom", arabic: "الْقَيُّومُ",
      phrase: "Sustaining Himself and all else",
      summary: "Al-Qayyoom means Allah sustains and subsists by Himself, needing nothing outside Himself, while every part of creation depends entirely on Him to exist and continue. He never sleeps nor is overtaken by drowsiness, and His management of the heavens and earth never tires Him. As-Sa’di explains that al-Hayy covers Allah’s Attributes of Self while al-Qayyoom covers His Attributes of Action — together the two Names sum up His perfection.",
      reference: "“Allah! There is no deity except Him, The Ever-Living, The Self-Sustaining. He is not subject to drowsiness or sleep.”",
      source: "Qur’an 2:255"
    },
    {
      n: 64, tone: "olive", pending: true,   /* not covered by either source book */
      heading: "Al-Waajid", english: "The Ever-Wealthy",
      translit: "Al-Waajid", arabic: "الْوَاجِدُ",
      phrase: "The Ever-Wealthy, The Self-Sufficient"
    },
    {
      n: 65, tone: "sage", pending: true,   /* not covered by either source book */
      heading: "Al-Maajid", english: "The Noble",
      translit: "Al-Maajid", arabic: "الْمَاجِدُ",
      phrase: "The Noble, The Generous"
    },
    {
      n: 66, tone: "rose",
      heading: "Al-Waahid", english: "The One",
      translit: "Al-Waahid", arabic: "الْوَاحِدُ",
      phrase: "Singular and alone in His perfection",
      summary: "Al-Waahid describes Allah’s absolute oneness — He is singled out in every aspect of perfection so that nothing shares in His essence, attributes, or right to be worshipped. As- Sa’di pairs this Name with al-Ahad, explaining that both demand the servant single Allah out alone in belief, speech, and action. There is no trinity, no partner, and no equal to Him in any respect.",
      reference: "“Say, ‘Allah is The Creator of everything and He is The One, The Invincible.’”",
      source: "Qur’an 13:16"
    },
    {
      n: 67, tone: "dusk",
      heading: "Al-Ahad", english: "The Ever One",
      translit: "Al-Ahad", arabic: "الْأَحَدُ",
      phrase: "Utterly unique, with none like Him",
      summary: "Al-Ahad emphasises the uniqueness of Allah’s oneness — He does not beget nor was He begotten, and there is none equal or comparable to Him in any way. This Name was revealed most directly in Surah al-Ikhlas, as a complete description of Allah’s essence given in answer to those who asked the Prophet ﷺ to describe his Lord. Together with as-Samad, it forms one of the most concentrated statements of pure monotheism in the Qur’an.",
      reference: "“Say: He is Allah, The Ever One. Allah, The Eternal. He does not beget nor was He begotten. Nor is there anyone equal to Him.”",
      source: "Qur’an 112:1–4"
    },
    {
      n: 68, tone: "sand",
      heading: "As-Samad", english: "The Eternal",
      translit: "As-Samad", arabic: "الصَّمَدُ",
      phrase: "The One all creation depends upon",
      summary: "As-Samad means Allah is the One upon whom the whole of creation relies for every need — nothing exists or continues except through Him, while He Himself needs nothing and no one. This is due to the unrestricted perfection of His Person, His Names, His Attributes, and His Actions. Turning to as-Samad in times of need reminds the believer that ultimate reliance belongs to Allah alone.",
      reference: "“Say: He is Allah, The Ever One. Allah, As-Samad.”",
      source: "Qur’an 112:1–2"
    },
    {
      n: 69, tone: "olive",
      heading: "Al-Qaadir", english: "The Able",
      translit: "Al-Qaadir", arabic: "الْقَادِرُ",
      phrase: "Able to accomplish whatever He wills",
      summary: "Al-Qaadir means Allah has complete and perfect ability to do whatever He wills, fulfilling His decrees and executing His commands without any inability or shortcoming. Nothing can occur except by His decree, and nothing He has not decreed will ever happen. This Name teaches the believer to submit fully to Allah’s will, trusting that every matter unfolds only as He permits.",
      reference: "“Say: ‘He is Al-Qaadir, able to send you punishment from above your heads or from beneath your feet…’”",
      source: "Qur’an 6:65"
    },
    {
      n: 70, tone: "sage",
      heading: "Al-Muqtadir", english: "The All Powerful",
      translit: "Al-Muqtadir", arabic: "الْمُقْتَدِرُ",
      phrase: "The Omnipotent whose power nothing constrains",
      summary: "Al-Muqtadir describes Allah’s supreme power and total control over everything in existence, with the ability to bring forth even the Day of Resurrection when the heavens are torn apart. Glimpses of this power are seen in the forces of nature — storms, earthquakes, and the changing of the seasons — yet these are only a fraction of His true might. Remembering this Name increases awe and reverent fear of the One who has power over everything.",
      reference: "“And ever is Allah over everything All Powerful.”",
      source: "Qur’an 18:45"
    },
    {
      n: 71, tone: "rose",
      heading: "Al-Muqaddim", english: "The One who Brings Forward",
      translit: "Al-Muqaddim", arabic: "الْمُقَدِّمُ",
      phrase: "Who advances whom and what He wills",
      summary: "Al-Muqaddim means Allah advances and brings forward whomever and whatever He wills — elevating some people, nations, or matters ahead of others according to His wisdom and decree. This Name is always paired with al-Mu’akhkhir, since bringing forward and holding back are two sides of the same perfect governance of creation. It reminds believers that whatever precedence or delay they experience in life, provision, or standing is entirely subject to Allah’s will.",
      reference: "Recorded in Musnad Ahmad and Sahih Bukhari, paired with al-Mu’akhkhir.",
      source: "Musnad Ahmad 729, 803 · Sahih Bukhari 6317, 6398"
    },
    {
      n: 72, tone: "dusk",
      heading: "Al-Mu’akhkhir", english: "The One who Holds Back",
      translit: "Al-Mu’akhkhir", arabic: "الْمُؤَخِّرُ",
      phrase: "Who delays whom and what He wills",
      summary: "Al-Mu’akhkhir means Allah delays and holds back whatever and whomever He wills, for reasons known fully to Him alone — a matter, a person’s rise, or an answer to prayer may be deferred for wisdom the servant cannot always see. Paired with al-Muqaddim, this Name teaches patience: what seems delayed is not denied, and Allah’s timing is always precise and purposeful.",
      reference: "Recorded in Musnad Ahmad and Sahih Bukhari, paired with al-Muqaddim.",
      source: "Musnad Ahmad 729, 803 · Sahih Bukhari 6317, 6398"
    },
    {
      n: 73, tone: "sand",
      heading: "Al-Awwal", english: "The First",
      translit: "Al-Awwal", arabic: "الْأَوَّلُ",
      phrase: "Before whom there is nothing",
      summary: "Al-Awwal means Allah existed before all things, with absolutely nothing preceding Him — He has no beginning. The Prophet ﷺ paired this Name with al-Aakhir, az-Zaahir, and al-Baatin in a single supplication summarising Allah’s complete transcendence over time and space. Reflecting on this Name reminds the believer that Allah’s existence needs no cause and depends on nothing before it.",
      reference: "“He is The First and The Last, The Manifest and The Hidden. And He is of everything All-Knowing.”",
      source: "Qur’an 57:3"
    },
    {
      n: 74, tone: "olive",
      heading: "Al-Aakhir", english: "The Last",
      translit: "Al-Aakhir", arabic: "الْآخِرُ",
      phrase: "After whom there is nothing",
      summary: "Al-Aakhir means Allah remains after all creation ceases to exist — He has no end and will always be. Paired with al-Awwal, this Name affirms that Allah alone is eternal in both directions of time, while everything else is temporary and will perish. This gives the believer confidence that whatever passes away in this life, Allah’s promise and reward endure forever.",
      reference: "“He is The First and The Last, The Manifest and The Hidden. And He is of everything All-Knowing.”",
      source: "Qur’an 57:3"
    },
    {
      n: 75, tone: "sage",
      heading: "Az-Zaahir", english: "The Manifest",
      translit: "Az-Zaahir", arabic: "الظَّاهِرُ",
      phrase: "Ascendant above all of creation",
      summary: "Az-Zaahir means Allah is above and ascendant over everything, with nothing above Him in rank, power, or elevation. Even though His essence cannot be perceived by created vision in this world, His sovereignty and the evidences of Him are manifest throughout the universe. This Name instils awe at Allah’s transcendence over all that exists.",
      reference: "“He is The First and The Last, The Manifest and The Hidden. And He is of everything All-Knowing.”",
      source: "Qur’an 57:3"
    },
    {
      n: 76, tone: "rose",
      heading: "Al-Baatin", english: "The Hidden",
      translit: "Al-Baatin", arabic: "الْبَاطِنُ",
      phrase: "Nearer than anything, yet unseen",
      summary: "Al-Baatin means Allah is nearer than anything else in a sense no creation can grasp, yet He does not exist within His creation nor can He be perceived by human sight in this life. He is the Creator of space itself and is not confined by it. This Name balances az-Zaahir: Allah is both utterly transcendent and intimately close to His servants.",
      reference: "“He is The First and The Last, The Manifest and The Hidden. And He is of everything All-Knowing.”",
      source: "Qur’an 57:3"
    },
    {
      n: 77, tone: "dusk", pending: true,   /* not covered by either source book */
      heading: "Al-Waali", english: "The Sole Governor",
      translit: "Al-Waali", arabic: "الْوَالِي",
      phrase: "The Sole Governor"
    },
    {
      n: 78, tone: "sand",
      heading: "Al-Muta‘aali", english: "The Exalted",
      translit: "Al-Muta‘aali", arabic: "الْمُتَعَالِي",
      phrase: "Exalted far above any resemblance to creation",
      summary: "Al-Muta‘aali means Allah is exalted and elevated far beyond any resemblance to His creation, transcending every limitation, need, or imperfection that created beings possess. As-Sa’di’s list also renders this Name “the High-Exalted,” paired with His knowledge of the unseen and witnessed. This Name protects correct belief by ruling out any comparison between Allah and anything He has made.",
      reference: "“The Knower of the unseen and the visible, the Great, al-Muta‘aali.”",
      source: "Qur’an 13:9"
    },
    {
      n: 79, tone: "olive",
      heading: "Al-Barr", english: "The Beneficent",
      translit: "Al-Barr", arabic: "الْبَرُّ",
      phrase: "Whose kindness reaches every creature",
      summary: "Al-Barr means Allah is the source of all goodness, kindness, and beneficence bestowed upon creation, both outwardly and inwardly, despite mankind’s many acts of disobedience. Every blessing enjoyed in this life and in the Hereafter ultimately traces back to His beneficence, generosity, and kindness. This Name calls the believer to recognise that whatever good reaches them comes from Allah, and to respond with gratitude rather than heedlessness.",
      reference: "“Verily, we used to call on Him [Alone] before. Verily He is al-Barr, ar-Raheem.”",
      source: "Qur’an 52:28"
    },
    {
      n: 80, tone: "sage",
      heading: "At-Tawwaab", english: "The Oft Returning",
      translit: "At-Tawwaab", arabic: "التَّوَابُ",
      phrase: "Who turns repeatedly toward the repentant",
      summary: "At-Tawwaab means Allah is The Acceptor of Repentance, turning towards those who turn to Him in repentance again and again, however often they slip and return. This Name was invoked by Ibrahim and Isma’il as they raised the foundations of the Ka’bah, asking Allah to accept their repentance, “for indeed You are at-Tawwaab, ar-Raheem.” It teaches believers that the door of repentance remains open no matter how many times one has fallen short.",
      reference: "“Then He turned to them that they may repent. Indeed Allah is at-Tawwaab, ar-Raheem.”",
      source: "Qur’an 9:118"
    },
    {
      n: 81, tone: "rose", pending: true,   /* not covered by either source book */
      heading: "Al-Muntaqim", english: "The Avenger",
      translit: "Al-Muntaqim", arabic: "الْمُنْتَقِمُ",
      phrase: "The Avenger"
    },
    {
      n: 82, tone: "dusk",
      heading: "Al-‘Afuww", english: "The Most Pardoning",
      translit: "Al-‘Afuww", arabic: "الْعَفُوُّ",
      phrase: "Who erases sin completely upon repentance",
      summary: "Al-‘Afuww means Allah pardons and completely erases sins, excusing His servants without punishing or holding them to account when they turn to Him sincerely. This Name is at the heart of the well-known supplication for Laylat al-Qadr, taught by the Prophet ﷺ to ‘Aishah: “O Allah, indeed You are Most Pardoning, and You love to pardon, so pardon me.” Reflecting on it teaches believers that Allah does not merely forgive but erases sin as though it never occurred.",
      reference: "“Whether you disclose a good deed, or conceal it, or pardon an evil — verily Allah is al-‘Afuww, All- Powerful.”",
      source: "Qur’an 4:149"
    },
    {
      n: 83, tone: "sand",
      heading: "Ar-Ra’oof", english: "The Most Sympathetic",
      translit: "Ar-Ra’oof", arabic: "الرَّءُوفُ",
      phrase: "Whose sympathy softens every hardship",
      summary: "Ar-Ra’oof means Allah is deeply kind and sympathetic towards His creation, showing tenderness and compassion especially towards His believing servants in their times of hardship. As-Sa’di groups this Name with al-Barr and al-Wahhaab as expressions of Allah’s mercy and generosity acting together for the benefit of the servant. This Name reassures believers that Allah’s kindness is not distant or abstract but tender and responsive to their condition.",
      reference: "“And had it not been for the grace of Allah and His Mercy on you, [Allah would have hastened the Punishment]. And that Allah is Ra’uf, Rahim.”",
      source: "Qur’an 24:20"
    },
    {
      n: 84, tone: "olive", pending: true,   /* not covered by either source book */
      heading: "Maalik-ul-Mulk", english: "Master of the Dominion",
      translit: "Maalik-ul-Mulk", arabic: "مَالِكُ الْمُلْكِ",
      phrase: "Master of the Dominion, Owner of the Kingdom"
    },
    {
      n: 85, tone: "sage", pending: true,   /* not covered by either source book */
      heading: "Dhul-Jalaali wal-Ikraam", english: "Possessor of Glory and Honour",
      translit: "Dhul-Jalaali wal-Ikraam", arabic: "ذُو الْجَلَالِ وَالْإِكْرَامِ",
      phrase: "Possessor of Glory and Honour"
    },
    {
      n: 86, tone: "rose", pending: true,   /* not covered by either source book */
      heading: "Al-Muqsit", english: "The Just One",
      translit: "Al-Muqsit", arabic: "الْمُقْسِطُ",
      phrase: "The Just One"
    },
    {
      n: 87, tone: "dusk", pending: true,   /* not covered by either source book */
      heading: "Al-Jaami‘", english: "The Gatherer",
      translit: "Al-Jaami‘", arabic: "الْجَامِعُ",
      phrase: "The Gatherer, the Uniter"
    },
    {
      n: 88, tone: "sand",
      heading: "Al-Ghanee", english: "The All Sufficient",
      translit: "Al-Ghanee", arabic: "الْغَنِيُّ",
      phrase: "Free of every need",
      summary: "Al-Ghanee means Allah is completely free from any need — He is perfectly rich and self-sufficient, not dependent on His creation in any way, while everything else depends entirely on Him. Even if all of mankind disbelieved, His kingdom would not diminish in the least. As- Sa’di pairs this with al-Mughni, the One who enriches whomever He wills. Recognising this Name humbles the believer, since it is Allah’s creation that is poor and in need, never Him.",
      reference: "“O Mankind, you are in need of Allah, while Allah is The All-Sufficient, The All-Praiseworthy.”",
      source: "Qur’an 35:15"
    },
    {
      n: 89, tone: "olive", pending: true,   /* not covered by either source book */
      heading: "Al-Mughni", english: "The Enricher",
      translit: "Al-Mughni", arabic: "الْمُغْنِيُ",
      phrase: "The Enricher"
    },
    {
      n: 90, tone: "sage", pending: true,   /* not covered by either source book */
      heading: "Al-Maani‘", english: "The Withholder",
      translit: "Al-Maani‘", arabic: "الْمَانِعُ",
      phrase: "The Withholder"
    },
    {
      n: 91, tone: "rose", pending: true,   /* not covered by either source book */
      heading: "Ad-Daarr", english: "The Creator of Harm",
      translit: "Ad-Daarr", arabic: "الضَّارُّ",
      phrase: "The Creator of Harm"
    },
    {
      n: 92, tone: "dusk", pending: true,   /* not covered by either source book */
      heading: "An-Naafi‘", english: "The Propitious",
      translit: "An-Naafi‘", arabic: "النَّافِعُ",
      phrase: "The Propitious, The Benefactor"
    },
    {
      n: 93, tone: "sand", pending: true,   /* not covered by either source book */
      heading: "An-Noor", english: "The Light",
      translit: "An-Noor", arabic: "النُّورُ",
      phrase: "The Light"
    },
    {
      n: 94, tone: "olive",
      heading: "Al-Haadi", english: "The Guide",
      translit: "Al-Haadi", arabic: "الْهَادِي",
      phrase: "Who leads hearts to what benefits them",
      summary: "Al-Haadi means Allah guides and directs His servants towards all that benefits them and away from all that would bring them harm, teaching them what they did not previously know and keeping their hearts firm upon the straight path. As-Sa’di notes this Name also carries the meaning of al-Hakeem, since Allah’s guidance is always wise and correctly ordered. Seeking guidance from Allah, rather than relying solely on one’s own judgement, is the practical response to knowing this Name.",
      reference: "“Thus have We made for every Prophet an enemy amongst the disbelievers. But sufficient is your Lord as Hadi and Helper.”",
      source: "Qur’an 25:31"
    },
    {
      n: 95, tone: "sage", pending: true,   /* not covered by either source book */
      heading: "Al-Badee‘", english: "The Incomparable Originator",
      translit: "Al-Badee‘", arabic: "الْبَدِيعُ",
      phrase: "The Incomparable Originator"
    },
    {
      n: 96, tone: "rose", pending: true,   /* not covered by either source book */
      heading: "Al-Baaqi", english: "The Ever-Lasting",
      translit: "Al-Baaqi", arabic: "الْبَاقِي",
      phrase: "The Ever-Lasting"
    },
    {
      n: 97, tone: "dusk", pending: true,   /* not covered by either source book */
      heading: "Al-Waarith", english: "The Inheritor",
      translit: "Al-Waarith", arabic: "الْوَارِثُ",
      phrase: "The Inheritor"
    },
    {
      n: 98, tone: "sand", pending: true,   /* not covered by either source book */
      heading: "Ar-Rasheed", english: "The Guide to the Right Path",
      translit: "Ar-Rasheed", arabic: "الرَّشِيدُ",
      phrase: "The Guide to the Right Path"
    },
    {
      n: 99, tone: "olive", pending: true,   /* not covered by either source book */
      heading: "As-Saboor", english: "The Patient",
      translit: "As-Saboor", arabic: "الصَّبُورُ",
      phrase: "The Patient"
    }
  ],

  /* Teaser list for a partial edition; leave empty once every Name has a spread. */
  upNext: [],

  /* The full list in order, from the nm99-table on 99namesofallah.name:
     [number, Arabic, transliteration, meaning]. Drives the index pages. */
  index: [
    [0, "ٱللَّٰه", "Allah", "The One True God"],
    [1, "ٱلرَّحْمَٰنُ", "Ar-Rahmaan", "The Most Merciful, The Entirely Merciful"],
    [2, "ٱلرَّحِيمُ", "Ar-Raheem", "The Especially Merciful"],
    [3, "ٱلْمَلِكُ", "Al-Malik", "The King and Owner of Dominion"],
    [4, "ٱلْقُدُّوسُ", "Al-Quddoos", "The Absolutely Pure and Perfect"],
    [5, "ٱلسَّلَامُ", "As-Salaam", "The Source of Peace, The Flawless"],
    [6, "ٱلْمُؤْمِنُ", "Al-Mu’min", "The Granter of Security and Faith"],
    [7, "ٱلْمُهَيْمِنُ", "Al-Muhaymin", "The Guardian, The Witness, The Overseer"],
    [8, "ٱلْعَزِيزُ", "Al-‘Azeez", "The Almighty, The All-Powerful, The Invincible, The Honorable"],
    [9, "ٱلْجَبَّارُ", "Al-Jabbaar", "The Compeller, The Restorer"],
    [10, "ٱلْمُتَكَبِّرُ", "Al-Mutakabbir", "The Supreme in Glory, The Rightfully Proud"],
    [11, "ٱلْخَٰلِقُ", "Al-Khaaliq", "The Creator, The Maker"],
    [12, "ٱلْبَارِئُ", "Al-Baari’", "The Originator, The Inventor"],
    [13, "ٱلْمُصَوِّرُ", "Al-Musawwir", "The Fashioner, The Shaper"],
    [14, "ٱلْغَفَّارُ", "Al-Ghaffaar", "The Constant Forgiver, The Great Forgiver"],
    [15, "ٱلْقَهَّارُ", "Al-Qahhaar", "The Subduer, The Ever-Dominating"],
    [16, "ٱلْوَهَّابُ", "Al-Wahhaab", "The Giver of Gifts, The Bestower"],
    [17, "ٱلرَّزَّاقُ", "Ar-Razzaaq", "The Ever-Providing, The Constant Provider"],
    [18, "ٱلْفَتَّاحُ", "Al-Fattaah", "The Opener, The Judge"],
    [19, "ٱلْعَلِيمُ", "Al-‘Aleem", "The All-Knowing, The Omniscient"],
    [20, "ٱلْقَابِضُ", "Al-Qaabid", "The Withholder, The Restrainer"],
    [21, "ٱلْبَاسِطُ", "Al-Baasit", "The Extender, The Expander"],
    [22, "ٱلْخَافِضُ", "Al-Khaafid", "The Reducer, The Abaser"],
    [23, "ٱلرَّافِعُ", "Ar-Raafi‘", "The Exalter, The Elevator"],
    [24, "ٱلْمُعِزُّ", "Al-Mu‘izz", "The Honourer, The Bestower of Honor"],
    [25, "ٱلْمُذِلُّ", "Al-Mudhil", "The Dishonourer, The Humiliator"],
    [26, "ٱلسَّمِيعُ", "As-Samee‘", "The All-Hearing"],
    [27, "ٱلْبَصِيرُ", "Al-Baseer", "The All-Seeing"],
    [28, "ٱلْحَكَمُ", "Al-Hakam", "The Judge, The Giver of Justice"],
    [29, "ٱلْعَدْلُ", "Al-‘Adl", "The Utterly Just"],
    [30, "ٱللَّطِيفُ", "Al-Lateef", "The Most Gentle, The Subtle One"],
    [31, "ٱلْخَبِيرُ", "Al-Khabeer", "The All-Aware, The All-Acquainted"],
    [32, "ٱلْحَلِيمُ", "Al-Haleem", "The Most Forbearing"],
    [33, "ٱلْعَظِيمُ", "Al-‘Azeem", "The Magnificent, The Supreme"],
    [34, "ٱلْغَفُورُ", "Al-Ghafoor", "The Forgiving, The Exceedingly Forgiving"],
    [35, "ٱلشَّكُورُ", "Ash-Shakoor", "The Most Appreciative"],
    [36, "ٱلْعَلِيُّ", "Al-‘Alee", "The Most High, The Exalted"],
    [37, "ٱلْكَبِيرُ", "Al-Kabeer", "The Greatest, The Most Grand"],
    [38, "ٱلْحَفِيظُ", "Al-Hafeez", "The Preserver, The All-Heedful and All-Protecting"],
    [39, "ٱلْمُقِيتُ", "Al-Muqeet", "The Nourisher, The All-Powerful Maintainer"],
    [40, "ٱلْحَسِيبُ", "Al-Haseeb", "The Reckoner"],
    [41, "ٱلْجَلِيلُ", "Al-Jaleel", "The Majestic"],
    [42, "ٱلْكَرِيمُ", "Al-Kareem", "The Most Generous, The Most Noble"],
    [43, "ٱلرَّقِيبُ", "Ar-Raqeeb", "The Watchful, The All-Watchful"],
    [44, "ٱلْمُجِيبُ", "Al-Mujeeb", "The Responsive, The Answerer"],
    [45, "ٱلْوَاسِعُ", "Al-Waasi‘", "The All-Encompassing, the Boundless"],
    [46, "ٱلْحَكِيمُ", "Al-Hakeem", "The All-Wise"],
    [47, "ٱلْوَدُودُ", "Al-Wadood", "The Most Loving"],
    [48, "ٱلْمَجِيدُ", "Al-Majeed", "The All-Glorious, The Ever-Majestic"],
    [49, "ٱلْبَاعِثُ", "Al-Baa‘ith", "The Infuser of New Life, The Resurrector"],
    [50, "ٱلشَّهِيدُ", "Ash-Shaheed", "The All-Witnessing"],
    [51, "ٱلْحَقُّ", "Al-Haqq", "The Absolute Truth"],
    [52, "ٱلْوَكِيلُ", "Al-Wakeel", "The Trustee, The Disposer of Affairs"],
    [53, "ٱلْقَوِيُّ", "Al-Qawee", "The All-Strong"],
    [54, "ٱلْمَتِينُ", "Al-Mateen", "The Firm, The Steadfast"],
    [55, "ٱلْوَلِيُّ", "Al-Walee", "The Protector, The Guardian"],
    [56, "ٱلْحَمِيدُ", "Al-Hameed", "The Praiseworthy, The Most Praised"],
    [57, "ٱلْمُحْصِي", "Al-Muhsee", "The All-Enumerating, The Counter"],
    [58, "ٱلْمُبْدِئُ", "Al-Mubdi’", "The Originator, The Initiator"],
    [59, "ٱلْمُعِيدُ", "Al-Mu‘eed", "The Restorer, The Reviver"],
    [60, "ٱلْمُحْيِي", "Al-Muhyi", "The Giver of Life"],
    [61, "ٱلْمُمِيتُ", "Al-Mumeet", "The Taker of Life, The Causer of Death"],
    [62, "ٱلْحَيُّ", "Al-Hayy", "The Ever-Living"],
    [63, "ٱلْقَيُّومُ", "Al-Qayyoom", "The Sustainer, The Self-Subsisting"],
    [64, "ٱلْوَاجِدُ", "Al-Waajid", "The Ever-Wealthy, The Self-Sufficient"],
    [65, "ٱلْمَاجِدُ", "Al-Maajid", "The Noble, The Generous"],
    [66, "ٱلْوَاحِدُ", "Al-Waahid", "The One, The Indivisible"],
    [67, "ٱلْأَحَدُ", "Al-Ahad", "The Unique, The Only One"],
    [68, "ٱلصَّمَدُ", "As-Samad", "The Self-Subsisting, The One Upon Whom All Depend"],
    [69, "ٱلْقَادِرُ", "Al-Qaadir", "The Omnipotent, The All-Able"],
    [70, "ٱلْمُقْتَدِرُ", "Al-Muqtadir", "The All-Powerful, The Dominant"],
    [71, "ٱلْمُقَدِّمُ", "Al-Muqaddim", "The Expediter, The Promoter"],
    [72, "ٱلْمُؤَخِّرُ", "Al-Mu’akhkhir", "The Delayer, The Postponer"],
    [73, "ٱلْأَوَّلُ", "Al-Awwal", "The First, The Pre-Existing"],
    [74, "ٱلْآخِرُ", "Al-Aakhir", "The Last, The Ever-Remaining"],
    [75, "ٱلظَّاهِرُ", "Az-Zaahir", "The Manifest, The Highest"],
    [76, "ٱلْبَاطِنُ", "Al-Baatin", "The Hidden One, Knower of the Hidden"],
    [77, "ٱلْوَالِي", "Al-Waali", "The Sole Governor"],
    [78, "ٱلْمُتَعَالِي", "Al-Muta‘aali", "The Self-Exalted"],
    [79, "ٱلْبَرُّ", "Al-Barr", "The Source of All Goodness"],
    [80, "ٱلتَّوَابُ", "At-Tawwaab", "The Accepter of Repentance, The Ever-Relenting"],
    [81, "ٱلْمُنْتَقِمُ", "Al-Muntaqim", "The Avenger"],
    [82, "ٱلْعَفُوُّ", "Al-‘Afuww", "The Pardoner"],
    [83, "ٱلرَّءُوفُ", "Ar-Ra’oof", "The Most Kind"],
    [84, "مَالِكُ ٱلْمُلْكِ", "Maalik-ul-Mulk", "Master of the Dominion, Owner of the Kingdom"],
    [85, "ذُو ٱلْجَلَالِ وَٱلْإِكْرَامِ", "Dhul-Jalaali wal-Ikraam", "Possessor of Glory and Honour"],
    [86, "ٱلْمُقْسِطُ", "Al-Muqsit", "The Just One"],
    [87, "ٱلْجَامِعُ", "Al-Jaami‘", "The Gatherer, the Uniter"],
    [88, "ٱلْغَنِيُّ", "Al-Ghanee", "The Self-Sufficient, The Free of All Need"],
    [89, "ٱلْمُغْنِيُ", "Al-Mughni", "The Enricher"],
    [90, "ٱلْمَانِعُ", "Al-Maani‘", "The Withholder"],
    [91, "ٱلضَّارُّ", "Ad-Daarr", "The Creator of Harm"],
    [92, "ٱلنَّافِعُ", "An-Naafi‘", "The Propitious, The Benefactor"],
    [93, "ٱلنُّورُ", "An-Noor", "The Light"],
    [94, "ٱلْهَادِي", "Al-Haadi", "The Guide"],
    [95, "ٱلْبَدِيعُ", "Al-Badee‘", "The Incomparable Originator"],
    [96, "ٱلْبَاقِي", "Al-Baaqi", "The Ever-Lasting"],
    [97, "ٱلْوَارِثُ", "Al-Waarith", "The Inheritor"],
    [98, "ٱلرَّشِيدُ", "Ar-Rasheed", "The Guide to the Right Path"],
    [99, "ٱلصَّبُورُ", "As-Saboor", "The Patient"]
  ],

  closing: {
    text: "Indeed Allah has ninety-nine Names, one hundred minus one, whoever counts them will enter Paradise.",
    ref: "Sahih Bukhari 7392"
  }
};
