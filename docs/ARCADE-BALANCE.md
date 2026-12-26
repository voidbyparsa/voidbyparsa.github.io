# VOID — current balance

See [the full fifty-boss campaign plan](ARCADE-CAMPAIGN.md) for all encounter values.

- Five lives initially, eight maximum with hull upgrades. Protection after damage prevents stacked hits. Every regular level restores one life; boss clears restore two, and boss entry restores one.
- Regular levels contain five small waves. The first two levels spawn only two minions per wave. Counts grow gradually to eight per wave. Escaped enemies leave permanently. Three regular levels precede each boss level. Bosses one through five are solo; later bosses have finite escorts.
- Base shots deal 16 damage at about 4.17 shots/second, approximately 66.7 theoretical DPS. Power adds eight damage per rank; each defeated boss adds 1.5 permanent base damage. Minion health is doubled: early minions have 24 HP and take two base hits.
- Boss one has 2,700 HP; boss two has 3,342 HP. Health is exactly three times the previous rounded curve: 3 × round(900 × (1 + 0.22n + 0.018n²)), where n is bosses already defeated. Attack speed and projectile speed are capped. Bosses 6–15 have two forms and later bosses have three, with a preparation window at transitions.
- Dash grants a short burst of movement and half a second of protection, with a five-second cooldown. It works through Shift or the mobile Dash button.
- Upgrade prices use 40% of the former base and grow by 20% per purchased rank. No purchase can exceed available score. Four inter-wave bonuses of 100 plus a level bonus and optional flawless bonus fund the next shop. Bosses provide larger rewards. Buying is optional.
- Sixteen upgrade types are grouped into three color-coded rarity tiers; rarity is separate from the upgrade's Roman-numeral purchase level. Later sectors increase Rare/Epic appearance rates.
- Optional checkpoints save after every 12 completed levels (resume at 13, 25, 37 …). A Continue button can resume that checkpoint; the final boss triggers victory instead of an endless continuation.

Automated tests cover all 800 combat waves/encounters, all fifty boss profiles, phases, score affordability, checkpoints, dash and the final state. A phone browser playthrough verified the first five waves, shop purchase, and checkpoint resume. Full late-game subjective balance still requires human playtesting.

Minion fire rate is now exactly 2× its prior curve (including escorts), minion health is 2×, and all boss HP values are exactly 3× their previous rounded values. Mobile Dash sits at bottom center between the steering arrows.

Enemy HP also scales from peak score at spawn, capped at 2.5×; existing enemies never regenerate. Homing player shots have been replaced with floating orbs that orbit the player and shoot. Defeating a boss in under three seconds adds a permanent Curse of VOID stack, multiplying all player damage by 0.1 each time. A fullscreen message pauses the game until accepted. Curse stacks persist in milestone checkpoints.

Every completed level has a 5% chance of the identical curse announcement without applying or changing any modifiers. A real curse announced in the same update takes priority. The ship skull now preserves the original logo aspect ratio in both rasterization and drawing.
