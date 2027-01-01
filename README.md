# Promiscuous Kamihime

**[繁體中文](#繁體中文)　|　[English](#english)**　 ·　Tampermonkey　 ·　`PromiscuousKamihime.js`

## 繁體中文

《神姬 PROJECT》的非官方 Tampermonkey 腳本。在遊戲旁調整戰鬥顯示與動畫、選擇 Raid、設定各關卡的開場 AUTO，也可以查看商店成本與批次處理持有物品。

[安裝與面板](#安裝與面板) · [動畫延遲](#動畫延遲) · [開場自動](#開場自動) · [Raid 與每日任務](#raid-與每日任務) · [商店兌換](#商店兌換) · [常用按鈕](#常用按鈕) · [疑難排解](#疑難排解)

> [!WARNING]
> 請先確認遊戲與平台允許使用第三方腳本。部分操作按下就會消耗道具或回收裝備。只想查看設定時，讓 `ROBOT` 保持 `NA`，並關閉「自動攻擊」、「自動入場」和「連續挑戰」。

### 安裝與面板

1. 在瀏覽器安裝 Tampermonkey，開啟管理面板，新增使用者腳本。
2. 刪除編輯器的範本，貼上 `PromiscuousKamihime.js` 的完整內容，包含開頭的 `// ==UserScript==` 設定區。儲存並啟用腳本。
3. 從平台入口進入遊戲。若遊戲原本已開啟，重新整理該分頁。腳本涵蓋 DMM／FANZA、Johren、ERO-LABS 和 Nutaku，實際網址以檔頭的 `@match` 為準。
4. 在遊戲左側找到 `SPEED`，按右側的 **⚙️** 展開另外兩欄。按住 `SPEED` 可拖曳面板，再按一次齒輪可收合。

![展開後的控制面板。左欄有動畫延遲及 ROBOT，中欄有開場自動與商店，右欄設定每日任務和 Raid](./images/panel.png)

*圖中使用 v0.8964 的介面離線示範。薄荷綠編號是操作指引，關卡、庫存和勾選數量以遊戲實際回傳為準。*

**第一次使用**可以先試不消耗道具的顯示功能。在 `ADVANCED` 開啟「敵方HP/怒氣」，進入戰鬥後查看敵方資訊。左欄 `STATUS` 顯示場景、關卡與回合。打開 `Console` 可查看日誌，按住 `CONSOLE` 標題可移動日誌視窗。

### 動畫延遲

在 `SPEED` 按 **動畫延遲設定**，選擇「基本」、「回合與動作」、「戰鬥演出」或「Raid 功績」。

![動畫延遲視窗。切換分類、輸入毫秒、檢查略過共用動畫等待，再按完成或還原全部預設](./images/delay.png)

- 輸入非負整數，單位是毫秒。`1000` 代表 1 秒。欄位下方的「預設」是腳本設定，「遊戲」是遊戲參考值。
- 可留白的欄位留空會沿用遊戲設定。`0` 通常表示不等待，強化與突破動畫仍會等待 1 毫秒。
- 勾選「略過共用動畫等待(含進場)」會跳過部分共用等待。若演出卡住，先取消勾選。要復原可按「還原全部預設」，最後按 **完成** 套用。

### 開場自動

左欄 `AUTO` 的三個開關分別控制不同階段。

- **自動入場** 會在選擇支援幻獸及確認隊伍時代為操作。想自己選支援幻獸時請關閉。
- **自動攻擊** 控制戰鬥中是否由腳本操作。使用哪種戰法還要看遊戲的 AUTO 狀態。
- **連續挑戰** 在結算後嘗試再挑戰。一般 Raid 會返回，未必重打同一關。

在 `ADVANCED` 按 **開場自動設定**，勾選「啟用開場設定」，切換類別並設定各關卡，按 **完成**。設定從下一場戰鬥生效。一般 Raid 還可以分別指定敵方屬性和等級。

![開場自動戰鬥設定。啟用後在一般分頁將主線設為綠自動、飾品關卡設為紅自動，再按完成](./images/auto.png)

| 選項 | 進場後的操作方式 |
| --- | --- |
| 維持原狀 | 保留進場時的遊戲 AUTO 狀態。 |
| 手動／自訂 | 關閉遊戲 AUTO。左欄「自動攻擊」關閉時由你操作，開啟時由腳本選招。 |
| 綠自動(普攻) | 遊戲自動進行普通攻擊。 |
| 紅自動(含技能) | 遊戲自動使用技能並攻擊。 |
| 自訂優先 | 開啟「自動攻擊」時優先使用腳本戰法，關閉時採用選項標示的備用模式。 |

例如，想自己操作主線、讓遊戲自動打飾品關卡，可關閉左欄「自動攻擊」，把主線設為「手動／自訂」，飾品關卡設為「紅自動(含技能)」。

### Raid 與每日任務

**先選關，再啟動。** 右欄 `ROBOT DAILY`、`ROBOT PUBLIC`、`ROBOT MY RAID` 各自保存一份 Raid 清單。按鈕會顯示「選擇 Raid 關卡」或已選關數。勾選依敵方屬性與等級配對。

#### 公開 Raid

1. 在 `ROBOT PUBLIC` 設定「大於血量%」和「小於人數」。例如填入 `30` 和 `8`，只會選擇剩餘 HP **超過 30%** 且參戰人數 **少於 8 人** 的房間。
2. 按 **選擇 Raid**，勾選要加入的屬性與等級，按 **完成**。下圖選了火 Lv.110、火 Lv.140、風 Lv.110 和光 Lv.140。
3. 確認隊伍及補給後，才在左欄 `AUTO → ROBOT` 選 `PUBLIC RAID`。清空勾選並儲存會暫停公開搜尋。

![公開 Raid 選擇視窗。按屬性分組，勾選四個等級組合後按完成](./images/raid.png)

#### 每日飾品

在 `ROBOT DAILY` 按 **飾品關卡**，單選一個屬性和樓層，按 **完成**。下圖選擇火屬性第 3 層。`DAILY` 會把剩餘的每日飾品次數用在同一關。清空 DAILY 的 Raid 清單只會略過一般 Raid，其他每日項目仍會執行。

![每日飾品關卡單選視窗，範例選擇火屬性第 3 層](./images/accessory.png)

**啟動與停止**　切換 `ROBOT` 選單就會開始該模式。切回 `NA` 可停止本分頁後續派工，已送出的操作不會撤回。若要回到手動，另行關閉左欄三個自動開關，並確認戰鬥中的遊戲 AUTO 已關閉。收合面板不會停止任務。

> [!IMPORTANT]
> 部分 ROBOT 模式即使關閉「自動補AP|BP」也可能使用補給道具。偏好設定依平台共用，ROBOT 的執行狀態則屬於目前分頁。

<details>
<summary>查看 ROBOT 各模式用途</summary>

| 模式 | 用途 |
| --- | --- |
| `NA` | 停止本分頁的 ROBOT 派工。 |
| `DAILY` | 處理免費項目、每日關卡、飾品、已選 Raid 與兵仗等任務。 |
| `PUBLIC RAID` | 依 `ROBOT PUBLIC` 的清單、血量及人數條件加入公開房間。 |
| `MY RAID` | 依 `ROBOT MY RAID` 清單自行開房，優先處理可開的低等級關卡。 |
| `RESCUE ID` | 讀取已設定的 Firebase 救援碼。沒有自己的資料庫時請留空。 |
| `UNION` | 公會戰。勾選「收屍者」會優先選低等級目標。 |
| `RAID EVENT` | 處理活動 Raid，可能消耗活動入場素材。 |
| `EIDOLON ORB` | 執行主線第 64 章第 2 節。 |
| `EPIC` | 處理史詩關卡與專屬兌換，這些兌換獨立於「商店設定」。 |
| `FREE MAN` | 共用 PUBLIC 的搜尋條件，並可依情況轉往其他任務。 |

</details>

### 商店兌換

**「商店設定」只儲存清單。「商店兌換」會實際消耗資源。** 兩個按鈕位於 `ADVANCED` 同一列。

![商店設定。從商店清單或搜尋欄找到商品，檢查單價和剩餘次數，勾選後按完成](./images/shop.png)

1. 開啟 **商店設定**，等清單載入。可在下拉選單選店名或「已勾選」，也可以搜尋商品或素材。滑鼠停在商品列上可查看持有量。
2. 核對每次取得量、所有必要素材及剩餘次數。按 **完成** 儲存，按 **關閉** 放棄變更。「清空勾選」也會清除被篩選隱藏或暫時未載入的項目。
3. 確定要消耗資源時才按 **商店兌換**。腳本重新取得目前帳號的庫存和餘額，依商店順序兌換。商品內容、成本或無限制狀態變更時，會略過並要求重新勾選。

**範例**　圖中第一項每次需 25 枚獎章，剩 3 次。若有 225 枚，先花 75 枚換 3 次，剩 150 枚。第四項每次需 100 枚，因此只能再換 1 次，最後剩 50 枚。

> [!WARNING]
> 同平台的帳號共用勾選。首次開啟可能沿用目前帳號的舊清單或預勾舊版商品。`無限制`、`制限なし`、`No Limit` 商品會在素材餘額內盡量兌換至單筆上限，可能用盡素材、神姫コイン或魔寶石。每項每批最多送出一筆，普通商品上限 10,000 次，隨機包 100 次。

### 常用按鈕

| 按鈕 | 執行結果 |
| --- | --- |
| 重載遊戲、遊戲尺寸 | 兩者都會重新載入遊戲。請等正在進行的批次操作結束後再使用。 |
| 任務、禮物箱 | 領取可領的任務獎勵或禮物。 |
| 下載資料、下載圖片 | 匯出遊戲資料，或將畫面正在顯示的原圖打包成 ZIP。 |
| 海豹連結 | 開啟外部持有清單頁面，顯示神姬、英靈、幻獸與武器。分享前請先確認內容。 |
| 還原 | **會回收物品。** 包含符合條件的武器、幻獸、飾品與終端。請先鎖定要保留的裝備。 |
| 強化神姬 | **按下即開始批次強化。** 依 SSR、SR、R 順序處理符合條件的神姬，可能消耗 Gem、突破素材及 S-EXP，超限最高至 Lv.90。 |
| 十連、抽R券 | 「十連」嘗試免費十連。「抽R券」會依序使用當期與即期的 Raid 轉蛋券，可能用完所有可抽的券。 |
| 測試、測試寫入 | 設定 Firebase 後可能覆寫指定節點，請勿用來測試面板是否正常。 |

### 疑難排解

- **看不到面板**　確認腳本已啟用、網址符合 `@match`，且瀏覽器允許腳本在遊戲及內嵌頁面執行。若只看到一欄，按 `SPEED` 旁的齒輪。
- **清單空白或顯示尚未就緒**　等遊戲主畫面載入，再重新開啟視窗。商店顯示讀取失敗時，先核對未載入的舊勾選。
- **連線異常或收到警告**　停止操作，停用腳本並關閉遊戲分頁。重新嘗試前先核對遊戲公告及已扣除的資源。

[回到繁體中文](#繁體中文) · [English](#english)

---

## English

Promiscuous Kamihime is an unofficial Tampermonkey userscript for *Kamihime Project*. Its in-game panel lets you change battle displays and animations, set opening AUTO modes, choose raids and review exchanges before spending resources.

[Install and open the panel](#install-and-open-the-panel) · [Animation delays](#animation-delays) · [Opening AUTO](#opening-auto) · [Raids and daily quests](#raids-and-daily-quests) · [Shop exchanges](#shop-exchanges) · [Button reference](#button-reference) · [Troubleshooting](#troubleshooting)

> [!WARNING]
> Check whether your game and platform permit third-party scripts. Some buttons spend items or recycle equipment immediately. To explore the settings, leave `ROBOT` on `NA` and keep `自動攻擊` (auto attack), `自動入場` (auto entry) and `連續挑戰` (repeat quest) off.

### Install and open the panel

1. Install Tampermonkey in your browser. Open its dashboard and create a new userscript.
2. Replace the editor template with the entire contents of `PromiscuousKamihime.js`, including the header that starts with `// ==UserScript==`. Save and enable the script.
3. Open the game through DMM/FANZA, Johren, ERO-LABS or Nutaku. If the game was already open, refresh that tab. The `@match` entries in the script header list the supported URLs.
4. Find `SPEED` to the left of the game. Click **⚙️** to expand the two extra columns. Drag the `SPEED` heading to move the panel. Click the gear again to collapse it.

![Expanded control panel with numbered markers for the gear, animation delays, opening AUTO, public raids, shop settings and the ROBOT selector](./images/panel.png)

*These illustrations use the v0.8964 interface rendered offline with sample data. Mint numbers identify controls. Chinese labels below match the buttons you see in the panel.*

**Try a display setting first.** Turn on `敵方HP/怒氣` (enemy HP and rage) under `ADVANCED` and check the enemy readout in battle. `STATUS` shows the scene, quest and turn. Toggle `Console` to view the log and drag the `CONSOLE` heading to reposition it.

### Animation delays

Under `SPEED`, click **動畫延遲設定**. Choose `基本` (basic), `回合與動作` (turns and actions), `戰鬥演出` (battle effects) or `Raid 功績` (raid points).

![Animation delay editor with markers for category tabs, millisecond inputs, the skip option and restore defaults](./images/delay.png)

- Enter whole numbers of milliseconds, starting at zero. `1000` means one second. `預設` shows the script default and `遊戲` shows the game's reference value.
- Leave optional fields blank to keep the game setting. A value of `0` usually skips the wait. Enhancement and limit-break animations still wait 1 ms.
- If animations stall, uncheck `略過共用動畫等待(含進場)` (skip shared animation waits, including entry). To restore the script defaults, click `還原全部預設`. Click **完成** (Done) to apply your changes.

### Opening AUTO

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

### Raids and daily quests

**Choose quests before starting a mode.** The right column keeps separate raid selections for `ROBOT DAILY`, `ROBOT PUBLIC` and `ROBOT MY RAID`. Each picker button shows `選擇 Raid 關卡` or the number of selected quests. Each checkbox represents an enemy element and level.

#### Public raids

1. Under `ROBOT PUBLIC`, set `大於血量%` (remaining HP above) and `小於人數` (participants below). With `30` and `8`, a room qualifies only if the enemy has **more than 30% HP** and **fewer than 8 players** have joined.
2. Click **選擇 Raid**, check the levels you want and click **完成**. The example selects Fire Lv.110 and Lv.140, Wind Lv.110 and Light Lv.140.
3. Check your party and supplies, then choose `PUBLIC RAID` under `AUTO → ROBOT` in the left column. Saving an empty list pauses the public search.

![Public raid picker showing four checked combinations grouped by enemy element, with Done at the lower right](./images/raid.png)

#### Daily accessory quest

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

### Shop exchanges

**商店設定** (Shop settings) saves your list. **商店兌換** (Exchange) spends resources. The two buttons sit side by side under `ADVANCED`.

![Shop settings showing the store filter, two checked items, their individual prices and remaining stock, and the Done button](./images/shop.png)

1. Open **商店設定** and wait for the shops to load. Filter by store or `已勾選` (selected), or search for an item or material. Hover over a product row to see your balance.
2. Check the quantity received per exchange, every required material and the remaining stock. Click **完成** to save or **關閉** to discard edits. `清空勾選` clears even hidden or temporarily unavailable selections.
3. Click **商店兌換** only when ready to spend. The script checks the current account's stock and balances again, then processes items in shop order. If the item, cost or unlimited status has changed, review and reselect it first.

**Example.** With 225 medals, the first checked item in the picture costs 25 each and has three exchanges left. Buying all three uses 75 medals, leaving 150. The fourth row costs 100 each, so you can exchange it once and finish with 50.

> [!WARNING]
> Accounts on the same platform share this checklist. The first load may import the current account's previous selection or preselect legacy items. Products marked `無限制`, `制限なし` or `No Limit` use the maximum affordable quantity up to the order cap. This can exhaust materials, Kamihime Coins or Magic Jewels. Each run submits at most one order per product, capped at 10,000 exchanges for regular products or 100 for random packs.

### Button reference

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

### Troubleshooting

- **Missing panel** — Check that the script is enabled, the URL matches an `@match` entry and the browser allows the script to run in the game and embedded frames. If you see just one column, click the gear next to `SPEED`.
- **Empty list or game not ready** — Wait for the home screen to load and reopen the picker. If a shop failed to load, check for saved selections that are currently hidden.
- **Connection errors or a warning** — Stop the task, disable the script and close the game tab. Check game notices and your balance before retrying.

[Back to English](#english) · [繁體中文](#繁體中文)

---

### 關於作者 · About the author

**Kaneshiro Takeshi**

這是我以興趣開發的第二個 JavaScript 專案。第一個專案是個人網站的簡單視覺效果。遊戲更新後部分功能可能失效，未來不保證持續更新。

This is my second JavaScript project, built as a hobby. My first was a set of simple visual effects for a personal website. Game updates may break features, and future releases are not guaranteed.
