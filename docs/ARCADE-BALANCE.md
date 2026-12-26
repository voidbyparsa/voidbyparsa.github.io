# VOID — current balance

See [the full fifty-boss campaign plan](ARCADE-CAMPAIGN.md) for all encounter values.

- Five lives initially, eight maximum with hull upgrades. Protection after damage prevents stacked hits. Every regular level restores one life; boss clears restore two, and boss entry restores one.
- Regular levels contain five small waves. The first two levels spawn only two minions per wave. Counts grow gradually to eight per wave. Escaped enemies leave permanently. Three regular levels precede each boss level. Bosses one through five are solo; later bosses have finite escorts.
- Base shots deal 16 damage at about 4.17 shots/second, approximately 66.7 theoretical DPS. Power adds eight damage per rank; each defeated boss adds 1.5 permanent base damage. Early minions take one hit.
- Boss one has 900 HP; boss two has 1,114 HP. Health grows as 900 × (1 + 0.22n + 0.018n²), where n is bosses already defeated. Attack speed and projectile speed are capped. Bosses 6–15 have two forms and later bosses have three, with a preparation window at transitions.
- Dash grants a short burst of movement and half a second of protection, with a five-second cooldown. It works through Shift or the mobile Dash button.
- Upgrade prices use 40% of the former base and grow by 20% per purchased rank. No purchase can exceed available score. Four inter-wave bonuses of 100 plus a level bonus and optional flawless bonus fund the next shop. Bosses provide larger rewards. Buying is optional.
- Seventeen upgrade types are grouped into three color-coded rarity tiers; rarity is separate from the upgrade's Roman-numeral purchase level. Later sectors increase Rare/Epic appearance rates.
- Progress saves at level entry. Death can resume that checkpoint; the final boss triggers victory instead of an endless continuation.

Automated tests cover all 800 combat waves/encounters, all fifty boss profiles, phases, score affordability, checkpoints, dash and the final state. A phone browser playthrough verified the first five waves, shop purchase, and checkpoint resume. Full late-game subjective balance still requires human playtesting.
