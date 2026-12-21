# Colour psychology: one emotion per beat

## The method
1. **Label each beat's emotion** in the beat sheet. Use one word: wealth, hype, attention, threat, unease, caution, calm, trust, prestige, loss, nostalgia or mystery.
2. **Map each emotion to one accent** from the table below. That accent drives the image duotone (in `treatments.json`), the marker bar and any coloured headline in that beat.
3. **Keep the base neutral:** ink, paper and bone. The accent should be the only saturated colour on screen, apart from logos and real cover art.
4. **Change the accent only when the emotion changes.** The colour shift *is* the turning point; viewers feel "the mood turned" before they process the words.
5. **Contrast check:** dark text on a light bar (yellow, gold, green, bone), or light text on a dark bar (red, ink, violet, blue).

## Base palette
| Name | Hex | Use |
|---|---|---|
| Ink | `#100f0e` | Backgrounds, dark bars, text on light bars |
| Paper | `#ebe3d2` | Newsprint backgrounds, B&W highlights |
| Bone | `#f4efe6` | Main text on dark, light bars |

## Emotion → colour
| Emotion | Accent | Hex | Duotone ramp (shadow → mid → highlight) | Typical beats |
|---|---|---|---|---|
| **Wealth / growth** | Money green | `#2ed678` | `#081a10` → `#1e8c50` → `#aaffc8` | Revenue, profit, rising charts |
| **Hype / excitement / nostalgia** | Hot pink + orange | `#ff3d8b`, `#ff963c` | `#1a0830` → `#ff468c` → `#ffd696` | Launches, culture moments, "that's X", retro |
| **Attention / data / urgency** | Alert yellow | `#ffde46` | `#141004` → `#e6b41e` → `#ffec82` | Stats, records, lists, "sold out" |
| **Threat / fear / danger / loss** | Threat red | `#e2162c` | `#0c0406` → `#c8142a` → `#ffaaa0` | "The scary part", victims, crashes, scandals |
| **Unease / corporate cold** | Steel blue-grey | `#93a5b9` | `#0c1016` → `#5a6e84` → `#dce6f0` | Boardrooms, layoffs, regulation |
| **Caution / seriousness** | B&W with yellow marker | grey + `#ffde46` | `doc` grade | "The industry changes", rules, consequences |
| **Trust / authority / tech** | Signal blue | `#2f6bff` | `#060c1e` → `#2850c8` → `#bed2ff` | Institutions, science, platforms, official statements |
| **Calm / health / nature** | Sea teal | `#3fb7a6` | `#04140f` → `#2a8c7c` → `#c8f0e6` | Recovery, sustainability, "the good news" |
| **Prestige / winning / status** | Gold | `#ffc436` | `#281800` → `#f0aa1e` → `#ffecaa` | The winner, "the event", the final line |
| **Mystery / secrecy** | Deep violet | `#5b2bd6` | `#0a0618` → `#4a2aa0` → `#d2c3ff` | Leaks, unknowns, "nobody knows" |
| **The past / archive** | Warm sepia | `#b48a5a` | `#140e08` → `#8c6a46` → `#f0e1c8` | History, origins, "back in 1998" |

## Typical emotional arc (and its colours)
Hook (**wealth** green) → name it (**hype** pink) → scale (**attention** yellow) → twist (**threat** red) → consequences (**unease** steel and **caution** B&W) → question (black) → split (**prestige** gold vs **threat** red) → closing line (B&W → **gold**).

## Adapting to the topic
- **Brand colours win when they are part of the subject.** A company's or product's own colour can replace "hype" (for example, a streaming brand's red). Keep threat red distinct; if the brand is red, use violet for threat.
- **Culture-specific meaning:** red signals luck in some markets and white signals mourning in others. Check if the audience is regional.
- **Limit to 3–4 accents per video.** More than that turns into noise.
