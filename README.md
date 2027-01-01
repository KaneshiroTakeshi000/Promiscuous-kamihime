# Promiscuous Kamihime

**English**　|　[繁體中文](./README_zh-TW.md)　 ·　Tampermonkey　 ·　`PromiscuousKamihime.js`

Promiscuous Kamihime is an unofficial Tampermonkey userscript for *Kamihime Project*. Its in-game panel lets you change battle displays and animations, set opening AUTO modes, choose raids and review exchanges before spending resources.

[Install and open the panel](#install-and-open-the-panel) · [Animation delays](#animation-delays) · [Opening AUTO](#opening-auto) · [Raids and daily quests](#raids-and-daily-quests) · [Shop exchanges](#shop-exchanges) · [Button reference](#button-reference) · [Troubleshooting](#troubleshooting)

> [!WARNING]
> Check whether your game and platform permit third-party scripts. Some buttons spend items or recycle equipment immediately. To explore the settings, leave `ROBOT` on `NA` and keep `自動攻擊` (auto attack), `自動入場` (auto entry) and `連續挑戰` (repeat quest) off.

## Install and open the panel

1. Install Tampermonkey in your browser. Open its dashboard and create a new userscript.
2. Replace the editor template with the entire contents of `PromiscuousKamihime.js`, including the header that starts with `// ==UserScript==`. Save and enable the script.
3. Open the game through DMM/FANZA, Johren, ERO-LABS or Nutaku. If the game was already open, refresh that tab. The `@match` entries in the script header list the supported URLs.
4. Find `SPEED` to the left of the game. Click **⚙️** to expand the two extra columns. Drag the `SPEED` heading to move the panel. Click the gear again to collapse it.

![Expanded control panel with numbered markers for the gear, animation delays, opening AUTO, public raids, shop settings and the ROBOT selector](./images/panel.png)

*These illustrations use the v0.8964 interface rendered offline with sample data. Mint numbers identify controls. Chinese labels below match the buttons you see in the panel.*

**Try a display setting first.** Turn on `敵方HP/怒氣` (enemy HP and rage) under `ADVANCED` and check the enemy readout in battle. `STATUS` shows the scene, quest and turn. Toggle `Console` to view the log and drag the `CONSOLE` heading to reposition it.

## Animation delays

Under `SPEED`, click **動畫延遲設定**. Choose `基本` (basic), `回合與動作` (turns and actions), `戰鬥演出` (battle effects) or `Raid 功績` (raid points).

![Animation delay editor with markers for category tabs, millisecond inputs, the skip option and restore defaults](./images/delay.png)

- Enter whole numbers of milliseconds, starting at zero. `1000` means one second. `預設` shows the script default and `遊戲` shows the game's reference value.
- Leave optional fields blank to keep the game setting. A value of `0` usually skips the wait. Enhancement and limit-break animations still wait 1 ms.
- If animations stall, uncheck `略過共用動畫等待(含進場)` (skip shared animation waits, including entry). To restore the script defaults, click `還原全部預設`. Click **完成** (Done) to apply your changes.

## Opening AUTO

The three switches under `AUTO` control different stages of a quest.

- **自動入場** (auto entry) handles support Eidolon selection and party confirmation. Leave it off to choose the support yourself.
- **自動攻擊** (auto attack) lets the script act during battle. The in-game AUTO state determines which tactics it uses.
- **連續挑戰** (repeat quest) attempts another run after results. Regular raids return to the previous screen instead of repeating the battle.

Under `ADVANCED`, click **開場自動設定**, check `啟用開場設定` (enable), choose a category and set the mode for each quest. Click **完成** to apply the settings from the next battle. Regular raids also have settings for each enemy element and level.

![Opening AUTO enabled on the General tab with green AUTO for main quests and red AUTO for accessory quests](./images/auto.png)

| On-screen option | What happens at battle start |
| --- | --- |
| 維持原狀 | Keep the game's current AUTO state. |
| 手動／自訂 | Turn off in-game AUTO. Play manually with `自動攻擊` off, or let the script choose actions with it on. |
| 綠自動(普攻) | The game's green AUTO uses normal attacks. |
| 紅自動(含技能) | The game's red AUTO uses abilities and attacks. |
| 自訂優先 | Prefer the script's tactics when `自動攻擊` is on. Otherwise, use the fallback shown in the option. |

For example, to play the main story manually and let the game handle accessory quests, turn off `自動攻擊`, set `主線` to `手動／自訂` and set `飾品關卡` to `紅自動(含技能)`.

## Raids and daily quests

**Choose quests before starting a mode.** The right column keeps separate raid selections for `ROBOT DAILY`, `ROBOT PUBLIC` and `ROBOT MY RAID`. Each picker button shows `選擇 Raid 關卡` or the number of selected quests. Each checkbox represents an enemy element and level.

### Public raids

1. Under `ROBOT PUBLIC`, set `大於血量%` (remaining HP above) and `小於人數` (participants below). With `30` and `8`, a room qualifies only if the enemy has **more than 30% HP** and **fewer than 8 players** have joined.
2. Click **選擇 Raid**, check the levels you want and click **完成**. The example selects Fire Lv.110 and Lv.140, Wind Lv.110 and Light Lv.140.
3. Check your party and supplies, then choose `PUBLIC RAID` under `AUTO → ROBOT` in the left column. Saving an empty list pauses the public search.

![Public raid picker showing four checked combinations grouped by enemy element, with Done at the lower right](./images/raid.png)

### Daily accessory quest

Under `ROBOT DAILY`, click **飾品關卡**, select one element and floor, then click **完成**. The example selects Fire, floor 3. `DAILY` uses the remaining daily accessory attempts on that quest. Clearing the DAILY raid list skips only the regular raid step.

![Daily accessory quest picker with the single Fire floor 3 option selected](./images/accessory.png)

**Start and stop.** Selecting a `ROBOT` mode starts it immediately. Choose `NA` to stop scheduling new tasks in this tab. Requests already sent cannot be recalled. For manual play, turn off all three switches under `AUTO` and check that in-game AUTO is off. Collapsing the panel leaves running tasks active.

> [!IMPORTANT]
> Some ROBOT modes may use recovery items even with “自動補AP|BP” turned off. Tabs on the same platform share preferences. Each tab has its own running ROBOT mode.

<details>
<summary>ROBOT mode reference</summary>

| Mode | What it does |
| --- | --- |
| `NA` | Stops scheduling ROBOT tasks in the current tab. |
| `DAILY` | Handles free actions, daily quests, accessory quests, selected raids and weapon quests. |
| `PUBLIC RAID` | Joins public rooms using the PUBLIC selection and the HP and participant thresholds. |
| `MY RAID` | Hosts eligible raids from the MY RAID list, starting with lower levels. |
| `RESCUE ID` | Reads raid codes from a configured Firebase endpoint. Leave the URL blank if you do not manage a database. |
| `UNION` | Runs Union battles. `收屍者` prioritizes lower-level targets. |
| `RAID EVENT` | Runs event raids and may spend event entry materials. |
| `EIDOLON ORB` | Runs main quest 64-2. |
| `EPIC` | Runs Epic quests and their own exchanges, independent of the shop checklist. |
| `FREE MAN` | Shares the PUBLIC search settings and can switch to other tasks. |

</details>

## Shop exchanges

**商店設定** (Shop settings) saves your list. **商店兌換** (Exchange) spends resources. The two buttons sit side by side under `ADVANCED`.

![Shop settings showing the store filter, two checked items, their individual prices and remaining stock, and the Done button](./images/shop.png)

1. Open **商店設定** and wait for the shops to load. Filter by store or `已勾選` (selected), or search for an item or material. Hover over a product row to see your balance.
2. Check the quantity received per exchange, every required material and the remaining stock. Click **完成** to save or **關閉** to discard edits. `清空勾選` clears even hidden or temporarily unavailable selections.
3. Click **商店兌換** only when ready to spend. The script checks the current account's stock and balances again, then processes items in shop order. If the item, cost or unlimited status has changed, review and reselect it first.

**Example.** With 225 medals, the first checked item in the picture costs 25 each and has three exchanges left. Buying all three uses 75 medals, leaving 150. The fourth row costs 100 each, so you can exchange it once and finish with 50.

> [!WARNING]
> Accounts on the same platform share this checklist. The first load may import the current account's previous selection or preselect legacy items. Products marked `無限制`, `制限なし` or `No Limit` use the maximum affordable quantity up to the order cap. This can exhaust materials, Kamihime Coins or Magic Jewels. Each run submits at most one order per product, capped at 10,000 exchanges for regular products or 100 for random packs.

## Button reference

| Button | Action |
| --- | --- |
| 重載遊戲 / 遊戲尺寸 | Reloading or changing the game size refreshes the game. Wait for batch operations to finish first. |
| 任務 / 禮物箱 | Claim available mission rewards or gifts. |
| 下載資料 / 下載圖片 | Export game data or save the original images currently on screen in a ZIP file. |
| 海豹連結 | Open an external collection page for Kamihime, Souls, Eidolons and weapons. Review its contents before sharing. |
| 還原 | **Recycles items.** Lock equipment you want to keep before using it. Eligible weapons, Eidolons, accessories and device accessories can be consumed. |
| 強化神姬 | **Starts batch training immediately.** Trains eligible SSR characters first, followed by SR and R, up to Lv.90. May consume Gems, limit-break materials and S-EXP. |
| 十連 / 抽R券 | `十連` attempts a free ten-pull. `抽R券` can spend all usable raid tickets, starting with current events and then expiring ones. |
| 測試 / 測試寫入 | May overwrite the configured Firebase node. Avoid these buttons when checking the panel. |

## Troubleshooting

- **Missing panel** — Check that the script is enabled, the URL matches an `@match` entry and the browser allows the script to run in the game and embedded frames. If you see just one column, click the gear next to `SPEED`.
- **Empty list or game not ready** — Wait for the home screen to load and reopen the picker. If a shop failed to load, check for saved selections that are currently hidden.
- **Connection errors or a warning** — Stop the task, disable the script and close the game tab. Check game notices and your balance before retrying.

---

## About the author

**Kaneshiro Takeshi**

This is my second JavaScript project, built as a hobby. My first was a set of simple visual effects for a personal website. Game updates may break features, and future releases are not guaranteed.

[Back to top](#promiscuous-kamihime) · [繁體中文](./README_zh-TW.md)
