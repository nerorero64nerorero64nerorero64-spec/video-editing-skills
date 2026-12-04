// كلمة واحدة في الكابشن. start/end بالثواني.
// em: كلمة مهمة (تُكتب بخط مائل ضخم). accent: لون التمييز.
export type Word = {text: string; start: number; end: number; em?: boolean; accent?: boolean};

// تقسيم الكلمات إلى جمل قصيرة (للستايل الذي يعرض جملة تُبنى كلمة كلمة)
export const groupWords = (words: Word[], maxWords = 4, maxGap = 0.35): Word[][] => {
  const out: Word[][] = [];
  let cur: Word[] = [];
  words.forEach((w, i) => {
    const prev = words[i - 1];
    if (cur.length >= maxWords || (prev && w.start - prev.end > maxGap) || (prev && /[.?!،؟]$/.test(prev.text))) {
      if (cur.length) out.push(cur);
      cur = [];
    }
    cur.push(w);
  });
  if (cur.length) out.push(cur);
  return out;
};
