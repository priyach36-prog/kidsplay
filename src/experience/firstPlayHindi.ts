import { FIRST_PLAY_ACTIVITIES, type FirstPlayActivity } from './firstPlayProduction';

export type FirstPlayLocale = 'en-IN' | 'hi-IN';

// Independently drafted translation pilot. This is a presentation projection over
// existing non-mastering First Play activities, not a second knowledge bank.
// English letter/phoneme objectives are intentionally not translated.
const touch = {
  'first-play.touch.dog': { prompt: 'कुत्ते को छुओ।', label: 'कुत्ता' },
  'first-play.touch.bell': { prompt: 'घंटी को छुओ।', label: 'घंटी' }
} as const;
const listen = {
  'first-play.listen.dog': { prompt: 'कुत्ता कहाँ है?', labels: { dog: 'कुत्ता', cow: 'गाय' } },
  'first-play.listen.earth': { prompt: 'पृथ्वी ढूँढ़ो।', labels: { earth: 'पृथ्वी', sun: 'सूरज' } }
} as const;
const place = {
  'first-play.place.dog': { prompt: 'कुत्ते को कुत्ते के पास रखो।', labels: { 'moving-dog': 'कुत्ता', 'dog-target': 'कुत्ते की जगह', 'cow-target': 'गाय' } },
  'first-play.place.apple': { prompt: 'सेब को सेब के पास रखो।', labels: { 'moving-apple': 'सेब', 'apple-target': 'सेब की जगह', 'orange-target': 'संतरा' } }
} as const;

function requireLabel(labels: Readonly<Record<string, string>>, id: string): string {
  const label = labels[id];
  if (!label) throw new Error('Missing Hindi label for ' + id);
  return label;
}
const metadata = { status: 'draft' as const, source: 'kidsplay-hi-IN-first-play-pilot' };
const feedback = { correct: 'बहुत बढ़िया!', incorrect: 'फिर से कोशिश करो।' };
export function projectHindiFirstPlay(): FirstPlayActivity[] {
  const result: FirstPlayActivity[] = [];
  for (const source of FIRST_PLAY_ACTIVITIES) {
    if (source.kind === 'touch_discover' && Object.hasOwn(touch, source.id)) {
      const t = touch[source.id as keyof typeof touch];
      result.push({ ...source, promptText: t.prompt, spokenLabel: t.label, item: { ...source.item, label: t.label } });
    } else if (source.kind === 'listen_find' && Object.hasOwn(listen, source.id)) {
      const t = listen[source.id as keyof typeof listen];
      const q = source.question;
      result.push({ ...source, question: { ...q, language: 'hi-IN', prompt: { text: t.prompt }, feedback, authoring: metadata,
        interaction: { ...q.interaction, options: q.interaction.options.map(item => ({ ...item, label: requireLabel(t.labels, item.id) })) } } });
    } else if (source.kind === 'place_match' && Object.hasOwn(place, source.id)) {
      const t = place[source.id as keyof typeof place];
      const q = source.question;
      result.push({ ...source, question: { ...q, language: 'hi-IN', prompt: { text: t.prompt }, feedback, authoring: metadata,
        interaction: { ...q.interaction, items: q.interaction.items.map(item => ({ ...item, label: requireLabel(t.labels, item.id) })),
          targets: q.interaction.targets.map(item => ({ ...item, label: requireLabel(t.labels, item.id) })) } } });
    } else if (source.kind === 'cause_effect' && source.id === 'first-play.cause-effect.fill-bucket') {
      result.push({ ...source, promptText: 'खाली बाल्टी को छुओ।' });
    }
  }
  return result;
}
export const HINDI_FIRST_PLAY_ACTIVITIES = projectHindiFirstPlay();
