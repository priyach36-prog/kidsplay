import { FIRST_PLAY_ACTIVITIES, type FirstPlayActivity } from './firstPlayProduction';

export type FirstPlayLocale = 'en-IN' | 'hi-IN' | 'bn-IN';
export type RegionalFirstPlayLocale = Exclude<FirstPlayLocale, 'en-IN'>;

// Independently drafted translation pilot. This is a presentation projection over
// existing non-mastering First Play activities, not a second knowledge bank.
// English letter/phoneme objectives are intentionally not translated.
const hindiTouch = {
  'first-play.touch.dog': { prompt: 'कुत्ते को छुओ।', label: 'कुत्ता' },
  'first-play.touch.bell': { prompt: 'घंटी को छुओ।', label: 'घंटी' }
} as const;
const hindiListen = {
  'first-play.listen.dog': { prompt: 'कुत्ता कहाँ है?', labels: { dog: 'कुत्ता', cow: 'गाय' } },
  'first-play.listen.earth': { prompt: 'पृथ्वी ढूँढ़ो।', labels: { earth: 'पृथ्वी', sun: 'सूरज' } }
} as const;
const hindiPlace = {
  'first-play.place.dog': { prompt: 'कुत्ते को कुत्ते के पास रखो।', labels: { 'moving-dog': 'कुत्ता', 'dog-target': 'कुत्ते की जगह', 'cow-target': 'गाय' } },
  'first-play.place.apple': { prompt: 'सेब को सेब के पास रखो।', labels: { 'moving-apple': 'सेब', 'apple-target': 'सेब की जगह', 'orange-target': 'संतरा' } }
} as const;

const bengaliTouch = {
  "first-play.touch.dog": {
    "prompt": "কুকুরটিকে ছোঁও।",
    "label": "কুকুর"
  },
  "first-play.touch.bell": {
    "prompt": "ঘণ্টাটি ছোঁও।",
    "label": "ঘণ্টা"
  }
} as const;
const bengaliListen = {
  "first-play.listen.dog": {
    "prompt": "কুকুরটি কোথায়?",
    "labels": {
      "dog": "কুকুর",
      "cow": "গরু"
    }
  },
  "first-play.listen.earth": {
    "prompt": "পৃথিবী খুঁজে বের করো।",
    "labels": {
      "earth": "পৃথিবী",
      "sun": "সূর্য"
    }
  }
} as const;
const bengaliPlace = {
  "first-play.place.dog": {
    "prompt": "কুকুরটিকে কুকুরের ছবির কাছে রাখো।",
    "labels": {
      "moving-dog": "কুকুর",
      "dog-target": "কুকুরের জায়গা",
      "cow-target": "গরু"
    }
  },
  "first-play.place.apple": {
    "prompt": "আপেলটি আপেলের ছবির কাছে রাখো।",
    "labels": {
      "moving-apple": "আপেল",
      "apple-target": "আপেলের জায়গা",
      "orange-target": "কমলালেবু"
    }
  }
} as const;

export const REGIONAL_FIRST_PLAY_UI = {
  'hi-IN': { back:'वापस', mute:'आवाज़ बंद करें', unmute:'आवाज़ चालू करें', clue:'चित्र संकेत', empty:'खाली बाल्टी', full:'भरी बाल्टी', again:'फिर खेलें', next:'आगे', retry:'फिर से कोशिश करो।', praise:'बहुत बढ़िया!', change:'देखो, बाल्टी भर गई!', discover:'देखो!' },
  'bn-IN': { back:'ফিরে যাও', mute:'শব্দ বন্ধ করো', unmute:'শব্দ চালু করো', clue:'ছবির ইঙ্গিত', empty:'খালি বালতি', full:'ভরা বালতি', again:'আবার খেলো', next:'এগিয়ে যাও', retry:'আবার চেষ্টা করো।', praise:'দারুণ!', change:'দেখো, বালতি ভরে গেছে!', discover:'দেখো!' }
} as const;

function requireLabel(labels: Readonly<Record<string, string>>, id: string): string {
  const label = labels[id];
  if (!label) throw new Error('Missing regional label for ' + id);
  return label;
}
export function projectRegionalFirstPlay(locale: RegionalFirstPlayLocale): FirstPlayActivity[] {
  const touch = locale === 'bn-IN' ? bengaliTouch : hindiTouch;
  const listen = locale === 'bn-IN' ? bengaliListen : hindiListen;
  const place = locale === 'bn-IN' ? bengaliPlace : hindiPlace;
  const labels = REGIONAL_FIRST_PLAY_UI[locale];
  const metadata = { status: 'draft' as const, source: 'kidsplay-' + locale + '-first-play-pilot' };
  const feedback = { correct: labels.praise, incorrect: labels.retry };
  const result: FirstPlayActivity[] = [];
  for (const source of FIRST_PLAY_ACTIVITIES) {
    if (source.kind === 'touch_discover' && Object.hasOwn(touch, source.id)) {
      const t = touch[source.id as keyof typeof touch];
      result.push({ ...source, promptText: t.prompt, spokenLabel: t.label, item: { ...source.item, label: t.label } });
    } else if (source.kind === 'listen_find' && Object.hasOwn(listen, source.id)) {
      const t = listen[source.id as keyof typeof listen];
      const q = source.question;
      result.push({ ...source, question: { ...q, language: locale, prompt: { text: t.prompt }, feedback, authoring: metadata,
        interaction: { ...q.interaction, options: q.interaction.options.map(item => ({ ...item, label: requireLabel(t.labels, item.id) })) } } });
    } else if (source.kind === 'place_match' && Object.hasOwn(place, source.id)) {
      const t = place[source.id as keyof typeof place];
      const q = source.question;
      result.push({ ...source, question: { ...q, language: locale, prompt: { text: t.prompt }, feedback, authoring: metadata,
        interaction: { ...q.interaction, items: q.interaction.items.map(item => ({ ...item, label: requireLabel(t.labels, item.id) })),
          targets: q.interaction.targets.map(item => ({ ...item, label: requireLabel(t.labels, item.id) })) } } });
    } else if (source.kind === 'cause_effect' && source.id === 'first-play.cause-effect.fill-bucket') {
      result.push({ ...source, promptText: locale === 'bn-IN' ? 'খালি বালতিটি ছোঁও।' : 'खाली बाल्टी को छुओ।' });
    }
  }
  return result;
}


/** Preserve the existing Hindi caller/test contract. */
export function projectHindiFirstPlay(): FirstPlayActivity[] { return projectRegionalFirstPlay('hi-IN'); }
