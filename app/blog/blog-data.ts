export interface BlogPost {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  isoDate?: string;
  author: string;
  heroImage: string;
  heroImageAlt?: string;
  heroImageCaption?: string;
  summary: string;
  tableOfContents: { id: string; label: string }[];
  faqs: { q: string; a: string }[];
  contentHtml: string;
}

export const RAMJI3_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'gukesh-vs-sindarov-world-chess-championship-game-2-preview',
    title: 'Gukesh Faces Sindarov Again: What to Watch in World Championship Game 2',
    shortTitle: 'Gukesh vs Sindarov World Championship Game 2',
    metaTitle: 'Gukesh Faces Sindarov Again: What to Watch in World Championship Game 2',
    metaDescription: 'Gukesh and Sindarov drew their 38-move World Championship opener. Game 2 is scheduled for November 25, with the Indian champion playing White.',
    category: 'Daily Sports Editorial',
    readTime: '2 Min Read',
    publishedDate: '25 November 2026',
    isoDate: '2026-11-25T00:00:00+05:30',
    author: 'RAMJI247 Sports Editorial Desk',
    heroImage: '/images/blog/ramji247cricket-live-25-nov-2026.webp',
    heroImageAlt: 'Two elite chess players concentrating over a chessboard during a world championship match',
    heroImageCaption: 'Gukesh and Sindarov begin Game 2 level after a tense 38-move opening draw.',
    summary: 'Defending champion D Gukesh and challenger Javokhir Sindarov enter Game 2 of the 2026 FIDE World Championship in Geneva level at 0.5–0.5 after a 38-move draw, with Gukesh set to play White on November 25.',
    tableOfContents: [
      { id: 'opening-game-level', label: 'The opening game ended level' },
      { id: 'game-2-change', label: 'Game 2 brings a change' },
      { id: 'two-20-year-olds', label: 'A match between two 20-year-olds' },
      { id: 'what-fans-watch', label: 'What should fans watch?' },
      { id: 'sources', label: 'Sources' }
    ],
    faqs: [],
    contentHtml: `
      <h2 id="opening-game-level">The opening game ended level</h2>
      <p>
        The 2026 FIDE World Championship began with a draw between defending champion D Gukesh and challenger Javokhir Sindarov in Geneva. Their first game ended after 38 moves, leaving the match score at 0.5–0.5.
      </p>
      <p>
        Playing Black, Gukesh faced pressure in the Berlin Defence but held his position and secured the draw.
      </p>

      <h2 id="game-2-change">Game 2 brings a change</h2>
      <p>
        Gukesh is scheduled to play White in the second game on Wednesday, November 25, at 3:00 PM Central European Time — 7:30 PM IST.
      </p>
      <p>
        Having White gives the Indian champion the first move, but it does not automatically mean an advantage. Opening preparation and middle-game decisions will matter more.
      </p>

      <h2 id="two-20-year-olds">A match between two 20-year-olds</h2>
      <p>
        Both players are 20. Gukesh is defending the world title, while Sindarov is making his first appearance in a World Championship match.
      </p>
      <p>
        The match is scheduled over 14 classical games. The first player to reach 7.5 points becomes champion; tiebreaks apply if the score remains level.
      </p>

      <h2 id="what-fans-watch">What should fans watch?</h2>
      <p>
        The key question is whether either player chooses a sharper approach in Game 2. Gukesh has White, while Sindarov will look to challenge the champion without taking unnecessary risks.
      </p>
      <p>
        Consistency, time management and recovery from difficult positions will be crucial across the match.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>FIDE official report: <a href="https://www.fide.com/salesforce-fide-world-championship-match-a-draw-in-the-opening-game/" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">fide.com (Opening Game Report)</a></li>
        <li>FIDE games and schedule: <a href="https://worldchampionship.fide.com/games" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">worldchampionship.fide.com</a></li>
      </ul>

      <p class="text-xs text-neutral-400 italic mt-6 pt-4 border-t border-white/10">
        Editorial note: Prepared from the sources listed and information available on 25 November 2026.
      </p>
    `
  },
  {
    slug: 'india-a-vs-pakistan-a-rising-stars-cup-result-2026',
    title: "India A vs Pakistan A: Hasan Nawaz Leads 48-Run Win as Tilak Varma's Century Goes in Vain",
    shortTitle: 'India A vs Pakistan A Rising Stars Result',
    metaTitle: "India A vs Pakistan A: Hasan Nawaz Leads 48-Run Win as Tilak Varma's Century Goes in Vain",
    metaDescription: "Pakistan A defeated India A by 48 runs in the Rising Stars Asia Cup. Hasan Nawaz starred with 79 and three wickets, despite Tilak Varma's century.",
    category: 'Daily Sports News',
    readTime: '3 Min Read',
    publishedDate: '24 November 2026',
    isoDate: '2026-11-24T00:00:00+05:30',
    author: 'RAMJI247 Cricket Editorial Desk',
    heroImage: '/images/blog/ramji247cricket-live-daily-sports-news-24-nov-2026.webp',
    heroImageAlt: 'Young cricketer celebrating a century during an international cricket match',
    heroImageCaption: 'The India A–Pakistan A contest delivered a high-scoring finish in Doha.',
    summary: "Pakistan A defeated India A by 48 runs in the ACC Men's Asia Cup Rising Stars match in Doha on 22 November after posting 313 and bowling India A out for 265, with Hasan Nawaz named Player of the Match.",
    tableOfContents: [
      { id: 'pakistan-a-hold-nerve', label: 'Pakistan A hold their nerve in Doha' },
      { id: 'tilak-varma-fights-back', label: 'Tilak Varma fights back' },
      { id: 'all-round-contribution', label: 'The difference was the all-round contribution' },
      { id: 'what-it-means-for-group', label: 'What it means for the group' },
      { id: 'the-takeaway', label: 'The takeaway' },
      { id: 'sources', label: 'Sources' }
    ],
    faqs: [],
    contentHtml: `
      <h2 id="pakistan-a-hold-nerve">Pakistan A hold their nerve in Doha</h2>
      <p>
        Pakistan A defeated India A by 48 runs in the ACC Men's Asia Cup Rising Stars match in Doha on 22 November. The result came after Pakistan posted 313 and then bowled India A out for 265.
      </p>
      <p>
        Hasan Nawaz was named Player of the Match after making 79 from 82 balls and taking three wickets for 45 runs.
      </p>

      <h2 id="tilak-varma-fights-back">Tilak Varma fights back</h2>
      <p>
        India A's chase remained alive because of Tilak Varma, who scored 100 from 149 balls. Shahbaz Ahmed added 56, and the pair briefly gave India A hope of reaching the target.
      </p>
      <p>
        But Pakistan A kept taking wickets at important moments. India A were dismissed in 49.1 overs, five balls before the end of their allotted innings.
      </p>

      <h2 id="all-round-contribution">The difference was the all-round contribution</h2>
      <p>
        Nawaz's performance made the decisive impact: he contributed with the bat before returning to remove three India A batters. Pakistan's total of 313 also gave their bowlers a useful cushion.
      </p>
      <p>
        For India A, Varma's hundred was a major positive, but the chase required more support from the rest of the batting order.
      </p>

      <h2 id="what-it-means-for-group">What it means for the group</h2>
      <p>
        The defeat leaves India A needing a strong response in their next Group B fixture. Pakistan A, meanwhile, strengthened their position with a second win in the group.
      </p>

      <h2 id="the-takeaway">The takeaway</h2>
      <p>
        The scoreline tells only part of the story. Varma's century showed India's ability to fight deep into a chase, while Nawaz's all-round display showed why Pakistan A controlled the key moments.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>Match scorecard and result: <a href="https://www.ipl.com/matches/acc-mens-asia-cup-rising-stars-130297/india-a-vs-pakistan-a-100460" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">ACC Men's Asia Cup Rising Stars Scorecard</a></li>
        <li>Dawn match report: <a href="https://www.dawn.com/news/2046331/varma-century-in-vain-as-pakistan-shaheens-down-india-a-in-asia-cup-rising-stars-clash" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">dawn.com</a></li>
      </ul>

      <p class="text-xs text-neutral-400 italic mt-6 pt-4 border-t border-white/10">
        Editorial note: This article reflects the cited reporting and official information available on 24 November 2026.
      </p>
    `
  }
];
