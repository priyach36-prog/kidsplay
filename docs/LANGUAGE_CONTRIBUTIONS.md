# Languages: Hindi and regional language contribution

English remains the current baseline. This document begins the translation work; it does not enable a Hindi runtime or claim reviewed translations.

## Starter candidate glossary (adult review only)
| Meaning | English | Hindi | Bengali |
| --- | --- | --- | --- |
| begin play | Play | खेलें | খেলুন |
| listen | Listen | सुनें | শুনুন |
| try again | Try again | फिर से कोशिश करें | আবার চেষ্টা করো |
| next | Next | आगे | পরেরটি |
| stop | Stop | रुकें | থামুন |
| dog | Dog | कुत्ता | কুকুর |
| water | Water | पानी | জল |
| land | Land | ज़मीन | স্থল |

These independently drafted strings require native-speaking educator review for consistency, register, age and context. Bengali is a suggested second pilot, not a commitment to priority over other languages.

## Integration rules
Use stable concept and answer IDs independent of text. Keep language/locale tags, pronunciation and grapheme/phoneme authority explicit. Do not translate phonics or word puzzles mechanically across scripts: review segmentation, script shaping, input, answer semantics and local speech availability. A missing translation must not masquerade as accepted local-language learning. Avoid a duplicate evaluator/progress store. Start with one existing First Play flow, prove matching/labels/audio and reduced-motion/touch behavior, then expand through existing content contracts. Record original authorship, review and licence.

## Hindi First Play implementation candidate

A development-only launcher in Play now projects seven existing activities into Hindi: two touch discoveries, two visual recognition activities, two matching activities and one bucket cause/effect activity. It reuses the exact source IDs, visual references, evaluator and non-mastering policy; no English letter activity is translated. Hindi prompts use local/offline voice if installed and visual cues are available independently of speech. This is a supervised draft, not proof of Hindi audio quality or a Hindi literacy curriculum. Launch with npm run dev; the production build hides the launcher until native-speaking educator and physical-device review. Bengali now has a seven-stage development-only pilot using the same projection.

The development browser test executes all seven steps, including an incorrect choice and recovery, matching by tap, replay and unchanged mastery storage. The production boundary test confirms the draft launcher is absent from release builds. These tests do not certify actual child or audio quality.

Production-only compilation guards exclude the Hindi strings and projection from release routes; do not increase bundle limits just to ship the unreviewed pilot.

## Bengali pilot

The seven picture-first stages now have Bengali prompts, item/target labels, reaction strings, navigation and local-speech locale bn-IN. Hindi and Bengali share one translation projection and the existing answer engine. The same browser journey runs both locales, including incorrect-choice recovery and replay. Neither locale is enabled in production before native-speaking educator review, audio quality and physical-device acceptance. This is a regional picture-language pilot, not Bengali or Hindi phonics instruction.
