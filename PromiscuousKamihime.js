// ==UserScript==
// @name         Promiscuous kamihime
// @description  Unlock hidden potential,satisfy every deep craving.
// @namespace    https://github.com/KaneshiroTakeshi000/Promiscuous-kamihime
// @version      0.8964
// @author       Kaneshiro Takeshi

// @match        https://play.games.dmm.co.jp/game/kamipror
// @match        https://play.games.dmm.com/game/kamipro
// @match        https://www.johren.games/games/kamihime-zh-r/play/*
// @match        https://www.johren.games/games/kamihime-zh-g/play/*
// @match        https://www.ero-labs.com/zh/cloud_game.html?id=53&connect_type=1&connection_id=36
// @match        https://www.ero-labs.com/en/cloud_game.html?id=53&connect_type=1&connection_id=35
// @match        https://www.nutaku.net/games/kamihime-r/play/*
// @match        https://www.nutaku.net/es/games/kamihime-r/play/*
// @match        https://www.nutaku.net/fr/games/kamihime-r/play/*
// @match        https://www.nutaku.net/de/games/kamihime-r/play/*
// @match        https://www.nutaku.net/pl/games/kamihime-r/play/*
// @match        https://www.nutaku.net/cn/games/kamihime-r/play/*
// @match        https://www.nutaku.net/zh/games/kamihime-r/play/*
// @match        https://www.nutaku.net/jp/games/kamihime-r/play/*

// @match        https://r.kamihimeproject.net/front/cocos2d-proj/components-pc/top/app.html
// @match        https://g.kamihimeproject.net/front/cocos2d-proj/components-pc/top/app.html
// @match        https://gskh-api-r-zh.prod.skh.johren.games/front/cocos2d-proj/components-pc/top/app.html
// @match        https://gskh-api-g-zh.prod.skh.johren.games/front/cocos2d-proj/components-pc/top/app.html
// @match        https://d2bqgmeis0s2xb.cloudfront.net/front/cocos2d-proj/components-pc/top/app.html
// @match        https://du5e2cube3h3c.cloudfront.net/front/cocos2d-proj/components-pc/top/app.html

// @match        https://r.kamihimeproject.net/front/cocos2d-proj/components-pc/game/app.html
// @match        https://g.kamihimeproject.net/front/cocos2d-proj/components-pc/game/app.html
// @match        https://gskh-api-r-zh.prod.skh.johren.games/front/cocos2d-proj/components-pc/game/app.html
// @match        https://gskh-api-g-zh.prod.skh.johren.games/front/cocos2d-proj/components-pc/game/app.html
// @match        https://d2bqgmeis0s2xb.cloudfront.net/front/cocos2d-proj/components-pc/game/app.html
// @match        https://du5e2cube3h3c.cloudfront.net/front/cocos2d-proj/components-pc/game/app.html
// @match        https://gnkh-api-r.prod.nkh.dmmgames.com/front/cocos2d-proj/components-pc/game/app.html

// @match        https://r.kamihimeproject.net/front/cocos2d-proj/components-pc/scenario/tyrano.html
// @match        https://g.kamihimeproject.net/front/cocos2d-proj/components-pc/scenario/tyrano.html
// @match        https://gskh-api-r-zh.prod.skh.johren.games/front/cocos2d-proj/components-pc/scenario/tyrano.html
// @match        https://gskh-api-g-zh.prod.skh.johren.games/front/cocos2d-proj/components-pc/scenario/tyrano.html
// @match        https://d2bqgmeis0s2xb.cloudfront.net/front/cocos2d-proj/components-pc/scenario/tyrano.html
// @match        https://du5e2cube3h3c.cloudfront.net/front/cocos2d-proj/components-pc/scenario/tyrano.html
// @match        https://gnkh-api-r.prod.nkh.dmmgames.com/front/cocos2d-proj/components-pc/scenario/tyrano.html

// @match        https://gnkh-api-r.prod.nkh.dmmgames.com/front/cocos2d-proj/components-pc/scenario/anim-player.html
// @match        https://r.kamihimeproject.net/front/cocos2d-proj/components-pc/scenario/anim-player.html
// @match        https://g.kamihimeproject.net/front/cocos2d-proj/components-pc/scenario/anim-player.html
// @match        https://gskh-api-r-zh.prod.skh.johren.games/front/cocos2d-proj/components-pc/scenario/anim-player.html
// @match        https://gskh-api-g-zh.prod.skh.johren.games/front/cocos2d-proj/components-pc/scenario/anim-player.html
// @match        https://d2bqgmeis0s2xb.cloudfront.net/front/cocos2d-proj/components-pc/scenario/anim-player.html
// @match        https://du5e2cube3h3c.cloudfront.net/front/cocos2d-proj/components-pc/scenario/anim-player.html
// @match        https://gnkh-api-r.prod.nkh.dmmgames.com/front/cocos2d-proj/components-pc/scenario/anim-player.html

// @match        https://osapi.dmm.com/gadgets/ifr*
// @match        https://osapi.games.dmm.com/gadgets/ifr*
// @match        https://osapi.johren.net/gadgets/ifr*
// @match        https://d2bqgmeis0s2xb.cloudfront.net/*
// @match        https://du5e2cube3h3c.cloudfront.net/*
// @match        https://gnkh-api-r.prod.nkh.dmmgames.com/front/nutaku_main_pc.html*
// @match        https://gogopowerrangers.neocities.org/seal*

// @require      https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.js
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        GM_deleteValue
// @connect      gogopowerrangers.neocities.org
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// @run-at       document-end
// ==/UserScript==

/** 
 * 標記原網頁的變數給 Tampermonkey
 */
/* global cc */
/* global ccui */
/* global kh */
/* global khutil */
/* global TYRANO */
/* global PurgeRule */
/* global Q */
/* global fflate */

const DEFAULT_RAID_HELP_LEVEL = 55;
const DEFAULT_DAILY_QUEST_LEVEL_MAX = 111;
//未標版本的舊清單可能含手動補列或被排除的關卡,首次開啟時重新向遊戲取得
const RAID_CATALOG_VERSION = 1;
const RAID_ELEMENT_NAMES = { 0: "火",1: "水",2: "風",3: "雷",4: "闇",5: "光",6: "無",8: "幻" };
///a_quests 的屬性代碼對應 /a_battles 的敵方屬性名稱
const RAID_ELEMENTS = new Map([
	["flame",0],["water",1],["wind",2],["thunder",3],["darkness",4],["light",5],["nonelemental",6],["phantom",8]
]);
const SEAL_URL = "https://gogopowerrangers.neocities.org/seal";
const SEAL_WEAPONS_PREFIX = "seal:weapons:";
const SEAL_TRANSFER_MS = 120000;//未領取的武器資料兩分鐘後失效
const GAME_TOP_PATH = "/front/cocos2d-proj/components-pc/top/app.html";
const GAME_APP_PATH = "/front/cocos2d-proj/components-pc/game/app.html";
const GAME_FRAME_URLS = new Set([
	"https://gnkh-api-r.prod.nkh.dmmgames.com/front/nutaku_main_pc.html",
	"https://d2bqgmeis0s2xb.cloudfront.net/",
	"https://du5e2cube3h3c.cloudfront.net/",
    "https://osapi.dmm.com/gadgets/ifr",
    "https://osapi.games.dmm.com/gadgets/ifr",
	"https://osapi.johren.net/gadgets/ifr"
]);
const GAME_FRAME_ORIGINS = new Set(Array.from(GAME_FRAME_URLS,url => new URL(url).origin));
const GAME_CONTENT_ORIGINS = new Set([
	"https://r.kamihimeproject.net",
	"https://g.kamihimeproject.net",
	"https://gskh-api-r-zh.prod.skh.johren.games",
	"https://gskh-api-g-zh.prod.skh.johren.games",
	"https://d2bqgmeis0s2xb.cloudfront.net",
	"https://du5e2cube3h3c.cloudfront.net",
	"https://gnkh-api-r.prod.nkh.dmmgames.com"
]);
const GAME_PORTAL_PLATFORMS = new Map([
	["https://play.games.dmm.co.jp","dmm"],
	["https://play.games.dmm.com","dmm"],
	["https://www.ero-labs.com","ero-labs"],
	["https://www.johren.games","johren"],
	["https://www.nutaku.net","nutaku"]
]);
const GAME_PLATFORM_BY_ORIGIN = new Map([
	...GAME_PORTAL_PLATFORMS,
    ["https://osapi.dmm.com", "dmm"],
    ["https://osapi.games.dmm.com", "dmm"],
	["https://r.kamihimeproject.net","dmm"],
	["https://g.kamihimeproject.net","dmm"],
	["https://d2bqgmeis0s2xb.cloudfront.net","ero-labs"],
	["https://du5e2cube3h3c.cloudfront.net","ero-labs"],
	["https://osapi.johren.net","johren"],
	["https://gskh-api-r-zh.prod.skh.johren.games","johren"],
	["https://gskh-api-g-zh.prod.skh.johren.games","johren"],
	["https://gnkh-api-r.prod.nkh.dmmgames.com","nutaku"]
]);
const GAME_FRAME_MESSAGE_CHANNEL = "promiscuous-kamihime";
const gameStorage = createGameStorage();
//控制面板與遊戲框架共用的延遲欄位,時間一律以毫秒儲存,寫入使用秒的欄位時才換算
//key 是固定的遊戲欄位路徑,未指定 ms 的項目留空沿用遊戲設定,referenceMs 是本機遊戲備份的原值,只用於顯示
//ms 是還原全部預設會填入的值,含 0 的欄位也必填,標籤顯示預設值,與遊戲原值不同時並列兩者
//seconds 為 true 才在寫入遊戲時把毫秒除以 1000
//一般欄位從 kh 尋找,Raid 欄位從功績指令原型尋找,hook 為 true 的欄位由攔截函式在執行時讀取
//下列標記說明勾選略過共用動畫等待後的效果,依 Game/components-pc/game/build/js/min.js 的呼叫方式判定
//(略過)送進 khutil.getPromiseToDelayAnimation 的等待時間改為 0,動畫和結束事件仍照常執行
//(保留)由 Cocos 動作、Q.delay 或其他計時器控制,仍使用設定值
//(部分略過)同一欄位同時控制動畫和共用等待,只有後者改為 0
const ANIMATION_DELAY_GROUPS = [
	{ title: "基本",note: "強化與突破填 0 時,開始前仍會等待 1 毫秒。",fields: [
		//(略過)完整進場流程會用三次,分別在敵方開始進場前、我方開始進場前,以及兩隊都開始進場後
		{ label: "進場等待",key: "BattleWorld.prototype.ENTER_BATTLE_ANIMATION_DELAY",ms: 100,referenceMs: 600 },
		//(保留)召喚幻獸時我方角色先淡出,召喚演出後再淡入,兩段各用這個時間
		{ label: "幻獸淡入淡出",key: "Summon.prototype.FADE_SPEED",ms: 100,referenceMs: 300,seconds: true },
		//(保留)我方角色沒有專屬出場動畫(APPEAR)時,使用這個時間移動到戰鬥位置
		{ label: "我方進場",key: "Character.prototype.ENTER_BATTLE_ANIMATION_SPEED",ms: 100,referenceMs: 300,seconds: true },
		//(保留)敵人沒有 APPEAR 時的移入時間,敵我雙方每名角色開始進場後另有 100 ms 共用等待,勾選會略過這段等待
		{ label: "敵方進場",key: "Enemy.prototype.ENTER_BATTLE_ANIMATION_SPEED",ms: 100,referenceMs: 300,seconds: true },
		//(保留)我方面板的 HP、Burst、護盾條與數字從舊值變到新值的動畫時間
		{ label: "我方狀態條",key: "CHARACTER_PANEL_BAR_ANIMATION_DURATION",ms: 100,referenceMs: 100,seconds: true },
		//(部分略過)敵方 HP 與模式槽等條形動畫照常播放,SetEnemyModeGauge 一般更新後另等相同時間,只有這段等待會略過
		{ label: "敵方狀態條",key: "ENEMY_STATUS_BAR_ANIMATION_DURATION",ms: 80,referenceMs: 80,seconds: true },
		//(保留)戰鬥單位陣亡時,角色從畫面淡出所需的時間
		{ label: "陣亡淡出",key: "AVATAR_DIE_FADEOUT_DELAY_TIME",ms: 100,referenceMs: 500,seconds: true },
		//(略過)關卡進度畫面淡入後,等這段時間才繼續播放暫停中的進度動畫
		{ label: "進度條等待",key: "StageProgress.prototype.ANIMATION_START_DELAY",ms: 100,referenceMs: 200,seconds: true },
		//(保留)切換關卡時,進度畫面從透明到完全顯示的時間
		{ label: "進度條淡入",key: "StageProgress.prototype.FADE_IN_SPEED",ms: 100,referenceMs: 500,seconds: true },
		//(保留)進度動畫結束後,進度畫面與背景遮罩一起淡出的時間
		{ label: "進度條淡出",key: "StageProgress.prototype.FADE_OUT_SPEED",ms: 100,referenceMs: 500,seconds: true },
		//(保留)強化的開始等待與播放耗時估算,遊戲以 Q.delay 等待,300 毫秒是 enh_start 前的原始等待
		{ label: "強化動畫",key: "enhanceDelayMs",ms: 50,referenceMs: 300,hook: true },
		//(保留)突破的開始等待與播放耗時估算,300 毫秒是 evo_start 前的原始等待,不含遊戲另加的時間
		{ label: "突破動畫",key: "evolveDelayMs",ms: 50,referenceMs: 300,hook: true },
		//(略過)呼叫共用等待時,只有省略時間或傳入 undefined 才使用此值,明確傳入的 0 或其他毫秒數會優先採用
		{ label: "預設等待",key: "defaultDelayMs",ms: 1000,referenceMs: 1000,hook: true }
	] },
	//前三項的 Q.delay 只控制提示播出後的流程等待,提示動畫本身的長度由遊戲資源決定
	{ title: "回合與動作",fields: [
		//(保留)播放玩家回合提示後,以 Q.delay 延後下一步,原值 0 仍會顯示提示
		{ label: "玩家提示",key: "Turn.prototype.PLAYER_ANIMATION_TIMER",referenceMs: 0 },
		//(保留)顯示目前回合編號後,遊戲等待多久才繼續處理戰鬥流程
		{ label: "回合數提示",key: "Turn.prototype.TURN_ANIMATION_TIMER",referenceMs: 300 },
		//(保留)播放敵方回合提示後,到繼續執行敵方行動前的等待時間
		{ label: "敵方回合",key: "Turn.prototype.ENEMY_ANIMATION_TIMER",referenceMs: 300 },
		//(保留)內建自動戰鬥在關卡結束後,延後模擬點擊 NEXT 按鈕的時間
		{ label: "自動下一關",key: "AutoScenario.Next.prototype.MOVE_TO_NEXT_STAGE_DELAY_MS",referenceMs: 500 },
		//(保留)換位時先從原位置淡出,調整隊列後再從新位置淡入,兩段各用這個時間
		{ label: "換位淡入淡出",key: "BattleCommand.MoveAvatar.prototype.FADE_SPEED",referenceMs: 200,seconds: true },
		//(保留)復活角色與重新排位後需再次顯示的隊員各自淡入的時間,復活特效的間隔另設
		{ label: "復活淡入",key: "BattleCommand.Revive.prototype.FADE_SPEED",referenceMs: 200,seconds: true },
		//(保留)掩護者跳到指定位置的動作時間,遊戲在 jumpTo 完成後繼續
		{ label: "掩護跳位",key: "BattleUnit.prototype.COVER_ANIMATION_SPEED",referenceMs: 100,seconds: true },
		//(保留)戰鬥訊息視窗 ResultWindow 顯示技能名稱與效果後,最多停留多久才自動隱藏
		{ label: "訊息停留",key: "ResultWindow.prototype.MAX_SHOW_MESSAGE_TIME",referenceMs: 2000 },
		//(保留)劇情播放結束後,由劇情播放器的 startTimer 計時,到期自動離開劇情
		{ label: "劇情結尾轉場",key: "scenario.Scene.prototype.AUTO_TRANSITION_WAIT_TIME",referenceMs: 1000 }
	] },
	//治療、復活及狀態特效共用 _playVisualEffects,只有依序播放且間隔大於 0 才呼叫共用等待
	//標記為 SIMULTANEOUS 的特效會同時開始,略過間隔也不會代替特效結束回呼
	{ title: "戰鬥演出",fields: [
		//(略過)戰鬥開始時,播放 START 特效前的等待,特效本身仍會播放
		{ label: "START 等待",key: "StartAnimation.prototype.ANIMATION_START_DELAY",referenceMs: 100,seconds: true },
		//(略過)播放 Boss 登場特效前的等待,與敵人移入戰鬥位置的動作時間分開
		{ label: "Boss 登場",key: "BossAnimation.prototype.ANIMATION_START_DELAY",referenceMs: 100,seconds: true },
		//(略過)角色開始擺出勝利姿勢後、勝利畫面清理後各等待一次,需要點擊確認時仍須完成操作
		{ label: "勝利演出",key: "BattleCommand.Win.prototype.WIN_COMMAND_DELAY",referenceMs: 500 },
		//(略過)更新敵方充能珠數或上限後,到顯示戰鬥訊息前的等待,數量與上限都沒變時直接顯示
		{ label: "敵方充能珠",key: "BattleCommand.SetEnemyChargeTurn.prototype.CHARGE_TURN_COMMAND_DELAY",referenceMs: 500 },
		//(略過)依序播放治療特效時,前一個特效開始後到下一個特效開始前的間隔
		{ label: "治療特效",key: "BattleCommand.Heal.prototype.VISUAL_EFFECT_SEQUENCE_SPEED",referenceMs: 200 },
		//(略過)依序播放復活特效時的啟動間隔,角色本身仍按復活淡入顯示
		{ label: "復活特效",key: "BattleCommand.Revive.prototype.VISUAL_EFFECT_SEQUENCE_SPEED",referenceMs: 200 },
		//(略過)依序播放新增狀態的特效時,兩次啟動之間的間隔,狀態持續回合數不變
		{ label: "套用狀態",key: "BattleCommand.ApplyStatus.prototype.APPLY_SPEED",referenceMs: 300 },
		//(略過)依序播放解除狀態的特效時的啟動間隔,沒有對應動畫時,遊戲會直接移除狀態
		{ label: "移除狀態",key: "BattleCommand.RemoveStatus.prototype.REMOVE_SPEED",referenceMs: 300 }
	] },
	//進入 Raid 後才由 battleRaidPointsDelay() 取得原型,指令等待與畫面顯示並行計時
	//畫面依序淡入、停留、淡出,調整指令等待不會改變這三段的長度
	{ title: "Raid 功績",raid: true,fields: [
		//(略過)功績指令交回控制權前的等待,腳本預設 0,下一個指令可在功績提示仍顯示時開始
		{ label: "指令等待",key: "COMMAND_DURATION",ms: 0,referenceMs: 1000 },
		//(保留)功績圖示與數字淡入完成後,透過 Q.delay 等待到開始淡出的時間
		{ label: "功績停留",key: "VISIBLE_DURATION",ms: 100,referenceMs: 1000 },
		//(保留)功績圖示與加分數字一起從透明變成可見的時間
		{ label: "功績淡入",key: "FADE_IN_SPEED",ms: 100,referenceMs: 100,seconds: true },
		//(保留)停留結束後,功績圖示與數字一同淡出的時間,完成後才移除節點
		{ label: "功績淡出",key: "FADE_OUT_SPEED",ms: 100,referenceMs: 1000,seconds: true }
	] }
];
/**
 * @description 表單送出與讀取儲存值時共用的檢查,範圍上限採有號 32 位元計時器的最大毫秒數
 * @param {number} value - 0 是有效設定,空白數字欄位讀出的 NaN、負數及小數都不採用
 * @returns {boolean} 是否可作為延遲毫秒數
 */
function isAnimationDelayMs(value) {
	return Number.isInteger(value) && value >= 0 && value <= 2147483647;
}
/**
 * @description 依欄位表逐項取值,忽略舊設定中的多餘鍵,單一欄位損壞不影響其他欄位
 * @param {Object|null} [saved] - 省略時讀取目前平台的紀錄,傳入新值可即時更新,傳 null 則產生預設草稿
 * @returns {Object} 必填欄位缺值時使用 ms,進階欄位缺值時保留 undefined,讓遊戲沿用或還原原值
 */
function readAnimationDelays(saved = gameStorage.getValue("animationDelays")) {
	const delays = {};
	for (const { fields } of ANIMATION_DELAY_GROUPS) {
		for (const { key,ms } of fields) {
			const value = saved?.[key];
			delays[key] = isAnimationDelayMs(value) ? value : ms;
		}
	}
	return delays;
}

//開場模式由外框設定、遊戲頁套用,-1 保留進場時的狀態,0 關閉遊戲內建 AUTO,兩者不可混用
const BATTLE_AUTO_STATES = new Map([[-1,"維持原狀"],[0,"手動／自訂"],[1,"綠自動(普攻)"],[2,"紅自動(含技能)"]]);
//state 沿用原有開場預設,省略代表不切換,preferCustom 只在(自動攻擊)開啟時優先使用腳本戰法
const BATTLE_AUTO_MODE_GROUPS = [
	{ title: "一般",rows: [
		{ key: "main",label: "主線",state: 1 },
		{ key: "free",label: "自由關卡" },
		{ key: "daily",label: "每日關卡",state: 1 },
		{ key: "accessory",label: "飾品關卡",state: 2 },
		{ key: "solo",label: "單人(神想,挑戰,伏魔...)",preferCustom: true },
		{ key: "weapon_break",label: "兵仗" },
		{ key: "epic",label: "史詩關卡" },
		{ key: "guerrilla",label: "游擊關卡" },
		{ key: "mission",label: "任務關卡" },
		{ key: "rescue_release",label: "救援解放" }
	]},
	{ title: "Raid",raid: true,rows: [
		{ key: "eventRaidLow",label: "活動 Raid · Lv.109 以下",state: 1 },
		{ key: "eventRaidHigh",label: "活動 Raid · Lv.110 以上",state: 2 }
	]},
	{ title: "公會",rows: [
		{ key: "seraphLow",label: "煉獄主戰 · Lv.249 以下",state: 1 },
		{ key: "seraphHigh",label: "煉獄主戰 · Lv.250 以上",state: 2,preferCustom: true },
		{ key: "seraphUnknown",label: "煉獄主戰 · 等級未知" },
		{ key: "event_union_throne_raid",label: "煉獄十字架",state: 1 },
		{ key: "event_union_demon_raid",label: "公會戰 · Demon" },
		{ key: "event_union_lilim_raid",label: "公會戰 · Lilim" },
		{ key: "union_summit_event_raid",label: "巔峰賽" }
	]},
	{ title: "活動",rows: [
		{ key: "event",label: "降臨戰" },
		{ key: "event_conex",label: "劇情活動" },
		{ key: "event_main",label: "活動主線" },
		{ key: "event_story_battle",label: "活動劇情戰鬥" },
		{ key: "event_solo_challenge",label: "活動單人挑戰" },
		{ key: "event_limited_quest",label: "期間限定關卡" },
		{ key: "scoreattack",label: "戰技競技會" },
		{ key: "tower_event",label: "塔活動" },
		{ key: "reprint_heroic",label: "復刻 Heroic" },
		{ key: "assault_stone_event",label: "魔水晶" }
	]},
	{ title: "其他",rows: [
		{ key: "orc_quest",label: "獸人戰" },
		{ key: "king_orc_quest",label: "獸人王" },
		{ key: "common_orc_quest",label: "常設獸人戰" },
		{ key: "common_king_orc_quest",label: "常設獸人王" },
		{ key: "extreme_quest",label: "Extreme" },
		{ key: "carnaval_quest",label: "Carnaval" },
		{ key: "sparta_camp_quest",label: "斯巴達訓練營" },
		{ key: "other",label: "其他未分類戰鬥" }
	]}
];
const BATTLE_AUTO_ROWS = new Map(BATTLE_AUTO_MODE_GROUPS.flatMap(group => group.rows.map(row => [row.key,row])));

/** @description 一般 Raid 共用 PUBLIC 的屬性與等級組合,資料不完整時沿用等級區間,不把缺值當成火屬性 */
function getRaidAutoModeRow(element,level) {
	const pair = getRaidPair(element,level);
	const legacyKey = level < 90 ? "raidLow" : level < 160 ? "raidMid" : "raidHigh";
	return {
		key: pair ? "raid:" + raidElementLevelKey(pair) : legacyKey,legacyKey,
		state: level < 90 ? 1 : 2,preferCustom: level >= 160
	};
}

/** @description 只用舊版開場清單快取轉換已儲存的選項,開戰時不查清單,也不依關卡編號判斷 */
function migrateRaidAutoModes() {
	const saved = gameStorage.getValue("battleAutoModes");
	if (!saved || !Object.keys(saved).some(key => /^raid:\d+$/.test(key))) return;
	const snapshot = gameStorage.getValue("battleAutoRaidCatalog");
	if (snapshot?.version !== RAID_CATALOG_VERSION || !Array.isArray(snapshot.quests)) return;
	let modes;
	const choices = new Map();
	for (const quest of snapshot.quests) {
		if (quest?.id == null) continue;
		const oldKey = "raid:" + quest.id;
		if (!Object.hasOwn(saved,oldKey)) continue;
		const { key,legacyKey } = getRaidAutoModeRow(quest.element,quest.level);
		if (key === legacyKey) continue;
		modes ??= { ...saved };
		delete modes[oldKey];
		//已有新設定時優先保留,多筆舊設定合併後若互相衝突,就沿用該等級的預設
		if (Object.hasOwn(saved,key)) continue;
		const value = saved[oldKey];
		choices.set(key,choices.has(key) && choices.get(key) !== value ? undefined : value);
	}
	if (!modes) return;//快取缺少對應時保留原值,不在每次載入時重寫設定
	for (const [key,value] of choices) {
		if (value === null || BATTLE_AUTO_STATES.has(value)) modes[key] = value;
	}
	gameStorage.setValue("battleAutoModes",modes);
}

/** @description 一般 Raid 共用屬性與等級設定,活動 Raid 與煉獄保留各自的等級區間 */
function getBattleAutoModeRow(questType,enemyLevel,unionLevel,raidElement) {
	let key = questType;
	switch (questType) {
		case "raid":
			return getRaidAutoModeRow(raidElement,enemyLevel);
		case "event_raid":
		case "raid_event":
			key = enemyLevel < 110 ? "eventRaidLow" : "eventRaidHigh";
			break;
		case "event_union_seraph_raid":
			//煉獄使用加入公會戰時取得的等級,未取得時獨立設定,避免當成低等關卡
			key = unionLevel > 0 ? (unionLevel < 250 ? "seraphLow" : "seraphHigh") : "seraphUnknown";
			break;
		case "epic_battle": key = "epic"; break;
		case "score_attack_event": key = "scoreattack"; break;
		case "quest_story_event": key = "event_conex"; break;
		case "rush_event": key = "orc_quest"; break;
	}
	return BATTLE_AUTO_ROWS.get(key) ?? BATTLE_AUTO_ROWS.get("other");
}

/** @description 只接受已知模式,null 代表沿用會依(自動攻擊)切換的預設,明確指定的 0 仍要保留 */
function readBattleAutoMode(row,saved) {
	const value = saved?.[row.key];
	if (BATTLE_AUTO_STATES.has(value)) return value;
	if (value === null && row.preferCustom) return null;
	if (row.legacyKey && BATTLE_AUTO_STATES.has(saved?.[row.legacyKey])) return saved[row.legacyKey];
	return row.preferCustom ? null : row.state ?? -1;
}

//都跑在Tampermonkey上了,應該不需要再次IIFE吧
//(function() {
onDocumentEnd();
/**
 * @description 同平台的遊戲頁與外框共用設定及指令,Tampermonkey 的鍵以平台為前綴
 */
function createGameStorage() {
	const ancestors = Array.from(window.location.ancestorOrigins ?? []).reverse();
	if (!ancestors.length && window.parent !== window) {
		//無 ancestorOrigins 時,從可讀取的最外層同源頁取得父框架來源
		let frame = window;
		try {
			while (frame.parent !== frame && frame.parent.location.origin === window.location.origin) {
				frame = frame.parent;
			}
		} catch {
			//遇到跨來源父框架,使用目前頁面的 referrer
		}
		if (frame.document.referrer) ancestors.push(new URL(frame.document.referrer).origin);
	}
	const origins = [...ancestors,window.location.origin];
	const platform = origins.map(origin => GAME_PLATFORM_BY_ORIGIN.get(origin)).find(Boolean) ?? window.location.origin;
	const prefix = `platform:${platform}:`;
	//舊機器人、連線狀態與 Firebase 救援端點無法辨識原屬平台,直接從各平台的預設值開始
	const platformOnlyValues = new Set(["autonomousRobot","hideConnectingScreen","firebaseDbUrl"]);
	return {
		getValue(key,defaultValue) {
			const value = GM_getValue(prefix + key);
			if (value !== undefined) return value;
			return platformOnlyValues.has(key) ? defaultValue : GM_getValue(key,defaultValue);
		},
		setValue(key,value) {
			return GM_setValue(prefix + key,value);
		},
		addValueChangeListener(key,callback) {
			return GM_addValueChangeListener(prefix + key,(_key,oldValue,newValue,remote) => {
				callback(key,oldValue,newValue,remote);
			});
		}
	};
}
/** @description 將關卡清單與公開房間的敵方屬性統一為數字,避免空值被視為火屬性 0 */
function getRaidElement(value) {
	const name = String(value ?? "").trim().toLowerCase();
	return RAID_ELEMENTS.get(name) ?? (/^\d+$/.test(name) ? Number(name) : undefined);
}
/** @description 將清單及戰鬥資料轉成相同的敵方屬性與等級,排除無效資料和 Lv.0 的非戰鬥條目 */
function getRaidPair(element,level) {
	element = getRaidElement(element);
	level = Number(level);
	if (!Number.isSafeInteger(element) || element < 0 || !Number.isSafeInteger(level) || level <= 0) return null;
	return {element,level};
}
/** @description PUBLIC、MY RAID 與開場設定共用同一種組合鍵,三者的選擇各自儲存 */
function raidElementLevelKey({element,level}) {
	return `${element}:${level}`;
}
/** @description 僅依遊戲回傳的屬性與等級去重、排序,選單及快取不保留關卡編號 */
function buildRaidOptions(quests) {
	if (!Array.isArray(quests)) return null;
	const options = new Map();
	for (const quest of quests) {
		const pair = getRaidPair(quest?.element,quest?.level);
		if (!pair) continue;
		options.set(raidElementLevelKey(pair),{...pair,title: quest.title || ""});
	}
	if (!options.size) return null;
	return [...options.values()].sort((a,b) => a.element - b.element || a.level - b.level);
}
/** @description 僅重用依遊戲清單建立的快取,保留各模式獨立儲存的勾選 */
function readRaidCatalog(snapshot) {
	return snapshot?.version === RAID_CATALOG_VERSION ? buildRaidOptions(snapshot.quests) : null;
}
/** @description 只在首次取得有效清單時,將舊的嚴格等級上下限轉成勾選項目 */
function initialRaidSelection(catalog,minLevel,maxLevel) {
	return catalog.filter(quest => quest.level > minLevel && quest.level < maxLevel)
		.map(({element,level}) => ({element,level}));
}
/** @description 自開 Raid 沿用 MY RAID 自己的舊範圍,已清空的勾選也視為有效設定 */
function readMyRaidSelection(catalog) {
	const selection = gameStorage.getValue("myRaidElementLevels");
	if (Array.isArray(selection)) return selection;
	if (!catalog?.length) return null;
	const minLevel = gameStorage.getValue("myRaidQuestLevelMin",109);
	const maxLevel = gameStorage.getValue("myRaidQuestLevelMax",160);
	const initial = initialRaidSelection(catalog,minLevel,maxLevel);
	gameStorage.setValue("myRaidElementLevels",initial);
	return initial;
}
/** @description 先以舊快取還原勾選,缺少對應時等候遊戲清單補齊,空陣列表示玩家已清空 */
function readPublicRaidSelection(freshQuests) {
	const selection = gameStorage.getValue("publicRaidElementLevels");
	if (Array.isArray(selection)) return selection;
	const legacyIds = gameStorage.getValue("publicRaidQuestIds");
	if (!Array.isArray(legacyIds)) return null;

	const pending = new Set(legacyIds.map(Number));
	const pairs = new Map();
	const cachedQuests = gameStorage.getValue("publicRaidCatalog")?.quests ?? [];
	for (const quest of [...cachedQuests,...(freshQuests ?? [])]) {
		if (!pending.delete(Number(quest.id))) continue;
		const pair = {element: quest.element,level: quest.level};
		pairs.set(raidElementLevelKey(pair),pair);
	}
	if (pending.size && !freshQuests) return null;
	const migrated = [...pairs.values()];
	gameStorage.setValue("publicRaidElementLevels",migrated);
	return migrated;
}
/**
 * @description 網頁載入後,程式的起點,根據目前的網域名稱判斷應載入哪一個模組
 */
function onDocumentEnd() {
	try {
		const pathname = window.location.pathname;
		//判斷是哪個頁面正在載入程式
		if (window.location.origin === new URL(SEAL_URL).origin && /^\/seal(?:\.html|\/)?$/.test(pathname)) {
			onSealPage();
		} else if (GAME_PORTAL_PLATFORMS.has(window.location.origin)) {
			onPortal();//入口網站頁面
		} else if (pathname === GAME_TOP_PATH) {
			onGameTop();//內嵌遊戲起始頁
		} else if (pathname === GAME_APP_PATH) {
			onGameApp();//內嵌遊戲頁面
		} else if (pathname === "/front/cocos2d-proj/components-pc/scenario/tyrano.html") {
			onGameScenario();//遊戲劇情頁面
		} else if (pathname === "/front/cocos2d-proj/components-pc/scenario/anim-player.html") {
			onLoveScenes();//寢室頁面
		} else if (pathname === "/front/index.html") {
			console.log("FRONT");
		} else {
			const cleanCurrentUrl = window.location.origin + pathname;
			if (GAME_FRAME_URLS.has(cleanCurrentUrl)) {
				onGameFrame();//遊戲框架頁面
			} else{
				console.log("Unknown frame: " + cleanCurrentUrl);
			}
		}
	} catch (error) {
		console.log("onDocumentEnd" + error);
	}
}
/** @description 只在(海豹連結)開啟的分頁補上武器,直接瀏覽網站或開啟分享連結不讀取任何遊戲資料 */
function onSealPage() {
	const match = window.location.hash.match(/^#pk-weapons=([0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12})$/i);
	if (!match || window.self !== window.top) return;
	const key = SEAL_WEAPONS_PREFIX + match[1];
	const payload = GM_getValue(key);
	GM_deleteValue(key);
	//保留海豹表的所有原生參數,讓網址列與網站(產生連結)都不包含一次性識別碼
	history.replaceState(history.state,"",window.location.pathname + window.location.search);
	if (!payload || payload.expires <= Date.now() || !Array.isArray(payload.weapons)) return;
	const weapons = payload.weapons;
	const panel = document.createElement("details");
	panel.id = "pk-seal-weapons";
	const style = document.createElement("style");
	style.textContent = `
		#pk-seal-weapons {width:100%;max-width:1240px;margin:0 0 15px;padding:12px 18px;background:#fff;
			border:1px solid #d5e3e8;border-radius:14px;box-shadow:var(--shadow-sm);color:#334e5c}
		#pk-seal-weapons summary {cursor:pointer;color:#315f72;font-weight:700}
		#pk-seal-weapons input {width:min(100%,340px);margin:12px 0;padding:7px 10px;border:1px solid #b8cfd7;border-radius:7px}
		#pk-seal-weapons div {max-height:48vh;overflow:auto}
		#pk-seal-weapons table {border-collapse:collapse;width:100%;font-size:14px;text-align:left;white-space:nowrap}
		#pk-seal-weapons th,#pk-seal-weapons td {padding:6px 10px;border-bottom:1px solid #e1edf0;text-align:left}
		#pk-seal-weapons th {position:sticky;top:0;background:#e8f5f7;color:#315f72}
		#pk-seal-weapons tbody tr:nth-child(even) {background:#f5fafb}
		#pk-seal-weapons tbody tr:hover {background:#edf7f9}
	`;
	const summary = document.createElement("summary");
	const total = weapons.reduce((sum,weapon) => sum + weapon.count,0);
	summary.textContent = "持有武器　" + weapons.length + " 種・" + total + " 件　(僅本頁顯示)";
	panel.append(summary,style);
	const controls = document.querySelector(".control-panel");
	if (controls) controls.after(panel);
	else document.body.prepend(panel);
	if (!weapons.length) return;

	//等展開時才建立較長的清單,名稱一律用純文字,保留遊戲版的顯示語言
	panel.addEventListener("toggle",() => {
		const search = document.createElement("input");
		search.type = "search";
		search.placeholder = "搜尋名稱、ID、屬性、稀有度或類型";
		search.setAttribute("aria-label","搜尋持有武器");
		const container = document.createElement("div");
		const table = document.createElement("table");
		const header = table.createTHead().insertRow();
		for (const label of ["ID","屬性","稀有度","武器名稱","類型","數量"]) {
			const th = document.createElement("th");
			th.textContent = label;
			header.appendChild(th);
		}
		const body = table.createTBody();
		const rows = weapons.map(weapon => {
			const row = body.insertRow();
			const values = [weapon.id,weapon.element,weapon.rare,weapon.name,weapon.type];
			for (const value of values) row.insertCell().textContent = value;
			row.insertCell().textContent = weapon.count;
			return { row,keywords: values.join(" ").toLowerCase() };
		});
		search.oninput = () => {
			const query = search.value.trim().toLowerCase();
			for (const { row,keywords } of rows) row.hidden = !keywords.includes(query);
		};
		container.appendChild(table);
		panel.append(search,container);
	},{ once: true });
}

/**
 * @description 只把控制台訊息送到已知的父框架來源
 */
function createGameFrameSender() {
	const parentWindow = window.parent;
	let parentOrigin = window.location.ancestorOrigins?.[0];
	if (parentWindow !== window && !parentOrigin) {
		try {
			parentOrigin = parentWindow.location.origin;
		} catch {
			try {
				parentOrigin = new URL(document.referrer).origin;
			} catch {
				//找不到父框架來源時,不傳送控制台訊息
			}
		}
	}
	return message => {
		if (parentWindow !== window && GAME_FRAME_ORIGINS.has(parentOrigin)) {
			parentWindow.postMessage({ ...message,channel: GAME_FRAME_MESSAGE_CHANNEL },parentOrigin);
		}
	};
}
/**
 * @description 驗證允許的遊戲來源及目前的遊戲 iframe
 */
function isTrustedGameMessage(event) {
	if (!event.source || !GAME_CONTENT_ORIGINS.has(event.origin)) return false;
	if (event.data?.channel !== GAME_FRAME_MESSAGE_CHANNEL) return false;

	const gameFrame = document.querySelector("iframe#game");
	if (gameFrame) return event.source === gameFrame.contentWindow;
	//部分入口的 #game 是容器,這時用 iframe 的遊戲頁面網址辨別
	const frame = Array.from(document.querySelectorAll("#game iframe,#game-outer iframe"))
		.find(candidate => candidate.contentWindow === event.source);
	if (!frame) return false;
	try {
		const url = new URL(frame.src,document.baseURI);
		return GAME_CONTENT_ORIGINS.has(url.origin) &&
			(url.pathname === GAME_TOP_PATH || url.pathname === GAME_APP_PATH);
	} catch {
		return false;
	}
}
/**
 * @description 遊戲入口網站頁面程式
 */
function onPortal() {
	init();
	/**
	 * @description 遊戲入口網站載入事件
	 */
	function init() {
		scrollToGameFrame();//網頁滾動至遊戲操作介面
	}
	/**
	 * @description 自動滾動至遊戲介面
	 */
	function scrollToGameFrame() {
		let animationFrame = 0;
		let observedFrame = null;
		let previousBounds = null;
		const documentObserver = new MutationObserver(scheduleScroll);
		const frameObserver = new ResizeObserver(scheduleScroll);
		const timeout = setTimeout(stopObserving,60000);
		//入口可能先插入空白框架,再設定來源或顯示遊戲
		documentObserver.observe(document.documentElement,{
			childList: true,subtree: true,attributes: true,
			attributeFilter: ["id","src","srcdoc","hidden","class","style","width","height"]
		});
		document.addEventListener("load",scheduleScroll,true);
		document.addEventListener("transitionend",scheduleScroll,true);
		window.addEventListener("pagehide",stopObserving,{ once: true });
		scheduleScroll();

		function scheduleScroll() {
			if (!animationFrame) animationFrame = requestAnimationFrame(checkGameFrame);
		}

		function stopObserving() {
			documentObserver.disconnect();
			frameObserver.disconnect();
			cancelAnimationFrame(animationFrame);
			clearTimeout(timeout);
			document.removeEventListener("load",scheduleScroll,true);
			document.removeEventListener("transitionend",scheduleScroll,true);
			window.removeEventListener("pagehide",stopObserving);
		}

		function checkGameFrame() {
			animationFrame = 0;
			const { frame,bounds } = findGameFrame();
			if (frame !== observedFrame) {
				frameObserver.disconnect();
				if (frame) frameObserver.observe(frame);
				observedFrame = frame;
				previousBounds = null;
			}
			if (!bounds) {
				previousBounds = null;
				return;
			}
			//等連續兩次繪製的幾何相同,避免入口重排時捲到過期的位置
			if (!previousBounds || bounds.top !== previousBounds.top || bounds.left !== previousBounds.left ||
				bounds.width !== previousBounds.width || bounds.height !== previousBounds.height) {
				previousBounds = bounds;
				scheduleScroll();
				return;
			}
			stopObserving();
			//scrollIntoView 也會捲動包住遊戲的內層容器
			frame.scrollIntoView({ behavior: "instant",block: "start",inline: "nearest" });
		}

		function findGameFrame() {
			let pendingFrame = null;
			let fallback = null;
			for (const frame of document.querySelectorAll("iframe[src]:not([srcdoc])")) {
				const src = frame.getAttribute("src")?.trim();
				if (!src) continue;
				let url;
				try {
					url = new URL(src,document.baseURI);
				} catch {
					continue;
				}
				if (url.protocol !== "https:" && url.protocol !== "http:") continue;
				const knownSource = GAME_FRAME_URLS.has(url.origin + url.pathname) ||
					(GAME_CONTENT_ORIGINS.has(url.origin) && (url.pathname === GAME_TOP_PATH || url.pathname === GAME_APP_PATH));
				if (!knownSource && !frame.closest("#game_frame,iframe#game")) continue;

				const bounds = frame.getBoundingClientRect();
				const visible = frame.checkVisibility?.({ opacityProperty: true,visibilityProperty: true }) ??
					(getComputedStyle(frame).visibility === "visible");
				if (!visible || !bounds.width || !bounds.height) {
					pendingFrame ??= frame;
					continue;
				}
				if (knownSource) return { frame,bounds };
				fallback ??= { frame,bounds };
			}
			return fallback ?? { frame: pendingFrame,bounds: null };
		}
	}
}
/**
 * @description Game top page initialization script using Cocos2d engine.
 */
function onGameTop() {
	const sendGameFrameMessage = createGameFrameSender();
	let _startTime = 0;
	let _loadStartTime = 0;

	init();
	/**
	 * @description Initializes the game top page and sets the load start time.
	 */
	function init() {
		_loadStartTime = Date.now();
		setTimeout(onGameTopLoad,500);
	}
	/**
	 * @description Checks if the game top page has loaded. Waits until the scene is running.
	 * Triggers a timeout error if it takes longer than 60 seconds.
	 */
	function onGameTopLoad() {
		try {
			if (Date.now() - _loadStartTime > 60000) {
				debugLog("[Error] onGameTopLoad: Game scene loading timed out after 60 seconds.");
				return;
			}
			if (typeof cc === 'undefined' || !cc?.director?.getRunningScene?.()) {
				setTimeout(onGameTopLoad,500);
				return;
			}
			_startTime = Date.now();
			setTimeout(executeGameStart,2000);
		} catch(error) {
			debugLog("onGameTopLoad: " + error);
		}
	}
	/**
	 * @description Automatically attempts to click the game start button within a 10-second window.
	 */
	async function executeGameStart() {
		try{
			const elapsedTime = Date.now() - _startTime;
			if (elapsedTime > 10000) return;

			const currentScene = typeof cc === 'undefined' ? null : cc?.director?.getRunningScene?.();
			if (currentScene) {
				const btnGameStart = currentScene.seekWidgetByName("top_btn_gamestart_mouse_over");
				if (btnGameStart) {
					debugLog("touch the start button");
					await simulateTouch(btnGameStart);
				}
			}
			setTimeout(executeGameStart,1000);
		} catch(error) {
			debugLog("executeGameStart: " + error);
		}
	}
	/**
	 * @description Sends log messages to the parent window for display.
	 * @param {string} msg - The message to be logged.
	 */
	function debugLog(msg) {
		sendGameFrameMessage({ type: "game_log",message: String(msg ?? "") });
	}
	/**
	 * @description Simulates a touch/click event on a given UI button widget.
	 * @param {Object} button - The target button component to be clicked.
	 */
	async function simulateTouch(button) {
		try {
			const mockTouch = {
				getLocation: () => ({ x: 0,y: 0 }),//回傳模擬觸控目前的座標
				getStartLocation: () => ({ x: 0,y: 0 }),//回傳模擬觸控起始的座標
				getID: () => 0//回傳模擬觸控的識別碼
			};
			const mockEvent = {};
			button._pushDownEvent(mockTouch,mockEvent);
			button._releaseUpEvent(mockTouch,mockEvent);
		} catch (error) {
			debugLog("simulateTouch: " + error);
		}
	}
}
/**
 * @description 遊戲框架頁面邏輯,包含建立 UI 面板與接收外部訊號
 */
function onGameFrame() {
	migrateRaidAutoModes();
	/** @type {HTMLElement[]} 要鎖定的任務動作按鈕 */
	let _actionButtonsToLock = [];
	/** @type {HTMLInputElement|null} 場景顯示文字框 */
	let _stateSceneInput = null;
	/** @type {HTMLInputElement|null} 關卡顯示文字框 */
	let _stateQuestInput = null;
	/** @type {HTMLInputElement|null} 回合顯示文字框 */
	let _stateTurnInput = null;
	/** @type {HTMLElement|null} 除錯區容器 */
	let _debugWrapper = null;
	/** @type {HTMLElement|null} 功能介面主體容器 */
	let _uiContainer = null;
	/** @type {HTMLElement|null} LOG 區塊容器 */
	let _debugLogBox = null;
	/** @type {HTMLElement|null} 顯示除錯拖曳區 */
	let _dragTitle1 = null;
	/** @type {HTMLElement|null} 功能介面拖曳區 */
	let _dragTitle2 = null;
	/** @type {HTMLElement|null} Connecting 的顯示元件 */
	let _shieldElement = null;
	/** @type {HTMLInputElement|null} 測試訊息輸入框 */
	let _firebaseMsgInput = null;
	/** @type {HTMLSelectElement|null} 機器人選單 */
	let _autonomousRobotSelect = null;

	init();//程式進入點
	/**
	 * @description 執行遊戲框架的初始化步驟
	 */
	async function init() {
		await buildDebugLogPanel();//建立面板1,除錯LOG
		await buildControlPanel();//建立面板2,遊戲功能
		await setupGameMessageListener();//接收來至遊戲的訊號
		await initConnectingObserver();//監聽Connecting畫面
		await hideConnectingScreen();//不顯示Connecting畫面功能初始化
		if (gameStorage.getValue("noConnectingEnabled",false)) toggleConnectingKiller(true);
		const defaultSize = "960x640";
		const savedSize = gameStorage.getValue("gameScreenSize",defaultSize);
		const [width,height] = savedSize.split("x");
		await adjustGameScreenSize(`${width}px`,`${height}px`);
		await updateUIPositions();//設定面板位置
		//window.addEventListener("resize",updateUIPositions);
	}
	/**
	 * @description 接收來自遊戲內部的 postMessage 訊號
	 */
	async function setupGameMessageListener() {
		try {
			//接收來自遊戲的訊號
			window.addEventListener("message",e => {
				if (!isTrustedGameMessage(e)) return;
				const { type,message,lock } = e.data;
				switch (type) {
					case "action_lock":{
						if (typeof lock !== "boolean") return;
						_actionButtonsToLock.forEach(btn => {
							btn.disabled = lock;//停用/啟用按鈕
							if (lock) {
								btn.style.opacity = "0.4";//變灰暗
								btn.style.pointerEvents = "none";//徹底無法點擊
							} else {
								btn.style.opacity = "1";//恢復亮度
								btn.style.pointerEvents = "auto";//恢復點擊
							}
						});
						break;}
					case "game_scene":{
						if (_stateSceneInput && typeof message === "string") {_stateSceneInput.value = message;}
						break;}
					case "game_quest":{
						if (_stateQuestInput && typeof message === "string") {_stateQuestInput.value = message;}
						break;}
					case "game_turn":{
						if (_stateTurnInput && typeof message === "string") {_stateTurnInput.value = message;}
						break;}
					case "game_log":{
						if (!_debugLogBox || typeof message !== "string") return;
						let line = document.createElement("div");
						line.textContent = message;
						_debugLogBox.appendChild(line);
						//超過200行自動移除舊行
						while (_debugLogBox.children.length > 200) {
							_debugLogBox.removeChild(_debugLogBox.firstChild);
						}
						//滾動至底部
						_debugLogBox.scrollTop = _debugLogBox.scrollHeight;
						break;}
					case "game_bot_interrupt":{
						if (_autonomousRobotSelect) {
							_autonomousRobotSelect.value = "none";
							gameStorage.setValue("autonomousRobot","none");
						}
						break;}
				}
			});
		} catch (error) {
			_debugLogBox.appendChild(document.createTextNode("\n" + error));
		}
	}
	/**
	 * @description 寫入訊息至除錯面板
	 * @param {string} message - 要顯示的文字
	 */
	function appendDebugLog(message) {
		let line = document.createElement("div");
		line.textContent = message;
		_debugLogBox.appendChild(line);
	}
	/**
	 * @description 建立 LOG 顯示區面板
	 * @returns {Promise<void>}
	 */
	async function buildDebugLogPanel() {
		try {
			_debugWrapper = document.createElement("div");
			_debugWrapper.style.cssText = `
				position: fixed; z-index: 999999;
				width: 1000px; height: 98px; max-width: calc(100vw - 24px);
				display: flex; background: rgba(18,18,22,0.94); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
				border: 1px solid rgba(255,200,0,0.35); border-radius: 8px;
				box-shadow: 0 8px 32px rgba(0,0,0,0.5);
				font-family: -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
				box-sizing: border-box; overflow: hidden;
			`;
			document.body.appendChild(_debugWrapper);
			//控制台欄位
			const debugRightPanel = document.createElement("div");
			debugRightPanel.style.cssText = `
				width: 100px; height: 100%; padding: 6px 12px;
				display: flex; flex-direction: column; justify-content: space-between;
				box-sizing: border-box; background: rgba(25,25,30,0.4);
				border-right: 1px solid rgba(255,200,0,0.2);
				user-select: none;
			`;
			_debugWrapper.appendChild(debugRightPanel);
			//Log區欄位
			_debugLogBox = document.createElement("div");
			_debugLogBox.style.cssText = `
				flex: 1; height: 100%; min-width: 0;
				color: #e0e0e3; font-family: 'SF Mono',Monaco,Consolas,'Courier New',monospace; font-size: 11px;
				overflow-y: auto; padding: 6px 12px;
				line-height: 1.4; white-space: pre-wrap; box-sizing: border-box;
			`;
			_debugWrapper.appendChild(_debugLogBox);

			const resizer = document.createElement("div");
			resizer.style.cssText = `
				position: absolute; right: 0; bottom: 0; width: 14px; height: 14px;
				cursor: se-resize; z-index: 1000000;
				background: linear-gradient(135deg,transparent 50%,rgba(255,200,0,0.4) 50%);
				border-bottom-right-radius: 8px;
			`;
			_debugWrapper.appendChild(resizer);

			resizer.addEventListener("mousedown",(e) => {
				//按住調整把手時記錄日誌面板尺寸並開始追蹤拖曳
				e.preventDefault();
				e.stopPropagation();
				const startWidth = _debugWrapper.offsetWidth;
				const startHeight = _debugWrapper.offsetHeight;
				const startX = e.clientX;
				const startY = e.clientY;
				const isBottomDocked = (_debugWrapper.style.bottom === "0px");
				//依滑鼠位移調整日誌面板尺寸,並處理底部停靠時的高度方向
				function onMouseMove(me) {
					const deltaX = me.clientX - startX;
					const deltaY = me.clientY - startY;
					_debugWrapper.style.width = Math.max(320,startWidth + deltaX) + "px";
					if (isBottomDocked) {
						_debugWrapper.style.height = Math.max(60,startHeight - deltaY) + "px";
					} else {
						_debugWrapper.style.height = Math.max(60,startHeight + deltaY) + "px";
					}
				}
				//放開滑鼠後移除尺寸調整期間註冊的事件監聽
				function onMouseUp() {
					document.removeEventListener("mousemove",onMouseMove);
					document.removeEventListener("mouseup",onMouseUp);
				}
				document.addEventListener("mousemove",onMouseMove);
				document.addEventListener("mouseup",onMouseUp);
			});
			//雙擊左欄自動全選文字
			_debugLogBox.addEventListener("dblclick",() => {
				const range = document.createRange();
				range.selectNodeContents(_debugLogBox);
				const selection = window.getSelection();
				selection.removeAllRanges();
				selection.addRange(range);
			});
			//標題
			const rightRow1 = document.createElement("div");
			rightRow1.style.cssText = `display: flex; align-items: center; justify-content: space-between; width: 100%;`;
			_dragTitle1 = document.createElement("div");
			_dragTitle1.innerHTML = "CONSOLE";
			_dragTitle1.style.cssText = `color: #FFC800; font-size: 10px; font-weight: 800; letter-spacing: 0.5px;cursor: move;`;
			rightRow1.appendChild(_dragTitle1);
			//拖曳功能
			makeDraggable(rightRow1,_debugWrapper);

			debugRightPanel.appendChild(rightRow1);
			//檢視傳輸開關
			const rightRow2 = document.createElement("div");
			rightRow2.style.cssText = `display: flex; align-items: center; justify-content: flex-start; width: 100%; gap: 2px;`;
			const packetLogCheckbox = document.createElement("input");
			packetLogCheckbox.type = "checkbox";
			packetLogCheckbox.checked = gameStorage.getValue("isPacketLoggingEnabled",false);
			const packetLogLabel = createToggleSwitch(packetLogCheckbox,"傳輸",function() {
				gameStorage.setValue("isPacketLoggingEnabled",this.checked);
			});
			//微調開關尺寸與外觀
			packetLogLabel.style.fontSize = "9px";
			packetLogLabel.style.color = "#ccc";
			packetLogLabel.style.gap = "6px";
			packetLogLabel.style.width = "auto";
			packetLogLabel.style.height = "auto";
			rightRow2.appendChild(packetLogLabel);

			debugRightPanel.appendChild(rightRow2);
			//清空LOG按鈕
			const rightRow3 = document.createElement("div");
			rightRow3.style.cssText = `display: flex; width: 100%;`;
			const clearLogBtn = document.createElement("button");
			clearLogBtn.textContent = "Clear Log";
			clearLogBtn.style.cssText = `
				width: 100%; padding: 5px 0; cursor: pointer;
				background: rgba(255,159,10,0.04);
				color: #ffb340;
				border: 1px solid rgba(255,159,10,0.25);
				border-radius: 5px;
				font-size: 10px;
				font-weight: 700;
				letter-spacing: 0.8px;
				font-family: inherit;
				text-align: center;
				box-sizing: border-box;
				transition: all 0.2s ease;
				line-height: 1.2;
			`;
			/**
			 * @description 滑鼠移入清除按鈕時加亮背景與邊框
			 */
			clearLogBtn.onmouseover = () => {
				clearLogBtn.style.background = "rgba(255,159,10,0.15)";
				clearLogBtn.style.borderColor = "#ff9f0a";
				clearLogBtn.style.color = "#ffffff";
			};
			/**
			 * @description 滑鼠離開清除按鈕時恢復預設配色
			 */
			clearLogBtn.onmouseout = () => {
				clearLogBtn.style.background = "rgba(255,159,10,0.04)";
				clearLogBtn.style.borderColor = "rgba(255,159,10,0.25)";
				clearLogBtn.style.color = "#ffb340";
			};
			/**
			 * @description 清空目前顯示的除錯日誌
			 */
			clearLogBtn.onclick = () => { _debugLogBox.innerHTML = "";};
			rightRow3.appendChild(clearLogBtn);
			debugRightPanel.appendChild(rightRow3);
		} catch (error) {
			console.log("buildDebugLogPanel: " + error);
		}
	}
	/**
	 * @description 建立遊戲功能操作區面板
	 */
	async function buildControlPanel() {
		try {
			_uiContainer = document.createElement("div");
			_uiContainer.setAttribute("style","position:fixed; z-index:99999; background:rgba(18,18,22,0.94); backdrop-filter:blur(20px); -webkit-backdrop-filter:blur(20px); padding:8px; border-radius:10px; color:#f0f0f0; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif; font-size:11px; display:flex; flex-direction:row; gap:0px; box-shadow: 0 8px 32px rgba(0,0,0,0.5); border: 1px solid rgba(255,200,0,0.35); box-sizing:border-box;");
			document.body.appendChild(_uiContainer);
			//左側主面板容器
			const mainPanel = document.createElement("div");
			mainPanel.setAttribute("style","display:flex; flex-direction:column; gap:10px; width:124px; box-sizing:border-box;");
			_uiContainer.appendChild(mainPanel);
			//右側進階延伸區塊
			const advPanel = document.createElement("div");
			advPanel.setAttribute("style","display:none; flex-direction:column; gap:10px; width:136px; box-sizing:border-box; border-left:1px solid rgba(255,200,0,0.2); margin-left:10px; padding-left:10px;");
			_uiContainer.appendChild(advPanel);
			//右側蘿蔔延伸區塊
			const robotPanel = document.createElement("div");
			robotPanel.setAttribute("style","display:none; flex-direction:column; gap:10px; width:136px; box-sizing:border-box; border-left:1px solid rgba(255,200,0,0.2); margin-left:10px; padding-left:10px;");
			_uiContainer.appendChild(robotPanel);
			/**
			 * @description 統一的區塊標題生成函式
			 * @param {string} titleText - 標題名稱
			 * @returns {HTMLElement} 標題元素
			 */
			function createSectionHeader(titleText) {
				const header = document.createElement("div");
				header.setAttribute("style","font-size:10px; color:#FFC800; font-weight:700; border-bottom:1px solid rgba(255,200,0,0.2); padding-bottom:3px; margin-bottom:4px; letter-spacing:1px; display:flex; align-items:center; gap:4px;");
				header.innerHTML = titleText;
				return header;
			}
			/** @constant {string} 統一的下拉選單欄位建構樣式 */
			const rowStyle = "display:flex; align-items:center; justify-content: space-between; width:100%; box-sizing:border-box; height: 22px;";
			/** @constant {string} 下拉選單元件樣式 */
			const selectStyle = "padding: 2px 4px; border: 1px solid rgba(255,200,0,0.25); border-radius: 4px; background: rgba(30,30,35,0.8); color: #fff; font-size: 11px; cursor: pointer; outline: none; font-family: inherit; width: 62px; text-align: center; transition: all 0.2s;";
			/**
			 * @description 套用下拉選單 Hover 效果
			 * @param {HTMLElement} selectEl 
			 */
			function applySelectHoverEffect(selectEl) {
				//滑鼠移入選單時加亮邊框並顯示陰影
			selectEl.onmouseover = function() { this.style.borderColor = "#FFC800"; this.style.boxShadow = "0 0 6px rgba(255,200,0,0.2)"; };
				//滑鼠離開選單時恢復預設邊框並移除陰影
				selectEl.onmouseout = function() { this.style.borderColor = "rgba(255,200,0,0.25)"; this.style.boxShadow = "none"; };
			}
			/** @constant {string} 統一的按鈕樣式 */
			const baseBtnStyle = "padding:5px 0; cursor: pointer; background: linear-gradient(180deg,#2a2a32 0%,#1a1a20 100%); color:#e0e0e0; border:1px solid rgba(255,200,0,0.25); border-radius:4px; font-weight:600; text-align:center; box-sizing:border-box; font-family:inherit; font-size:11px; transition: all 0.2s;";
			/**
			 * @description 套用按鈕 Hover 效果
			 * @param {HTMLElement} btnEl 
			 * @param {boolean} [isPrimary=false] - 是否為主要按鈕
			 */
			function applyButtonHoverEffect(btnEl,isPrimary = false) {
				//滑鼠移入按鈕時依主次樣式加亮按鈕
				btnEl.onmouseover = function() {
					this.style.background = isPrimary ? "linear-gradient(135deg,#FFE066,#FF9500)" : "linear-gradient(180deg,#353540 0%,#202028 100%)";
					this.style.borderColor = "#FFC800";
					this.style.color = isPrimary ? "#000" : "#fff";
					this.style.boxShadow = "0 0 8px rgba(255,200,0,0.4)";
				};
				//滑鼠離開按鈕時恢復對應的主次樣式
				btnEl.onmouseout = function() {
					this.style.background = isPrimary ? "linear-gradient(135deg,#FFC800,#FF9500)" : "linear-gradient(180deg,#2a2a32 0%,#1a1a20 100%)";
					this.style.borderColor = isPrimary ? "none" : "rgba(255,200,0,0.25)";
					this.style.color = isPrimary ? "#111" : "#e0e0e0";
					this.style.boxShadow = isPrimary ? "0 0 8px rgba(255,200,0,0.3)" : "none";
				};
			}
			//速度區
			const speedArea = document.createElement("div");
			_dragTitle2 = createSectionHeader("SPEED");
			speedArea.appendChild(_dragTitle2);
			//拖曳功能
			makeDraggable(_dragTitle2,_uiContainer);
			//引擎速度
			const globalScaleLabel = document.createElement("label");
			globalScaleLabel.setAttribute("style",rowStyle);
			globalScaleLabel.appendChild(document.createTextNode("引擎速度"));
			const globalScaleSelect = document.createElement("select");
			globalScaleSelect.setAttribute("style",selectStyle);
			applySelectHoverEffect(globalScaleSelect);
			const scaleOptions = [1.0,1.5,2.0,8.0,14.0,20.0,100.0];
			const currentSavedScale = gameStorage.getValue("gameTimeScale",1.0);
			scaleOptions.forEach(function(value) {
				//建立遊戲時間倍率選項並選取已儲存的倍率
				const opt = document.createElement("option"); opt.value = value; opt.text = value;
				if (value === currentSavedScale) opt.selected = true;
				globalScaleSelect.appendChild(opt);
			});
			globalScaleLabel.appendChild(globalScaleSelect);
			speedArea.appendChild(globalScaleLabel);
			//將所選遊戲時間倍率存成數值
			globalScaleSelect.onchange = function() {gameStorage.setValue("gameTimeScale",parseFloat(this.value));};
			//FPS 選單,越低的FPS,CPU使用率越低
			const fpsLabel = document.createElement("label");
			fpsLabel.setAttribute("style",rowStyle);
			fpsLabel.appendChild(document.createTextNode("FPS"));
			const fpsSelect = document.createElement("select");
			fpsSelect.setAttribute("style",selectStyle);
			applySelectHoverEffect(fpsSelect);
			const fpsOptions = [144,60,45,30,20,15,10,5];
			const currentSavedFps = gameStorage.getValue("targetFps",30);
			fpsOptions.forEach(function(value) {
				//建立畫面更新率選項並選取已儲存的更新率
				const opt = document.createElement("option"); opt.value = value; opt.text = value;
				if (value === currentSavedFps) opt.selected = true;
				fpsSelect.appendChild(opt);
			});
			fpsLabel.appendChild(fpsSelect);
			speedArea.appendChild(fpsLabel);
			//將所選畫面更新率存成整數
			fpsSelect.onchange = function() {gameStorage.setValue("targetFps",parseInt(this.value,10));};
			//Http的post延遲,原本預設延遲為100ms
			const httpDelayLabel = document.createElement("label");
			httpDelayLabel.setAttribute("style",rowStyle);
			httpDelayLabel.appendChild(document.createTextNode("指令延遲"));
			const httpDelaySelect = document.createElement("select");
			httpDelaySelect.setAttribute("style",selectStyle);
			applySelectHoverEffect(httpDelaySelect);
			const httpDelayOptions = [100,90,80,70,60,50,40,30,20,10,0];
			const currentSavedHttpDelay = gameStorage.getValue("httpDelay",100);
			httpDelayOptions.forEach(function(value) {
				//建立網路請求間隔選項並選取已儲存的間隔
				const opt = document.createElement("option"); opt.value = value; opt.text = value;
				if (value === currentSavedHttpDelay) opt.selected = true;
				httpDelaySelect.appendChild(opt);
			});
			httpDelayLabel.appendChild(httpDelaySelect);
			//將所選網路請求間隔存成整數
			httpDelaySelect.onchange = function() {gameStorage.setValue("httpDelay",parseInt(this.value,10));};
			speedArea.appendChild(httpDelayLabel);
			//攻擊動畫加速,太快會導致戰鬥第二舞台黑畫面
			const animationSpeedLabel = document.createElement("label");
			animationSpeedLabel.setAttribute("style",rowStyle);
			animationSpeedLabel.appendChild(document.createTextNode("戰鬥動畫"));
			const animationSpeedSelect = document.createElement("select");
			animationSpeedSelect.setAttribute("style",selectStyle);
			applySelectHoverEffect(animationSpeedSelect);
			const animationSpeedOptions = [2.3,3.2,10.0,40.0,100.0];
			const currentAnimationSpeed = gameStorage.getValue("animationSpeedFactor",2.3);
			animationSpeedOptions.forEach(function(value) {
				//建立動畫速度選項並選取已儲存的倍率
				const opt = document.createElement("option"); opt.value = value; opt.text = value;
				if (value === currentAnimationSpeed) opt.selected = true;
				animationSpeedSelect.appendChild(opt);
			});
			animationSpeedLabel.appendChild(animationSpeedSelect);
			//將所選動畫倍率存成數值
			animationSpeedSelect.onchange = function() {gameStorage.setValue("animationSpeedFactor",parseFloat(this.value));};
			speedArea.appendChild(animationSpeedLabel);
			/** @description 在指定區塊加入全寬按鍵,交由各視窗設定按鍵文字與開啟事件 */
			function addPanelDialogButton(area) {
				const button = document.createElement("button");
				button.type = "button";
				button.setAttribute("style",baseBtnStyle + "width:100%;margin-top:4px;");
				applyButtonHoverEffect(button);
				area.appendChild(button);
				return button;
			}
			//與引擎速度及戰鬥動畫倍率分開,這個視窗只設定各段演出的時間與共用等待開關
			buildAnimationDelayDialog(addPanelDialogButton(speedArea));

			mainPanel.appendChild(speedArea);
			//遊戲快捷區
			const shortcutArea = document.createElement("div");
			shortcutArea.appendChild(createSectionHeader("SHORTCUT"));
			//建立 4列 × 2欄 的網格佈局
			const buttonGrid01 = document.createElement("div");
			buttonGrid01.setAttribute("style","display:grid; grid-template-columns: 1fr 1fr; gap:4px; width:100%; box-sizing:border-box;");
			shortcutArea.appendChild(buttonGrid01);
			//重新載入遊戲頁面
			const reloadButton = document.createElement("button");
			reloadButton.innerHTML = '重載遊戲';
			reloadButton.setAttribute("style",baseBtnStyle + "background: linear-gradient(135deg,#FFC800,#FF9500); color:#111; border:none; box-shadow: 0 0 8px rgba(255,200,0,0.3);");
			applyButtonHoverEffect(reloadButton,true);
			buttonGrid01.appendChild(reloadButton);
			//送出重新載入遊戲的指令
			reloadButton.onclick = function() {gameStorage.setValue("triggerReload",Date.now());}
			//還原武器幻獸飾品
			const sellItemsButton=document.createElement("button");
			sellItemsButton.innerHTML='還原';
			sellItemsButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(sellItemsButton);
			buttonGrid01.appendChild(sellItemsButton);
			//送出自動回收道具的指令
			sellItemsButton.onclick = function() {gameStorage.setValue("SellItems",Date.now());};
			//清空任務
			const clearMissionsButton=document.createElement("button");
			clearMissionsButton.innerHTML='任務';
			clearMissionsButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(clearMissionsButton);
			buttonGrid01.appendChild(clearMissionsButton);
			//送出領取任務獎勵的指令
			clearMissionsButton.onclick = function() {gameStorage.setValue("ClearMissions",Date.now());};
			//清空禮物箱
			const clearPresentsButton=document.createElement("button");
			clearPresentsButton.innerHTML='禮物箱';
			clearPresentsButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(clearPresentsButton);
			buttonGrid01.appendChild(clearPresentsButton);
			//送出領取禮物的指令
			clearPresentsButton.onclick = function() {gameStorage.setValue("ClearPresents",Date.now());};
			mainPanel.appendChild(shortcutArea);
			//看寢室
			const watchEpisodesButton = document.createElement("button");
			watchEpisodesButton.innerHTML = '看寢室';
			watchEpisodesButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(watchEpisodesButton);
			buttonGrid01.appendChild(watchEpisodesButton);
			//送出自動播放未讀劇情的指令
			watchEpisodesButton.onclick = function() {gameStorage.setValue("watchEpisodes",Date.now());};
			//測試
			const developerTest2Button = document.createElement("button");
			developerTest2Button.innerHTML = '測試';
			developerTest2Button.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(developerTest2Button);
			buttonGrid01.appendChild(developerTest2Button);
			//送出開發測試指令
			developerTest2Button.onclick = function() {gameStorage.setValue("developerTest2",Date.now());};
			//點擊時要鎖定的按鍵,防連點
			_actionButtonsToLock.push(sellItemsButton);
			_actionButtonsToLock.push(clearMissionsButton);
			_actionButtonsToLock.push(clearPresentsButton);
			_actionButtonsToLock.push(watchEpisodesButton);
			_actionButtonsToLock.push(developerTest2Button);
			//自動區
			const autoArea = document.createElement("div");
			autoArea.appendChild(createSectionHeader("AUTO"));
			//自動攻擊勾選框
			const autoAttackCheckbox = document.createElement("input");
			autoAttackCheckbox.type = "checkbox";
			autoAttackCheckbox.checked = gameStorage.getValue("isAutoAttackEnabled",false);
			const autoAttackLabel = createToggleSwitch(autoAttackCheckbox,"自動攻擊",function() {
				gameStorage.setValue("isAutoAttackEnabled",this.checked);
			});
			autoArea.appendChild(autoAttackLabel);
			//自動選支援幻獸與戰鬥隊伍勾選框
			const autoDeployCheckbox = document.createElement("input");
			autoDeployCheckbox.type = "checkbox";
			autoDeployCheckbox.checked = gameStorage.getValue("isAutoDeployEnabled",false);
			const _autoTakeTheFieldLabel = createToggleSwitch(autoDeployCheckbox,"自動入場",function() {
				gameStorage.setValue("isAutoDeployEnabled",this.checked);
			});
			autoArea.appendChild(_autoTakeTheFieldLabel);
			//自動連續挑戰勾選框
			const autoRetryCheckbox = document.createElement("input");
			autoRetryCheckbox.type = "checkbox";
			autoRetryCheckbox.checked = gameStorage.getValue("isAutoRetryEnabled",false);
			const autoRetryLabel = createToggleSwitch(autoRetryCheckbox,"連續挑戰",function() {
				gameStorage.setValue("isAutoRetryEnabled",this.checked);
			});
			autoArea.appendChild(autoRetryLabel);
			/** @constant {Object[]} 要使用的 robot 選項清單 */
			const robotOptions = [
				{value: "none",text: "NA"},
				{value: "daily",text: "DAILY"},
				{value: "public",text: "PUBLIC RAID"},
				{value: "rescue",text: "RESCUE ID"},
				{value: "myRaid",text: "MY RAID"},
				{value: "union",text: "UNION"},
				{value: "raidEvent",text: "RAID EVENT"},
				{value: "eidolonOrb",text: "EIDOLON ORB"},
				{value: "epic",text: "EPIC"},
				{value: "freeMan",text: "FREE MAN"}
			];
			//Autonomous Robot
			const autonomousRobotLabel = document.createElement("label");
			autonomousRobotLabel.setAttribute("style",rowStyle);
			autonomousRobotLabel.appendChild(document.createTextNode("ROBOT"));
			_autonomousRobotSelect = document.createElement("select");
			_autonomousRobotSelect.setAttribute("style",selectStyle);
			applySelectHoverEffect(_autonomousRobotSelect);
			const myCurrentRobot = "none";
			gameStorage.setValue("autonomousRobot",myCurrentRobot);
			robotOptions.forEach(function(optData) {
				const opt = document.createElement("option"); opt.value = optData.value; opt.text = optData.text;
				if (optData.value === myCurrentRobot) opt.selected = true;
				_autonomousRobotSelect.appendChild(opt);
			});
			autonomousRobotLabel.appendChild(_autonomousRobotSelect);
			//儲存所選的自動化模式
			_autonomousRobotSelect.onchange = function() {gameStorage.setValue("autonomousRobot",this.value);};
			autoArea.appendChild(autonomousRobotLabel);

			mainPanel.appendChild(autoArea);
			//狀態文字
			const statusArea = document.createElement("div");
			statusArea.appendChild(createSectionHeader("STATUS"));
			const statusDivStyle = "display:flex; align-items:center; margin-bottom:6px; width:100%;";
			const statusLabelStyle = "width:40px; font-size:11px; color:#ccc; margin-right:4px; flex-shrink:0;";
			const statusInputStyle = "flex:1; width:100%; box-sizing:border-box; background:rgba(25,25,30,0.8); color:#00FF00; border:1px solid rgba(255,200,0,0.25); border-radius:4px; font-size:11px; padding:4px; text-align:center; font-family:inherit;";
			//場景狀態顯示
			const stateSceneDiv = document.createElement("div");
			stateSceneDiv.setAttribute("style",statusDivStyle);
			const stateSceneLabel = document.createElement("label");
			stateSceneLabel.innerText = "Scene";
			stateSceneLabel.setAttribute("style",statusLabelStyle);
			_stateSceneInput = document.createElement("input");
			_stateSceneInput.type = "text";
			_stateSceneInput.readOnly = true;
			_stateSceneInput.value = "waiting";
			_stateSceneInput.setAttribute("style",statusInputStyle);
			stateSceneDiv.appendChild(stateSceneLabel);
			stateSceneDiv.appendChild(_stateSceneInput);
			statusArea.appendChild(stateSceneDiv);
			//關卡類型顯示
			const stateQuestDiv = document.createElement("div");
			stateQuestDiv.setAttribute("style",statusDivStyle);
			const stateQuestLabel = document.createElement("label");
			stateQuestLabel.innerText = "Quest";
			stateQuestLabel.setAttribute("style",statusLabelStyle);
			_stateQuestInput = document.createElement("input");
			_stateQuestInput.type = "text";
			_stateQuestInput.readOnly = true;
			_stateQuestInput.value = "none";
			_stateQuestInput.setAttribute("style",statusInputStyle);
			stateQuestDiv.appendChild(stateQuestLabel);
			stateQuestDiv.appendChild(_stateQuestInput);
			statusArea.appendChild(stateQuestDiv);
			//戰鬥回合顯示
			const stateTurnDiv = document.createElement("div");
			stateTurnDiv.setAttribute("style",statusDivStyle);
			const stateTurnLabel = document.createElement("label");
			stateTurnLabel.innerText = "Turn";
			stateTurnLabel.setAttribute("style",statusLabelStyle);
			_stateTurnInput = document.createElement("input");
			_stateTurnInput.type = "text";
			_stateTurnInput.readOnly = true;
			_stateTurnInput.value = "none";
			_stateTurnInput.setAttribute("style",statusInputStyle);
			stateTurnDiv.appendChild(stateTurnLabel);
			stateTurnDiv.appendChild(_stateTurnInput);
			statusArea.appendChild(stateTurnDiv);
			//除錯面板顯示
			const showDebugCheckbox = document.createElement("input");
			showDebugCheckbox.type = "checkbox";
			showDebugCheckbox.checked = true;//預設為開啟
			const showDebugLabel = createToggleSwitch(showDebugCheckbox,"Console",function() {
				if (_debugWrapper) {
					if (this.checked) {
						_debugWrapper.style.display = "flex";
						if (_debugLogBox) _debugLogBox.scrollTop = _debugLogBox.scrollHeight;
					} else {
						_debugWrapper.style.display = "none";
					}
				}
			});
			statusArea.appendChild(showDebugLabel);
			//進階設定收合按鈕
			const advToggleBtn = document.createElement("button");
			advToggleBtn.innerHTML = '⚙️';
			advToggleBtn.setAttribute("style","position:absolute; top:2px; left:110px; background:none; border:none; cursor:pointer; font-size:20px; color:rgba(255,200,0,0.8); transition:transform 0.3s ease; z-index:10; outline:none; padding:0; line-height:1;");
			advToggleBtn.title = "進階設定";
			//切換進階面板顯示狀態

			//切換進階設定與自動化面板的顯示狀態,並更新按鈕顏色
			advToggleBtn.onclick = function() {
				if (advPanel.style.display === "none") {
					advPanel.style.display = "flex";
					robotPanel.style.display = "flex";
					this.style.color = "#FFC800"; //開啟時保持高亮
				} else {
					advPanel.style.display = "none";
					robotPanel.style.display = "none";
					this.style.color = "rgba(255,200,0,0.8)";
				}
			};
			mainPanel.appendChild(advToggleBtn);

			mainPanel.appendChild(statusArea);
			//右側面板1
			const advContentArea = document.createElement("div");
			//RAID面板
			advContentArea.appendChild(createSectionHeader("RAID"));
			//自發Raid的救援請求
			const myHelpLabel = document.createElement("label");
			myHelpLabel.setAttribute("style",rowStyle);
			myHelpLabel.appendChild(document.createTextNode("自車求援"));
			const myHelpSelect = document.createElement("select");
			myHelpSelect.setAttribute("style",selectStyle);
			applySelectHoverEffect(myHelpSelect);
			const helpOptions = [
				{value: "none",text: "關閉"},
				{value: "union",text: "公會"},
				{value: "friend",text: "好友"},
				{value: "unf",text: "公+友"},
				{value: "all",text: "全體"}
			];
			const myCurrentHelp = gameStorage.getValue("myRaidHelpTarget","none");
			helpOptions.forEach(function(optData) {
				const opt = document.createElement("option"); opt.value = optData.value; opt.text = optData.text;
				if (optData.value === myCurrentHelp) opt.selected = true;
				myHelpSelect.appendChild(opt);
			});
			myHelpLabel.appendChild(myHelpSelect);
			//儲存自己開啟 Raid 時的求援對象
			myHelpSelect.onchange = function() {gameStorage.setValue("myRaidHelpTarget",this.value);};
			advContentArea.appendChild(myHelpLabel);
			//他人Raid的救援請求
			const othersHelpLabel = document.createElement("label");
			othersHelpLabel.setAttribute("style",rowStyle);
			othersHelpLabel.appendChild(document.createTextNode("他車求援"));
			const othersHelpSelect = document.createElement("select");
			othersHelpSelect.setAttribute("style",selectStyle);
			applySelectHoverEffect(othersHelpSelect);
			const hisCurrentHelp = gameStorage.getValue("othersRaidHelpTarget","none");
			helpOptions.forEach(function(optData) {
				const opt = document.createElement("option"); opt.value = optData.value; opt.text = optData.text;
				if (optData.value === hisCurrentHelp) opt.selected = true;
				othersHelpSelect.appendChild(opt);
			});
			othersHelpLabel.appendChild(othersHelpSelect);
			othersHelpSelect.onchange = function() {gameStorage.setValue("othersRaidHelpTarget",this.value);};
			advContentArea.appendChild(othersHelpLabel);
			//求援等級門檻
			const raidHelpLevelLabel = document.createElement("label");
			raidHelpLevelLabel.setAttribute("style",rowStyle);
			raidHelpLevelLabel.appendChild(document.createTextNode("求援大於"));
			const raidHelpLevelInput = document.createElement("input");
			raidHelpLevelInput.type = "number";
			raidHelpLevelInput.min = "1";
			raidHelpLevelInput.max = "200";
			raidHelpLevelInput.setAttribute("style",selectStyle);
			raidHelpLevelInput.style.padding = "2px 0px";
			raidHelpLevelInput.value = gameStorage.getValue("raidHelpLevel",DEFAULT_RAID_HELP_LEVEL);
			applySelectHoverEffect(raidHelpLevelInput);
			raidHelpLevelInput.onchange = function() {
				let val = parseInt(this.value,10);
				if (isNaN(val)) val = DEFAULT_RAID_HELP_LEVEL;
				gameStorage.setValue("raidHelpLevel",val);
			};
			raidHelpLevelLabel.appendChild(raidHelpLevelInput);
			advContentArea.appendChild(raidHelpLevelLabel);
			//戰鬥開場自動表情符號,自動拿藥水
			const autoStampCheckbox = document.createElement("input");
			autoStampCheckbox.type = "checkbox";
			autoStampCheckbox.checked = gameStorage.getValue("isAutoEmoteEnabled",false);
			const autoStampLabel = createToggleSwitch(autoStampCheckbox,"開場表情",function() {
				gameStorage.setValue("isAutoEmoteEnabled",this.checked);
			});
			advContentArea.appendChild(autoStampLabel);
			//顯示Raid參與人員
			const raidOverviewCheckbox = document.createElement("input");
			raidOverviewCheckbox.type = "checkbox";
			raidOverviewCheckbox.checked = gameStorage.getValue("isRankingEnabled",false);
			const raidOverviewLabel = createToggleSwitch(raidOverviewCheckbox,"Raid 戰況",function() {
				gameStorage.setValue("isRankingEnabled",this.checked);
			});
			advContentArea.appendChild(raidOverviewLabel);
			//進階面板
			advContentArea.appendChild(createSectionHeader("ADVANCED"));
			//遊戲畫面大小
			const screenSizeLabel = document.createElement("label");
			screenSizeLabel.setAttribute("style",rowStyle);
			screenSizeLabel.appendChild(document.createTextNode("遊戲尺寸"));
			const screenSizeSelect = document.createElement("select");
			screenSizeSelect.setAttribute("style",selectStyle);
			applySelectHoverEffect(screenSizeSelect);
			const sizeOptions = [
				{ text: "360x240",width: "360",height: "240" },
				{ text: "540x360",width: "540",height: "360" },
				{ text: "720x480",width: "720",height: "480" },
				{ text: "960x640",width: "960",height: "640" },
				{ text: "1080x720",width: "1080",height: "720" },
				{ text: "1200x800",width: "1200",height: "800" }
			];
			const currentSavedSize = gameStorage.getValue("gameScreenSize","960x640");
			sizeOptions.forEach(function(optData) {
				const opt = document.createElement("option");
				opt.value = optData.text;
				opt.text = optData.text;
				if (optData.text === currentSavedSize) opt.selected = true;
				screenSizeSelect.appendChild(opt);
			});
			screenSizeLabel.appendChild(screenSizeSelect);
			screenSizeSelect.onchange = function() {
				const selectedVal = this.value;
				gameStorage.setValue("gameScreenSize",selectedVal);
				const selectedOpt = sizeOptions.find(o => o.text === selectedVal);
				if (selectedOpt) {
					adjustGameScreenSize(`${selectedOpt.width}px`,`${selectedOpt.height}px`);
					gameStorage.setValue("triggerReload",Date.now());//必須重載遊戲內容才會正常顯示
				}
			};
			advContentArea.appendChild(screenSizeLabel);
			//關閉connecting阻擋畫面
			const noConnectingCheckbox = document.createElement("input");
			noConnectingCheckbox.type = "checkbox";
			noConnectingCheckbox.checked = gameStorage.getValue("noConnectingEnabled",false);
			const _noConnectingLabel = createToggleSwitch(noConnectingCheckbox,"關閉Connecting",function() {
				gameStorage.setValue("noConnectingEnabled",this.checked);
				toggleConnectingKiller(this.checked);
			});
			advContentArea.appendChild(_noConnectingLabel);
			//關閉Error阻擋畫面
			const noErrorPopupCheckbox = document.createElement("input");
			noErrorPopupCheckbox.type = "checkbox";
			noErrorPopupCheckbox.checked = gameStorage.getValue("disableErrorPopups",false);
			const _noErrorPopupLabel = createToggleSwitch(noErrorPopupCheckbox,"關閉Error",function() {
				gameStorage.setValue("disableErrorPopups",this.checked);
			});
			advContentArea.appendChild(_noErrorPopupLabel);
			//顯示敵方血量與怒氣
			const enemyNumCheckbox = document.createElement("input");
			enemyNumCheckbox.type = "checkbox";
			enemyNumCheckbox.checked = gameStorage.getValue("showEnemyHpValues",false);
			const enemyNumLabel = createToggleSwitch(enemyNumCheckbox,"顯示敵方血怒",function() {
				gameStorage.setValue("showEnemyHpValues",this.checked);
			});
			advContentArea.appendChild(enemyNumLabel);
			//自動略過過場劇情
			const isSkipScenarioCheckbox = document.createElement("input");
			isSkipScenarioCheckbox.type = "checkbox";
			isSkipScenarioCheckbox.checked = gameStorage.getValue("isSkipScenario",false);
			const isSkipScenarioLabel = createToggleSwitch(isSkipScenarioCheckbox,"自動略過劇情",function() {
				gameStorage.setValue("isSkipScenario",this.checked);
			});
			advContentArea.appendChild(isSkipScenarioLabel);
			//戰鬥開場自動幻獸
			const autoSummonCheckbox = document.createElement("input");
			autoSummonCheckbox.type = "checkbox";
			autoSummonCheckbox.checked = gameStorage.getValue("isAutoSummonEnabled",false);
			const _autoSummonLabel = createToggleSwitch(autoSummonCheckbox,"開場招喚幻獸",function() {
				gameStorage.setValue("isAutoSummonEnabled",this.checked);
			});
			advContentArea.appendChild(_autoSummonLabel);
			//各關卡的開場 AUTO 狀態及總開關
			buildBattleAutoModeDialog(addPanelDialogButton(advContentArea));
			//自動戰鬥時閒置重整,防技能卡死
			const autoReloadCheckbox = document.createElement("input");
			autoReloadCheckbox.type = "checkbox";
			autoReloadCheckbox.checked = gameStorage.getValue("isAutoReloadEnabled",false);
			const autoReloadLabel = createToggleSwitch(autoReloadCheckbox,"戰鬥閒置重整",function() {
				gameStorage.setValue("isAutoReloadEnabled",this.checked);
			});
			advContentArea.appendChild(autoReloadLabel);
			//結算自動補AP|BP
			const autoApBpCheckbox = document.createElement("input");
			autoApBpCheckbox.type = "checkbox";
			autoApBpCheckbox.checked = gameStorage.getValue("isAutoApBpRefillEnabled",false);
			const autoApBpLabel = createToggleSwitch(autoApBpCheckbox,"自動補AP|BP",function() {
				gameStorage.setValue("isAutoApBpRefillEnabled",this.checked);
			});
			advContentArea.appendChild(autoApBpLabel);
			//建立 4列 × 2欄 的網格佈局
			const buttonGrid02 = document.createElement("div");
			buttonGrid02.setAttribute("style","display:grid; grid-template-columns: 1fr 1fr; gap:4px; width:100%; box-sizing:border-box;");
			advContentArea.appendChild(buttonGrid02);
			//下載神姬,武器,幻獸資料
			const getAllDataButton = document.createElement("button");
			getAllDataButton.innerHTML = '下載資料';
			getAllDataButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(getAllDataButton);
			buttonGrid02.appendChild(getAllDataButton);
			getAllDataButton.onclick = function() { gameStorage.setValue("getAllData",Date.now()); };
			//下載遊戲快取中的圖片(預設無作用,太多紀錄會拖慢遊戲,需要時去打開flag)
			const getCacheImageButton=document.createElement("button");
			getCacheImageButton.innerHTML='下載圖片';
			getCacheImageButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(getCacheImageButton);
			buttonGrid02.appendChild(getCacheImageButton);
			getCacheImageButton.onclick = function() {gameStorage.setValue("getCacheImage",Date.now());};
			//掃描場景
			const getSceneButton = document.createElement("button");
			getSceneButton.innerHTML = '場景掃描';
			getSceneButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(getSceneButton);
			buttonGrid02.appendChild(getSceneButton);
			getSceneButton.onclick = function() { gameStorage.setValue("getScene",Date.now());};
			//商店兌換
			const shoppingButton = document.createElement("button");
			shoppingButton.innerHTML = '商店兌換';
			shoppingButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(shoppingButton);
			buttonGrid02.appendChild(shoppingButton);
			shoppingButton.onclick = function() { gameStorage.setValue("shopping",Date.now());};
			//抽十連
			const autoFreeGachaButton=document.createElement("button");
			autoFreeGachaButton.innerHTML='十連';
			autoFreeGachaButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(autoFreeGachaButton);
			buttonGrid02.appendChild(autoFreeGachaButton);
			autoFreeGachaButton.onclick = function() {gameStorage.setValue("AutoFreeGacha",Date.now());};
			//抽Raid券
			const autoRaidGachaButton=document.createElement("button");
			autoRaidGachaButton.innerHTML='抽R券';
			autoRaidGachaButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(autoRaidGachaButton);
			buttonGrid02.appendChild(autoRaidGachaButton);
			autoRaidGachaButton.onclick = function() {gameStorage.setValue("AutoRaidGacha",Date.now());};
			//開啟海豹表,顯示神姬、幻獸與英靈,另在該頁補上持有武器清單
			const myInfoButton=document.createElement("button");
			myInfoButton.textContent = "海豹連結";
			myInfoButton.title = "以暱稱及持有狀態開啟海豹表,武器清單僅在該分頁顯示";
			myInfoButton.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(myInfoButton);
			buttonGrid02.appendChild(myInfoButton);
			myInfoButton.onclick = function() {gameStorage.setValue("MyInfo",Date.now());};
			//點擊時要鎖定的按鍵,防連點
			_actionButtonsToLock.push(getAllDataButton);
			_actionButtonsToLock.push(getCacheImageButton);
			_actionButtonsToLock.push(getSceneButton);
			_actionButtonsToLock.push(shoppingButton);
			_actionButtonsToLock.push(autoFreeGachaButton);
			_actionButtonsToLock.push(autoRaidGachaButton);
			_actionButtonsToLock.push(myInfoButton);

			advPanel.appendChild(advContentArea);
			//右側面板2
			const robotDailyArea = document.createElement("div");
			robotDailyArea.appendChild(createSectionHeader("ROBOT DAILY"));
			const dailyLevelMaxLabel = document.createElement("label");
			dailyLevelMaxLabel.setAttribute("style",rowStyle);
			dailyLevelMaxLabel.appendChild(document.createTextNode("小於等級"));
			const dailyLevelMaxInput = document.createElement("input");
			dailyLevelMaxInput.type = "number";
			dailyLevelMaxInput.setAttribute("style",selectStyle);
			dailyLevelMaxInput.style.padding = "2px 0px";
			dailyLevelMaxInput.value = gameStorage.getValue("dailyQuestLevelMax",DEFAULT_DAILY_QUEST_LEVEL_MAX);
			applySelectHoverEffect(dailyLevelMaxInput);
			dailyLevelMaxInput.onchange = function() {
				let val = parseInt(this.value,10);
				if (isNaN(val)) val = DEFAULT_DAILY_QUEST_LEVEL_MAX;
				gameStorage.setValue("dailyQuestLevelMax",val);
			};
			dailyLevelMaxLabel.appendChild(dailyLevelMaxInput);
			robotDailyArea.appendChild(dailyLevelMaxLabel);
			buildDailyAccessoryPicker(addPanelDialogButton(robotDailyArea));
			robotPanel.appendChild(robotDailyArea);

			const robotPublicArea = document.createElement("div");
			robotPublicArea.appendChild(createSectionHeader("ROBOT PUBLIC"));
			//血量門檻
			const pubHpLabel = document.createElement("label");
			pubHpLabel.setAttribute("style",rowStyle);
			pubHpLabel.appendChild(document.createTextNode("大於血量%"));
			const pubHpInput = document.createElement("input");
			pubHpInput.type = "number";
			pubHpInput.step = "0.1";
			pubHpInput.setAttribute("style",selectStyle);
			pubHpInput.style.padding = "2px 0px";
			pubHpInput.value = gameStorage.getValue("publicRaidEnemyHp",30.0);
			applySelectHoverEffect(pubHpInput);
			pubHpInput.onchange = function() {
				let val = parseFloat(this.value);
				if (isNaN(val)) val = 30.0;
				gameStorage.setValue("publicRaidEnemyHp",val);
			};
			pubHpLabel.appendChild(pubHpInput);
			robotPublicArea.appendChild(pubHpLabel);
			//人數門檻
			const pubPartLabel = document.createElement("label");
			pubPartLabel.setAttribute("style",rowStyle);
			pubPartLabel.appendChild(document.createTextNode("小於人數"));
			const pubPartInput = document.createElement("input");
			pubPartInput.type = "number";
			pubPartInput.setAttribute("style",selectStyle);
			pubPartInput.style.padding = "2px 0px";
			pubPartInput.value = gameStorage.getValue("publicRaidParticipants",8);
			applySelectHoverEffect(pubPartInput);
			pubPartInput.onchange = function() {
				let val = parseInt(this.value,10);
				if (isNaN(val)) val = 8;
				gameStorage.setValue("publicRaidParticipants",val);
			};
			pubPartLabel.appendChild(pubPartInput);
			robotPublicArea.appendChild(pubPartLabel);
			buildPublicRaidPicker(addPanelDialogButton(robotPublicArea));

			robotPanel.appendChild(robotPublicArea);

			const robotRescueArea = document.createElement("div");
			robotRescueArea.appendChild(createSectionHeader("ROBOT RESCUE"));
			//詢問間隔(ms)
			const rescueIntervalLabel = document.createElement("label");
			rescueIntervalLabel.setAttribute("style",rowStyle);
			rescueIntervalLabel.appendChild(document.createTextNode("間隔(ms)"));
			const rescueIntervalInput = document.createElement("input");
			rescueIntervalInput.type = "number";
			rescueIntervalInput.step = "100";
			rescueIntervalInput.setAttribute("style",selectStyle);
			rescueIntervalInput.style.padding = "2px 0px";
			rescueIntervalInput.value = gameStorage.getValue("rescueInterval",3000);
			applySelectHoverEffect(rescueIntervalInput);
			rescueIntervalInput.onchange = function() {
				let val = parseInt(this.value,10);
				if (isNaN(val)) val = 3000;
				gameStorage.setValue("rescueInterval",val);
			};
			rescueIntervalLabel.appendChild(rescueIntervalInput);
			robotRescueArea.appendChild(rescueIntervalLabel);
			robotPanel.appendChild(robotRescueArea);

			const robotMyRaidArea = document.createElement("div");
			robotMyRaidArea.appendChild(createSectionHeader("ROBOT MY RAID"));
			buildMyRaidPicker(addPanelDialogButton(robotMyRaidArea));
			robotPanel.appendChild(robotMyRaidArea);

			const robotUnionArea = document.createElement("div");
			robotUnionArea.appendChild(createSectionHeader("ROBOT UNION"));
			//收屍者
			const unionJanitorCheckbox = document.createElement("input");
			unionJanitorCheckbox.type = "checkbox";
			unionJanitorCheckbox.checked = gameStorage.getValue("janitorMode",false);
			const unionJanitorLabel = createToggleSwitch(unionJanitorCheckbox,"收屍者",/** @description 儲存公會戰的收屍模式開關 */ function() {
				gameStorage.setValue("janitorMode",this.checked);
			});
			robotUnionArea.appendChild(unionJanitorLabel);
			robotPanel.appendChild(robotUnionArea);

			//外部資料庫
			const firebaseArea = document.createElement("div");
			firebaseArea.appendChild(createSectionHeader("FIREBASE"));
			//Firebase URL輸入框
			//因為XHR安全性問題,此URL網域必須去Tampermonkey的Script的設定中,新增至"自訂網域白名單",否則無法傳送
			const firebaseLabel = document.createElement("label");
			firebaseLabel.setAttribute("style","display:flex; flex-direction:column; width:100%; box-sizing:border-box; margin-bottom: 6px;");
			const firebaseSpan = document.createElement("span");
			firebaseSpan.textContent = "URL:";
			firebaseSpan.setAttribute("style","font-size:10px; color:#ccc; margin-bottom:2px;");
			firebaseLabel.appendChild(firebaseSpan);
			const firebaseInput = document.createElement("input");
			firebaseInput.type = "text";
			firebaseInput.setAttribute("style","width:100%; box-sizing:border-box; background:rgba(30,30,35,0.8); color:#fff; border:1px solid rgba(255,200,0,0.25); border-radius:4px; font-size:10px; padding:4px; font-family:inherit; transition: all 0.2s;");
			firebaseInput.value = gameStorage.getValue("firebaseDbUrl","");
			firebaseInput.onmouseover = function() { this.style.borderColor = "#FFC800"; this.style.boxShadow = "0 0 6px rgba(255,200,0,0.2)";};
			firebaseInput.onmouseout = function() { this.style.borderColor = "rgba(255,200,0,0.25)";this.style.boxShadow = "none";};
			firebaseInput.onchange = function() {
				gameStorage.setValue("firebaseDbUrl",this.value);
				appendDebugLog("saved Firebase URL");
			};
			firebaseLabel.appendChild(firebaseInput);
			firebaseArea.appendChild(firebaseLabel);
			//Firebase測試
			const fbButtonGrid = document.createElement("div");
			fbButtonGrid.setAttribute("style","display:grid; grid-template-columns: 1fr 1fr; gap:4px; width:100%; box-sizing:border-box;");
			firebaseArea.appendChild(fbButtonGrid);
			//測試寫入
			const fbWriteBtn = document.createElement("button");
			fbWriteBtn.innerHTML = '測試寫入';
			fbWriteBtn.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(fbWriteBtn);
			fbButtonGrid.appendChild(fbWriteBtn);
			fbWriteBtn.onclick = function() { testFirebaseWrite(); };
			//測試讀取
			const fbReadBtn = document.createElement("button");
			fbReadBtn.innerHTML = '測試讀取';
			fbReadBtn.setAttribute("style",baseBtnStyle);
			applyButtonHoverEffect(fbReadBtn);
			fbButtonGrid.appendChild(fbReadBtn);
			fbReadBtn.onclick = function() { testFirebaseRead();};
			//測試寫入文字輸入框
			const firebaseMsgLabel = document.createElement("label");
			firebaseMsgLabel.setAttribute("style","display:flex; flex-direction:column; width:100%; box-sizing:border-box; margin-bottom: 6px;");
			const firebaseMsgSpan = document.createElement("span");
			firebaseMsgSpan.textContent = "Test Message:";
			firebaseMsgSpan.setAttribute("style","font-size:10px; color:#ccc; margin-bottom:2px;");
			firebaseMsgLabel.appendChild(firebaseMsgSpan);
			_firebaseMsgInput = document.createElement("input");
			_firebaseMsgInput.type = "text";
			_firebaseMsgInput.setAttribute("style","width:100%; box-sizing:border-box; background:rgba(30,30,35,0.8); color:#fff; border:1px solid rgba(255,200,0,0.25); border-radius:4px; font-size:10px; padding:4px; font-family:inherit; transition: all 0.2s;");
			_firebaseMsgInput.value = "";
			_firebaseMsgInput.onmouseover = function() { this.style.borderColor = "#FFC800"; this.style.boxShadow = "0 0 6px rgba(255,200,0,0.2)";};
			_firebaseMsgInput.onmouseout = function() { this.style.borderColor = "rgba(255,200,0,0.25)";this.style.boxShadow = "none";};
			_firebaseMsgInput.onkeydown = function(event) {
				if (event.key === "Enter") {
					event.preventDefault();
					testFirebaseWrite();
				}
			};
			firebaseMsgLabel.appendChild(_firebaseMsgInput);
			firebaseArea.appendChild(firebaseMsgLabel);
			robotPanel.appendChild(firebaseArea);
		} catch (error) {
			_debugLogBox.appendChild(document.createTextNode("\n" + error));
		}
	}
	/**
	 * @description 建立面板設定與關卡選擇共用的對話框,內容可單獨捲動,標題和完成按鍵固定在外側
	 * @returns {Object} 視窗、內容區、提示區、完成按鍵與開啟方法,交由各視窗綁定儲存邏輯
	 */
	function createPanelDialog(id,title) {
		const dialog = document.createElement("dialog");
		dialog.id = id;
		dialog.setAttribute("aria-labelledby",`${id}-title`);
		dialog.setAttribute("style","position:fixed;inset:0 auto auto 0;margin:0;box-sizing:border-box;width:min(480px,calc(100% - 16px));height:fit-content;max-height:calc(100% - 48px);padding:8px;overflow:hidden;border:1px solid #77652e;border-radius:8px;background:#18181e;color:#f0f0f0;color-scheme:dark;font:13px system-ui,sans-serif;");
		dialog.innerHTML = `
			<div style="display:flex;flex-direction:column;gap:5px;max-height:min(336px,calc(100dvh - 66px));">
				<h2 id="${id}-title" style="flex:none;margin:0;font-size:14px;color:#ffc800;">${title}</h2>
				<div role="status" style="color:#ffdda1;" hidden></div>
				<div data-list style="min-height:0;overflow-y:auto;overscroll-behavior:contain;"></div>
				<div style="flex:none;text-align:right;">
					<button type="button" data-action="done" style="padding:2px 10px;font-weight:bold;color:#ffc800;">完成</button>
				</div>
			</div>`;
		document.body.appendChild(dialog);

		const list = dialog.querySelector("[data-list]");
		const status = dialog.querySelector('[role="status"]');
		const done = dialog.querySelector('[data-action="done"]');

		/** @description 以拖曳後的 _uiContainer 中心定位,靠近邊緣時先限寬,再把視窗移回可見範圍 */
		function centerOnPanel() {
			if (!dialog.open) return;
			const panel = _uiContainer.getBoundingClientRect();
			const centerX = panel.left + panel.width / 2;
			const centerY = panel.top + panel.height / 2;
			const width = document.documentElement.clientWidth;
			const height = document.documentElement.clientHeight;
			const centeredWidth = 2 * Math.min(centerX,width - centerX);
			dialog.style.maxWidth = `${Math.max(320,centeredWidth)}px`;
			const bounds = dialog.getBoundingClientRect();
			dialog.style.left = `${Math.max(0,Math.min(centerX - bounds.width / 2,width - bounds.width))}px`;
			dialog.style.top = `${Math.max(0,Math.min(centerY - bounds.height / 2,height - bounds.height))}px`;
		}
		//切換延遲分頁、顯示輸入錯誤或載入 Raid 清單都會改變高度,依更新後的尺寸重新置中
		const resizeObserver = new ResizeObserver(centerOnPanel);
		/** @description 開啟視窗並只捲回內部清單頂端,避免瀏覽器為了聚焦輸入框而捲動遊戲頁面 */
		function show() {
			//showModal 會立即聚焦第一個可操作的項目,可能連帶捲動外層遊戲頁面
			//暫停自動聚焦,等視窗置中後再讓視窗本身取得焦點
			dialog.inert = true;
			try {
				dialog.showModal();
				centerOnPanel();
				list.scrollTop = 0;
			} finally {
				dialog.inert = false;
			}
			dialog.focus({ preventScroll: true });
			resizeObserver.observe(dialog);
			resizeObserver.observe(_uiContainer);
			window.addEventListener("resize",centerOnPanel);
		}
		//關閉後才停止監看尺寸,若關閉事件抵達時已重新開啟,保留本次監看
		dialog.onclose = () => {
			if (dialog.open) return;
			resizeObserver.disconnect();
			window.removeEventListener("resize",centerOnPanel);
		};

		return { dialog,list,status,done,show };
	}
	/** @description 開場自動設定,各分頁共用一份草稿,按完成後才套用到下一場新戰鬥 */
	function buildBattleAutoModeDialog(openButton) {
		const { dialog,list,done,show } = createPanelDialog("pk-battle-auto","開場自動戰鬥設定");
		openButton.setAttribute("aria-haspopup","dialog");
		openButton.setAttribute("aria-controls",dialog.id);
		dialog.style.width = "min(392px,calc(100% - 16px))";
		list.parentElement.style.maxHeight = "calc(100dvh - 66px)";
		list.innerHTML = `
			<label style="display:flex;align-items:center;gap:5px;margin:2px 0 8px;cursor:pointer;">
				<input type="checkbox" style="margin:0;accent-color:#ffc800;">啟用開場設定
				<small data-state style="margin-left:auto;color:#ffdc76;"></small>
			</label>
			<div data-groups style="display:flex;gap:4px;margin-bottom:5px;"></div>
			<div data-fields></div>
			<div style="margin-top:7px;color:#c6c6d1;font-size:11px;line-height:1.5;">
				(維持原狀)保留進場時的 AUTO 狀態。<br>
				(手動／自訂)關閉遊戲 AUTO。開啟(自動攻擊)時由腳本出招,關閉時由你操作。<br>
				(自訂優先)在(自動攻擊)關閉時改用標示的備用模式。
			</div>`;
		const enabled = list.querySelector("input");
		const state = list.querySelector("[data-state]");
		const groups = list.querySelector("[data-groups]");
		const fields = list.querySelector("[data-fields]");
		const sections = new Map();
		const inputs = new Map();
		const buttonStyle = "min-height:25px;padding:2px 7px;cursor:pointer;border:1px solid #575459;border-radius:4px;background:#29292f;color:#eee;font:12px system-ui,sans-serif;";
		//一般 Raid 的清單由遊戲頁讀取,獨立草稿保留未載入的關卡,也避免慢到的回應覆蓋已修改的選項
		const raidPanel = document.createElement("div");
		raidPanel.style.cssText = "border-bottom:1px solid #48454c;padding-bottom:4px;margin-bottom:4px;";
		const raidStatus = document.createElement("small");
		raidStatus.style.cssText = "display:block;color:#ffdc76;line-height:1.5;";
		const elements = document.createElement("div");
		elements.style.cssText = "display:flex;gap:3px;margin:4px 0;";
		const raidList = document.createElement("div");
		raidPanel.append(raidStatus,elements,raidList);
		let raidDraft = {};
		let raidQuests;
		let raidElement;
		let raidRequest;
		let raidTimer;
		raidList.onchange = event => {
			const select = event.target;
			//高等關卡可明確選回(自訂優先),以 null 覆蓋舊區間的固定模式
			raidDraft[select.name] = select.value === "" ? null : Number(select.value);
		};
		function showElement(element) {
			raidElement = element;
			for (const button of elements.children) {
				const active = Number(button.value) === element;
				button.setAttribute("aria-pressed",String(active));
				button.style.color = active ? "#ffdc76" : "#ddd";
				button.style.borderColor = active ? "#ffc800" : "#575459";
			}
			raidList.replaceChildren();
			const name = RAID_ELEMENT_NAMES[element] ?? "屬性 " + element;
			for (const quest of raidQuests) {
				if (quest.element !== element) continue;
				const row = getRaidAutoModeRow(element,quest.level);
				row.label = name + " Lv." + quest.level;
				const select = addRow(raidList,row,quest);
				select.value = readBattleAutoMode(row,raidDraft) ?? "";
				select.onchange();
			}
		}
		function renderRaids() {
			elements.replaceChildren();
			raidList.replaceChildren();
			if (!raidQuests) return;
			const available = new Set(raidQuests.map(quest => quest.element));
			for (const element of available) {
				const button = document.createElement("button");
				button.type = "button";
				button.value = element;
				button.textContent = RAID_ELEMENT_NAMES[element] ?? element;
				button.style.cssText = buttonStyle + "flex:1;padding:1px 3px;";
				button.onclick = () => showElement(element);
				elements.appendChild(button);
			}
			showElement(available.has(raidElement) ? raidElement : raidQuests[0].element);
		}
		//每次打開設定後,首次進入 Raid 分頁才請求更新,快取可先編輯,開戰時不用等待連線
		function loadRaids() {
			if (raidRequest) return;
			raidQuests = readRaidCatalog(gameStorage.getValue("battleAutoRaidCatalog"));
			renderRaids();
			raidRequest = crypto.randomUUID();
			raidStatus.textContent = raidQuests ? "正在更新一般 Raid…" : "正在讀取一般 Raid…";
			raidTimer = setTimeout(() => {
				raidStatus.textContent = raidQuests ? "更新逾時,顯示先前的清單。" : "讀取逾時,請在遊戲載入後重新開啟。";
				raidRequest = null;
			},12000);
			gameStorage.setValue("battleAutoRaidCatalogRequest",raidRequest);
		}
		gameStorage.addValueChangeListener("battleAutoRaidCatalog",(_key,_previous,snapshot) => {
			if (!dialog.open || !raidRequest || snapshot?.requestId !== raidRequest) return;
			clearTimeout(raidTimer);
			const catalog = readRaidCatalog(snapshot);
			raidQuests = catalog ?? raidQuests;
			raidStatus.textContent = !catalog || snapshot.failed ?
				(raidQuests ? "無法更新,顯示先前的清單。" : "無法讀取一般 Raid,請在遊戲載入後重新開啟。") : "";
			renderRaids();
		});
		dialog.addEventListener("close",() => {
			if (dialog.open) return;
			clearTimeout(raidTimer);
			raidRequest = null;
		});
		function selectGroup(current) {
			for (const [group,{ button,section }] of sections) {
				const active = group === current;
				section.hidden = !active;
				button.setAttribute("aria-pressed",String(active));
				button.style.color = active ? "#ffdc76" : "#ddd";
				button.style.borderColor = active ? "#ffc800" : "#575459";
			}
			if (current.raid) loadRaids();
			list.scrollTop = 0;
		}
		//保留原規則中依(自動攻擊)決定的列,空字串表示自訂優先,不能當作數字 0 儲存
		function addRow(section,row,quest) {
			const label = document.createElement("label");
			label.style.cssText = "display:grid;grid-template-columns:minmax(0,1fr) 146px;align-items:center;gap:4px;padding:2px 0;margin:0;font-size:12px;";
			const select = document.createElement("select");
			select.name = row.key;
			select.style.cssText = "box-sizing:border-box;min-width:0;width:100%;height:24px;padding:0 4px;border:1px solid #575459;border-radius:4px;background:#101014;font:12px system-ui,sans-serif;cursor:pointer;";
			if (row.preferCustom) {
				select.add(new Option(row.state === 2 ? "自訂優先,否則紅" : "自訂優先,否則不變",""));
			}
			for (const [value,text] of BATTLE_AUTO_STATES) select.add(new Option(text,String(value)));
			select.onchange = () => {
				select.style.color = select.value === "1" ? "#85eba7" : select.value === "2" ? "#ff9797" : "#eee";
			};
			const caption = document.createElement("span");
			caption.textContent = row.label;
			if (quest) {
				label.title = quest.title || row.label;
				caption.style.cssText = "white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
				const title = document.createElement("small");
				title.style.cssText = "margin-left:6px;color:#bbbcc8;font-size:11px;";
				title.textContent = quest.title;
				caption.appendChild(title);
			}
			label.append(caption,select);
			section.appendChild(label);
			return select;
		}
		for (const group of BATTLE_AUTO_MODE_GROUPS) {
			const button = document.createElement("button");
			button.type = "button";
			button.textContent = group.title;
			button.style.cssText = buttonStyle + "flex:1;padding:2px 4px;";
			button.onclick = () => selectGroup(group);
			const section = document.createElement("div");
			sections.set(group,{ button,section });
			groups.appendChild(button);
			fields.appendChild(section);
			if (group.raid) section.appendChild(raidPanel);
			for (const row of group.rows) inputs.set(row,addRow(section,row));
		}
		function fill(saved) {
			//即使沒有開啟 Raid 分頁或這次清單不完整,也要保留其他關卡及舊區間設定
			raidDraft = Object.fromEntries(Object.entries(saved ?? {}).filter(([key]) => /^raid(:\d+:\d+|Low|Mid|High)$/.test(key)));
			if (raidQuests) renderRaids();
			for (const [row,select] of inputs) {
				select.value = readBattleAutoMode(row,saved) ?? "";
				select.onchange();
			}
		}
		//總開關沿用舊設定,停用時仍可編輯並保留各列,下次啟用不必重設
		function updateButton() {
			openButton.textContent = gameStorage.getValue("isAutoBattleModeEnabled",false) ? "開場自動設定 · 開" : "開場自動設定 · 關";
		}
		enabled.onchange = () => {
			state.textContent = enabled.checked ? "下一場戰鬥生效" : "停用中,僅儲存選項";
		};
		const reset = document.createElement("button");
		reset.type = "button";
		reset.textContent = "還原全部預設";
		reset.style.cssText = buttonStyle + "float:left;";
		reset.onclick = () => fill(null);
		const cancel = document.createElement("button");
		cancel.type = "button";
		cancel.textContent = "取消";
		cancel.style.cssText = buttonStyle + "margin-right:5px;";
		cancel.onclick = () => dialog.close();
		done.style.cssText = buttonStyle + "color:#1b1709;background:#ffcb40;border-color:#ffcb40;font-weight:bold;padding:2px 14px;";
		done.before(reset,cancel);
		openButton.onclick = () => {
			if (dialog.open) return;
			enabled.checked = gameStorage.getValue("isAutoBattleModeEnabled",false);
			enabled.onchange();
			clearTimeout(raidTimer);
			raidRequest = null;
			raidQuests = null;
			fill(gameStorage.getValue("battleAutoModes"));
			selectGroup(BATTLE_AUTO_MODE_GROUPS[0]);
			show();
		};
		done.onclick = () => {
			const modes = { ...raidDraft };
			for (const [row,select] of inputs) {
				if (select.value === "") continue;
				const mode = Number(select.value);
				if (mode !== readBattleAutoMode(row,null)) modes[row.key] = mode;
			}
			gameStorage.setValue("battleAutoModes",modes);
			gameStorage.setValue("isAutoBattleModeEnabled",enabled.checked);
			updateButton();
			dialog.close();
		};
		gameStorage.addValueChangeListener("isAutoBattleModeEnabled",updateButton);
		updateButton();
	}
	/**
	 * @description 依 ANIMATION_DELAY_GROUPS 建立四個分頁,所有修改先保留在輸入框,按完成才套用
	 * @param {HTMLButtonElement} openButton - SPEED 區的入口按鍵,重複開啟時共用已建立的視窗
	 */
	function buildAnimationDelayDialog(openButton) {
		const { dialog,list,status,done,show } = createPanelDialog("pk-animation-delays","動畫延遲設定(毫秒)");
		openButton.textContent = "動畫延遲設定";
		openButton.setAttribute("aria-haspopup","dialog");
		openButton.setAttribute("aria-controls",dialog.id);
		dialog.style.width = "min(416px,calc(100% - 16px))";
		//每個標籤多一行預設值,讓內容依分頁高度展開,只有視窗高度不足時才捲動清單
		list.parentElement.style.maxHeight = "calc(100dvh - 66px)";
		list.innerHTML = `
			<div data-groups style="display:flex;gap:3px;margin-bottom:7px;"></div>
			<div data-fields></div>
			<label style="display:flex;align-items:center;gap:5px;margin:8px 0 4px;cursor:pointer;">
				<input type="checkbox" style="margin:0;accent-color:#ffc800;">略過共用動畫等待(含進場)
			</label>
			<div data-hint style="font-size:11px;line-height:1.5;color:#c6c6d1;"></div>`;
		const groups = list.querySelector("[data-groups]");
		const fields = list.querySelector("[data-fields]");
		//修改欄位時先隱藏上一次的錯誤,按完成時再檢查所有分頁
		fields.oninput = () => { status.hidden = true; };
		const skip = list.querySelector('input[type="checkbox"]');
		const hint = list.querySelector("[data-hint]");
		//inputs 以設定鍵找到輸入框與所屬分頁,驗證失敗時可直接跳回該欄位
		//sections 以分組物件找到頁籤及內容,切換時不必重建輸入框
		const inputs = new Map();
		const sections = new Map();
		let currentGroup;
		const buttonStyle = "min-height:25px;padding:2px 7px;cursor:pointer;border:1px solid #575459;border-radius:4px;background:#29292f;color:#eee;font:12px system-ui,sans-serif;";
		/** @description 切換目前分頁、提示和按鍵狀態,保留其他分頁尚未儲存的數值 */
		function selectGroup(current) {
			currentGroup = current;
			updateHint();
			for (const [group,{ button,grid }] of sections) {
				const active = group === current;
				grid.hidden = !active;
				button.setAttribute("aria-pressed",String(active));
				button.style.color = active ? "#ffdc76" : "#ddd";
				button.style.borderColor = active ? "#ffc800" : "#575459";
			}
			list.scrollTop = 0;
		}
		//各分頁只建立一次,面板與遊戲頁共用同一張欄位表,新增項目時不必再手動對應欄位順序
		for (const group of ANIMATION_DELAY_GROUPS) {
			const button = document.createElement("button");
			button.type = "button";
			button.textContent = group.title;
			button.style.cssText = buttonStyle + "flex:auto;padding:2px 4px;";
			button.onclick = () => selectGroup(group);
			groups.appendChild(button);
			const grid = document.createElement("div");
			const rows = document.createElement("div");
			rows.style.cssText = "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 10px;";
			grid.appendChild(rows);
			fields.appendChild(grid);
			sections.set(group,{ button,grid });
			for (const { key,label,ms,referenceMs } of group.fields) {
				const row = document.createElement("label");
				row.style.cssText = "display:grid;grid-template-columns:minmax(0,1fr) 62px;align-items:center;column-gap:3px;font-size:12px;margin:0;";
				//標籤顯示固定的預設值,修改輸入框後仍可對照,留白沿用遊戲的欄位只列遊戲預設
				const defaults = document.createElement("small");
				defaults.style.cssText = "grid-column:1/-1;color:#bfc0cf;font-size:11px;line-height:14px;";
				defaults.textContent = ms === undefined ? `遊戲預設 ${referenceMs}` : `預設 ${ms}`;
				if (ms !== undefined && ms !== referenceMs) defaults.textContent += ` · 遊戲 ${referenceMs}`;
				row.title = key;
				const input = document.createElement("input");
				input.type = "number";
				input.name = key;
				input.min = "0";
				input.step = "1";
				//ms 可能為 0,仍是必填欄位,只有可留白的欄位才顯示灰字,儲存時不將參考值當成輸入值
				input.required = ms !== undefined;
				input.placeholder = input.required ? "" : String(referenceMs);
				input.style.cssText = "width:62px;min-width:0;box-sizing:border-box;height:24px;padding:1px 3px;text-align:right;background:#101014;border:1px solid #575459;border-radius:4px;color:#fff;font:12px system-ui,sans-serif;";
				row.append(label,input,defaults);
				rows.appendChild(row);
				inputs.set(key,{ group,label,input });
			}
		}
		/** @description 優先提示略過共用等待的風險,未勾選時依目前分頁說明原值、預設等待或 Raid 套用時機 */
		function updateHint() {
			hint.style.color = skip.checked ? "#ffcc80" : "#c6c6d1";
			if (skip.checked) {
				hint.textContent = "將跳過進場、進度條和部分技能的等待。若技能卡住,請取消勾選。";
			} else if (currentGroup?.fields.some(field => field.ms === undefined)) {
				hint.textContent = "灰字是遊戲參考值。留空沿用遊戲原值,填 0 則不等待。";
			} else {
				hint.textContent = currentGroup?.raid ? "首次進入 Raid 後套用。0 表示不等待。" : "遊戲未指定時間時才使用預設等待。";
			}
			//共用等待開關不會改變強化與突破的計時,勾選時仍顯示該分頁的說明
			if (currentGroup?.note) hint.textContent += currentGroup.note;
		}
		//勾選時僅更新提示,不清空延遲數值,關閉略過後可沿用原設定
		skip.onchange = updateHint;
		/** @description 開啟或還原時填入所有分頁及開關,用 ?? 保留明確輸入的 0,未指定的欄位才留白 */
		function fill(delays,skipWait) {
			for (const [key,{ input }] of inputs) input.value = delays[key] ?? "";
			skip.checked = skipWait;
			updateHint();
			status.hidden = true;
		}
		const reset = document.createElement("button");
		reset.type = "button";
		reset.textContent = "還原全部預設";
		reset.style.cssText = buttonStyle + "float:left;";
		//傳 null 讓 readAnimationDelays 略過儲存紀錄,還原所有分頁的腳本預設並取消勾選,按完成前仍可取消
		reset.onclick = () => fill(readAnimationDelays(null),false);
		const cancel = document.createElement("button");
		cancel.type = "button";
		cancel.textContent = "取消";
		cancel.style.cssText = buttonStyle + "margin-right:5px;";
		//取消和 Esc 都只關閉視窗,下一次開啟會從儲存紀錄重新填入
		cancel.onclick = () => dialog.close();
		done.style.cssText = buttonStyle + "color:#1b1709;background:#ffcb40;border-color:#ffcb40;font-weight:bold;padding:2px 14px;";
		done.before(reset,cancel);
		//每次開啟都讀取目前平台的數值和舊版 skipAnimationDelay 開關,再從基本分頁開始
		openButton.onclick = () => {
			if (dialog.open) return;
			fill(readAnimationDelays(),gameStorage.getValue("skipAnimationDelay",false));
			selectGroup(ANIMATION_DELAY_GROUPS[0]);
			show();
		};
		//先驗證四個分頁,遇到第一個錯誤就切換至該頁並停止,避免只儲存部分欄位
		done.onclick = () => {
			const delays = {};
			for (const [key,{ group,label,input }] of inputs) {
				//空白的進階欄位不寫入,不可把未完成的輸入或空字串轉成 0
				if (!input.required && input.value === "" && !input.validity.badInput) continue;
				if (!isAnimationDelayMs(input.valueAsNumber)) {
					selectGroup(group);
					status.textContent = `${label}請輸入非負整數,最多 2147483647 毫秒。`;
					status.hidden = false;
					input.focus({ preventScroll: true });
					//只捲動視窗內的清單,不改變外層遊戲頁面位置
					list.scrollTop = Math.max(0,input.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom);
					return;
				}
				delays[key] = input.valueAsNumber;
			}
			//以完整物件取代舊設定,這樣清空的進階欄位才會從紀錄移除,開關沿用原來的獨立儲存鍵
			gameStorage.setValue("animationDelays",delays);
			gameStorage.setValue("skipAnimationDelay",skip.checked);
			dialog.close();
		};
	}
	/** @description 建立每日飾品與 Raid 共用的屬性分組視窗 */
	function createQuestPicker(id,title,inputType) {
		const { dialog,list,status,done,show } = createPanelDialog(id,title);
		//屬性標題和第一排選項並排,換行時讓選項維持對齊
		function addGroup(element,name) {
			const group = document.createElement("div");
			group.setAttribute("role","group");
			group.setAttribute("style","display:grid;grid-template-columns:auto 1fr;column-gap:4px;border:1px solid #4b4440;border-radius:4px;margin:0 0 1px;padding:1px 4px;");
			const heading = document.createElement("span");
			heading.id = `${id}-element-${element}`;
			heading.textContent = name;
			heading.setAttribute("style","min-width:16px;text-align:center;color:#ffe08a;font-size:11px;font-weight:600;line-height:17px;");
			group.setAttribute("aria-labelledby",heading.id);
			const options = document.createElement("div");
			options.setAttribute("style","display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));column-gap:4px;min-width:0;");
			group.append(heading,options);
			list.appendChild(group);
			return options;
		}
		function addOption(options,value,text,tooltip) {
			const row = document.createElement("label");
			row.title = tooltip;
			row.setAttribute("style","display:flex;align-items:center;gap:4px;margin:0;padding:0;line-height:17px;white-space:nowrap;");
			const input = document.createElement("input");
			input.type = inputType;
			input.name = id;
			input.style.margin = "0";
			input.value = value;
			row.append(input,text);
			options.appendChild(row);
			return input;
		}
		return { dialog,list,status,done,addGroup,addOption,show };
	}
	/** @description 每日飾品在所有屬性中單選一關,按完成後儲存原有的關卡 ID */
	function buildDailyAccessoryPicker(openButton) {
		const { dialog,list,done,addGroup,addOption,show } = createQuestPicker("pk-daily-accessory","選擇飾品關卡","radio");
		//每列從第 1 層排到第 10 層,關卡 ID 依遊戲資料對應
		const questIdsByElement = {
			火: [5,6,7,8,30,42,52,62,72,82],
			水: [9,10,11,12,31,43,53,63,73,83],
			風: [13,14,15,16,32,44,54,64,74,84],
			雷: [1,2,3,4,29,41,51,61,71,81],
			光: [17,18,19,20,33,45,55,65,75,85],
			闇: [21,22,23,24,34,46,56,66,76,86],
			全: [25,26,27,28,35,47,57,67,77,87]
		};
		const choices = new Map();
		for (const [element,questIds] of Object.entries(questIdsByElement)) {
			const options = addGroup(element,element);
			for (const [index,questId] of questIds.entries()) {
				const floor = `${index + 1} 層`;
				const label = `${element} ${floor}`;
				const input = addOption(options,questId,floor,label);
				choices.set(questId,{input,label});
			}
		}
		function savedChoice() {
			return choices.get(Number(gameStorage.getValue("dailyAccessory",5)));
		}
		function updateOpenButton() {
			const choice = savedChoice();
			openButton.textContent = choice ? `飾品關卡・${choice.label}` : "選擇飾品關卡";
		}
		openButton.onclick = () => {
			const choice = savedChoice();
			if (choice) choice.input.checked = true;
			show();
		};
		done.onclick = () => {
			const selected = list.querySelector("input:checked");
			if (selected) gameStorage.setValue("dailyAccessory",Number(selected.value));
			updateOpenButton();
			dialog.close();
		};
		gameStorage.addValueChangeListener("dailyAccessory",updateOpenButton);
		updateOpenButton();
	}
	/** @description PUBLIC 與 FREE MAN 共用公開 Raid 設定 */
	function buildPublicRaidPicker(openButton) {
		const picker = createQuestPicker("pk-public-raid","選擇公開 Raid","checkbox");
		setupRaidPicker(openButton,picker,"publicRaid",readPublicRaidSelection);
	}
	/** @description 自開 Raid 使用獨立的勾選、清單快取及更新通知 */
	function buildMyRaidPicker(openButton) {
		const picker = createQuestPicker("pk-my-raid","選擇自開 Raid","checkbox");
		setupRaidPicker(openButton,picker,"myRaid",readMyRaidSelection);
	}
	/** @description 依屬性分組顯示等級,按完成後才將本次勾選寫回對應的設定 */
	function setupRaidPicker(openButton,picker,prefix,readSelection) {
		const { dialog,list,status,done,addGroup,addOption,show } = picker;
		const selectionKey = prefix + "ElementLevels";
		const catalogKey = prefix + "Catalog";
		let quests = readRaidCatalog(gameStorage.getValue(catalogKey));
		let draft = new Set();
		let edited = false;
		let catalogLoaded = false;
		let requestId = null;
		let requestTimer = null;

		function updateOpenButton() {
			const selection = readSelection();
			openButton.textContent = selection?.length ? `選擇 Raid・已選 ${selection.length} 關` :
				selection ? "選擇 Raid・未勾選" : "選擇 Raid 關卡";
		}
		function restoreDraft() {
			draft = new Set(readSelection()?.map(raidElementLevelKey));
		}
		function setLoadMessage(message) {
			status.textContent = message;
			status.hidden = !message;
		}
		function onQuestSelectionChange(event) {
			const checkbox = event.currentTarget;
			if (checkbox.checked) draft.add(checkbox.value);
			else draft.delete(checkbox.value);
			edited = true;
		}
		function renderList() {
			const scrollTop = list.scrollTop;
			list.replaceChildren();
			const optionsByElement = new Map();
			for (const quest of quests ?? []) {
				if (!optionsByElement.has(quest.element)) {
					const name = RAID_ELEMENT_NAMES[quest.element] ?? `屬性 ${quest.element}`;
					optionsByElement.set(quest.element,addGroup(quest.element,name));
				}
				const options = optionsByElement.get(quest.element);
				const checkbox = addOption(options,raidElementLevelKey(quest),`Lv.${quest.level}`,quest.title);
				checkbox.checked = draft.has(checkbox.value);
				checkbox.onchange = onQuestSelectionChange;
			}
			list.scrollTop = scrollTop;
		}
		function requestCatalog() {
			requestId = crypto.randomUUID();
			setLoadMessage("正在讀取 Raid 清單…");
			requestTimer = setTimeout(() => {
				requestId = null;
				setLoadMessage("讀取逾時,請在遊戲載入後重新開啟。");
			},12000);
			gameStorage.setValue(catalogKey + "Request",requestId);
		}
		gameStorage.addValueChangeListener(catalogKey,(_key,_previous,snapshot) => {
			if (requestId && requestId !== snapshot?.requestId) return;
			clearTimeout(requestTimer);
			requestId = null;
			const catalog = readRaidCatalog(snapshot);
			quests = catalog ?? quests;
			catalogLoaded = Boolean(catalog && !snapshot.failed);
			setLoadMessage(snapshot?.failed ? "無法讀取 Raid 清單,請稍後重新開啟。" : "");
			if (!edited) restoreDraft();
			renderList();
		});
		gameStorage.addValueChangeListener(selectionKey,updateOpenButton);
		done.onclick = () => {
			if (quests && edited) {
				const selection = quests.filter(quest => draft.has(raidElementLevelKey(quest)))
					.map(({element,level}) => ({element,level}));
				gameStorage.setValue(selectionKey,selection);
			}
			updateOpenButton();
			dialog.close();
		};
		openButton.onclick = () => {
			edited = false;
			restoreDraft();
			renderList();
			show();
			if (!catalogLoaded && !requestId) requestCatalog();
		};
		updateOpenButton();
	}
	/**
	 * @description Toggle Switch 樣式建構函式
	 * @param {HTMLElement} checkboxObj - 要綁定的 checkbox 原件
	 * @param {string} labelText - 開關旁的文字
	 * @param {Function} onToggleCallback - 狀態改變時的回呼函式
	 * @returns {HTMLElement}
	 */
	function createToggleSwitch(checkboxObj,labelText,onToggleCallback) {
		const toggleLabel = document.createElement("label");
		toggleLabel.setAttribute("style","display:flex; align-items:center; justify-content: space-between; cursor:pointer; padding: 3px 0; user-select: none; width: 100%; height: 22px; box-sizing: border-box;");
		toggleLabel.appendChild(document.createTextNode(labelText));
		checkboxObj.setAttribute("style","position:absolute; opacity:0; width:0; height:0; pointer-events:none;");
		toggleLabel.appendChild(checkboxObj);
		const toggleSlider = document.createElement("span");
		const toggleKnob = document.createElement("span");
		toggleSlider.appendChild(toggleKnob);
		toggleLabel.appendChild(toggleSlider);
		/**
		 * @description 依勾選狀態更新開關滑軌、圓鈕與標籤的樣式
		 */
		function renderVisual() {
			if (checkboxObj.checked) {
				toggleSlider.setAttribute("style","position:relative; display:inline-block; width:30px; height:16px; background-color:rgba(255,200,0,0.2); border:1px solid #FFC800; border-radius:20px; transition:all 0.1s ease-in-out; box-shadow: 0 0 6px rgba(255,200,0,0.4);");
				toggleKnob.setAttribute("style","position:absolute; content:''; height:10px; width:10px; left:2px; top:2px; background-color:#FFC800; border-radius:50%; transition:all 0.1s ease-in-out; transform:translateX(14px); box-shadow: 0 0 4px #FFC800;");
			} else {
				toggleSlider.setAttribute("style","position:relative; display:inline-block; width:30px; height:16px; background-color:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.2); border-radius:20px; transition:all 0.2s ease-in-out;");
				toggleKnob.setAttribute("style","position:absolute; content:''; height:10px; width:10px; left:2px; top:2px; background-color:#888; border-radius:50%; transition:all 0.1s ease-in-out; transform:translateX(0px);");
			}
		}
		renderVisual();
		checkboxObj.addEventListener("change",function() {
			renderVisual();
			if (onToggleCallback) onToggleCallback.call(this);
		});
		return toggleLabel;
	}
	/**
	 * @description 尋找目標元素,直到出現為止
	 * @param {string} selector - CSS 選擇器
	 * @param {number} [timeout=30000] - 最長等待時間 (ms)
	 * @returns {Promise<HTMLElement|null>}
	 */
	async function waitForElement(selector,timeout = 30000) {
		const startTime = Date.now();
		while (Date.now() - startTime < timeout) {
			const el = document.querySelector(selector);
			if (el) return el; //找到了,立刻回傳元素
			await new Promise(resolve => setTimeout(resolve,100));//找不到,等 0.1 秒再找
		}
		return null;
	}
	/**
	 * @description 初始化 Connecting 畫面監聽器
	 */
	async function initConnectingObserver() {
		_shieldElement = await waitForElement('#shield');//尋找Connecting畫面
		if (_shieldElement) {
			appendDebugLog("get shield ok");
		} else {
			appendDebugLog("no shield!");
			return;
		}
		//開始設定 MutationObserver
		const config = { 
			attributes: true,
			attributeFilter: ['style'] 
		};
		/**
		 * @description 監看 Connecting 遮罩的樣式並將目前顯示狀態寫入設定
		 */
		const callback = function(mutationsList) {
			for (const mutation of mutationsList) {
				if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
					const currentStyle = window.getComputedStyle(_shieldElement);
					//偵測顯示與隱藏
					if (currentStyle.display !== 'none') {
						gameStorage.setValue("hideConnectingScreen",true);
					} else {
						gameStorage.setValue("hideConnectingScreen",false);
					}
				}
			}
		};
		//啟動監聽
		const observer = new MutationObserver(callback);
		observer.observe(_shieldElement,config);
	}
	/**
	 * @description 初始化 Connecting 遮擋的開關樣式
	 */
	async function hideConnectingScreen() {
		if (document.getElementById('conditional-shield-style')) return;
		try {
			const styleNode = document.createElement('style');
			styleNode.id = 'conditional-shield-style';
			//只有當 html 標籤擁有 .shield-killer-on 類別時,才會強制壓制 #shield
			styleNode.innerHTML = `
				html.shield-killer-on #shield {
					display: none !important;
					visibility: hidden !important;
					pointer-events: none !important;
					opacity: 0 !important;
				}
			`;
			(document.head || document.documentElement).appendChild(styleNode);
			appendDebugLog("load connecting killer OK");
		} catch (error) {
			appendDebugLog("hideConnectingScreen:",error);
		}
	}
	/**
	 * @description 切換 Connecting 畫面的運作狀態
	 * @param {boolean} isOpen 
	 */
	function toggleConnectingKiller(isOpen) {
		try {
			hideConnectingScreen();
			const rootElement = document.documentElement; 
			if (isOpen) {
				rootElement.classList.add('shield-killer-on');
			} else {
				rootElement.classList.remove('shield-killer-on');
			}
		} catch (error) {
			appendDebugLog("toggleConnectingKiller:",error);
		}
	}
	/**
	 * @description 調整遊戲畫面大小
	 * @param {string} width - 寬度
	 * @param {string} height - 高度
	 * @returns {Promise<void>}
	 */
	async function adjustGameScreenSize(width,height) {
		try {
			const testScreen = await waitForElement(".test-screen.center-block");
			testScreen.style.width = width;
			testScreen.style.paddingBottom = "50px";
			//調整位置
			testScreen.style.marginLeft = "134px";
			testScreen.style.marginRight = "auto";
			testScreen.style.display = "block";

			const gameOuter = await waitForElement("#game-outer");
			gameOuter.style.width = width;
			gameOuter.style.height = height;
			gameOuter.classList.remove("frame");

			const classObserver = new MutationObserver(() => {
				if (gameOuter.classList.contains("frame")) {
					gameOuter.classList.remove("frame");
					classObserver.disconnect();
				}
			});
			classObserver.observe(gameOuter,{ attributes: true,attributeFilter: ["class"] });
			const shield = await waitForElement("#shield");
			shield.style.width = width;
			shield.style.height = height;
			const game = await waitForElement("#game");
			game.style.width = width;
			game.style.height = height;
		} catch (error) {
			appendDebugLog("adjustGameScreenSize:",error);
		}
	}
	/**
	 * @description 調整面板位置
	 */
	async function updateUIPositions() {
		try {
			const gameOuter = document.querySelector("#game-outer");
			if (!gameOuter) return;

			const rect = gameOuter.getBoundingClientRect();
			const scrollY = window.scrollY || document.documentElement.scrollTop;
			const scrollX = window.scrollX || document.documentElement.scrollLeft;
			const uiContainerWidth = 134;
			//設定 _uiContainer 靠左
			_uiContainer.style.left = `${rect.left - uiContainerWidth + scrollX - 2}px`;
			_uiContainer.style.top = `${rect.top + scrollY + 26}px`;
			_uiContainer.style.zIndex = "9999";
			//設定 _debugWrapper 靠下
			_debugWrapper.style.left = `${rect.left + scrollX + 8}px`;
			_debugWrapper.style.top = `${rect.bottom + scrollY + 30}px`;
			_debugWrapper.style.width = `${rect.width + 2}px`;
			_debugWrapper.style.zIndex = "9999";
		} catch (error) {
			appendDebugLog("updateUIPositions:",error);
		}
	}
	/**
	 * @description 增加拖曳功能,並加入畫面邊界保護
	 * @param {HTMLElement} dragHandle - 可拖曳的觸發區域
	 * @param {HTMLElement} dragTarget - 被拖曳的目標容器
	 */
	function makeDraggable(dragHandle,dragTarget) {
		let isDragging = false;
		let startX,startY;
		let initialLeft,initialTop;
		dragHandle.style.cursor = 'move';
		//滑鼠按下事件
		dragHandle.addEventListener('mousedown',(event) => {
			isDragging = true;
			startX = event.clientX;
			startY = event.clientY;
			initialLeft = dragTarget.offsetLeft;
			initialTop = dragTarget.offsetTop;
			event.preventDefault();
		});
		//滑鼠移動事件
		document.addEventListener('mousemove',(event) => {
			if (!isDragging) return;
			const deltaX = event.clientX - startX;
			const deltaY = event.clientY - startY;
			let newLeft = initialLeft + deltaX;
			let newTop = initialTop + deltaY;
			const maxLeft = window.innerWidth - dragTarget.offsetWidth;
			const maxTop = window.innerHeight - dragTarget.offsetHeight;
			newLeft = Math.max(0,Math.min(newLeft,maxLeft));
			newTop = Math.max(0,Math.min(newTop,maxTop));
			dragTarget.style.left = `${newLeft}px`;
			dragTarget.style.top = `${newTop}px`;
		});
		//滑鼠放開事件
		document.addEventListener('mouseup',() => {
			isDragging = false;
		});
	}
	/**
	 * @description 將資料寫入Database(Firebase)
	 */
	async function testFirebaseWrite() {
		const url = gameStorage.getValue("firebaseDbUrl","");
		if (!url || !url.startsWith("http")) {
			appendDebugLog("Invalid Firebase URL,please enter a valid URL.");
			return;
		}
		const customMsg = _firebaseMsgInput.value;
		if (!customMsg) return;
		const testData = {message:customMsg};

		appendDebugLog("Writing to Firebase...");
		try {
			const response = await fetch(url,{
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(testData)
			});
			if (response.ok) {
				appendDebugLog("Firebase write successful!");
				_firebaseMsgInput.value = "";
			} else {
				appendDebugLog(`Firebase write failed (Status: ${response.status})`);
			}
		} catch (error) {
			appendDebugLog("Error during Firebase write：" + error);
		}
	}
	/**
	 * @description 從Database(Firebase)讀取資料
	 */
	async function testFirebaseRead() {
		const url = gameStorage.getValue("firebaseDbUrl","");
		if (!url || !url.startsWith("http")) {
			appendDebugLog("Invalid Firebase URL,please enter a valid URL.");
			return;
		}
		appendDebugLog("Reading from Firebase...");
		try {
			const response = await fetch(url,{
				method: 'GET',
				headers: { 'Content-Type': 'application/json' }
			});
			if (response.ok) {
				const data = await response.json();
				appendDebugLog("Firebase read successful");
				appendDebugLog(data.message);
			} else {
				appendDebugLog(`Firebase read failed (Status: ${response.status})`);
			}
		} catch (error) {
			appendDebugLog("Error during Firebase read: " + error);
		}
	}
}
/**
 * @description 遊戲頁面程式,遊戲引擎為 cocos2d-js-v3.13.js
 */
function onGameApp() {
	const sendGameFrameMessage = createGameFrameSender();
	let _animationSpeedFactor = gameStorage.getValue("animationSpeedFactor",2.3);//動畫加速
	//略過開關和各項時間分開管理,_animationDelays 為 null 時尚未初始化,_originalAnimationDelays 只保存本次遊戲的原值
	let _skipAnimationDelay = gameStorage.getValue("skipAnimationDelay",false) === true;//沿用原有的共用等待開關
	let _animationDelays = null;//遊戲完成載入時才套用數值
	const _originalAnimationDelays = new Map();//曾經手動調整的進階項目原值
	let _autoAttackEnabled = gameStorage.getValue("isAutoAttackEnabled",false);//自動攻擊
	let _isAutoDeployEnabled = gameStorage.getValue("isAutoDeployEnabled",false);//自動選擇幻獸與隊伍進場
	let _autoRetryEnabled = gameStorage.getValue("isAutoRetryEnabled",false);//自動再挑戰
	let _myHelpTarget = gameStorage.getValue("myRaidHelpTarget","none");//自開Raid自動求援
	let _othersHelpTarget = gameStorage.getValue("othersRaidHelpTarget","none");//他開Raid自動求援
	let _raidHelpLevel = gameStorage.getValue("raidHelpLevel",DEFAULT_RAID_HELP_LEVEL);//大於此Raid Level就自動求援
	let _cocosTimeScale = gameStorage.getValue("gameTimeScale",1.0);//cocos引擎提速
	let _cocosFps = gameStorage.getValue("targetFps",30);//cocos引擎FPS
	let _httpDelay = gameStorage.getValue("httpDelay",100);//Http取值回應延遲
	let _autoSummonEnabled = gameStorage.getValue("isAutoSummonEnabled",false);//開場招喚幻獸
	let _autoStampEnabled = gameStorage.getValue("isAutoEmoteEnabled",false);//開場隨機表情
	let _isRaidOverviewEnabled = gameStorage.getValue("isRankingEnabled",false);//顯示 Raid 戰況
	let _autoBattleModeEnabled = gameStorage.getValue("isAutoBattleModeEnabled",false);//開場自動戰鬥模式
	let _autoAPBPEnabled = gameStorage.getValue("isAutoApBpRefillEnabled",false);//自動補給AP|BP
	let _autoReloadEnabled = gameStorage.getValue("isAutoReloadEnabled",false);//自動戰鬥時閒置重整(防卡)
	//各項時間皆為毫秒,戰鬥操作逾時只取消該次工作,是否重整另由實際進度決定
	const BATTLE_WATCHDOG = {
		attack: 8000,     //Attack 可按,反覆嘗試卻沒有戰果
		queue: 12000,     //輸入佇列有指令,一直沒有結算
		idle: 12000,      //一般等待
		animation: 16000, //演出或面板暫時隱藏,敵方全滅、Next、結算切場各自使用這段等待時間
		opening: 16000,   //等待開場就緒,或已開始的求援、召喚等工作
		task: 12000,      //單次戰鬥決策的最長執行時間
		lock: 5000,       //送出重整後先停手,等遊戲切換場景
		cooldown: 10000,  //同一場戰鬥兩次重整之間的最短間隔
		maxAttempts: 3    //同一次停滯最多重整三次,包含第一次
	};
	let _battleRecovery = null;//同一 battleId 重建場景仍沿用冷卻及連續重整次數
	let _logPacketsEnabled = gameStorage.getValue("isPacketLoggingEnabled",false);//輸出傳輸資訊
	let _connectingVisible = gameStorage.getValue("hideConnectingScreen",false);//Connecting畫面
	let _errorPopupVisible = gameStorage.getValue("disableErrorPopups",false);//Error彈窗
	let _enemyNumEnabled = gameStorage.getValue("showEnemyHpValues",false);//顯示敵方血量數字
	let _skipScenario = gameStorage.getValue("isSkipScenario",false);//自動略過劇情
	let _autonomousRobot = gameStorage.getValue("autonomousRobot","none");//目前使用的輔助機器人名稱
	let _firebaseDbUrl = gameStorage.getValue("firebaseDbUrl","");//暫存救援ID的Database網址
	let _playerId = 0;//玩家ID
	let _playerNickname = "";//玩家暱稱
	let _isTaskProcessing = false;//任務執行鎖
	let _gameEngineInitialized = false;//避免重複安裝場景監聽與引擎設定
	let _currentSceneName = "unknown";//現在場景名稱
	let _currentStage = 0;//現在階段索引
	let _maxStage = 0;//最大階段
	let _httpClient = null;//HTTP連接
	let _battleWorld = null;//戰鬥場景
	let _language = 0;//遊戲顯示語言,0:jp,1:cht,2:en
	let _questType = "unknown";//關卡類型
	let _raidBattlePair = null;//只在場次相符時使用進場前取得的敵方屬性與等級
	let _apItemId = null;//AP道具ID(小聖靈藥)
	let _ap2ItemId = null;//AP道具ID(大聖靈藥)
	let _bpItemId = null;//BP道具ID(能量種子)
	let _bp2ItemId = null;//BP道具ID(能量樹葉)
	let _battleId = 0;//現在關卡ID
	let _enemyLevel = 0;//進場時關卡Boss等級
	let _enemyElement = '';//進場時關卡屬性
	let _enemyCount = 0;//進場時關卡敵人數量
	let _raidOverviewData = null;//同一場 Raid 換階段時保留收到的戰況
	let _raidPointsPrototype = null;//第一次進入 Raid 後可即時調整功績演出
	let _lastBattleTimestamp = 0;//記錄上次戰鬥時更新的時間戳記
	let _battleLoop = null;//由目前的戰鬥場景持有監控迴圈
	let _pendingBattleStart = null;
	const _battleNavigationWaiters = new Set();//等候指定戰鬥進場的導航
	const BATTLE_LOOP_TIMEOUT = new Error("EXECUTION_HANG_TIMEOUT");
	const RAID_ACTIVITY_WINDOW_MS = 60000;
	const RAID_OVERVIEW_ROWS_PER_COLUMN = 15;
	const _questResultScenes = new WeakMap();//結算場景與它直接轉往的逾時補救場景
	let _questSummonSelection = null;//目前選幻獸場景的自動部署進度

	//daily robot資料區
	let _isDailySearching = false;//避免重復執行
	let _dailyQuests = [];//待處理的每日戰鬥關卡
	let _dailyQuestLevelMax = gameStorage.getValue("dailyQuestLevelMax",DEFAULT_DAILY_QUEST_LEVEL_MAX);//每日Raid關卡等級上限,大於此等級不執行
	let _dailyElementQuestId = 37;//每日屬性任務的執行關卡
	let _dailyMaterialQuestId = 35;//每日素材任務的執行關卡
	let _dailyAccessoryQuestId = gameStorage.getValue("dailyAccessory",5);//每日飾品任務的執行關卡

	//public raid robot資料區
	let _isPublicRaidSearching = false;//避免重復執行
	let _publicRaidEnemyHp = gameStorage.getValue("publicRaidEnemyHp",30.0);//必須高於此血量(%)
	let _publicRaidParticipants = gameStorage.getValue("publicRaidParticipants",8);//必須小於此人數
	let _publicRaidEnemyLevelMin = gameStorage.getValue("publicRaidEnemyLevelMin",109);//必須大於此等級
	let _publicRaidEnemyLevelMax = gameStorage.getValue("publicRaidEnemyLevelMax",200);//必須小於此等級
	let _publicRaidType = gameStorage.getValue("publicRaidType",0);//0:一般Raid優先,1:事件Raid優先
	let _raidQuestsPromise = null;//同時開啟選單與啟動自開 Raid 時共用進行中的查詢

	//rescue raid robot 與 my raid robot 資料區
	let _isMyRaidSearching = false;//避免重復執行
	let _robotRescueRaidTimerId = null;//避免重復執行
	let _lastRescueId = "";//上一次取得的救援ID
	let _rescueInterval = gameStorage.getValue("rescueInterval",3000);//救援碼詢問間隔時間(ms)

	//union robot資料區
	let _isUnionSearching = false;//避免重復執行
	let _unionEventId = 0;//暫存事件ID
	let _unionPartyID = 0;//暫存隊伍
	let _unionElement = 0;//暫存支援幻獸屬性
	let _unionBattleId = null;//只使用本場公會戰的等級,避免手動進場時沿用上次的紀錄
	let _unionLevel = 0;//暫存進入關卡等級
	let _janitorMode = gameStorage.getValue("janitorMode",false);//關卡收屍者模式

	//raid event robot資料區
	let _isRaidEventSearching = false;//避免重復執行
	let _raidEventID = 0;//暫存事件ID

	//eidolon Orb robot資料區
	let _isEidolonOrbSearching = false;//避免重復執行

	//free man robot資料
	let _isFreeManSearching = false;//避免重復執行

	//epic robot資料區
	let _isEpicSearching = false;//避免重復執行
	const _epicQuests = [];//待處理的史詩關卡
	const _epicTargetItemIds = [3,11,4001,10002];//要兌換的目標識別[魂玉,豪華轉蛋券,幻魔核心,幻獸寶珠]
	const _minimumEpicCurrency = 200;//最小貨幣數量
	let _currentEpicIndex = -1;//正在累積貨幣的史詩關卡

	//檢視傳輸資訊
	const _httpQueue = [];//待處理的請求及回應
	let _httpRequestId = 0;//讓請求和回應使用相同編號
	let _isProcessingHttpQueue = false;//標記目前是否正在處理佇列中,避免重複觸發
	let _battleStartInfo = null;//前一場戰鬥的啟動資訊,{url:?,Json:?}
	const _imageCollector = false;//要抓遊戲裡的圖才打開,避免拖累遊戲
	const _interceptedImageUrls = new Set();//記錄攔截到的圖片網址
	/** 
	 * @description 延遲
	 * @param {number} ms - 毫秒
	 */
	const sleep = (ms) => new Promise(resolve => setTimeout(resolve,ms));
	/** 
	 * @description 隨機延遲
	 * @param {number} ms - 毫秒
	 */
	const sleepRandom = (baseMs,jitterMs = 100) => sleep(baseMs + Math.floor(Math.random() * jitterMs));

	init();//程式進入點

	/**
	 * @description 初始化遊戲引擎與攔截邏輯
	 */
	async function init() {
		try {
			//程式開始,等待遊戲載入
			setTimeout(initNetworkHooks,1200);
			debugLog('initialization part1 starting...');
			//不顯示Server錯誤初始化
			initErrorKillerStyle();
			toggleErrorKiller(_errorPopupVisible);
			//開場輔助機先清空
			if (_autonomousRobot !== "none") sendRobotStrike();

			//監聽來自外層訊號
			gameStorage.addValueChangeListener("disableErrorPopups",function(key,oldValue,newValue,remote) {
				_errorPopupVisible = newValue;
				toggleErrorKiller(_errorPopupVisible);//Error彈窗顯示
			});
			gameStorage.addValueChangeListener("triggerReload",function() {
				sendGameFrameMessage({ type: "action_lock",lock: false });//恢復外層UI
				location.reload();//重新載入遊戲
			});
			gameStorage.addValueChangeListener("SellItems",async function() {
				runTaskSafely(executeItemReclamation);//還原武器幻獸飾品
			});
			gameStorage.addValueChangeListener("AutoFreeGacha",async function() {
				runTaskSafely(executeFreeGacha);//每日十連
			});
			gameStorage.addValueChangeListener("AutoRaidGacha",async function() {
				runTaskSafely(/** @description 依序處理當期和即將到期的 Raid 抽卡券 */ async () => {
					await executeRaidGacha();//抽當期Raid券
					await executeExpiringRaidGacha();//抽即期Raid券
				});
			});
			gameStorage.addValueChangeListener("ClearMissions",async function() {
				runTaskSafely(claimMissionRewards);//清空任務欄
			});
			gameStorage.addValueChangeListener("ClearPresents",async function() {
				runTaskSafely(collectAllPresents);//清空禮物箱
			});
			gameStorage.addValueChangeListener("watchEpisodes",function() {
				runTaskSafely(autoPlayUnreadEpisodes);//清空未觀賞劇情
			});
			gameStorage.addValueChangeListener("developerTest2",function() {
				runTaskSafely(executeDeveloperTests);//測試
			});
			gameStorage.addValueChangeListener("getCacheImage",function() {
				runTaskSafely(downloadInterceptedImages);//下載快取中的圖片
			});
			gameStorage.addValueChangeListener("MyInfo",function() {
				runTaskSafely(downloadMyInformation);//整理持有資料並在新分頁開啟海豹表
			});
			gameStorage.addValueChangeListener("getAllData",function() {
				runTaskSafely(async () => {
					try {
						await exportAllHimeData();//取得所有神姬資料
						await exportAllSummonData();//取得所有幻獸資料
						await exportAllSoulData();//取得所有英靈資料
						await exportAllWeaponData();///取得所有武器資料
					} catch (error) {
						debugLog("getAllData: " + error);
					}
				});
			});
			gameStorage.addValueChangeListener("getScene",function() {
				runTaskSafely(async () => {
					//取得目前遊戲場景內的節點資料
					try {
						const currentScene = typeof cc === 'undefined' ? null : cc?.director?.getRunningScene?.();
						if (!currentScene) return;
						await fetchAllNodes(currentScene);
					} catch (error) {
						debugLog("getScene: " + error);
					}
				});
			});
			gameStorage.addValueChangeListener("shopping",function() {
				runTaskSafely(async () => {
					//執行商店兌換並在成功後再掃描一次
					try {
						const successCount = await autoPurchaseShopItems();//商店兌換
						if (successCount > 0) await autoPurchaseShopItems();
					} catch (error) {
						debugLog("shopping: " + error);
					}
				});
			});
			gameStorage.addValueChangeListener("animationSpeedFactor",function(key,oldValue,newValue,remote) {
				_animationSpeedFactor = newValue;
				applyAnimationSpeed();//動畫加速
			});
			//開關只影響下一次共用等待,不重寫各項時間,也不取消已排定的等待
			gameStorage.addValueChangeListener("skipAnimationDelay",function(key,oldValue,newValue,remote) {
				_skipAnimationDelay = newValue === true;
		});
		gameStorage.addValueChangeListener("animationDelays",function(key,oldValue,newValue) {
			//遊戲尚未就緒時由 initCacheAndDelay 稍後讀取,就緒後僅更新數值,避免再次安裝攔截或查詢玩家資料
			if (!_animationDelays) return;
			_animationDelays = readAnimationDelays(newValue);
			applyAnimationDelays();
			});
			gameStorage.addValueChangeListener("isAutoAttackEnabled",function(key,oldValue,newValue,remote) {
				_autoAttackEnabled = newValue;//戰鬥開始自動攻擊
				if (_battleLoop) _battleLoop.watch.since = null;
			});
			gameStorage.addValueChangeListener("isAutoDeployEnabled",function(key,oldValue,newValue,remote) {
				_isAutoDeployEnabled = newValue;//自動選擇幻獸與隊伍進場
				if (!newValue) {
					cancelQuestSummonSelectionCheck();
				} else if (typeof cc !== "undefined") {
					void onQuestSummonSelection(cc.director?.getRunningScene?.());
				}
			});
			gameStorage.addValueChangeListener("isAutoRetryEnabled",function(key,oldValue,newValue,remote) {
				_autoRetryEnabled = newValue;//自動連續挑戰
			});
			gameStorage.addValueChangeListener("myRaidHelpTarget",function(key,oldValue,newValue,remote) {
				_myHelpTarget = newValue;//自開Raid發送救援
			});
			gameStorage.addValueChangeListener("othersRaidHelpTarget",function(key,oldValue,newValue,remote) {
				_othersHelpTarget = newValue;//他開Raid發送救援
			});
			gameStorage.addValueChangeListener("raidHelpLevel",function(key,oldValue,newValue,remote) {
				_raidHelpLevel = newValue;//小於此Raid Level就不求援
				debugLog(`Level is below ${_raidHelpLevel},skipping support request.`);
			});
			gameStorage.addValueChangeListener("showEnemyHpValues",function(key,oldValue,newValue,remote) {
				_enemyNumEnabled = newValue;//顯示敵方血量數字
			});
			gameStorage.addValueChangeListener("isSkipScenario",function(key,oldValue,newValue,remote) {
				_skipScenario = newValue;//自動略過劇情
			});
			gameStorage.addValueChangeListener("autonomousRobot",function(key,oldValue,newValue,remote) {
				_autonomousRobot = newValue;//使用的機器人
				robotRun("submitOrder");
			});
			gameStorage.addValueChangeListener("firebaseDbUrl",function(key,oldValue,newValue,remote) {
				_firebaseDbUrl = newValue;//更新firebase URL
			});
			gameStorage.addValueChangeListener("gameTimeScale",function(key,oldValue,newValue,remote) {
				_cocosTimeScale = newValue;
				applyGlobalTimeScale();//遊戲引擎速度
			});
			gameStorage.addValueChangeListener("targetFps",function(key,oldValue,newValue,remote) {
				_cocosFps = newValue;
				applyFPS();//遊戲禎數
			});
			gameStorage.addValueChangeListener("httpDelay",function(key,oldValue,newValue,remote) {
				_httpDelay = newValue;//Http取值回應延遲
			});
			gameStorage.addValueChangeListener("isAutoSummonEnabled",function(key,oldValue,newValue,remote) {
				_autoSummonEnabled = newValue;//戰鬥開始招喚幻獸
			});
			gameStorage.addValueChangeListener("isAutoEmoteEnabled",function(key,oldValue,newValue,remote) {
				_autoStampEnabled = newValue;//戰鬥開始發送表情
			});
			gameStorage.addValueChangeListener("isRankingEnabled",function(key,oldValue,newValue,remote) {
				_isRaidOverviewEnabled = newValue;//顯示Raid人員
			});
			gameStorage.addValueChangeListener("isAutoBattleModeEnabled",function(key,oldValue,newValue,remote) {
				_autoBattleModeEnabled = newValue;//啟用各關卡的開場自動設定
			});
			gameStorage.addValueChangeListener("isAutoApBpRefillEnabled",function(key,oldValue,newValue,remote) {
				_autoAPBPEnabled = newValue;//結算自動補給
			});
			gameStorage.addValueChangeListener("isAutoReloadEnabled",function(key,oldValue,newValue,remote) {
				_autoReloadEnabled = newValue;//自動戰鬥時閒置重整(防卡)
				if (_battleLoop) _battleLoop.watch.since = null;
			});
			gameStorage.addValueChangeListener("isPacketLoggingEnabled",function(key,oldValue,newValue,remote) {
				_logPacketsEnabled = newValue;//Http傳輸資訊
			});
			gameStorage.addValueChangeListener("scenarioStart",function() {
				onScenario();//進入劇情
			});
			gameStorage.addValueChangeListener("scenarioSkip",function() {
				onScenarioSkip();//劇情點擊Skip
			});
			gameStorage.addValueChangeListener("loveSceneStart",function() {
				onLoveScenes();//進入寢室
			});
			gameStorage.addValueChangeListener("LoveScenesSkip",function() {
				onLoveScenesSkip();//寢室點擊Skip
			});
			gameStorage.addValueChangeListener("hideConnectingScreen",function(key,oldValue,newValue,remote) {
				_connectingVisible = newValue;//隱藏Connecting畫面
			});
			gameStorage.addValueChangeListener("janitorMode",function(key,oldValue,newValue,remote) {
				_janitorMode = newValue;//煉獄收屍者
			});
			gameStorage.addValueChangeListener("dailyQuestLevelMax",function(key,oldValue,newValue,remote) {
				_dailyQuestLevelMax = newValue;//每日Raid關卡等級上限
			});
			gameStorage.addValueChangeListener("dailyAccessory",function(key,oldValue,newValue,remote) {
				_dailyAccessoryQuestId = newValue;//每日飾品任務的執行關卡
			});
			gameStorage.addValueChangeListener("rescueInterval",function(key,oldValue,newValue,remote) {
				_rescueInterval = newValue;//救援碼詢問間隔時間
			});
			gameStorage.addValueChangeListener("battleAutoRaidCatalogRequest",(_key,_oldValue,requestId) => {
				void refreshRaidCatalog("battleAutoRaid",requestId);
			});
			gameStorage.addValueChangeListener("myRaidCatalogRequest",(_key,_oldValue,requestId) => {
				void refreshRaidCatalog("myRaid",requestId);
			});
			gameStorage.addValueChangeListener("publicRaidEnemyHp",function(key,oldValue,newValue,remote) {
				_publicRaidEnemyHp = newValue;//血量閥值
			});
			gameStorage.addValueChangeListener("publicRaidParticipants",function(key,oldValue,newValue,remote) {
				_publicRaidParticipants = newValue;//人數閥值
			});
			gameStorage.addValueChangeListener("publicRaidEnemyLevelMin",function(key,oldValue,newValue,remote) {
				_publicRaidEnemyLevelMin = newValue;//等級閥值
			});
			gameStorage.addValueChangeListener("publicRaidEnemyLevelMax",function(key,oldValue,newValue,remote) {
				_publicRaidEnemyLevelMax = newValue;//等級閥值
			});
			gameStorage.addValueChangeListener("publicRaidCatalogRequest",(_key,_oldValue,requestId) => {
				void refreshRaidCatalog("publicRaid",requestId);
			});
			gameStorage.addValueChangeListener("publicRaidElementLevels",(_key,previous,selection) => {
				//已因空清單暫停時,重新勾選可從非戰鬥場景繼續搜尋
				if (previous?.length || !selection?.length || _autonomousRobot !== "public" || _currentSceneName === "battle") return;
				robotRun("submitOrder");
			});
		} catch (error) {
			debugLog("init:",error);
		}
	}
	/**
	 * @description 伺服器錯誤遮擋的樣式開關初始化
	 */
	function initErrorKillerStyle() {
		//檢查是否已經注入過
		if (document.getElementById('error-killer-style')) return;
		try {
			const styleNode = document.createElement('style');
			styleNode.id = 'error-killer-style';
			styleNode.innerHTML = `
				html.error-killer-on #error-ui {
					display: none !important;
					visibility: hidden !important;
					pointer-events: none !important;
					opacity: 0 !important;
					z-index: -1 !important;
				}`;
			(document.head || document.documentElement).appendChild(styleNode);
			debugLog("load error killer OK");
		} catch (error) {
			debugLog("initErrorKillerStyle:",error);
		}
	}
	/**
	 * @description 切換伺服器錯誤是否顯示
	 * @param {boolean} isOpen - 是否開啟
	 */
	function toggleErrorKiller(isOpen) {
		try {
			initErrorKillerStyle();
			const rootElement = document.documentElement;
			if (isOpen) {
				rootElement.classList.add('error-killer-on');
			} else {
				rootElement.classList.remove('error-killer-on');
			}
		} catch (error) {
			debugLog("toggleErrorKiller:",error);
		}
	}
	/**
	 * @description 初始化步驟,傳輸攔截
	 */
	async function initNetworkHooks() {
		try {
			//等待kh建立完成
			if (!khutil || !kh || !kh.Monitor || !kh.HttpConnection || !kh.PlayerGameConfig || !kh.Character || !kh.Enemy || !kh.Summon || !kh.pc || !kh.pc.enh_evo ) {
				setTimeout(initNetworkHooks,500);
				return;
			}
			//廢除路徑檢查機制(防外掛?)
			kh.Monitor.prototype.checkPath = () => {};
			//過濾傳送資料
			kh.postMessageRaw = kh.postMessage;
			const originalPostMessage = kh.postMessage;
			//依訊息類型決定是否交給原本的遊戲訊息方法
			kh.postMessage = function(e,r,s) {
				//if (e !== "setSession") debugLog("postMessage: " + e);
				if (e === "deployTouchShield") return;//不給遮
				if (e === "deployLoading") return;
				return originalPostMessage.apply(this,arguments);
			}
			//取得 GET、POST、PUT 的請求與最終回應記錄,保留原本的連線與重試流程
			const http = kh.HttpConnection.prototype;
			for (const method of ["get","post","put"]) {
				//保存原生方法的引用,方便直接呼叫原本的實作
				http[method + "Raw"] = http[method];
				http[method] = createHttpMethodHook(method);
			}
			//修改預設的重試設定參數
			kh.HttpConnection.prototype.DEFAULT_RETRY_SETTINGS.minWait = 500;
			kh.HttpConnection.prototype.DEFAULT_RETRY_SETTINGS.maxCount = 10;
			kh.HttpConnection.prototype.DEFAULT_RETRY_SETTINGS.deadline = 40000;
			//斷線重連視窗攔截,直接重連
			kh.HttpConnection.prototype._processRetryResponseRaw = kh.HttpConnection.prototype._processRetryResponse;
			//更新失敗連線狀態並依重試次數安排重試或重新載入
			kh.HttpConnection.prototype._processRetryResponse = function (argsData,error,timeMs,resultMsg) {
				if (!error || !error.body) return false;
				const [actionFn,reqObj,defer,connStats,reqType] = argsData;
				connStats.endAt = timeMs;
				connStats.result = resultMsg;
				const notifyCenter = kh.createInstance("notificationCenter");
				notifyCenter.dispatchEvent("connectionEnded",[reqObj.url,connStats,undefined,reqType]);
				kh.postMessage("removeLoading");
				if (connStats.count < 20) {
					this._retryAfterMinWait(argsData,error,500);
				} else {
					kh.postMessage("reload");
				}
			};
			//安排下一次連線重試
			kh.HttpConnection._openRetryMessagePopup = function (argsData,error) {
				this._retryAfterMinWait(argsData,error,500);
			}
			//初始化 HTTP 連接
			if (!_httpClient) {_httpClient = kh.createInstance("HttpConnection");}
			//攻擊動畫加速,default 2.3,數字越大速度越快
			debugLog(`PlayerGameConfig.BATTLE_SPEED_SETTINGS: ${kh.PlayerGameConfig.prototype.BATTLE_SPEED_SETTINGS.quick} -> ${_animationSpeedFactor}`);
			kh.PlayerGameConfig.prototype.BATTLE_SPEED_SETTINGS.quick = _animationSpeedFactor;
			//彈窗攔截
			await hookAllPopups();
			//繼續設定
			setTimeout(initGameEngine,0);
			debugLog('initialization part2 starting...');
		} catch(error) {
			debugLog("initNetworkHooks: " + error);
		}
	}
	/** @description 依 HTTP 方法建立請求與最終回應的掛鉤 */
	function createHttpMethodHook(method) {
		return function (requestData,reqType = "normal") {
			//在遊戲正規化 ID 與網址前保存請求,回應會沿用同一個 requestId
			const request = { requestId: ++_httpRequestId,method,url: requestData?.url };
			//關閉傳輸日誌時,只保留用來更新再次挑戰紀錄的請求
			if (_logPacketsEnabled || getBattleRequestKind(method,request.url,requestData?.json)) {
				enqueueHttpPacket({ ...requestData,...request,phase: "request" });
			}

			let pending;
			try {
				this.errorIfNotSetSessionId();
				//由遊戲發出連線事件並管理重試,每次實際送出時都會套用 URL 委派
				pending = this._wrapFireEvent(async req => {
					req = this._normalizeId(req);
					const actualUrl = this._URLDelegate.process(req);
					try {
						const response = await this._connect[method](actualUrl);
						//POST、PUT 成功後更新連線旗標,再套用設定的回應延遲
						if (method !== "get") {
							PurgeRule.setChangeConnectionFlag();
							if (_httpDelay > 0) await sleep(_httpDelay);
						}
						return response;
					} catch (error) {
						//交回遊戲判斷傳輸錯誤,讓原生錯誤與重試流程接手
						return this.checkFailedReason(error);
					}
				},requestData,reqType);
			} catch (error) {
				//Session 檢查等同步失敗也會記錄,並將原始例外交回呼叫端
				enqueueHttpResponse(request,"error",error);
				throw error;
			}
			//觀察整次請求的最終結果,原生重試沿用同一個 Promise
			pending.then(
				response => enqueueHttpResponse(request,"response",response),
				error => enqueueHttpResponse(request,"error",error)
			);
			//回傳同一個 Q Promise,供遊戲端使用 .fail()、.spread() 等方法
			return pending;
		};
	}
	/**
	 * @description 批量攔截遊戲彈窗事件,並印出對應的說明
	 */
	async function hookAllPopups() {
		let lastClassName = "";
		try {
			//自動返回戰鬥
			if (kh.PopupFactoryComApRestart) {
				kh.PopupFactoryComApRestart.prototype.onPopupOpenedRaw = kh.PopupFactoryComApRestart.prototype.onPopupOpened;
				const comApRestartOnPopupOpened = kh.PopupFactoryComApRestart.prototype.onPopupOpened;
				//開啟補給後回到任務的彈窗時安排再戰
				kh.PopupFactoryComApRestart.prototype.onPopupOpened = function (popup,...args) {
					const result = comApRestartOnPopupOpened.call(this,popup,...args);
					setTimeout(() => {simulateTouch(popup.seekWidgetByName('btn_restart'));},0);
					return result;
				};
			} else {
				debugLog(`no kh.PopupFactoryComApRestart`);
			}
			//結算MVP自動略過
			if (kh.PopupFactoryMvp) {
				kh.PopupFactoryMvp.prototype.onPopupOpenedRaw = kh.PopupFactoryMvp.prototype.onPopupOpened;
				const mvpOnPopupOpened = kh.PopupFactoryMvp.prototype.onPopupOpened;
				//開啟 MVP 結算彈窗時安排確認
				kh.PopupFactoryMvp.prototype.onPopupOpened = function (popup,...args) {
					const result = mvpOnPopupOpened.call(this,popup,...args);
					setTimeout(() => {simulateTouch(popup.seekWidgetByName('blue_btn'));},0);
					return result;
				};
			} else {
				debugLog(`no kh.PopupFactoryMvp`);
			}
			//AP|BP不足
			if (kh.PopupFactoryComNeedApBp1) {
				kh.PopupFactoryComNeedApBp1.prototype.onPopupOpenedRaw = kh.PopupFactoryComNeedApBp1.prototype.onPopupOpened;
				const comNeedApBp1PopupOpened = kh.PopupFactoryComNeedApBp1.prototype.onPopupOpened;
				//依自動補給設定處理 AP 或 BP 不足的彈窗
				kh.PopupFactoryComNeedApBp1.prototype.onPopupOpened= function (popup,...args) {
					const result = comNeedApBp1PopupOpened.call(this,popup,...args);
					if (_autoAPBPEnabled) {
						setTimeout(() => {simulateTouch(popup.seekWidgetByName('blue_btn'));},0);
					}
					return result;
				};
			} else {
				debugLog(`no kh.PopupFactoryComNeedApBp1`);
			}
			//AP|BP使用結果
			if (kh.PopupFactoryComUseResult) {
				kh.PopupFactoryComUseResult.prototype.onPopupOpenedRaw = kh.PopupFactoryComUseResult.prototype.onPopupOpened;
				const comUseResultPopupOpened = kh.PopupFactoryComUseResult.prototype.onPopupOpened;
				//依自動補給設定處理補給結果彈窗
				kh.PopupFactoryComUseResult.prototype.onPopupOpened = function (popup,...args) {
					const result = comUseResultPopupOpened.call(this,popup,...args);
					if (_autoAPBPEnabled) {
						setTimeout(() => {simulateTouch(popup.seekWidgetByName('blue_btn'));},0);
					}
					return result;
				};
			} else {
				debugLog(`no kh.PopupFactoryComUseResult`);
			}
			//任務/活動簡介
			if (kh.PopupFactoryAQ002Brief) {
				kh.PopupFactoryAQ002Brief.prototype.onPopupOpenedRaw = kh.PopupFactoryAQ002Brief.prototype.onPopupOpened;
				const aQ002BriefPopupOpened = kh.PopupFactoryAQ002Brief.prototype.onPopupOpened;
				//依目前設定處理任務或活動簡介彈窗
				kh.PopupFactoryAQ002Brief.prototype.onPopupOpened = function (popup,...args) {
					const result = aQ002BriefPopupOpened.call(this,popup,...args);
					if (_skipScenario) {
						setTimeout(() => {simulateTouch(popup.seekWidgetByName('yellow_btn'));},0);
					}
					return result;
				};
			} else {
				debugLog(`no kh.PopupFactoryAQ002Brief`);
			}
			//只監聽,尚未使用的部分
			const popupConfig = [
				{classRef: kh.PopupFactory,name: "PopupFactory",desc: "彈窗"},
				{classRef: kh.PopupFactoryAbilityAcquired,name: "PopupFactoryAbilityAcquired",desc: "獲得技能"},
				{classRef: kh.PopupFactoryAQ002Log,name: "PopupFactoryAQ002Log",desc: "任務/任務日誌"},
				{classRef: kh.PopupFactoryBlack,name: "PopupFactoryBlack",desc: "黑彈窗"},
				{classRef: kh.PopupFactoryBlackBlue,name: "PopupFactoryBlackBlue",desc: "黑藍彈窗"},
				{classRef: kh.PopupFactoryBlackRed,name: "PopupFactoryBlackRed",desc: "黑紅彈窗"},
				{classRef: kh.PopupFactoryBlue,name: "PopupFactoryBlue",desc: "藍彈窗"},
				{classRef: kh.PopupFactoryBuyResult,name: "PopupFactoryBuyResult",desc: "購買結果"},
				{classRef: kh.PopupFactoryCharacterAbilityAcquired,name: "PopupFactoryCharacterAbilityAcquired",desc: "角色技能獲得"},
				{classRef: kh.PopupFactoryCharacterAbilityImproved,name: "PopupFactoryCharacterAbilityImproved",desc: "角色技能提升"},
				{classRef: kh.PopupFactoryCharacterAcquired,name: "PopupFactoryCharacterAcquired",desc: "獲得新角色"},
				{classRef: kh.PopupFactoryComAgeLimitB,name: "PopupFactoryComAgeLimitB",desc: "年齡限制提示"},
				{classRef: kh.PopupFactoryComBackCheck,name: "PopupFactoryComBackCheck",desc: "返回確認"},
				{classRef: kh.PopupFactoryComBackResult,name: "PopupFactoryComBackResult",desc: "返回結果"},
				{classRef: kh.PopupFactoryComCharChange,name: "PopupFactoryComCharChange",desc: "角色變更確認"},
				{classRef: kh.PopupFactoryComConfirmBonus,name: "PopupFactoryComConfirmBonus",desc: "獎勵確認"},
				{classRef: kh.PopupFactoryComEditComment,name: "PopupFactoryComEditComment",desc: "編輯評論"},
				{classRef: kh.PopupFactoryComGreeting,name: "PopupFactoryComGreeting",desc: "留言板招呼"},
				{classRef: kh.PopupFactoryComLeaderChange,name: "PopupFactoryComLeaderChange",desc: "公會長變更確認"},
				{classRef: kh.PopupFactoryComLeaderChangeDone,name: "PopupFactoryComLeaderChangeDone",desc: "公會長變更完成"},
				{classRef: kh.PopupFactoryComMemberFire,name: "PopupFactoryComMemberFire",desc: "踢出成員"},
				{classRef: kh.PopupFactoryComNeedApBp,name: "PopupFactoryComNeedApBp",desc: "AP/BP不足_0"},
				{classRef: kh.PopupFactoryComNeedApBp2,name: "PopupFactoryComNeedApBp2",desc: "AP/BP不足_2"},
				{classRef: kh.PopupFactoryComPartyAutoOrg,name: "PopupFactoryComPartyAutoOrg",desc: "隊伍自動編成"},
				{classRef: kh.PopupFactoryComRoleChange,name: "PopupFactoryComRoleChange",desc: "位置變更"},
				{classRef: kh.PopupFactoryComWeaponSummonAutoOrg,name: "PopupFactoryComWeaponSummonAutoOrg",desc: "武器/幻獸自動編成"},
				{classRef: kh.PopupFactoryEpiApCheck,name: "PopupFactoryEpiApCheck",desc: "AP消耗確認"},
				{classRef: kh.PopupFactoryEpiReplayCheck,name: "PopupFactoryEpiReplayCheck",desc: "劇情重播確認"},
				{classRef: kh.PopupFactoryEpiSceneCheck,name: "PopupFactoryEpiSceneCheck",desc: "劇情確認"},
				{classRef: kh.PopupFactoryEpiSceneCheckHOnly,name: "PopupFactoryEpiSceneCheckHOnly",desc: "劇情特殊確認"},
				{classRef: kh.PopupFactoryEpiStoryCheck,name: "PopupFactoryEpiStoryCheck",desc: "劇情故事確認"},
				{classRef: kh.PopupFactoryEvoItemChoose,name: "PopupFactoryEvoItemChoose",desc: "進化素材選擇"},
				{classRef: kh.PopupFactoryFriendRequest,name: "PopupFactoryFriendRequest",desc: "好友申請"},
				{classRef: kh.PopupFactoryGaCheckUseStoneTicket,name: "PopupFactoryGaCheckUseStoneTicket",desc: "確認使用俗頭/抽卡券"},
				{classRef: kh.PopupFactoryGaTips,name: "PopupFactoryGaTips",desc: "轉蛋提示"},
				{classRef: kh.PopupFactoryGud000Attention,name: "PopupFactoryGud000Attention",desc: "公會注意事項"},
				{classRef: kh.PopupFactoryGud000Forbidden,name: "PopupFactoryGud000Forbidden",desc: "公會禁止事項"},
				{classRef: kh.PopupFactoryGud001Break,name: "PopupFactoryGud001Break",desc: "公會解散"},
				{classRef: kh.PopupFactoryGud001BurstTimeChange,name: "PopupFactoryGud001BurstTimeChange",desc: "公會 Burst Time 變更"},
				{classRef: kh.PopupFactoryGud001BurstTimeResult,name: "PopupFactoryGud001BurstTimeResult",desc: "公會 Burst Time 設定結果"},
				{classRef: kh.PopupFactoryGud001Control,name: "PopupFactoryGud001Control",desc: "公會管理介面"},
				{classRef: kh.PopupFactoryGud001Edit,name: "PopupFactoryGud001Edit",desc: "公會編輯"},
				{classRef: kh.PopupFactoryGud001Leave,name: "PopupFactoryGud001Leave",desc: "離開公會"},
				{classRef: kh.PopupFactoryGud001Uncontrol,name: "PopupFactoryGud001Uncontrol",desc: "公會取消管理"},
				{classRef: kh.PopupFactoryGud001UncontrolBurstTime,name: "PopupFactoryGud001UncontrolBurstTime",desc: "公會取消 Burst Time"},
				{classRef: kh.PopupFactoryGud002Detail,name: "PopupFactoryGud002Detail",desc: "公會詳細資訊"},
				{classRef: kh.PopupFactoryGudChangeResult,name: "PopupFactoryGudChangeResult",desc: "公會變更結果"},
				{classRef: kh.PopupFactoryGudGemAmount,name: "PopupFactoryGudGemAmount",desc: "公會寶石數量"},
				{classRef: kh.PopupFactoryGudGemCheck,name: "PopupFactoryGudGemCheck",desc: "公會寶石確認"},
				{classRef: kh.PopupFactoryGudGemRankup,name: "PopupFactoryGudGemRankup",desc: "公會寶石設施升級"},
				{classRef: kh.PopupFactoryGudGemResult,name: "PopupFactoryGudGemResult",desc: "公會寶石結果"},
				{classRef: kh.PopupFactoryGudGuardianBuy,name: "PopupFactoryGudGuardianBuy",desc: "公會購買守護神"},
				{classRef: kh.PopupFactoryGudGuardianChange,name: "PopupFactoryGudGuardianChange",desc: "公會更換守護神"},
				{classRef: kh.PopupFactoryGudGuardianDetail,name: "PopupFactoryGudGuardianDetail",desc: "公會守護神資訊"},
				{classRef: kh.PopupFactoryGudGuardianDetailB,name: "PopupFactoryGudGuardianDetailB",desc: "公會守護神資訊B"},
				{classRef: kh.PopupFactoryGudGuardianNomoney,name: "PopupFactoryGudGuardianNomoney",desc: "資金不足(守護神)"},
				{classRef: kh.PopupFactoryGudGuardianResult,name: "PopupFactoryGudGuardianResult",desc: "守護神設定結果"},
				{classRef: kh.PopupFactoryGudMyStatus,name: "PopupFactoryGudMyStatus",desc: "公會個人狀態"},
				{classRef: kh.PopupFactoryGudNameCha,name: "PopupFactoryGudNameCha",desc: "公會名稱變更"},
				{classRef: kh.PopupFactoryGudNameEnd,name: "PopupFactoryGudNameEnd",desc: "公會名稱變更結束"},
				{classRef: kh.PopupFactoryGudRequestDelete,name: "PopupFactoryGudRequestDelete",desc: "公會刪除請求"},
				{classRef: kh.PopupFactoryGudRequestEnd,name: "PopupFactoryGudRequestEnd",desc: "公會請求結束"},
				{classRef: kh.PopupFactoryIllustUp,name: "PopupFactoryIllustUp",desc: "插圖放大"},
				{classRef: kh.PopupFactoryJobAbilityAcquired,name: "PopupFactoryJobAbilityAcquired",desc: "英靈技能獲得"},
				{classRef: kh.PopupFactoryJobMaxBonus,name: "PopupFactoryJobMaxBonus",desc: "英靈滿等獎勵"},
				{classRef: kh.PopupFactoryLockWaitTimeout,name: "PopupFactoryLockWaitTimeout",desc: "鎖定等待超時"},
				{classRef: kh.PopupFactoryMenu,name: "PopupFactoryMenu",desc: "主選單"},
				{classRef: kh.PopupFactoryMenuList,name: "PopupFactoryMenuList",desc: "選單列表"},
				{classRef: kh.PopupFactoryNeedStone,name: "PopupFactoryNeedStone",desc: "需要俗頭"},
				{classRef: kh.PopupFactoryNewItemAcquired,name: "PopupFactoryNewItemAcquired",desc: "獲得新道具"},
				{classRef: kh.PopupFactoryNineArmsCaution,name: "PopupFactoryNineArmsCaution",desc: "特殊武器警告"},
				{classRef: kh.PopupFactoryNineArmsMakeCheck2,name: "PopupFactoryNineArmsMakeCheck2",desc: "特殊武器製作確認"},
				{classRef: kh.PopupFactoryPopupCommon,name: "PopupFactoryPopupCommon",desc: "通用彈窗"},
				{classRef: kh.PopupFactoryQuestClearBonusItemsAcquired,name: "PopupFactoryQuestClearBonusItemsAcquired",desc: "通關道具獲得"},
				{classRef: kh.PopupFactoryRaQuestAppearance,name: "PopupFactoryRaQuestAppearance",desc: "降臨戰出現"},
				{classRef: kh.PopupFactoryStoneCheck,name: "PopupFactoryStoneCheck",desc: "俗頭確認"},
				{classRef: kh.PopupFactoryTextOnly,name: "PopupFactoryTextOnly",desc: "文字彈窗"},
				{classRef: kh.PopupFactoryTextOnlyVariableSize,name: "PopupFactoryTextOnlyVariableSize",desc: "文字彈窗2"}
			];
			for (const config of popupConfig) {
				const targetClass = config.classRef;
				const className = config.name;
				lastClassName = config.name;
				const description = config.desc;
				if (targetClass) {
					const originalOnPopupOpened = targetClass.prototype.onPopupOpened;
					targetClass.prototype.onPopupOpenedRaw = targetClass.prototype.onPopupOpened;
					//保留原本的彈窗開啟流程並記錄彈窗名稱
					targetClass.prototype.onPopupOpened = function (popup,...args) {
						const result = originalOnPopupOpened.call(this,popup,...args);
						debugLog(`${className}.onPopupOpened ${description}`);
						return result;
					};
					const originalOnEnter = targetClass.prototype.onEnter;
					targetClass.prototype.onEnterRaw = targetClass.prototype.onEnter;
					//保留原本的彈窗進場流程並記錄彈窗名稱
					targetClass.prototype.onEnter = function (...args) {
						const result = originalOnEnter.call(this,...args);
						debugLog(`${className}.onEnter ${description}`);
						return result;
					};
				} else {
					debugLog(`no ${className}`);
				}
			}
		} catch(error) {
			debugLog(`hookAllPopups(${lastClassName}) ${error}`);
		}
	}
	/**
	 * @description 初始化步驟,套用Cocos設定
	 */
	async function initGameEngine() {
		try {
			if (_gameEngineInitialized) return;
			//等待遊戲主頁建立完成
			if (typeof cc === "undefined" || !cc?.game || !cc.director?.getRunningScene?.()) {
				setTimeout(initGameEngine,500);
				return;
			}
			_gameEngineInitialized = true;
			const director = cc.director;
			const originalSetNextScene = director.setNextScene;
			if (typeof originalSetNextScene === "function") {
				/** @description 在原生場景切換後比對實例並派送事件 */
				director.setNextScene = function (...args) {
					const previousScene = this.getRunningScene();
					const result = originalSetNextScene.apply(this,args);
					const scene = this.getRunningScene();
					if (scene === previousScene) return result;
					if (_questSummonSelection?.scene === previousScene) {
						cancelQuestSummonSelectionCheck();
						_questSummonSelection = null;
					}
					if (scene?.sceneName === "q_001" && _questResultScenes.get(previousScene) === null) {
						_questResultScenes.set(previousScene,scene);
					}
					if (scene?.sceneName) setTimeout(onRunningSceneChanged,0,scene);
					return result;
				};
			} else {
				debugLog("initGameEngine: cc.director.setNextScene 不可用,無法監聽場景切換");
			}
			await sleep(1000);
			//抓圖模式
			if (_imageCollector) {
				//攔截 Cocos2d 的 textureCache
				if (cc.textureCache && cc.textureCache.addImage) {
					const originalAddImage = cc.textureCache.addImage;
					cc.textureCache.addImageRaw = cc.textureCache.addImage;
					//記錄貼圖網址後呼叫原本的圖片快取方法
					cc.textureCache.addImage = function (url,cb,target) {
						if (url && typeof url === 'string') {_interceptedImageUrls.add(url);}
						return originalAddImage.call(this,url,cb,target);
					};
				}
				//攔截 Cocos2d 的 loader
				if (cc.loader && cc.loader.loadImg) {
					const originalLoadImg = cc.loader.loadImg;
					cc.loader.loadImgRaw = cc.loader.loadImg;
					//記錄載入的圖片網址並保留原本的載入流程
					cc.loader.loadImg = function (url,option,cb) {
						if (url && typeof url === 'string') {_interceptedImageUrls.add(url);}
						return originalLoadImg.apply(this,arguments);
					};
				}
			}
			//調整遊戲FPS
			cc.game.setFrameRate(_cocosFps);
			debugLog("fps: " + _cocosFps);
			//調整遊戲時間尺度
			cc.director.getScheduler().setTimeScale(_cocosTimeScale);
			debugLog("TimeScale: " + _cocosTimeScale);
			setTimeout(initBattleObservers,0);//初始化戰鬥資訊
			debugLog('initialization part3 starting...');
		} catch(error) {
			debugLog("initGameEngine: " + error);
		}
	}
	/**
	 * @description 初始化步驟,攔截戰鬥資訊
	*/
	async function initBattleObservers() {
		try {
			const resultDelegate = kh.pc?.quest?.q_result?.SceneDelegate?.prototype;
			if (!kh.BattleWorld || typeof kh.BattleScene?.prototype?.onExit !== "function" ||
				typeof resultDelegate?.onSceneEnter !== "function" ||
				typeof kh.RaidBattleWorld?.prototype?.applyReceivedBattleData !== "function" ||
				!kh.RaidMessageHandler || !kh.RaidScenarioPlayer || !kh.env || !kh.EnemyStatusBar || !kh.PlayerGameConfig) {
				setTimeout(initBattleObservers,500);
				return;
			}
			//關閉傳送錯誤日誌
			kh.env.sendErrorLog = false;
			//戰鬥場景完成進場流程後啟動監控
			kh.BattleWorld.prototype._startRaw = kh.BattleWorld.prototype._start;
			const originalMethodStart = kh.BattleWorld.prototype._start;
			//等待原生戰鬥完成進場後啟動場景監控
			kh.BattleWorld.prototype._start = function(sceneInstanceId) {
				const scene = cc.director.getRunningScene();
				const result = originalMethodStart.apply(this,arguments);
				if (!scene || scene.__instanceId !== sceneInstanceId) return result;
				const pendingStart = { scene,sceneInstanceId,battleWorld: this };
				_pendingBattleStart = pendingStart;
				Promise.resolve(result).then(() => {
					setTimeout(() => {
						if (_pendingBattleStart !== pendingStart) return;
						_pendingBattleStart = null;
						onBattleStart(scene,sceneInstanceId,this);
					},0);
				},() => {
					//清除進場失敗後仍待啟動的戰鬥
					if (_pendingBattleStart === pendingStart) _pendingBattleStart = null;
				});
				return result;
			};
			//同一場景只通知機器人一次,正常勝利等 onExit 才停止換場監控
			const endedBattleScenes = new WeakSet();
			kh.BattleWorld.prototype.endBattleRaw = kh.BattleWorld.prototype.endBattle;
			const originalMethodEndBattle = kh.BattleWorld.prototype.endBattle;
			//endBattle(true) 由其他流程安排離場,不介入該流程
			kh.BattleWorld.prototype.endBattle = function() {
				const battle = stopBattleForScene(cc.director.getRunningScene(),this,arguments[0] !== true);
				const result = originalMethodEndBattle.apply(this,arguments);
				if (battle && !endedBattleScenes.has(battle.scene)) {
					endedBattleScenes.add(battle.scene);
					void robotRun("onBattleEnd");
				}
				return result;
			};
			const originalBattleSceneExit = kh.BattleScene.prototype.onExit;
			//離開戰鬥場景時清理監控狀態
			kh.BattleScene.prototype.onExit = function() {
				try {
					onBattleSceneExit(this);
				} catch(error) {
					debugLog("onBattleSceneExit: " + error);
				}
				return originalBattleSceneExit.apply(this,arguments);
			};
			//觀察原生結算 Promise,保留遊戲自己的回傳值
			const originalResultSceneEnter = resultDelegate.onSceneEnter;
			//將原生結算流程交給結算觀察器
			resultDelegate.onSceneEnter = function(scene) {
				const result = originalResultSceneEnter.apply(this,arguments);
				observeQuestResult(scene,result);
				return result;
			};
			//沿用遊戲原生排名視窗取得的排行
			const battleApi = (kh.env.useApiMock ? kh.MockApi : kh.Api)?.InABattles?.prototype;
			const originalGetRanking = battleApi?.getRanking;
			if (typeof originalGetRanking === "function") {
				//保留官方排名查詢並在 Raid 中觀察回傳結果
				battleApi.getRanking = function(questType) {
					const scene = cc.director.getRunningScene();
					const result = originalGetRanking.apply(this,arguments);
					if (questType === "raid") void observeRaidRanking(scene,result);
					return result;
				};
			}
			//保留從即時戰鬥事件收到的玩家活動與暱稱
			const originalApplyReceivedBattleData = kh.RaidBattleWorld.prototype.applyReceivedBattleData;
			//處理原生 Raid 戰鬥資料並記錄目前場景的玩家活動
			kh.RaidBattleWorld.prototype.applyReceivedBattleData = function(data) {
				const result = originalApplyReceivedBattleData.apply(this,arguments);
				try {
					const loop = _battleLoop;
					if (loop?.raidOverview && loop.battleWorld === this &&
						!loop.controller.signal.aborted && isCurrentBattleLoop(loop)) {
						recordRaidActivity(loop,data);
					}
				} catch(error) {
					debugLog("observeRaidActivity: " + error);
				}
				return result;
			};
			//攔截戰鬥回合數
			kh.Turn.prototype.setTurnNumberRaw = kh.Turn.prototype.setTurnNumber;
			const originalMethodSetTurnNumber = kh.Turn.prototype.setTurnNumber;
			//更新外層介面顯示的階段與回合數
			kh.Turn.prototype.setTurnNumber = function (t) {
				const result = originalMethodSetTurnNumber.call(this,t);
				sendTurnText(`(${_currentStage}/${_maxStage}),${t+1}`);
				return result;
			}
			//攔截戰鬥訊息
			kh.RaidMessageHandler.prototype._postLogRaw = kh.RaidMessageHandler.prototype._postLog;
			const originalPostLog = kh.RaidMessageHandler.prototype._postLog;
			//沿用原生的 Raid 戰鬥日誌處理
			kh.RaidMessageHandler.prototype._postLog = function(e) {
				const result = originalPostLog.call(this,e);
				// try {
				// 	if (e && e.line_3_damage_result) {
				// 		const damageMatch = e.line_3_damage_result.match(/[\d,]+/);
				// 		if (damageMatch) {
				// 			const damageNumber = damageMatch[0];
				// 			let rawName = e.line_1_action || "";
				// 			const playerName = rawName.replace(/'s party|的隊伍/g,"").trim();
				// 			const currentMessage = `${playerName}: ${damageNumber}`;
				// 			if (currentMessage !== _lastLoggedDamage) {
				// 				_lastLoggedDamage = currentMessage;
				// 				debugLog(currentMessage);
				// 			}
				// 		}
				// 	}
				// }catch (error) {
				// 	debugLog("_postLog: " + error.message);
				// }
				return result;
			};
			kh.RaidMessageHandler.prototype.postMessagesRaw = kh.RaidMessageHandler.prototype.postMessages;
			const originalPostMessages = kh.RaidMessageHandler.prototype.postMessages;
			//沿用原生的 Raid 批次訊息處理
			kh.RaidMessageHandler.prototype.postMessages = function(e) {
				const result = originalPostMessages.call(this,e);
				return result;
			};
			kh.RaidMessageHandler.prototype._postStampRaw = kh.RaidMessageHandler.prototype._postStamp;
			const originalPostStamp = kh.RaidMessageHandler.prototype._postStamp;
			//沿用原生的 Raid 表情貼圖處理
			kh.RaidMessageHandler.prototype._postStamp = function(e) {
				const result = originalPostStamp.call(this,e);
				return result;
			};
			//敵方血量顯示
			const enemyStatusBarProto = kh.EnemyStatusBar.prototype;
			const originalMethodInitBase = enemyStatusBarProto._initBase;
			enemyStatusBarProto._initBaseRaw = originalMethodInitBase;
			//初始化敵方血條時保存最大血量,並同步顯示文字
			enemyStatusBarProto._initBase = function(statusData) {
				const result = originalMethodInitBase.apply(this,arguments);
				this._cachedMaxHp = statusData.hpmax;
				updateEnemyHpLabel(this,statusData.hp,this._cachedMaxHp);
				return result;
			};
			const originalMethodAdjustHp = enemyStatusBarProto.adjustHP;
			enemyStatusBarProto.adjustHPRaw = originalMethodAdjustHp;
			//沿用原生血條動畫,並在最大血量變動時使用當前敵方資料
			enemyStatusBarProto.adjustHP = function(currentHp) {
				const result = originalMethodAdjustHp.apply(this,arguments);
				const enemy = _battleWorld?.enemyList?.[this.index];
				const maxHp = (enemy?.statusPanel === this ? enemy.maxHp : undefined) ??
					this.enemyData?.hpmax ?? this._cachedMaxHp ?? this.hpmax;
				updateEnemyHpLabel(this,currentHp,maxHp);
				return result;
			};
			//初始化怒氣條
			const originalMethodInitModeGauge = enemyStatusBarProto._initModeGauge;
			enemyStatusBarProto._initModeGaugeRaw = enemyStatusBarProto._initModeGauge;
			//初始化怒氣條的百分比文字
			enemyStatusBarProto._initModeGauge = function(statusData) {
				originalMethodInitModeGauge.call(this,statusData);
				if (statusData.has_mode_gauge && this._modeGauge && this._modeGauge.parent) {
					const parentNode = this._modeGauge.parent;
					const modeNumTxt = getEnemyModeNode(parentNode);
					let percentVal = statusData.mode_gauge_percent;
					let displayStr = (typeof percentVal === 'number') 
						? percentVal.toFixed(1) + "%" 
						: percentVal + "%";
					modeNumTxt.setString(displayStr);
				}
			};
			//戰鬥中怒氣變動
			const originalMethodAdjustModeGauge = enemyStatusBarProto.adjustModeGauge;
			enemyStatusBarProto.adjustModeGaugeRaw = enemyStatusBarProto.adjustModeGauge;
			//在怒氣值改變時更新百分比與可見狀態
			enemyStatusBarProto.adjustModeGauge = function(percentVal) {
				originalMethodAdjustModeGauge.call(this,percentVal);
				if (this._modeGauge && this._modeGauge.parent) {
					const parentNode = this._modeGauge.parent;
					const modeNumTxt = getEnemyModeNode(parentNode);
					if (modeNumTxt.isVisible() !== _enemyNumEnabled) {
						modeNumTxt.setVisible(_enemyNumEnabled);
					}
					if (_enemyNumEnabled) {
						let displayStr = (typeof percentVal === 'number') 
							? percentVal.toFixed(1) + "%" 
							: percentVal + "%";
						modeNumTxt.setString(displayStr);
					}
				}
			};
			//操作行為統計與埋點分析追蹤器,把紀錄全攔了
			if (kh._statisticsRepository) {
				const repoPrototype = kh._statisticsRepository.prototype;
				const originalLogDown = repoPrototype.logDown;
				repoPrototype.logDown = function(nodeKey,normalizedPos,count) {};
				const originalLogUp = repoPrototype.logUp;
				repoPrototype.logUp = function(nodeKey,normalizedPos,holdDuration) {};
				const originalPickHotData = repoPrototype.pickHotData;
				repoPrototype.pickHotData = function(targetKey,limit) {};
				const originalSetThreshold = repoPrototype.setThreshold;
				repoPrototype.setThreshold = function(threshold) {return originalSetThreshold.call(this,-1);};
			}
			//日誌,把紀錄全攔了
			const logger = kh.createInstance("logger");
			if (logger) {
				const loggerPrototype = Object.getPrototypeOf(logger);
				loggerPrototype.reportBattleActionRequestRaw = loggerPrototype.reportBattleActionRequest;
				loggerPrototype.reportBattleActionRequest = function(sceneInstanceId,data) {};
				loggerPrototype.reportBattleCharacterStatusRaw = loggerPrototype.reportBattleCharacterStatus;
				loggerPrototype.reportBattleCharacterStatus = function(sceneInstanceId,data) {};
				loggerPrototype.reportBattleExitRaw = loggerPrototype.reportBattleExit;
				loggerPrototype.reportBattleExit = function(sceneInstanceId,data) {};
				loggerPrototype.reportBattleScenarioRaw = loggerPrototype.reportBattleScenario;
				loggerPrototype.reportBattleScenario = function(sceneInstanceId,data) {};
				loggerPrototype.reportBattleStartRaw = loggerPrototype.reportBattleStart;
				loggerPrototype.reportBattleStart = function(sceneInstanceId,data) {};
				loggerPrototype.reportBattleStatusRaw = loggerPrototype.reportBattleStatus;
				loggerPrototype.reportBattleStatus = function(sceneInstanceId,data) {};
				loggerPrototype.reportBattleStatusEffectsRaw = loggerPrototype.reportBattleStatusEffects;
				loggerPrototype.reportBattleStatusEffects = function(sceneInstanceId,data) {};
				loggerPrototype.reportCustomBattleDataRaw = loggerPrototype.reportCustomBattleData;
				loggerPrototype.reportCustomBattleData = function(sceneInstanceId,data,customCategory) {};
				loggerPrototype.reportCommunicationErrorRaw = loggerPrototype.reportCommunicationError;
				loggerPrototype.reportCommunicationError = function(reqUrlObj,responseObj,retryInfo) {};
				loggerPrototype.reportGlobalErrorRaw = loggerPrototype.reportGlobalError;
				loggerPrototype.reportGlobalError = function(errorEvent) {};
				loggerPrototype.reportJsExceptionRaw = loggerPrototype.reportJsException;
				loggerPrototype.reportJsException = function(errorEvent) {};
				loggerPrototype.reportPageTransitionRaw = loggerPrototype.reportPageTransition;
				loggerPrototype.reportPageTransition = function(pageInfo) {};
				loggerPrototype.reportPopupTransitionRaw = loggerPrototype.reportPopupTransition;
				loggerPrototype.reportPopupTransition = function(actionType,popupWidget) {};
				loggerPrototype.reportPubsubEventRaw = loggerPrototype.reportPubsubEvent;
				loggerPrototype.reportPubsubEvent = function(eventName,data) {};
				loggerPrototype.reportWidgetUserOperationRaw = loggerPrototype.reportWidgetUserOperation;
				loggerPrototype.reportWidgetUserOperation = function(actionType,widgetNode) {};
			}
			//飾品效果使用文字顯示(移除,公式已實作)
			//武器與幻獸效果使用文字顯示
			initEquipmentEffectHover();
			//這 1200 毫秒留給遊戲初始化,使用瀏覽器計時器,與面板的預設等待無關
			setTimeout(initCacheAndDelay,1200);
			debugLog('initialization part4 starting...');
		} catch(error) {
			debugLog("initBattleObservers: " + error);
		}
	}
	/**
	 * @description 初始化武器與幻獸的滑鼠效果提示
	 */
	function initEquipmentEffectHover() {
		if (!cc.eventManager || !document.body) return;

		const bindings = new WeakMap();
		const detailsCache = new WeakMap();
		const tooltip = document.createElement("div");
		tooltip.hidden = true;
		tooltip.setAttribute("role","tooltip");
		Object.assign(tooltip.style,{
			position: "fixed",zIndex: "10000",pointerEvents: "none",boxSizing: "border-box",
			maxWidth: "min(600px,calc(100vw - 8px))",maxHeight: "calc(100vh - 8px)",overflow: "hidden",
			padding: "6px 8px",background: "#201b16",color: "#fff4dd",border: "1px solid #bca171",
			borderRadius: "4px",boxShadow: "0 3px 10px #0009",font: "13px/1.45 sans-serif",
			whiteSpace: "pre-line",overflowWrap: "anywhere"
		});
		document.body.appendChild(tooltip);

		let hovering = null;
		const handledMoves = new WeakSet();
		//改固定位置顯示
		let pointerX = 360;
		let pointerY = 0;
		//滑鼠離開遊戲畫布時收起提示,並將已顯示的提示放在固定位置
		window.addEventListener("mousemove",event => {
			if (cc._canvas && event.target !== cc._canvas) hideTooltip();
			if (!tooltip.hidden) positionTooltip();
		},true);
		window.addEventListener("pointerdown",hideTooltip,true);
		window.addEventListener("wheel",hideTooltip,{ capture: true,passive: true });
		window.addEventListener("blur",hideTooltip);
		cc._canvas?.addEventListener("mouseleave",hideTooltip);
		kh.createInstance("notificationCenter").addEventListener("popupOpen",hideTooltip);
		initWeaponEffectHover();
		initSummonEffectHover();
		/** 
		 * @description 將武器卡與直接繪製圖片的主副武器格接到效果提示
		*/
		function initWeaponEffectHover() {
			bindCardPrototype(kh.CoreCardWeaponUI?.prototype,"weapon");
			const weaponParty = window.PartySelection?.WeaponParty;
			if (typeof weaponParty?.render !== "function") return;
			const originalRender = weaponParty.render;
			//編成畫面繪製完成後,將主武器及各副武器格與對應資料綁定
			weaponParty.render = function (root,party) {
				const result = originalRender.apply(this,arguments);
				bindCard("weapon",root.seekWidgetByName("partymain_weapon")?.seekWidgetByName("illustzoom_weapon"),party?.main_weapon);
				for (let index = 0; index < 9; index++) {
					const slot = root.seekWidgetByName(`corecard_weapon_ui_sub_${index}`);
					const record = party?.weapons?.find(weapon => weapon?.order_number === index + 1);
					bindCard("weapon",slot?.seekWidgetByName("weapon_img"),record);
				}
				return result;
			};
		}
		/** 
		 * @description 將幻獸卡、編成圖片與詳情預覽接到武器共用的效果提示
		 */
		function initSummonEffectHover() {
			bindCardPrototype(kh.CoreCardSummonUI?.prototype,"summon");
			//編成的主副幻獸格由遊戲直接設定圖片,不會呼叫卡片的 setData
			const partyScene = kh.pc?.party?.par_001_002_003?.SceneDelegate?.prototype;
			afterRender(partyScene,"_setupMainSummonPanel",(panel,record) => {
				const image = panel.seekWidgetByName("clipping_panel")?.seekWidgetByName("partymain_summon");
				bindCard("summon",image,record);
			});
			afterRender(partyScene,"_setupSubSummonPanel",(panel,record) => {
				const image = panel.seekWidgetByName("partysub_summon")?.getChildByName("partysub_summon");
				bindCard("summon",image,record);
			});
			//切換隊伍的彈窗會預先保留原生繪圖函式,從頁面繪製完成後取得實際卡片
			afterRender(window.PartySelection?.PartyPageView,"render",(_root,collection,view) => {
				if (collection.getVisibleEquipmentType() !== "summon") return;
				const parties = [collection.getVisibleParty(),collection.getNextParty(),collection.getPreviousParty()];
				view.partyPages?.summon?.forEach((page,index) => bindPartyPage(page,parties[index]));
			});
			const statusWindows = [kh.party?.view?.StatusWindowInPartyList,kh.profile?.view?.StatusWindowInSummonList];
			for (const statusWindow of statusWindows) {
				const prototype = statusWindow?.prototype;
				afterRender(prototype,"_setCoreCard",bindStatusCard);
				afterRender(prototype,"clear",function () { bindStatusCard.call(this,null);});
			}
			const detailScenes = [kh.pc?.detail?.de_004?.SceneDelegate,kh.pc?.status?.status_003?.SceneDelegate];
			for (const detailScene of detailScenes) {
				afterRender(detailScene?.prototype,"_setStatusRecordCore",(_panel,record) => {
					const image = cc.director.getRunningScene()?.seekWidgetByName("illust-com-kneeshot_summon");
					bindCard("summon",image,record);
				});
			}
			//使用目前預覽階段的效果資料,切換突破階段時同步更新提示
			afterRender(kh.InfoPopup?.SummonInfoPopup?.prototype,"showStatus",function (stage) {
				const effects = this.summon?.status?.[stage];
				const record = effects && { name: this.summon.name,...effects };
				bindCard("summon",getSummonImage(this.coreCard),record);
			});
			/** 
			 * @description 讓原生繪製與回傳值照常運作,之後把最新資料綁到圖片
			 */
			function afterRender(owner,method,bind) {
				const render = owner?.[method];
				if (typeof render !== "function") return;
				owner[method] = function () {
					const result = render.apply(this,arguments);
					bind.apply(this,arguments);
					return result;
				};
			}
			/** 
			 * @description 同步清單的幻獸大圖,清空選取時也清除提示
			 */
			function bindStatusCard(record) {
				const card = this._coreCardUI;
				if (card?.IMG_ID_TYPE === "summon") bindCard("summon",getSummonImage(card),record);
			}
			/** 
			 * @description 找到原生幻獸卡的可懸停圖片
			*/
			function getSummonImage(card) {
				return card?.getResult()?.seekWidgetByName(card.IMG_NODE_NAME);
			}
			/**
			 * @description 同步隊伍切換頁的主幻獸與五格副幻獸,空格也會清除舊的提示
			 */
			function bindPartyPage(page,party) {
				const mainSlot = page.seekWidgetByName("corecard_summon_ui_main");
				bindCard("summon",mainSlot?.seekWidgetByName("summon_img"),party?.main_summon);
				for (let index = 0; index < 5; index++) {
					const slot = page.seekWidgetByName("corecard_summon_ui_sub_" + index);
					const record = party?.main_summon?.summon_id > 0 ?
						party.summons?.find(summon => summon?.order_number === index + 1) : null;
					bindCard("summon",slot?.seekWidgetByName("summon_img"),record);
				}
			}
		}
		/** 
		 * @description 原生卡片載入或更新後,將目前的裝備資料綁到圖片節點
		 */
		function bindCardPrototype(card,kind) {
			if (typeof card?.setData !== "function") return;
			const originalSetData = card.setData;
			card.setData = function (record) {
				const result = originalSetData.apply(this,arguments);
				bindCard(kind,this.getResult()?.seekWidgetByName(this.IMG_NODE_NAME),record);
				return result;
			};
		}
		/** 
		 * @description 更新圖片節點對應的資料,並避免卡片重用時重複註冊滑鼠監聽
		 */
		function bindCard(kind,image,record) {
			if (!image) return;
			const hasRecord = record && (record[`a_${kind}_id`] > 0 || record[`${kind}_id`] > 0 ||
				(kind === "weapon" ? Array.isArray(record.skills) : getSummonEffects(record).rows.length > 0));
			let binding = bindings.get(image);
			if (!binding) {
				if (!hasRecord) return;
				binding = { record: null,listener: null };
				bindings.set(image,binding);
				const originalExit = image.onExit;
				/** @description 圖片節點離開場景時收起該卡片的提示,再執行原生清理 */
				image.onExit = function () {
					if (hovering?.image === image) hideTooltip();
					return originalExit?.apply(this,arguments);
				};
			}
			if (hovering?.image === image) hideTooltip();
			binding.kind = kind;
			binding.record = hasRecord ? record : null;
			if (!binding.record || binding.listener?._isRegistered()) return;
			binding.listener = cc.EventListener.create({
				event: cc.EventListener.MOUSE,
				//判斷滑鼠目前停在哪張卡片,停留滿 600 毫秒後顯示效果
				onMouseMove(event) {
					const location = event.getLocation();
					if (!binding.record || !isCardHit(image,location)) {
						if (hovering?.image === image) hideTooltip();
						return;
					}
					//同一事件按畫面前後順序派送,只採最上方有資料的卡片
					if (handledMoves.has(event)) return;
					handledMoves.add(event);
					if (hovering?.image === image) {
						hovering.location = location;
						return;
					}
					hideTooltip();
					const hover = { image,location,kind: binding.kind,record: binding.record };
					hovering = hover;
					hover.timer = setTimeout(() => showCardEffects(hover),600);
				}
			});
			cc.eventManager.addListener(binding.listener,image);
		}
		/** 
		 * @description 確認滑鼠位於圖片的可見範圍內,並排除被前景彈窗遮住的卡片
		 */
		function isCardHit(image,location) {
			const inside = image.hitTest?.(location) ?? cc.rectContainsPoint(
				cc.rect(0,0,image.width,image.height),image.convertToNodeSpace(location)
			);
			if (!inside || image.isClippingParentContainsPoint?.(location) === false) return false;
			const popupLayer = cc.director?.getRunningScene()?.popupLayer;
			let coveringPopup = popupLayer?.getChildren().findLast(node => node._isOpened && node.isVisible());
			for (let node = image; node; node = node.getParent()) {
				if (!node.isVisible()) return false;
				if (node === coveringPopup) coveringPopup = null;
			}
			return !coveringPopup;
		}
		/**
		 *  @description 取消停留計時、清除目前的滑鼠停留狀態,再隱藏提示
		 */
		function hideTooltip() {
			clearTimeout(hovering?.timer);
			hovering = null;
			tooltip.hidden = true;
		}
		/** 
		 * @description 將提示放在 pointerX 與 pointerY 所指定的固定視窗座標
		 */
		function positionTooltip() {
			tooltip.style.left = `${pointerX}px`;
			tooltip.style.top = `${pointerY}px`;
		}
		/** 
		 * @description 優先顯示卡片已有的資料,必要時查詢詳情,並確認回應仍屬於目前停留的卡片
		 */
		async function showCardEffects(hover) {
			if (hovering !== hover) return;
			if (!isCardHit(hover.image,hover.location)) return hideTooltip();
			const { kind,record } = hover;
			const readEffects = kind === "weapon" ? getWeaponEffects : getSummonEffects;
			const title = kind === "weapon" ? "武器效果" : "幻獸效果";
			const { rows,complete } = readEffects(record);
			const ownedId = record[`a_${kind}_id`];
			const owned = ownedId > 0 && (kind === "weapon" || record.is_own !== false);
			const id = owned ? ownedId : record[`${kind}_id`];
			if (complete || !(id > 0) || !_httpClient) {
				renderEffects(record.name || title,rows);
				return;
			}
			const request = loadCardDetails(kind,record,owned,id);
			renderEffects(record.name || title,rows,`讀取${title}…`);
			let details;
			try {
				details = await request;
			} catch {
				if (detailsCache.get(record)?.request === request) detailsCache.delete(record);
				if (hovering === hover) {
					if (isCardHit(hover.image,hover.location)) renderEffects(record.name || title,rows,`無法讀取${title}`);
					else hideTooltip();
				}
				return;
			}
			if (hovering !== hover) return;
			if (!isCardHit(hover.image,hover.location)) return hideTooltip();
			const updated = { ...record,...details };
			renderEffects(updated.name || title,readEffects(updated).rows);
		}
		/** 
		 * @description 依卡片類型及持有狀態查詢效果,並快取同一筆查詢 60 秒
		 */
		function loadCardDetails(kind,record,owned,id) {
			const key = [kind,owned,id,record.overlimit_count,record.is_aroused].join(":");
			const cached = detailsCache.get(record);
			if (cached?.key === key && cached.expiresAt > Date.now()) return cached.request;
			const path = `${owned ? "a_" : ""}${kind}s`;
			const params = { url: `${kh.env.urlRoot}/${path}/${id}` };
			const count = Number(record.overlimit_count ?? -1);
			if (kind === "summon" && !owned && Number.isInteger(count) && count >= 0) {
				params.json = { overlimit_count: count };
			}
			const request = Promise.resolve().then(() => _httpClient.get(params,"unblock")).then(response => response?.body);
			detailsCache.set(record,{ key,request,expiresAt: Date.now() + 60000 });
			return request;
		}
		/** 
		 * @description 重建共用提示內容,顯示卡片名稱、效果列表及查詢狀態
		 */
		function renderEffects(titleText,rows,message) {
			if (rows.length === 0 && !message) return hideTooltip();
			tooltip.replaceChildren();
			const title = document.createElement("strong");
			title.textContent = titleText;
			title.style.color = "#ffe0a1";
			tooltip.appendChild(title);
			for (const { name,description } of rows) appendEffect(name,description);
			if (message) appendEffect("",message);
			tooltip.hidden = false;
			positionTooltip();
		}
		/** 
		 * @description 整理武器技能的名稱、等級及爆裂效果,並判斷資料是否齊全
		 */
		function getWeaponEffects(record) {
			const skills = Object.values(record.skills ?? {}).filter(skill => skill?.name || skill?.description);
			const rows = [];
			for (const skill of skills) {
				const level = skill.level ?? record.skill_level;
				const name = [skill.name,level > 0 ? `Lv. ${level}` : ""].filter(Boolean).join(" ");
				rows.push({ name,description: skill.description });
			}
			const burst = record.burst;
			if (burst?.name || burst?.description) rows.push({ name: burst.name ? `爆裂 · ${burst.name}` : "爆裂",description: burst.description });
			return { rows,complete: burst?.description && record.skills != null && skills.every(skill => skill.description) };
		}
		/** 
		 * @description 依突破階段整理幻獸的召喚攻擊、主效果與副效果
		 */
		function getSummonEffects(record) {
			const count = Number(record.overlimit_count);
			const stage = record.is_aroused || count > 4 ? "final" : count === 4 ? "fourth" : "before";
			const status = record.status?.[stage];
			const data = status ? { ...record,...status } : record;
			const attack = typeof data.attack === "object" && data.attack ? data.attack : data.attack_info;
			const main = data.summon_main_effect ?? data.main_effects;
			const sub = data.summon_sub_effect ?? data.sub_effect;
			const rows = [];
			const attackName = attack?.name ?? data.attack_name;
			const attackDescription = attack?.description ?? data.attack_description;
			if (attackName || attackDescription) {
				const cooldown = Number(attack?.turn) > 0 ? `(${attack.turn} 回合)` : "";
				rows.push({ name: `召喚${attackName ? ` · ${attackName}` : ""}${cooldown}`,description: attackDescription });
			}
			const hasMain = appendSummonEffects(rows,"MAIN",main,data.effect_description);
			const hasSub = appendSummonEffects(rows,"SUB",sub,data.sub_effect_description);
			return { rows,complete: attack?.description && hasMain && hasSub };
		}
		/** 
		 * @description 將單筆或多筆幻獸光環整理為提示列,並支援編成卡片的簡要說明
		 */
		function appendSummonEffects(rows,label,effects,fallbackDescription) {
			const entries = effects?.name || effects?.description ? [effects] : Object.values(effects ?? {});
			const list = entries.filter(effect => effect?.name || effect?.description);
			for (const effect of list) {
				rows.push({ name: effect.name ? `${label} · ${effect.name}` : label,description: effect.description });
			}
			if (list.length === 0 && fallbackDescription) rows.push({ name: label,description: fallbackDescription });
			return effects != null && list.every(effect => effect.description);
		}
		/** 
		 * @description 新增一筆純文字效果,將說明中的 HTML 換行標籤轉成文字換行
		 */
		function appendEffect(name,description) {
			const row = document.createElement("div");
			row.style.marginTop = "4px";
			const text = typeof description === "string" ? description.replace(/<br\s*\/?>/gi,"\n").trim() : "";
			row.textContent = [name,text].filter(Boolean).join("\n");
			tooltip.appendChild(row);
		}
	}
	/**
	 * @description 將各分頁設定寫入遊戲,即使勾選略過,也保留設定值,讓獨立動畫及取消勾選後的等待正常使用
	 * @param {boolean} [raidOnly=false] - 首次取得功績原型時傳 true,只補套用 Raid 欄位,其他時候更新所有已就緒的群組
	 */
	function applyAnimationDelays(raidOnly = false) {
		for (const { fields,raid } of ANIMATION_DELAY_GROUPS) {
			if (raidOnly && !raid) continue;
			//一般欄位從 kh 開始尋找,尚未進入 Raid 時先跳過功績群組,保留使用者設定
			const root = raid ? _raidPointsPrototype : kh;
			if (!root) continue;
			for (const { key,ms,seconds,hook } of fields) {
				//共用等待、強化與突破由各自的攔截函式取得最新值,無須在 kh 上查找同名屬性
				if (hook) continue;
				const value = _animationDelays[key];
				//從未覆寫的空白欄位不碰遊戲值,若之前有改過,則往下取出原值復原
				if (value === undefined && !_originalAnimationDelays.has(key)) continue;
				//路徑只來自固定欄位表,不同版本缺少的模組或屬性直接略過
				const path = key.split(".");
				//例如 Summon.prototype.FADE_SPEED,最後一段是要寫入的欄位,前面各段依序找到 kh.Summon.prototype
				const property = path.pop();
				const target = path.reduce((object,name) => object?.[name],root);
				if (typeof target?.[property] !== "number") continue;
				//進階項目在第一次覆寫前記住遊戲實際值,清空即可復原,不假設各版本預設相同
				if (ms === undefined && !_originalAnimationDelays.has(key)) {
					_originalAnimationDelays.set(key,target[property]);
				}
				//只有面板傳入的新值才換算單位,例如 100 毫秒寫入秒制欄位為 0.1,快取的原值已是遊戲單位
				const next = value === undefined ? _originalAnimationDelays.get(key) : value / (seconds ? 1000 : 1);
				//清空後解除覆寫紀錄,下次手動設定時會重新擷取當時的遊戲原值
				if (value === undefined) _originalAnimationDelays.delete(key);
				if (target[property] === next) continue;
				debugLog(`${key}: ${target[property]} -> ${next}`);
				target[property] = next;
			}
		}
	}
	/**
	 * @description 攔截 khutil.getPromiseToDelayAnimation 的時間參數,保留原生 Q Promise、呼叫對象及完成時傳回的值
	 * 依 Game/components-pc/core/build/js/min.js,傳入 0 時原函式直接回傳 Q.resolve(resolveValue),
	 * 正數則換算為秒,交給目前場景的 scheduleOnce,略過只省去這段排程,不會強制播放中的演出結束
	 * 開關也涵蓋欄位表以外的共用等待,例如單位進場後的 100 毫秒,直接呼叫 Q.delay 或 Cocos 動作不經此處
	 */
	function initAnimationDelayHook() {
		if (typeof khutil === "undefined" || typeof khutil.getPromiseToDelayAnimation !== "function") return;
		//保存首次取得的遊戲函式,避免重複包裝後互相呼叫
		if (khutil.getPromiseToDelayAnimationRaw) return;
		const original = khutil.getPromiseToDelayAnimation;
		khutil.getPromiseToDelayAnimationRaw = original;
		//參數預設值在呼叫當下才求值,只有未指定時間時才讀取最新的 defaultDelayMs,明確的 0 也會保留
		khutil.getPromiseToDelayAnimation = function(delayMs = _animationDelays.defaultDelayMs,resolveValue) {
			//勾選時連遊戲明確指定的正數也一律傳 0,取消勾選後直接使用該次呼叫的時間
			return original.call(this,_skipAnimationDelay ? 0 : delayMs,resolveValue);
		};
	}
	/**
	 * @description 遊戲就緒後套用動畫設定與攔截,再取得玩家、語言和道具等初始化資料
	 */
	async function initCacheAndDelay() {
		try {
			//先讀取完整設定,再寫入遊戲欄位並安裝共用等待函式,確保第一次呼叫就有預設值
			_animationDelays = readAnimationDelays();
			applyAnimationDelays();
			initAnimationDelayHook();
			//強化與突破另由 SceneDelegate 處理,儲存時只更新 _animationDelays,不用重新包裝播放函式
			await initAnimationAccelerator();
			//取得玩家ID
			const apiPlayers = kh.createInstance("apiAPlayers");
			if (apiPlayers) {
				const playerRes = await apiPlayers.getMeNumeric();
				_playerId = playerRes?.body?.a_player_id;
				if (_playerId) {
					const playerName = playerRes.body.name;
					_playerNickname = typeof playerName === "string" ? playerName.trim() : "";
					debugLog(`player: ${playerName}(${_playerId})`);
				} else {
					debugLog("no player id!");
				}
			} else {
				debugLog("no apiPlayers!");
			}
			getGameLanguage();//獲取遊戲語言
			await gatItemApBp();//取得補充AP|BP的道具ID
			//顯示現在場景
			const currentSceneName = cc?.director?.getRunningScene?.()?.sceneName;
			sendSceneText(currentSceneName ?? "*");
			debugLog('initialization ok');
			//日文版先等 500 毫秒再找聲音選單的確認按鍵,這是腳本自己的 sleep,略過共用等待仍會執行
			if (_language === 0) {
				await sleep(500);
				const button = cc?.director?.getRunningScene?.()?.seekWidgetByName?.("btn_ok");
				if (button) await simulateTouch(button);
			}
		} catch(error) {
			debugLog("initCacheAndDelay: " + error);
		}
	}
	/**
	 * @description 掃描已載入的強化與突破場景,逐一將 SceneDelegate 原型交給 overrideAnimationDelays
	 */
	async function initAnimationAccelerator() {
		try {
			for (const moduleName in kh.pc.enh_evo) {
				//只取強化/突破模組
				const isTargetModule = /^(enh|evo)_\d+/.test(moduleName);
				if (!isTargetModule) continue;
				//檢查原型物件
				const targetPrototype = kh.pc.enh_evo[moduleName]?.SceneDelegate?.prototype;
				if (!targetPrototype) continue;
				await overrideAnimationDelays(targetPrototype,moduleName);
			}
		} catch(error) {
			debugLog("initAnimationAccelerator: " + error);
		}
	}
	/**
	 * @description 包裝強化與突破的耗時計算及播放方法,參數順序依 Game/components-pc/game/build/js/min.js 的 EnhEvoAnimation
	 * @param {Object} targetPrototype - 目標模組的 SceneDelegate 原型物件
	 * @param {String} moduleName - 模組名稱
	 */
	async function overrideAnimationDelays(targetPrototype,moduleName) {
		try {
			//enh_ 與 evo_ 場景共用同一套方法,只記住該場景的設定鍵,實際計時時才讀取目前的值
			if (targetPrototype._calcSpendMillisec) {
				const durationKey = moduleName.startsWith("evo_") ? "evolveDelayMs" : "enhanceDelayMs";
				//耗時估算可直接傳回 0,遊戲在估算值之外另加的 100 毫秒仍由原函式處理
				targetPrototype._calcSpendMillisec = () => _animationDelays[durationKey];
			}
			//兩個播放函式都以傳入值 || 300決定開始等待,只有開始等待需將 0 提至 1,避免回到 300 毫秒
			if (targetPrototype._playEvoAnimations) {
				const originalPlayEvo = targetPrototype._playEvoAnimations;
				//_playEvoAnimations(scene, delayMs) 的第 2 個參數控制 evo_start 前的等待
				targetPrototype._playEvoAnimations = function (...args) {
					args[1] = Math.max(1,_animationDelays.evolveDelayMs);
					return originalPlayEvo.apply(this,args);
				};
			}
			//攔截強化動畫播放
			if (targetPrototype._playEnhAnimations) {
				const originalPlayEnh = targetPrototype._playEnhAnimations;
				//_playEnhAnimations2 會將等待時間轉交給第 9 個參數,保留第 7 個技能提升等級數和第 8 個大成功旗標
				targetPrototype._playEnhAnimations = function (...args) {
					args[8] = Math.max(1,_animationDelays.enhanceDelayMs);
					return originalPlayEnh.apply(this,args);
				};
			}
		} catch(error) {
			debugLog("overrideAnimationDelays(" + moduleName + ")"+ error);
		}
	}
	/**
	 * @description 取得敵方血量數字顯示元件
	 * @param {HTMLElement} parentNode - 父節點
	 * @returns {ccui.Text} 血量顯示文字元件
	 */
	function getEnemyHpNode(parentNode) {
		if (parentNode._customHpNode) return parentNode._customHpNode;
		let hpNumTxt = parentNode.seekWidgetByName("hpNum");
		if (!hpNumTxt) {
			//建立文字
			hpNumTxt = new ccui.Text();
			hpNumTxt.name = "hpNum";
			hpNumTxt.setFontSize(14);
			hpNumTxt.enableOutline(cc.color(0,0,0,255),3);
			hpNumTxt.setTextHorizontalAlignment(2);
			hpNumTxt.setPosition(0,parentNode.height - 76);
			hpNumTxt.setVisible(_enemyNumEnabled);
			parentNode.addChild(hpNumTxt);
		}
		hpNumTxt.setTextAreaSize({ width: 300,height: 0 });
		parentNode._customHpNode = hpNumTxt;
		return hpNumTxt;
	}
	/**
	 * @description 取得敵方怒氣數字顯示元件
	 * @param {HTMLElement} parentNode - 父節點
	 * @returns {ccui.Text} 怒氣顯示文字元件
	 */
	function getEnemyModeNode(parentNode) {
		if (parentNode._customModeNode) return parentNode._customModeNode;
		let modeNumTxt = parentNode.seekWidgetByName("modeNum");
		if (!modeNumTxt) {
			//建立文字
			modeNumTxt = new ccui.Text();
			modeNumTxt.name = "modeNum";
			modeNumTxt.setFontSize(16);
			modeNumTxt.enableOutline(cc.color(0,0,0,255),3);
			modeNumTxt.setPosition(30,6);
			modeNumTxt.setVisible(_enemyNumEnabled);
			parentNode.addChild(modeNumTxt);
		}
		parentNode._customModeNode = modeNumTxt;
		return modeNumTxt;
	}
	const ENEMY_HP_FORMATTERS = ["ja-JP","zh-TW","en-US"].map(locale => ({
		small: new Intl.NumberFormat(locale,{ maximumFractionDigits: 0 }),
		large: new Intl.NumberFormat(locale,{ notation: "compact",maximumFractionDigits: 2 }),
		percent: new Intl.NumberFormat(locale,{ style: "percent",maximumFractionDigits: 2 })
	}));

	/** @description 依顯示設定同步敵方血條旁的血量文字 */
	function updateEnemyHpLabel(statusBar,currentHp,maxHp) {
		const parentNode = statusBar._hpGauge?.parent;
		if (!parentNode) return;
		const label = getEnemyHpNode(parentNode);
		if (label.isVisible() !== _enemyNumEnabled) label.setVisible(_enemyNumEnabled);
		if (_enemyNumEnabled) label.setString(getEnemyHpString(currentHp,maxHp));
	}

	/**
	 * @description 依遊戲語言格式化目前血量、最大血量和百分比
	 * @param {number|string} currentHp - 目前血量
	 * @param {number|string} maxHp - 最大血量
	 * @returns {string} 可放在血條旁的單行文字
	 */
	function getEnemyHpString(currentHp,maxHp) {
		const { small,large,percent } = ENEMY_HP_FORMATTERS[_language] ?? ENEMY_HP_FORMATTERS[0];
		const current = readHp(currentHp);
		const max = readHp(maxHp);
		const currentText = current === null ? "—" : formatHp(current);
		if (!(max > 0)) return currentText;

		const hpText = currentText + " / " + formatHp(max);
		if (current === null) return hpText;

		const ratio = Math.min(current / max,1);
		let percentText = percent.format(ratio);
		//接近端點時保留血量差異,避免取整後看起來已經死亡或回滿
		if (current > 0 && ratio < 0.0001) percentText = "<" + percent.format(0.0001);
		else if (current < max && ratio > 0.9999) percentText = ">" + percent.format(0.9999);
		return hpText + " (" + percentText + ")";

		function readHp(value) {
			if (typeof value !== "number" && (typeof value !== "string" || value.trim() === "")) return null;
			const number = Number(value);
			return Number.isFinite(number) ? Math.max(0,number) : null;
		}

		function formatHp(value) {
			return (value < 10000 ? small : large).format(value);
		}
	}
	/**
	 * @description 傳送 LOG 文字至網站頁面顯示
	 * @param {string} msg 
	 */
	function debugLog(msg) {sendGameFrameMessage({ type: "game_log",message: String(msg ?? "") });}
	/**
	 * @description 傳送關卡狀態文字至網站頁面顯示
	 * @param {string} msg 
	 */
	function sendQuestText(msg) {sendGameFrameMessage({ type: "game_quest",message: String(msg ?? "") });}
	/**
	 * @description 傳送回合文字至網站頁面顯示
	 * @param {string|number} msg 
	 */
	function sendTurnText(msg) {sendGameFrameMessage({ type: "game_turn",message: String(msg ?? "") });}
	/**
	 * @description 傳送場景狀態文字至網站頁面顯示
	 * @param {string} msg 
	 */
	function sendSceneText(msg) {sendGameFrameMessage({ type: "game_scene",message: String(msg ?? "") });}
	/**
	 * @description 傳送中斷輔助機器人的指令
	 */
	function sendRobotStrike() {
		sendGameFrameMessage({ type: "game_bot_interrupt" });
	}
	/**
	 * @description 按鍵任務的安全包裹器(防連點與保護執行)
	 * @param {Function} taskCallback - 要執行的非同步任務
	 */
	async function runTaskSafely(taskCallback) {
		if (_isTaskProcessing) {
			debugLog(`Task is busy`);
			return;
		}
		_isTaskProcessing = true;
		//鎖定UI
		sendGameFrameMessage({ type: "action_lock",lock: true });
		try {
			await taskCallback();
		} catch (error) {
			debugLog(`Task was error`);
		} finally {
			_isTaskProcessing = false;//解鎖
			//恢復UI
			sendGameFrameMessage({ type: "action_lock",lock: false });
		}
	}
	/**
	 * @description 相對整網址轉換為完整網址
	 * @param {string} [url] - 物件網址
	 */
	function getFullUrl(url) {
		try {
			return new URL(url,document.baseURI).href;
		} catch (error) {
			return url;//解析失敗回傳原始網址
		}
	}
	/**
	 * @description 利用 Tampermonkey 繞過 CORS 下載圖片
	 * @param {string} [url] - 圖片網址
	 */
	function fetchImageAsBlob(url) {
		return new Promise((resolve,reject) => {
			GM_xmlhttpRequest({
				method: "GET",
				url: url,
				responseType: "arraybuffer",
				timeout: 10000,
				headers: {
					"Referer": document.baseURI || window.location.href,
					"Origin": window.location.origin,
					"Accept": "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8"
				},
				onload: function(response) {
					if (response.status === 200) {
						resolve(response.response);
					} else {
						reject(`HTTP Error: ${response.status}`);
					}
				},
				onerror: function(error) {
					reject("Network error or CORS blocked");
				},
				ontimeout: function() {
					reject("Connection timeout");
				}
			});
		});
	}
	/**
	 * @description 下載記錄到的圖片
	 */
	async function downloadInterceptedImages() {
		try {
			if (typeof fflate === 'undefined') {
				debugLog("fflate is not loaded. Please check the @require setting");
				return;
			}
			if (_interceptedImageUrls.size === 0) {
				debugLog("No images intercepted yet");
				return;
			}
			debugLog(`Preparing to pack ${_interceptedImageUrls.size} images. Starting file downloads...`);
			let successCount = 0;
			const zipData = {};
			//下載
			for (let url of _interceptedImageUrls) {
				try {
					const fullUrl = getFullUrl(url);
					const fileData = await fetchImageAsBlob(fullUrl);
					if (!fileData || fileData.byteLength === 0) continue;
					let fileName = fullUrl.split('/').pop().split('?')[0];
					if (!fileName) fileName = `image_${successCount}.png`;
					zipData[`kamihime_images/${fileName}`] = new Uint8Array(fileData);
					successCount++;
					debugLog(`added: ${fileName}`);
				} catch (err) {
					debugLog(`Failed to download image (${url}): ${err}`);
				}
			}
			if (successCount === 0) {
				debugLog("All images failed to download.");
				return;
			}
			debugLog(`File downloads complete! Generating ZIP with ${successCount} images...`);
			//下載
			const zippedUint8Array = fflate.zipSync(zipData,{ level: 0 });
			const zipContent = new Blob([zippedUint8Array],{ type: "application/zip" });
			const downloadUrl = URL.createObjectURL(zipContent);
			const a = document.createElement("a");
			a.href = downloadUrl;
			a.download = "kamihime_images.zip";
			a.style.display = "none";
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			URL.revokeObjectURL(downloadUrl);
			debugLog("Zip download task completed!");
		} catch (error) {
			debugLog("downloadInterceptedImages: " + error);
		}
	}
	/**
	 * @description 查詢一個物件底下的所有方法與變數,並印出至除錯視窗
	 * @param {Object} obj - 要查詢的目標物件
	 * @param {string} [objName="default"] - 自訂顯示的物件名稱,方便在日誌中辨識
	 */
	function inspectObject(obj,objName = "default") {
		if (obj === null || obj === undefined) {
			debugLog("The target object is null or undefined.");
			return;
		}
		const allKeys = new Set();
		let currentObj = obj;
		//向上爬尋原型鏈,收集所有不重複的鍵名
		while (currentObj && currentObj !== Object.prototype) {
			const keys = Reflect.ownKeys(currentObj);
			keys.forEach(key => {
				if (key === 'constructor') return;//排除建構子
				allKeys.add(key);
			});
			currentObj = Object.getPrototypeOf(currentObj);
		}
		const methods = [];
		const variables = [];
		//分類並檢查型態是否為文字或數字
		allKeys.forEach(key => {
			const keyStr = key.toString();
			try {
				const value = obj[key];
				if (typeof value === 'function') {
					let funcCode;
					try {
						funcCode = Function.prototype.toString.call(value);
					} catch (error) {
						funcCode = "[Cannot get source]";
					}
					//處理不同寫法的函數字串
					//匿名函數 (例如 "function(child,...)")
					if (/^function\s*\(/.test(funcCode)) {
						//將 "function(" 替換為 "function 名稱("
						funcCode = funcCode.replace(/^function\s*\(/,`function ${keyStr}(`);
					} else if (!/^function\b/.test(funcCode) && !/^\s*\(/.test(funcCode) && !/=>/.test(funcCode)) {
						//直接在最前面補上 function
						funcCode = `function ${funcCode}`;
					}
					methods.push({name: keyStr,code: funcCode});
				} else {
					let valSuffix = "";
					if (typeof value === 'string') {
						valSuffix = ` = "${value}";`;
					} else if (typeof value === 'number') {
						valSuffix = ` = ${value};`;
					} else if (typeof value === 'boolean') {
						valSuffix = ` = ${value};`;
					} else if (Array.isArray(value)) {
						valSuffix = ` = new Array(${value.length});`;
					} else if (typeof value === 'object') {
						if (value === null) {
							valSuffix = ` = null;`;
						} else if (value.className) {
							valSuffix = ` = new ${value.className}();`;
						} else if (value.constructor && value.constructor.name) {
							valSuffix = ` = {};//${value.constructor.name}`;
						} else {
							valSuffix = ` = {};//Object`;
						}
					} else {
						valSuffix = ` = null; //${typeof value}`;
					}
					variables.push(`${keyStr}${valSuffix}`);
				}
			} catch (error) {
				//防止某些層級的 getter 屬性在執行時報錯
				variables.push(`${keyStr}: Read error`);
			}
		});
		//排序
		variables.sort();
		methods.sort((a,b) => {
			if (a.name === 'ctor') return -1;
			if (b.name === 'ctor') return 1;
			if (a.name === 'init') return -1;
			if (b.name === 'init') return 1;
			return a.name.localeCompare(b.name);
		});
		//格式化文字排版
		let logMsg = `//${objName}.Variables/Attributes\n`;
		if (variables.length > 0) {
			logMsg += variables.map(v => `let ${v}`).join('\n') + '\n';
		}
		logMsg += `\n//${objName}.function\n`;
		if (methods.length > 0) {
				logMsg += methods.map(m => {
					if (m.code.includes("function Class()")) {
						const updatedCode = m.code.replace("function Class()",`function ${m.name}()`);
						return `${updatedCode}\n`;
					} else {
						return `${m.code}\n`;
					}
				}).join("\n");
		}
		debugLog(logMsg);
	}
	/**
	 * @description Inspects the target object,extracts its properties and methods,and reconstructs it into a Class code structure to download as a .txt file.
	 * @param {Object} obj - The target object to be inspected.
	 * @param {string} [objName="UnknownObject"] - The custom name to display for the object.
	 */
	async function inspectObjectAndDownload(obj,objName = "UnknownObject") {
		try {
			if (obj === null || obj === undefined) {
				debugLog("[Inspect Error] The target object is null or undefined.");
				return;
			}
			//Determine the class/file name
			const targetName = obj.className || obj.constructor?.name || objName;
			const propertyMap = new Map();//const allKeys = new Set();
			let currentObj = obj;
			//Traverse the prototype chain
			while (currentObj && currentObj !== Object.prototype) {
				const keys = Reflect.ownKeys(currentObj);
				for (const key of keys) {
					if (key === 'constructor') continue;//Use 'continue' instead of 'return' in a loop
					if (!propertyMap.has(key)) {
						propertyMap.set(key,Object.getOwnPropertyDescriptor(currentObj,key));
					}
				}
				currentObj = Object.getPrototypeOf(currentObj);
			}
			const methods = [];
			const variables = [];
			//Categorize and parse types
			propertyMap.forEach((descriptor,key) => {
				const isSymbol = typeof key === 'symbol';
				const keyStr = isSymbol ? `[${key.toString()}]` : key.toString();
				try {
					//處理 Getter
					if (descriptor.get) {
						let funcCode = parseFunctionCode(descriptor.get,keyStr,'get');
						methods.push({ name: `get ${keyStr}`,code: funcCode });
					}
					//處理 Setter
					if (descriptor.set) {
						let funcCode = parseFunctionCode(descriptor.set,keyStr,'set');
						methods.push({ name: `set ${keyStr}`,code: funcCode });
					}
					//處理一般 Value
					if ('value' in descriptor) {
						const value = descriptor.value;
						if (typeof value === 'function') {
							let funcCode = parseFunctionCode(value,keyStr);
							methods.push({ name: keyStr,code: funcCode });
						} else {//處理變數
							let valSuffix = parseVariableValue(value);
							variables.push(`this.${keyStr}${valSuffix}`);
						}
					}
				} catch (error) {
					variables.push(`// this.${keyStr} // Read error`);
				}
			});
			//Sorting
			variables.sort();
			methods.sort((a,b) => {
				if (a.name === 'ctor' || a.name === 'constructor') return -1;
				if (b.name === 'ctor' || b.name === 'constructor') return 1;
				if (a.name === 'init') return -1;
				if (b.name === 'init') return 1;
				return a.name.localeCompare(b.name);
			});
			//Beautify and build the final class string using Tabs
			let classStr = `class ${targetName} {\n`;
			classStr += `\tconstructor() {\n`;//Add Constructor with 1 Tab
			for (const v of variables) {
				classStr += `\t\t${v}\n`;
			}
			classStr += `\t}\n`;
			//Add Methods
			methods.forEach(m => {
				const indentedCode = m.code.split('\n').map(line => `\t${line}`).join('\n');
				classStr += `\n${indentedCode}\n`;
			});
			classStr += `}\n`;
			//Log success in pure English and trigger download
			debugLog(`[Inspect Success] Class ${targetName} reconstructed successfully. Check downloads.`);
			exportToTxtFile(classStr,targetName);
		} catch (error) {
			debugLog("inspectObjectAndDownload: " + error);
		}
		/**
		 * @description 擷取函式原始碼,依方法或存取器名稱整理成類別語法
		 * 輔助函式：解析並美化函式代碼
		 */
		function parseFunctionCode(funcObj,keyStr,accessorType = '') {
			let funcCode;
			try {
				funcCode = Function.prototype.toString.call(funcObj);
			} catch (error) {
				return `${accessorType ? accessorType + ' ' : ''}${keyStr}() { \n\t\t// [Cannot get source]\n\t}`;
			}
			if (funcCode.includes("[native code]")) {
				return `${accessorType ? accessorType + ' ' : ''}${keyStr}() { \n\t\t// [Native Function Code]\n\t}`;
			}
			//清理 function 關鍵字以符合 Class 語法
			funcCode = funcCode.replace(/^async\s+function\s*[a-zA-Z0-9_$]*\s*\(/,`async ${keyStr}(`);
			funcCode = funcCode.replace(/^function\s*[a-zA-Z0-9_$]*\s*\(/,`${keyStr}(`);
			//針對 Getter/Setter 補上關鍵字
			if (accessorType && !funcCode.startsWith(accessorType)) {
				funcCode = `${accessorType} ${funcCode}`;
			} else if (!accessorType && !funcCode.startsWith(keyStr) && !funcCode.startsWith('async')) {
				funcCode = `${keyStr} = ${funcCode}`;
			}
			return beautifyMinifiedJS(funcCode);
		}
		/**
		 * @description 將變數值或型態轉成診斷匯出用的初始化文字
		 * 輔助函式：解析變數值型態註解
		 */
		function parseVariableValue(value) {
			if (typeof value === 'string') return ` = "${value.replace(/"/g,'\\"')}";`;
			if (typeof value === 'number' || typeof value === 'boolean') return ` = ${value};`;
			if (Array.isArray(value)) return ` = []; // Array(Size: ${value.length})`;
			
			if (typeof value === 'object') {
				if (value === null) return ` = null;`;
				if (value.className) return ` = new ${value.className}();`;
				if (value.constructor && value.constructor.name) return ` = {}; // Object: ${value.constructor.name}`;
				return ` = {}; // Object`;
			}
			return ` = null; // Type: ${typeof value}`;
		}
		/**
		 * @description 替壓縮的 JavaScript 原始碼補上換行與縮排
		 * A lightweight code beautifier: automatically adds line breaks and indentation.
		 * @param {string} code - The original minified JavaScript code.
		 * @returns {string} - The beautified,multi-line JavaScript code.
		 */
		function beautifyMinifiedJS(code) {
			let formatted = '';
			let indentLevel = 0;
			let inString = false;
			let stringChar = '';
			for (let i = 0; i < code.length; i++) {
				const char = code[i];
				//Check if entering or exiting a string to avoid formatting semicolons or braces inside it.
				if ((char === '"' || char === "'" || char === "`") && code[i - 1] !== '\\') {
					if (!inString) {
						inString = true;
						stringChar = char;
					} else if (stringChar === char) {
						inString = false;
					}
					formatted += char;
					continue;
				}
				if (inString) {
					formatted += char;
					continue;
				}
				//Add line breaks and tab indentations based on specific characters.
				if (char === '{') {
					indentLevel++;
					formatted += ' {\n' + '\t'.repeat(indentLevel);
				} else if (char === '}') {
					indentLevel = Math.max(0,indentLevel - 1);//Ensure the indentation level doesn't go below zero.
					formatted += '\n' + '\t'.repeat(indentLevel) + '}';
				} else if (char === ';') {
					formatted += ';\n' + '\t'.repeat(indentLevel);
				} else if (char === ',') {
					formatted += ',';//Add a space after commas for better readability.
				} else {
					formatted += char;
				}
			}
			//Remove any potential extra empty lines generated during the formatting process.
			return formatted.replace(/^\s*[\r\n]/gm,'');
		}
	}
	/**
	 * @description Batch create and export specified KH game instances. It generates Class structures and triggers downloads.
	 */
	async function inspectAndDownloadAllKhInstances() {
		_battleWorld = kh.createInstance("battleWorld");
		const battleUI = _battleWorld?.battleUI;
		if (battleUI) {
			inspectObjectAndDownload(battleUI,"battleUI");
			inspectObjectAndDownload(battleUI.CenterPanel,"battleUI_CenterPanel");
			inspectObjectAndDownload(battleUI.BattleUIHeader,"battleUI_UIHeader");

		} else {
			debugLog(`[Export Skip] Instance not found: battleUI`);
		}
		//Define the default list of instances to export
		const defaultInstances = [
			"adviserBalloon",
			"AnimationEventHandlerCcs_2_0",
			"apiAAreas",
			"apiABanners",
			"apiABattles",
			"apiAGacha",
			"apiAItems",
			"apiALibrary",
			"apiAMissions",
			"apiAParties",
			"apiAPlayers",
			"apiAQuestInfo",
			"apiAQuests",
			"apiASummons",
			"apiAWeapons",
			"apiBattle",
			"apiShop",
			"autoScenarioHandler",
			"AutoScenarioStateHandler",
			"AutoScenarioTriggerHandler",
			"BattleCommandReceiveRaidPoints",
			"battleStatus",
			"battleWorld",
			"BossAnimation",
			"bufferedInputController",
			"characterStatusPanelHandler",
			"gameSession",
			"HttpConnection",
			"HttpSuperAgentConnection",
			"httpOauth",
			"logger",
			"Monitor",
			"myselfInfoRepository",
			"notificationCenter",
			"opStatistics",
			"playerGameConfig",
			"playerGameConfigDISettings",
			"questInfo",
			"RaidHelpRequestButton",
			"raidInfo",
			"RaidMenuButton",
			"RaidMessageHandler",
			"RaidScenarioPlayer",
			"ReviveButton",
			"router",
			"scenarioPlayer",
			"sceneManager",
			"stage",
			"StageProgress",
			"StampButton",
			"StartAnimation",
			"tutorialProgress"
		];
		//debugLog(`[Export Started] Preparing to export ${defaultInstances.length} instances.`);
		defaultInstances.forEach(instanceName => {
			try {
				const instance = kh.createInstance(instanceName);
				if (instance) {
					inspectObjectAndDownload(instance,instanceName);
				} else {
					debugLog(`[Export Skip] Instance not found: ${instanceName}`);
				}
			} catch (error) {
				debugLog(`[Export Error] Failed to process ${instanceName}: ${error.message}`);
			}
		});
		debugLog("[Export Complete] All specified instances have been processed.");
	}
	/**
	 * @description 掃描目前畫面上可見且可點擊的按鈕
	 * @param {Object} scene - 由 cc.director.getRunningScene() 取得的場景實例
	 * @returns {Promise<number>} 回傳找到的元件數量
	 */
	async function fetchAllNodes(scene) {
		const currentSceneName = scene.sceneName;
		if (typeof currentSceneName !== "undefined") {
			debugLog("sceneName: " + currentSceneName);
		}
		const foundNodes = [];
		//遞迴搜尋
		traverse(scene,"");
		//排序
		//foundNodes.sort((a,b) => a.className.localeCompare(b.className));
		//顯示取得資訊
		let logMsg = `\n`;
		if (foundNodes.length > 0) {
			foundNodes.forEach(btn => {
				if (btn.gameClass) {
					logMsg += `class:${btn.className},name:${btn.name} ,text:${btn.text},enabled:${btn.isEnabled},visible:${btn.isVisible},gClass:${btn.gameClass},path:${btn.path}\n`;
				} else {
					logMsg += `class:${btn.className},name:${btn.name} ,text:${btn.text},enabled:${btn.isEnabled},visible:${btn.isVisible},path:${btn.path}\n`;
				}
			});
		} else {
			debugLog("no button in scene.");
		}
		debugLog(logMsg);
		return foundNodes.length;
		/**
		 * @description 遞迴走訪場景子節點並記錄指定類型的介面元件
		 */
		function traverse(node,parent) {
			if (!node) return;
			//取得該元件的名稱與型態
			const nodeName = typeof node.getName === 'function' ? node.getName() : "";
			const nodeClassName = node._className || "unknown";
			const gameClassName = node.className || "";
			const nodeNameFixed = (nodeName || (nodeClassName + "(C)"));
			let isNodeClickable = typeof node.isTouchEnabled === 'function' ? node.isTouchEnabled() : true;
			let isNodeEnabled = typeof node.isEnabled === 'function' ? node.isEnabled() : true;
			let isNodeVisible = typeof node.isVisible === 'function' ? node.isVisible() : true;
			let nodeText = "";
			if (typeof node.getTitleText === 'function') {
				nodeText = node.getTitleText();
			} else if (typeof node.getString === 'function') {
				nodeText = node.getString();
			}
			if (node._className) {
				const CLASS_RECORD = ["Layer","Scene","Layer","Button","Text","LabelTTF"];
				if (CLASS_RECORD.includes(node._className)) {
					foundNodes.push({
						node: node,
						name: nodeNameFixed,
						className: nodeClassName,
						gameClass: gameClassName,
						text: nodeText,
						path: parent,
						isVisible: isNodeVisible,
						isClickable: isNodeClickable,
						isEnabled: isNodeEnabled
					});
				}
			}
			//繼續深入搜尋所有的子節點
			if (typeof node.getChildren === 'function') {
				const children = node.getChildren();
				if (children && children.length > 0) {
					for (let i = 0; i < children.length; i++) {
						let currentPath = parent ? (parent + "/" + nodeNameFixed) : nodeNameFixed;
						traverse(children[i],currentPath);//遞迴
					}
				}
			}
		}
	}
	/**
	 * @description 依 fetchAllNodes 找出的路徑獲取元件
	 * @param {Object} rootNode - 根節點
	 * @param {string} path - 指定的搜尋路徑
	 * @returns {Promise<Object|null>} 找到的目標元件
	 */
	async function getNodeByPath(rootNode,path) {
		try {
			if (!rootNode || !path) return null;
			//分解路徑
			const names = path.split('/');
			let currentNode = rootNode;
			const rootName = typeof currentNode.getName === 'function' ? currentNode.getName() : "";
			if (names[0] === rootName || names[0] === (currentNode._className + "(C)")) {
				names.shift();
			}
			//開始往下找
			for (let targetName of names) {
				if (!currentNode) return null;

				let foundChild = null;
				const children = typeof currentNode.getChildren === 'function' ? currentNode.getChildren() : [];
				
				for (let i = 0; i < children.length; i++) {
					const child = children[i];
					const childName = typeof child.getName === 'function' ? child.getName() : "";
					const childClassName = child._className || "unknown";
					const childFixedName = childName || (childClassName + "(C)");
					if (childFixedName === targetName) {
						foundChild = child;
						break;//找到這層的目標
					}
				}
				currentNode = foundChild;
				if (!currentNode) {
					//debugLog(`can nont find [${targetName}]`);
					return null;
				}
			}
			return currentNode;
		} catch (error) {
			debugLog(`getNodeByPath: ` + error);
			return null;
		}
	}
	/**
	 * @description 執行開發者測試
	 */
	async function executeDeveloperTests() {
		try {
			//await inspectAndDownloadAllKhInstances();
			//列出所有轉蛋資訊
			//await fetchAllGachaPools();
			//取得隊伍資料
			//await fetchPartyDetails();
			//查詢表情符號
			//await fetchOwnedStamps();
			//查詢關卡資料
			//await fetchElementQuest();
			//await fetchMaterialQuest();
			//await fetchAccessoryQuest();
			//await fetchEpicQuest();
			//使用藥水
			//await useSuperPotion();
			//await usePotion();
			//兌換獸人商店
			//await purchaseOrcShopItems();

			const rescueId = await battleGetRescueId();//救援碼
			if (rescueId) {
			 	sendStringToFirebase(rescueId);
			} else {
			 	debugLog("no rescue id");
			}

			// //個人留言板
			// const raidRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_greets`,json: {a_player_id: "me"}},"unblock");
			// if (raidRes.body.max_record_count < 1) {
			// 	debugLog("no greets");
			// }
			// debugLog(JSON.stringify(raidRes.body,null,2));
			// //公會留言板
			// const unionRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_unions/me/chats`},"unblock");
			// debugLog(JSON.stringify(unionRes.body,null,2));

			//debugLog(JSON.stringify(detailRes.body,null,2));
		} catch (error) {
			debugLog("executeDeveloperTests: " + error);
			debugLog(JSON.stringify(error,null,2));
		}
	}
	/**
	 * @description 由網址取得遊戲語言,0:jp,1:cht,2:en
	 */
	function getGameLanguage() {
		try {
			//取得引入此 iframe 的外層網址
			const outerUrl = document.referrer;
			if (outerUrl.includes("skh.johren.games")) {
				debugLog("lauguage: cht");
				_language = 1;
			} else if (outerUrl.includes("d2bqgmeis0s2xb")) {
				debugLog("lauguage: cht");
				_language = 1;
			} else if (outerUrl.includes("du5e2cube3h3c")) {
				debugLog("lauguage: en");
				_language = 2;
			} else if (outerUrl.includes("nkh.dmmgames.com")) {
				debugLog("lauguage: en");
				_language = 2;
			} else if (outerUrl.includes("osapi.dmm.com")) {
				debugLog("lauguage: jp");
				_language = 0;
			} else if (outerUrl.includes("osapi.games.dmm.com")) {
				debugLog("lauguage: jp");
				_language = 0
			} else if (outerUrl.includes("kamihimeproject.net")) {
				debugLog("lauguage: jp");
				_language = 0;
			} else {
				debugLog("lauguage:? " + outerUrl);
				_language = 0;
			}
		} catch (error) {
			debugLog("getGameLanguage: " + error);
		}
		return _language;
	}
	/**
	 * @description 模擬按鈕點擊
	 * @param {string} path - 指定的Button路徑
	 * @returns {Promise<boolean>} 模擬點擊成功回傳 true,否則回傳 false
	 */
	async function simulateTouchByPath(path) {
		try {
			const currentScene = cc.director.getRunningScene();
			const targetButton = await getNodeByPath(currentScene,path);
			return await simulateTouch(targetButton);
		} catch (error) {
			debugLog("simulateTouchByPath: " + error);
			return false;
		}
	}
	/**
	 * @description 模擬按鈕點擊
	 * @param {Object} targetButton - 目標Button物件
	 * @returns {Promise<boolean>} 模擬點擊成功回傳 true,否則回傳 false
	 */
	async function simulateTouch(targetButton) {
		try {
			if (!targetButton) return false;
			if (!targetButton.isVisible()) return false;
			if (!targetButton.isTouchEnabled()) return false;
			if (!targetButton.isEnabled()) return false;
			const mockTouch = {getLocation: () => ({ x: 0,y: 0 }),getStartLocation: () => ({ x: 0,y: 0 }),getID: () => 0};
			const mockEvent = {};
			targetButton._pushDownEvent(mockTouch,mockEvent);//模擬滑鼠按下
			targetButton._releaseUpEvent(mockTouch,mockEvent);//模擬滑鼠放開
			return true;
		} catch (error) {
			debugLog("simulateTouch: " + error);
			return false;
		}
	}
	/** @description 擷取回應的狀態碼與內容,依請求編號交給佇列處理 */
	function enqueueHttpResponse(request,phase,result) {
		if (!_logPacketsEnabled) return;
		//部分失敗物件將 HTTP 回應放在 result.response,已解析的 body 優先使用
		const response = result?.response ?? result;
		const body = response?.body !== undefined ? response.body : result?.body ?? response?.text;
		enqueueHttpPacket({
			...request,
			phase,
			status: response?.status ?? response?.statusCode ?? result?.status,
			body,
			message: phase === "error" ? result?.message ?? (typeof result === "string" ? result : undefined) : undefined
		});
	}
	/** @description 在遊戲改動資料前保存快照,排入同一個請求與回應佇列 */
	function enqueueHttpPacket(packet) {
		const { phase,requestId,method,url,status } = packet;
		let text;
		try {
			text = JSON.stringify(packet);
		} catch (error) {
			//內容無法序列化時,仍保留可用來對照同一筆請求的資訊
			text = JSON.stringify({ phase,requestId,method,url,status,logError: error.message });
		}
		//入列時嘗試啟動處理,讓佇列閒置後才抵達的回應也能顯示
		_httpQueue.push({ phase,text });
		flushRequestQueue();
	}
	/** @description 辨識會更新"再次挑戰"紀錄的原生開戰與參戰請求 */
	function getBattleRequestKind(method,url,json) {
		if (method !== "post" || typeof url !== "string" || !json) return null;
		if (/^\/a_quests\/\d+\/start$/.test(url)) return "start";
		if (/^\/a_battles\/\d+$/.test(url)) return "join";
		return null;
	}
	/** @description 持有佇列旗標時才處理傳輸資訊,戰鬥啟動資料取自送出的請求 */
	function flushRequestQueue() {
		if (_isProcessingHttpQueue || _httpQueue.length === 0) return;
		//從排程開始持有旗標,確保同一時間只有一批在處理
		_isProcessingHttpQueue = true;
		setTimeout(() => {
			try {
				//先取出這一批,處理途中入列的項目留待下一批
				for (const { phase,text } of _httpQueue.splice(0)) {
					try {
						//由送出的請求保存自開關卡參數,加入他人戰鬥時清除舊資料
						if (phase === "request") {
							const request = JSON.parse(text);
							const battleRequest = getBattleRequestKind(request.method,request.url,request.json);
							if (battleRequest === "start") {
								_battleStartInfo = request;
							} else if (battleRequest === "join") {
								_battleStartInfo = null;
							}
						}
						//戰鬥紀錄完成後,依介面的傳輸開關決定是否顯示
						if (_logPacketsEnabled) debugLog(text);
					} catch (error) {
						console.error("flushRequestQueue:",error);
					}
				}
			} finally {
				//整批完成後釋放旗標,接著處理等待中的新資料
				_isProcessingHttpQueue = false;
				flushRequestQueue();
			}
		},0);
	}
	/**
	 * @description 查詢用戶的屬性關卡狀態
	 */
	async function fetchElementQuest() {
		try {
			if (!_httpClient) { debugLog("HTTP connection not initialized");return;}
			const questRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_quests`,
				json: { type: "quest_portal",portal_type: "elemental" }
			},"unblock");
			if (questRes && questRes.body) {
				debugLog(JSON.stringify(questRes.body,null,2));
			}
		} catch (error) {
			debugLog("fetchElementQuest: " + error);
		}
	}
	/**
	 * @description 查詢用戶的素材關卡狀態
	 */
	async function fetchMaterialQuest() {
		try {
			if (!_httpClient) { debugLog("HTTP connection not initialized");return;}
			const questRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_quests`,
				json: { type: "quest_portal",portal_type: "material" }
			},"unblock");
			if (questRes && questRes.body) {
				debugLog(JSON.stringify(questRes.body,null,2));
			}
		} catch (error) {
			debugLog("fetchMaterialQuest: " + error);
		}
	}
	/**
	 * @description 查詢用戶的飾品關卡狀態
	 */
	async function fetchAccessoryQuest() {
		try {
			if (!_httpClient) { debugLog("HTTP connection not initialized");return;}
			const questRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_quests`,
				json: { type: "quest_portal",portal_type: "accessory" }
			},"unblock");
			if (questRes && questRes.body) {
				const questsFlame = questRes.body.accessory_quest_list.flame.data;
				debugLog("Flame");
				for (const quest of questsFlame) {debugLog(`ID: ${quest.quest_id},${quest.is_new},${quest.title}`);}
				debugLog("Water");
				const questsWater = questRes.body.accessory_quest_list.water.data;
				for (const quest of questsWater) {debugLog(`ID: ${quest.quest_id},${quest.is_new},${quest.title}`);}
				debugLog("Wind");
				const questsWind = questRes.body.accessory_quest_list.wind.data;
				for (const quest of questsWind) {debugLog(`ID: ${quest.quest_id},${quest.is_new},${quest.title}`);}
				debugLog("Thunder");
				const questsThunder = questRes.body.accessory_quest_list.thunder.data;
				for (const quest of questsThunder) {debugLog(`ID: ${quest.quest_id},${quest.is_new},${quest.title}`);}
				debugLog("Light");
				const questsLight = questRes.body.accessory_quest_list.light.data;
				for (const quest of questsLight) {debugLog(`ID: ${quest.quest_id},${quest.is_new},${quest.title}`);}
				debugLog("Darkness");
				const questsDarkness = questRes.body.accessory_quest_list.darkness.data;
				for (const quest of questsDarkness) {debugLog(`ID: ${quest.quest_id},${quest.is_new},${quest.title}`);}
				debugLog("All");
				const questsAll = questRes.body.accessory_quest_list.all.data;
				for (const quest of questsAll) {debugLog(`ID: ${quest.quest_id},${quest.is_new},${quest.title}`);}
			}
		} catch (error) {
			debugLog("fetchAccessoryQuest: " + error);
		}
	}
	/**
	 * @description 查詢用戶的史詩關卡狀態
	 */
	async function fetchEpicQuest() {
		try {
			if (!_httpClient) {debugLog("HTTP connection not initialized");return;}
			const epicRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_epic_subject`},"unblock");
			if (epicRes && epicRes.body) {
				//debugLog(JSON.stringify(epicRes.body,null,2));
				for (const [element,quests] of Object.entries(epicRes.body)) {
					const unlockedQuests = quests.filter(quest => quest.is_unlocked === true);
					for (const quest of unlockedQuests) {
						const epicId = quest.epic_id;
						await fetchEpicQuestDetail(epicId,element);
					}
				}
			} else {
				debugLog("no a_epic_subject");
			}
		} catch (error) {
			debugLog("fetchEpicQuest: " + error);
		}
	}
	/**
	 * @description 根據傳入的 epic_id 查詢該關卡的詳細資訊
	 * @param {number} epicId - 史詩關卡的 ID
	 */
	async function fetchEpicQuestDetail(epicId) {
		try {
			if (!_httpClient) {debugLog("HTTP connection not initialized");return;}
			const detailRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_epic_subject/${epicId}`},"unblock");
			if (detailRes && detailRes.body) {
				const shopId = detailRes.body.shop_id;
				//交換物資訊
				const itemList = detailRes.body.inter_change_items;
				let itemInfo = "";
				for (const item of itemList) {
					itemInfo += `${item.name}: ${item.amount},`;
				}
				debugLog(`${detailRes.body.event_name},${epicId},${itemInfo}`);
				//查詢商店資訊
				const shopRes = await _httpClient.get({url:`${kh.env.urlRoot}/shop/${shopId}`},"unblock");
				if (shopRes && shopRes.body && shopRes.body.catalogs) {
					const catalogs = shopRes.body.catalogs;
					for (const catalog of catalogs) {
						if (catalog.products) {
							for (const product of catalog.products) {
								const itemId = product.game_item?.item_id;
								const stockAmount = product.stock_info?.amount;
								debugLog(`${product.name}(${itemId} || ${product.product_id}): ${stockAmount}`);
							}
						}
					}
				}
			}
		} catch (error) {
			debugLog(`fetchEpicQuestDetail(${epicId}): ` + error);
		}
	}
	/**
	 * @description 解鎖所有史詩關卡
	 */
	async function unlockAllEpicQuests() {
		try {
			//取得所有史詩關卡狀態列表
			const epicRes = await _httpClient.get({ url: `${kh.env.urlRoot}/a_epic_subject` },"unblock");
			if (!epicRes || !epicRes.body) {debugLog("failed to fetch epic subjects: Response body is empty.");return;}

			const allQuests = Object.values(epicRes.body).flat();
			//未解鎖關卡
			const lockedQuests = allQuests.filter(quest => quest.is_unlocked === false);
			for (const quest of lockedQuests) {
				const { epic_id,event_name } = quest;
				const response = await _httpClient.post({url: `${kh.env.urlRoot}/a_epic_subject/${epic_id}`},"unblock");
				if (response) {
					debugLog(`successfully unlocked quest ${epic_id} ("${event_name}")`);
				} else {
					debugLog(`failed to unlock quest ${epic_id} ("${event_name}")`);
				}
				await sleep(100);
			}
			debugLog("epic quest unlock sequence completed.");
		} catch (error) {
			debugLog(`unlockAllEpicQuests: ` + error);
		}
	}
	/**
	 * @description 處理貨幣更新與商店兌換邏輯
	 * @returns {boolean} 成功執行回傳 true,若發生嚴重錯誤需中止則回傳 false
	 */
	async function processEpicCurrencyAndShop() {
		if (_currentEpicIndex < 0) {
			//更新所有貨幣量,並尋找第一個貨幣量未達標的關卡
			for (let i = 0; i < _epicQuests.length; i++) {
				const epic = _epicQuests[i];
				const detailRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_epic_subject/${epic.epicId}`},"unblock");
				const detail = detailRes?.body;
				if (!detail) {
					debugLog(`failed to fetch info for epic ID: ${epic.epicId}. bailing out.`);
					sendRobotStrike();
					return false;
				}
				const itemList = detail.inter_change_items || [];
				const currencyItems = [];
				const infoStrings = [];
				for (const item of itemList) {
					currencyItems.push({ name: item.name,amount: item.amount });
					if (_currentEpicIndex < 0 && item.amount < _minimumEpicCurrency) {
						_currentEpicIndex = i;
					}
					infoStrings.push(`${item.name}: ${item.amount}`);
				}
				const itemInfo = infoStrings.join(",");
				debugLog(`${detail.event_name}(${epic.epicId})-> ${itemInfo}`);
				epic.currencyData = currencyItems;
				if (_autonomousRobot !== "epic") return true;
			}

		} else {
			//更新正在挑戰的史詩關卡貨幣數量
			const epic = _epicQuests[_currentEpicIndex];
			const detailRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_epic_subject/${epic.epicId}`},"unblock");
			const detail = detailRes?.body;
			if (!detail) {
				debugLog(`failed to fetch current epic info. bailing out.`);
				sendRobotStrike();
				return false;
			}
			const itemList = detail.inter_change_items || [];
			const currencyItems = [];
			let needShop = true;
			const infoStrings = [];
			for (const item of itemList) {
				currencyItems.push({ name: item.name,amount: item.amount });
				if (item.amount < _minimumEpicCurrency) {
					needShop = false;
				}
				infoStrings.push(`${item.name}: ${item.amount}`);
			}
			const itemInfo = infoStrings.join(",");
			debugLog(`${detail.event_name}(${epic.epicId})-> ${itemInfo}`);
			epic.currencyData = currencyItems;
			//已達標執行商店兌換
			if (needShop) {
				for (const shopItem of epic.shopData) {
					const shopRes = await _httpClient.post({
						url: `${kh.env.urlRoot}/shop`,
						json: {product_id: shopItem.productId,amount: shopItem.amount}
					},"unblock");
					if (shopRes?.body?.result === true) {
						debugLog(`successfully exchanged for item: ${shopItem.name}`);
					} else {
						debugLog(`failed to exchange for item: ${shopItem.name}`);
					}
				}
				//尋找下一個貨幣量未達標的關卡
				const nextIndex = _currentEpicIndex + 1;
				_currentEpicIndex = -1;
				for (let i = nextIndex; i < _epicQuests.length; i++) {
					const nextEpic = _epicQuests[i];
					if (nextEpic.currencyData.some(currency => currency.amount < _minimumEpicCurrency)) {
						_currentEpicIndex = i;
						break;
					}
				}
			}
		}
		return true;
	}
	/**
	 * @description 進入史詩關卡底下未完成的關卡
	 * @param {number} epicData - 史詩事件資料
	 * @returns {number} 無未完成的關卡回傳0,完成劇情關卡回傳1,進入戰鬥關卡回傳2,未知錯誤回傳3
	 */
	async function clearEpicQuest(epicData) {
		try {
			//查詢關卡資訊
			const questRes = await _httpClient.get({url:`${kh.env.urlRoot}/a_quests`,json:{"type":"epic","event_id":epicData.eventId}},"unblock");
			const quests = questRes?.body?.data;
			if (!quests || !Array.isArray(quests)) {debugLog("failed to get quest");return 3;}
			//第一個未完成的關卡
			const unclearedQuest = quests.find(quest => quest.is_cleared === false);
			if (!unclearedQuest) return 0;

			if (unclearedQuest.type === "epic_story") {
				debugLog(`story: ${epicData.eventName}-${unclearedQuest.title}(${unclearedQuest.quest_id})`);
				const result = await handleEpicStory(unclearedQuest);
				await sleep(100);
				return result;
			} else if (unclearedQuest.type === "epic_battle") {
				debugLog(`battle: ${epicData.eventName}-${unclearedQuest.title}(${unclearedQuest.quest_id})`);
				return await handleEpicBattle(unclearedQuest.quest_id,epicData.targetElement,epicData.partyId);
			}
			return 0;
		} catch (error) {
			debugLog(`clearEpicQuest: ` + error);
			return 3;
		}
	}
	/**
	 * @description 處理劇情類型的史詩關卡
	 * @param {object} quest - 要執行的關卡物件
	 * @returns {number} 完成劇情關卡回傳1,未知錯誤回傳3
	 */
	async function handleEpicStory(quest) {
		try {
			//進入劇情
			const startRes = await _httpClient.post({
				url: `${kh.env.urlRoot}/a_quests/${quest.quest_id}/start`,
				json: { type: "epic",a_party_id: 0,support_a_summon_id: 0}
			},"unblock");
			const aQuestId = startRes?.body?.a_quest_id;
			if (!aQuestId) {debugLog("failed to get story a_quest_id");return 3;}
			//送出完成劇情結果
			await _httpClient.post({
				url: `${kh.env.urlRoot}/a_battles/epic_story_${aQuestId}/result`,
				json: { quest_type: "epic" }
			},"unblock");
			return 1;
		} catch (error) {
			debugLog(`handleEpicStory: ${error.message || error}`);
			return 3;
		}
	}
	/**
	 * @description 處理戰鬥類型的史詩關卡
	 * @param {object} questId - 要執行的關卡物件
	 * @param {number} targetElement - 克制敵人的我方屬性
	 * @param {number} partyId - 我方出戰隊伍ID
	 * @returns {number} 進入戰鬥關卡回傳2,未知錯誤回傳3
	 */
	async function handleEpicBattle(questId,targetElement,partyId) {
		try {
			//取得剋制屬性與對應隊伍
			if (!partyId) {debugLog("no suitable party found. bailing out");return 3;}
			//取得支援幻獸
			const supportSummonId = await getSupportSummonId(targetElement);
			if (!supportSummonId) {debugLog("no support summon found. bailing out");return 3;}
			//產生入場資訊
			const currentQuest = {
				url: `${kh.env.urlRoot}/a_quests/${questId}/start`,
				json: {
					type: "epic",
					a_party_id: partyId,
					support_a_summon_id: supportSummonId,
					support_summon_tab_element_type: targetElement
				}
			};
			const isSuccess = await launchRaidBattle(currentQuest);
			if (!isSuccess) {debugLog("failed to launch raid battle. aborting");return 3;}
			return 2;
		} catch (error) {
			debugLog(`handleEpicBattle: ${error.message || error}`);
			return 3;
		}
	}
	/**
	 * @description 根據敵人屬性取得剋制屬性,若為幻屬(8)或未知則回傳現在隊伍的屬性
	 * @param {number} enemyElement - 敵人的屬性代碼 (0:火,1:水,2:風,3:雷,4:闇,5:光,8:幻)
	 * @returns {number|undefined} 應對的隊伍屬性代碼,若為幻屬(8)或未知,則回傳 undefined
	 */
	async function getAdvantageElement(enemyElement) {
		const ADVANTAGE_MAP = {0: 1,1: 3,2: 0,3: 2,4: 5,5: 4};
		const targetElement = ADVANTAGE_MAP[enemyElement];
		if (targetElement !== undefined) return targetElement;
		try {
			const apiAParties = kh.createInstance("apiAParties");
			const response = await apiAParties.getList();
			const partyIds = response.body?.a_party_ids?.slice(0,84);
			if (partyIds && partyIds.length > 0) {
				for (const id of partyIds) {
					const deckData = await apiAParties.getSelectionDeck(id);
					const deck = deckData.body?.deck;
					if (deck && deck.selected === true) {
						return deck.element_type;
					}
				}
			}
		} catch (error) {
			debugLog("getAdvantageElement: " + error);
		}
		return undefined;
	}
	/**
	 * @description 取得指定屬性的第一個隊伍
	 * @param {number} enemyElement - targetElement - 目標隊伍屬性
	 * @returns {Promise<number|null>} 找到的隊伍 a_party_id,若發生錯誤則回傳 null
	 */
	async function getPartyIdByElement(targetElement) {
		try {
			const apiAParties = kh.createInstance("apiAParties");
			const response = await apiAParties.getList();
			const partyIds = response.body?.a_party_ids?.slice(0,84);

			if (!partyIds || partyIds.length === 0) {
				debugLog("no party IDs found in the roster");
				return null;
			}
			let fallbackPartyId = null;
			for (let i = 0; i < partyIds.length; i++) {
				const deckData = await apiAParties.getSelectionDeck(partyIds[i]);
				const deck = deckData.body?.deck;
				if (deck) {
					if (deck.selected === true) {
						fallbackPartyId = deck.a_party_id;
						if (targetElement === undefined) {
							return fallbackPartyId;
						}
					}
					if (targetElement !== undefined && deck.element_type === targetElement) {
						return deck.a_party_id;
					}
				}
			}
			return fallbackPartyId;
		} catch (error) {
			debugLog("getPartyIdByElement: " + error);
			return null;
		}
	}
	/**
	 * @description 一次性取得所有屬性對應的隊伍,建立字典快取
	 * @returns {Promise<object>} 回傳 { map: { 屬性: 隊伍ID },defaultPartyId: 預設隊伍ID,defaultElement: 預設隊伍屬性 }
	 */
	async function buildElementPartyMap() {
		const result = {map: {},defaultPartyId: null,defaultElement: null};
		try {
			const apiAParties = kh.createInstance("apiAParties");
			const response = await apiAParties.getList();
			const partyIds = response.body?.a_party_ids?.slice(0,84);
			if (!partyIds || partyIds.length === 0) {
				debugLog("No party IDs found in the roster.");
				return result;
			}
			for (const id of partyIds) {
				const deckData = await apiAParties.getSelectionDeck(id);
				const deck = deckData.body?.deck;
				if (deck) {
					//記錄當前選中的預設隊伍 (作為幻屬性或查無克制屬性時的備案)
					if (deck.selected === true && result.defaultPartyId === null) {
						result.defaultPartyId = deck.a_party_id;
						result.defaultElement = deck.element_type;
					}
					//如果該屬性還沒被記錄過,則記錄下來
					if (result.map[deck.element_type] === undefined) {
						result.map[deck.element_type] = deck.a_party_id;
					}
				}
				//檢查是否已經找齊 0~5 屬性以及預設隊伍
				const foundBasicElements = Object.keys(result.map).filter(k => k >= 0 && k <= 5).length;
				if (foundBasicElements === 6 && result.defaultPartyId !== null) {
					debugLog("All elements and default party mapped. Breaking early.");
					break;//全部找齊了,提早結束迴圈,省下後續的 API 請求時間！
				}
			}
		} catch (error) {
			debugLog("buildElementPartyMap error: " + error);
		}
		return result;
	}
	/**
	 * @description 查詢表情符號
	 */
	async function fetchOwnedStamps() {
		try {
			if (!_httpClient) { debugLog("HTTP connection not initialized");return;}
			const stampsRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_stamps`},"unblock");
			if (stampsRes && stampsRes.body) {
				debugLog(JSON.stringify(stampsRes.body,null,2));
			}
		} catch (error) {
			debugLog("fetchOwnedStamps: " + error);
		}
	}
	/**
	 * @description 查詢所有隊伍資訊
	 */
	async function fetchPartyDetails() {
		try {
			const apiAParties = kh.createInstance("apiAParties");
			const response = await apiAParties.getList();
			const partyIds = response.body.a_party_ids.slice(0,84);
			
			for (const id of partyIds) {
				if (typeof id !== 'number') continue;
				const deckData = await apiAParties.getSelectionDeck(id);
				const deck = deckData.body.deck;
				//deck.selected       //現在的隊伍
				//deck.a_party_id     //隊伍id
				//deck.element_type   //隊伍屬性
				//deck.job            //英靈,要透過job_id再查詢
				//deck.characters[i]  //神姬,要透過character_id再查詢
				//deck.main_weapon    //英靈武器,要透過weapon_id再查詢
				//deck.weapons[i]     //武器,要透過weapon_id再查詢
				//deck.main_summon    //主要幻獸,要透過summon_id再查詢
				//deck.summons[i]     //裝備幻獸,要透過summon_id再查詢
			}
			//apiAParties.getSelectionDeck(id) //切換隊伍
		} catch (error) {
			debugLog("fetchPartyDetails: " + error);
		}
	}
	/**
	 * @description 查詢所有轉蛋資訊
	 */
	async function fetchAllGachaPools() {
		try {
			if (!_httpClient) {debugLog("HTTP connection not initialized");return;}
			const gachaRes = await _httpClient.get({url: `${kh.env.urlRoot}/gacha_categories`},"unblock");
			if (gachaRes && gachaRes.body) {
				debugLog(JSON.stringify(gachaRes.body,null,2));
			}
		} catch (error) {
			debugLog("fetchAllGachaPools: " + error);
		}
	}
	/**
	 * @description 自動安排蘿蔔工作
	 * @param {String} stepName - 位於哪個階段的呼叫
	 * @returns {boolean} 放行程式繼續執行回傳true,否則回傳false
	 */
	async function robotRun(stepName) {
		let result = true;
		try {
			//收到事件,找現在輪值的蘿蔔去做事
			//submitOrder 用戶提交任務需求
			//BattleRescue 自發取得救援碼
			//died 戰鬥中陣亡
			//onBattleEnd 戰鬥結束
			//onQuestResult 戰鬥結算
			//onQuestResultTimeout 戰鬥結算逾時
			switch (_autonomousRobot) {
				case "daily"://每日任務與每日任務關卡
					switch (stepName) {
						case "submitOrder":if (!_isDailySearching) {_isDailySearching = true;setTimeout(robotDailyStart,0)};break;
						case "BattleRescue":break;
						case "died":break;
						case "onBattleEnd":break;
						case "onQuestResult":if (!_isDailySearching) {_isDailySearching = true;setTimeout(robotDailyQuestResult,0)};break;
						case "onQuestResultTimeout":if (!_isDailySearching) {_isDailySearching = true;setTimeout(robotDailyQuestResult,0)};break;
					}
					break;
				case "public"://自動尋找公開的RAID關卡並進場救援
					switch (stepName) {
						case "submitOrder":if (!_isPublicRaidSearching) {_isPublicRaidSearching = true;setTimeout(robotPublicRaidTimer,0)};break;
						case "BattleRescue":break;
						case "died":if (!_isPublicRaidSearching) {_isPublicRaidSearching = true;setTimeout(robotPublicRaidTimer,0)};break;
						case "onBattleEnd":break;
						case "onQuestResult":if (!_isPublicRaidSearching) {_isPublicRaidSearching = true;setTimeout(robotPublicRaidTimer,0)};break;
						case "onQuestResultTimeout":break;
					}
					break;
				case "rescue"://監視資料庫中救援碼,並進場救援
					switch (stepName) {
						case "submitOrder":if (!_robotRescueRaidTimerId) _robotRescueRaidTimerId = setTimeout(robotRescueRaidTimer,0);break;
						case "BattleRescue":break;
						case "died":break;
						case "onBattleEnd":break;
						case "onQuestResult":if (!_robotRescueRaidTimerId) _robotRescueRaidTimerId = setTimeout(robotRescueRaidTimer,0);break;
						case "onQuestResultTimeout":if (!_robotRescueRaidTimerId) _robotRescueRaidTimerId = setTimeout(robotRescueRaidTimer,0);break;
					}
					break;
				case "myRaid"://自動開啟自己的RAID關卡
					switch (stepName) {
						case "submitOrder":if (!_isMyRaidSearching) {_isMyRaidSearching = true;setTimeout(robotMyRaidStart,0)};break;
						case "BattleRescue":
							result = await robotMyRaidBattleRescue();
							await sleep(_rescueInterval - 1000);
							break;
						case "died":break;
						case "onBattleEnd":break;
						case "onQuestResult":if (!_isMyRaidSearching) {_isMyRaidSearching = true;setTimeout(robotMyRaidStart,0)};break;
						case "onQuestResultTimeout":if (!_isMyRaidSearching) {_isMyRaidSearching = true;setTimeout(robotMyRaidStart,0)};break;
					}
					break;
				case "union"://煉獄戰,拂曉戰自動爬層
					switch (stepName) {
						case "submitOrder":if (!_isUnionSearching) {_isUnionSearching = true;setTimeout(robotUnionStart,0)};break;
						case "BattleRescue":break;
						case "died":if (!_isUnionSearching) {_isUnionSearching = true;setTimeout(robotUnionTrigger,0)};break;
						case "onBattleEnd":if (!_isUnionSearching) {_isUnionSearching = true;setTimeout(robotUnionTrigger,0)};break;
						case "onQuestResult":if (!_isUnionSearching) {_isUnionSearching = true;setTimeout(robotUnionTrigger,0)};break;
						case "onQuestResultTimeout":if (!_isUnionSearching) {_isUnionSearching = true;setTimeout(robotUnionTrigger,0)};break;
					}
					break;
				case "raidEvent"://自動開啟自己的活動RAID關卡
					switch (stepName) {
						case "submitOrder":if (!_isRaidEventSearching) {_isRaidEventSearching = true;setTimeout(robotRaidEventStart,0)};break;
						case "BattleRescue":break;
						case "died":break;
						case "onBattleEnd":break;
						case "onQuestResult":if (!_isRaidEventSearching) {_isRaidEventSearching = true;setTimeout(robotRaidEventTrigger,0)};break;
						case "onQuestResultTimeout":if (!_isRaidEventSearching) {_isRaidEventSearching = true;setTimeout(robotRaidEventTrigger,0)};break;
					}
					break;
				case "eidolonOrb"://自動開啟指定的幻獸幣關卡
					switch (stepName) {
						case "submitOrder":if (!_isEidolonOrbSearching) {_isEidolonOrbSearching = true;setTimeout(robotEidolonOrbStart,0)};break;
						case "BattleRescue":break;
						case "died":break;
						case "onBattleEnd":break;
						case "onQuestResult":if (!_isEidolonOrbSearching) {_isEidolonOrbSearching = true;setTimeout(robotEidolonOrbTrigger,0)};break;
						case "onQuestResultTimeout":if (!_isEidolonOrbSearching) {_isEidolonOrbSearching = true;setTimeout(robotEidolonOrbTrigger,0)};break;
					}
					break;
				case "epic"://自動開啟史詩關卡
					switch (stepName) {
						case "submitOrder":if (!_isEpicSearching) {_isEpicSearching = true;setTimeout(robotEpicStart,0)};break;
						case "BattleRescue":break;
						case "died":break;
						case "onBattleEnd":break;
						case "onQuestResult":if (!_isEpicSearching) {_isEpicSearching = true;setTimeout(robotEpicTrigger,0)};break;
						case "onQuestResultTimeout":if (!_isEpicSearching) {_isEpicSearching = true;setTimeout(robotEpicTrigger,0)};break;
					}
					break;
				case "freeMan"://在幻獸幣關卡,公開RAID關卡,活動RAID關卡,救援碼中,自由切換
					switch (stepName) {
						case "submitOrder":if (!_isFreeManSearching) {_isFreeManSearching = true;setTimeout(robotFreeManStart,0)};break;
						case "BattleRescue":break;
						case "died":if (!_isFreeManSearching) {_isFreeManSearching = true;setTimeout(robotFreeManTrigger,0)};break;
						case "onBattleEnd":break;
						case "onQuestResult":if (!_isFreeManSearching) {_isFreeManSearching = true;setTimeout(robotFreeManTrigger,0)};break;
						case "onQuestResultTimeout":if (!_isFreeManSearching) {_isFreeManSearching = true;setTimeout(robotFreeManTrigger,0)};break;
					}
					break;
			}
		} catch (error) {
			debugLog("botRun: " + error);
			result = false;
		}
		return result;
	}
	/**
	 * @description 幻獸點關卡,主線64-2
	 */
	async function robotEidolonOrbStart() {
		try {
			_isEidolonOrbSearching = true;
			if (_currentSceneName === "battle") return;//戰鬥中不作用
			//結算畫面時先跳至主頁,避免與結算觸發的程序衝突
			if (_currentSceneName === "q_result") {
				const router = kh.createInstance("router");
				if (router) router.navigate("mypage/my_001");
			}
			robotEidolonOrbTrigger();
		} catch (error) {
			debugLog("robotEidolonOrbStart: " + error);
		} finally {
			_isEidolonOrbSearching = false;
		}
	}
	/**
	 * @description 幻獸點關卡,主線64-2
	 * @returns {boolean} 放行程式繼續執行回傳true,否則回傳false
	 */
	async function robotEidolonOrbTrigger() {
		try {
			_isEidolonOrbSearching = true;
			await runMainQuest642();//主線關卡
		} catch (error) {
			debugLog("robotSummonPointStart: " + error);
		} finally {
			_isEidolonOrbSearching = false;
		}
		return true;
	}
	/**
	 * @description raid event關卡
	 */
	async function robotRaidEventStart() {
		try {
			_isRaidEventSearching = true;
			const raidEventType = "raid_event";
			if (_raidEventID === 0) {
				//取得活動ID
				const eventRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_banners/event_on_period`},"unblock");
				const currentEvent = eventRes.body.data.find((e) => raidEventType === e.event_type);
				if (!currentEvent) {
					debugLog("no event id.");
					return;
				}
				_raidEventID = currentEvent.event_id;
				debugLog("event id: " + _raidEventID);
				//檢查關卡,應對只保留故事的事件
				const questRes = await _httpClient.get({
					url: `${kh.env.urlRoot}/a_quests`,
					json: { type: "event","event_id": _raidEventID}
				},"unblock");
				const expertQuest = questRes.body.data.find((q) => q.difficulty === "expert");
				if (!expertQuest) {
					debugLog("no quest Id.");
					return;
				}
			}
			await robotRaidEventTrigger();
		} catch (error) {
			debugLog("robotRaidEventStart: " + error);
		} finally {
			_isRaidEventSearching = false;
		}
	}
	/**
	 * @description raid event關卡
	 * @returns {boolean} 放行程式繼續執行回傳true,否則回傳false
	 */
	async function robotRaidEventTrigger() {
		try {
			_isRaidEventSearching = true;
			const raidEventType = "event_raid";
			//取得活動道具數量
			const questRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_quests`,
				json: { type: "event","event_id": _raidEventID}
			},"unblock");
			if (!questRes) {debugLog("no respone.");return true;}
			if (!questRes.body) {debugLog("no respone.");return true;}
			if (!questRes.body.data) {debugLog("no respone.");return true;}
			const questWithItems = questRes.body.data.find(q => q.required_item && q.required_item.length > 0);
			const itemNum = questWithItems ? questWithItems.required_item[0].possession_amount : 0;
			let targetQuestId = null;
			//道具多就刷ragnarok,否則刷expert
			if (itemNum > 100) {
				const ragnarokQuest = questRes.body.data.find((q) => q.difficulty === "ragnarok");
				if (ragnarokQuest) targetQuestId = ragnarokQuest.quest_id;
			} else {
				const expertQuest = questRes.body.data.find((q) => q.difficulty === "expert");
				if (expertQuest) targetQuestId = expertQuest.quest_id;
			}
			if (!targetQuestId) {debugLog("no quest Id.");return true;}
			//取得關卡之前的資訊
			const questPrevInfo = await getQuestPrevious(targetQuestId,raidEventType);
			const prevPartyId = questPrevInfo.prevPartyId;
			const prevSummonElement = questPrevInfo.prevSummonElement;
			//取得支援幻獸
			const supportSummonId = await getSupportSummonId(prevSummonElement);
			//產生入場資訊
			const currentQuest = {
				url: `${kh.env.urlRoot}/a_quests/${targetQuestId}/start`,
				json: {
					type: raidEventType,
					a_party_id: prevPartyId,
					support_a_summon_id: supportSummonId,
					support_summon_tab_element_type: prevSummonElement,
				}
			}
			//進入關卡
			if (await launchRaidBattle(currentQuest)) {
				//return false;
			} else {
				debugLog("launch fail,give up");
			}
			return false;
		} catch (error) {
			debugLog("robotRaidEventTrigger: " + error);
		} finally {
			_isRaidEventSearching = false;
		}
		return true;
	}
	/**
	 * @description Raid或是64-2幻獸點關卡
	 */
	async function robotFreeManStart() {
		try {
			_isFreeManSearching = true;
			//戰鬥中不作用
			if (_currentSceneName === "battle") {return;}
			//結算畫面時先跳至主頁,避免與結算觸發的程序衝突
			if (_currentSceneName === "q_result") {
				const router = kh.createInstance("router");
				if (router) router.navigate("mypage/my_001");
			}
			if (_raidEventID === 0) {
				//取得活動ID
				const eventRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_banners/event_on_period`},"unblock");
				const currentEvent = eventRes.body.data.find((e) => "raid_event" === e.event_type);
				if (currentEvent) {
					_raidEventID = currentEvent.event_id;
					debugLog("event id: " + _raidEventID);
					//檢查關卡,應對只保留故事的事件
					const questRes = await _httpClient.get({
						url: `${kh.env.urlRoot}/a_quests`,
						json: { type: "event","event_id": _raidEventID}
					},"unblock");
					const expertQuest = questRes.body.data.find((q) => q.difficulty === "expert");
					if (!expertQuest) {
						debugLog("no quest Id.");
						_raidEventID = 0;
					}
				}
			}
			await robotFreeManTrigger();
		} catch (error) {
			debugLog("robotFreeManStart: " + error);
		} finally {
			_isFreeManSearching = false;
		}
	}
	/**
	 * @description 測試多種任務轉換,Raid或是64-2幻獸點關卡
	 * @returns {boolean} 放行程式繼續執行回傳true,否則回傳false
	 */
	async function robotFreeManTrigger() {
		try {
			_isFreeManSearching = true;

			await settleUnverifiedBattles();
			const currentHour = new Date().getHours();//在19:00~23:59
			if (currentHour >= 19 && currentHour <= 23) {
				const rescueId = await fetchStringFromFirebase();
				if (rescueId) {
					const pureRescueId = rescueId.slice(0,9);
					if (await joinRescueRaid(pureRescueId)) {
						await sleep(1000);
						return false;
					}
				}
			}
			//快速救援會被當外掛檢舉,勿用
			//await speedRescueRaid();
			//共用 ROBOT PUBLIC 的關卡勾選與公開 Raid 篩選
			if (await joinPublicRaids(false,"freeMan")) return false;
			if (_autonomousRobot !== "freeMan") return false;
			if (_raidEventID === 0) {
				await runMainQuest642();//主線關卡
			} else {
				//50% 打raid event,50% 打主線關卡
				if (Math.random() < 0.5) {
					await runRaidEvent();//raid event
				} else {
					await runMainQuest642();//主線關卡
				}
			}
		} catch (error) {
			debugLog("robotFreeManTrigger: " + error);
		} finally {
			_isFreeManSearching = false;
		}
		return true;
	}
	/**
	 * @description 每日要執行的動作集合
	 */
	async function robotDailyStart() {
		try {
			_isDailySearching = true;
			//結算畫面時先跳至主頁,避免與結算觸發的程序衝突
			if (_currentSceneName === "q_result") {
				const router = kh.createInstance("router");
				if (router) router.navigate("mypage/my_001");
			}
			//每日免費水晶
			const coinShopRes = await _httpClient.get({url: `${kh.env.urlRoot}/shop/1`},"unblock");
				if (coinShopRes?.body?.catalogs) {
				const freeJewelsProduct = coinShopRes.body.catalogs
					.flatMap(catalog => catalog.products)
					.find(product => product.product_id === 11018);
				if (freeJewelsProduct && Number(freeJewelsProduct.stock_info.amount) > 0) {
					await _httpClient.post({
						url: `${kh.env.urlRoot}/shop`,
						json: {product_id: freeJewelsProduct.product_id,amount: Number(freeJewelsProduct.stock_info.amount)}
					},"unblock");
					debugLog(`Exchange successful for product ID: ${freeJewelsProduct.product_id}`);
				} else {
					debugLog(`No free jewels`);
				}
			}
			await executeFreeGacha();//每日免費10連
			//await executeLuckGacha();//每日試運3連
			await refreshDailyQuests();//檢查戰鬥任務
			//開始執行任務
			debugLog("mission count: " + _dailyQuests.length);
			while (_dailyQuests.length > 0) {
				//取出一個戰鬥任務
				const currentQuest = _dailyQuests.shift();
				//取得支援幻獸
				const supportSummonId = await getSupportSummonId(currentQuest.json.support_summon_tab_element_type);
				if (!supportSummonId) {
					debugLog("no summon,give up");
					_dailyQuests = [];
					return true;//放棄任務
				}
				currentQuest.json.support_a_summon_id = supportSummonId;
				if (await launchRaidBattle(currentQuest)) {
					debugLog("mission start");
				} else {
					debugLog("launch fail,give up");
				}
				break;
			}
			if (_dailyQuests.length === 0) {
				debugLog("the daily robot is asleep");
				sendRobotStrike();
			}
		} catch (error) {
			debugLog("robotDailyStart: " + error);
		} finally {
			_isDailySearching = false;
		}
		return true;
	}
	/**
	 * @description 每日要執行的戰鬥任務,取出一個並執行
	 */
	async function robotDailyQuestResult() {
		try {
			_isDailySearching = true;
			if (_dailyQuests.length === 0) await refreshDailyQuests();
			while (_dailyQuests.length > 0) {
				debugLog("mission count: " + _dailyQuests.length);
				//取出一個戰鬥任務
				const currentQuest = _dailyQuests.shift();
				//取得支援幻獸
				const supportSummonId = await getSupportSummonId(currentQuest.json.support_summon_tab_element_type);
				if (!supportSummonId) {
					debugLog("no summon,give up");
					continue;//放棄任務
				}
				//開啟關卡
				currentQuest.json.support_a_summon_id = supportSummonId;
				if (await launchRaidBattle(currentQuest)) {
					//return false;
				} else {
					debugLog("launch fail,give up");
				}
				return false;
			}
			await claimMissionRewards();//領取任務獎勵
			await collectAllPresents();//領取禮物箱
			debugLog("the daily robot is asleep");
			sendRobotStrike();
			return true;
		} catch (error) {
			debugLog("robotDailyQuestResult: " + error);
			return true;
		}finally {
			_isDailySearching = false;
		}
	}
	/**
	 * @description 檢查並建立每日/每週/RAID任務佇列
	 */
	async function refreshDailyQuests() {
		_dailyQuests.length = 0;//清空目前的任務佇列
		const missionApi = kh.createInstance("apiAMissions");
		let elementQuestCount = 0;
		let materialQuestCount = 0;
		let accessoryQuestCount = 0;
		//重新檢查任務,可能需要補充 AP/BP
		await refillApBpIfNeeded();
		//檢查每日任務
		const dailyRes = await missionApi.getDaily();
		const dailyMissions = dailyRes?.body?.missions || [];
		for (const item of dailyMissions) {
			if (item.clear) continue;
			switch (item.mission_id) {
				case 462:
					debugLog("add the element mission.");
					elementQuestCount += (item.max_progress - item.now_progress);
					break;
				case 469:
					debugLog("add the material mission.");
					materialQuestCount += (item.max_progress - item.now_progress);
					break;
				case 464:
					debugLog("add the accessory mission.");
					accessoryQuestCount += (item.max_progress - item.now_progress);
					break;
			}
		}
		//檢查每周任務
		const weeklyRes = await missionApi.getWeekly();
		const weeklyMissions = weeklyRes?.body?.missions || [];
		for (const item of weeklyMissions) {
			if (item.clear) continue;
			switch (item.mission_id) {
				case 482:
					elementQuestCount += 9;
					break;
				case 488:
					materialQuestCount += 12;
					break;
			}
		}
		//加入屬性任務
		if (elementQuestCount > 0) {
			const elementPrevInfo = await getQuestPrevious(_dailyElementQuestId,"daily");
			for (let i = 0; i < elementQuestCount; i++) {
				_dailyQuests.push({
					url: `${kh.env.urlRoot}/a_quests/${_dailyElementQuestId}/start`,
					json: {
						type: "daily",
						a_party_id: elementPrevInfo.prevPartyId,
						support_a_summon_id: 0,
						support_summon_tab_element_type: elementPrevInfo.prevSummonElement,
						episode_num: 1
					}
				});
			}
		}
		//加入素材任務
		if (materialQuestCount > 0) {
			const materialPrevInfo = await getQuestPrevious(_dailyMaterialQuestId,"daily");
			for (let i = 0; i < materialQuestCount; i++) {
				_dailyQuests.push({
					url: `${kh.env.urlRoot}/a_quests/${_dailyMaterialQuestId}/start`,
					json: {
						type: "daily",
						a_party_id: materialPrevInfo.prevPartyId,
						support_a_summon_id: 0,
						support_summon_tab_element_type: materialPrevInfo.prevSummonElement,
						episode_num: 1
					}
				});
			}
		}
		//加入飾品任務
		if (accessoryQuestCount > 0) {
			//建立這批任務時固定關卡,確保查詢的隊伍與實際進場關卡一致
			const accessoryQuestId = _dailyAccessoryQuestId;
			const accessoryPrevInfo = await getQuestPrevious(accessoryQuestId,"accessory");
			for (let i = 0; i < accessoryQuestCount; i++) {
				_dailyQuests.push({
					url: `${kh.env.urlRoot}/a_quests/${accessoryQuestId}/start`,
					json: {
						type: "accessory",
						a_party_id: accessoryPrevInfo.prevPartyId,
						support_a_summon_id: 0,
						support_summon_tab_element_type: accessoryPrevInfo.prevSummonElement,
						episode_num: 1
					}
				});
			}
		}
		//加入RAID關卡
		const raidRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_quests`,json: {type: "raid"}},"unblock");
		const questLists = raidRes?.body?.raid_quest_lists;
		if (questLists) {
			const questList = [];
			const skipQuestIds = new Set();
			for (const key in questLists) {
				const group = questLists[key];
				if (!group || !Array.isArray(group.data)) continue;
				for (const item of group.data) {
					if (skipQuestIds.has(item.quest_id)) continue;
					const enemyLevel = item.raid_info?.enemy_level;
					if (!enemyLevel || enemyLevel <= 0) continue;
					if (enemyLevel >= _dailyQuestLevelMax) continue;
					if (item.is_new) continue;
					const challengeCount = item.limit_info?.remaining_challenge_count;
					if (!challengeCount || challengeCount < 1) continue;
					//批次戰鬥的應對
					if (item.is_group_defeat && Array.isArray(item.group_defeat_quest_ids)) {
						item.group_defeat_quest_ids.forEach(id => skipQuestIds.add(id));
					}
					const { prevPartyId,prevSummonElement } = await getQuestPrevious(item.quest_id,"raid");
					for (let i = 0; i < challengeCount; i++) {
						questList.push({
							quest_id: item.quest_id,
							a_quest_id: item.a_quest_id,
							enemy_name: item.raid_info?.enemy_name,
							enemy_level: enemyLevel,
							previous_party_id: prevPartyId,
							previous_summon_element: prevSummonElement
						});
					}
				}
			}
			//按敵人等級由低至高安排每日關卡
			questList.sort((a,b) => a.enemy_level - b.enemy_level);
			for (const quest of questList) {
				_dailyQuests.push({
					url: `${kh.env.urlRoot}/a_quests/${quest.quest_id}/start`,
					json: {
						type: "raid",
						a_party_id: quest.previous_party_id,
						support_a_summon_id: 0,
						support_summon_tab_element_type: quest.previous_summon_element
					}
				});
			}
		}
		//加入兵仗泰坦關卡
		const titanRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_quests`,json: {type: "titan_hunt"}},"unblock");
		const titanData = titanRes?.body?.solo_quest_lists?.data || [];
		for (const item of titanData) {
			if (!item.is_opened) continue;
			if (item.is_new) continue;//未挑戰過不理會
			//剩餘挑戰次數
			const remainingCount = item?.limit_info?.remaining_challenge_count || 0;
			if (remainingCount <= 0) continue;
			//計算入場道具的最大挑戰次數
			let maxPlayableByItems = remainingCount;
			if (Array.isArray(item.required_item)) {
				for (const req of item.required_item) {
					if (req.amount > 0) {
					const possession = req.possession_amount || 0;
					const affordableCount = Math.floor(possession / req.amount);
					maxPlayableByItems = Math.min(maxPlayableByItems,affordableCount);
					}
				}
			}
			if (maxPlayableByItems > 0) {
				const { prevPartyId,prevSummonElement } = await getQuestPrevious(item.quest_id,"solo");
				for (let i = 0; i < maxPlayableByItems; i++) {
					_dailyQuests.push({
						url: `${kh.env.urlRoot}/a_quests/${item.quest_id}/start`,
						json: {
							type: "solo",
							a_party_id: prevPartyId,
							support_a_summon_id: 0,
							support_summon_tab_element_type: prevSummonElement
						}
					});
				}
			}
		}
		//加入兵仗武器關卡,每打完一次會重骰屬性,所以只加1次
		const weaponRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_weapon_break_quest`},"unblock");
		const weaponRemains = weaponRes?.body?.trial_count?.remains || 0;
		if (weaponRemains > 0) {
			const targetDifficulty = "hard";//選擇難度: "normal","hard"
			const WEAPON_TYPES = ["sword","special_sword","spear","ax","staff","hammer","gun","bow","magic_item"];
			const randomIndex = Math.floor(Math.random() * WEAPON_TYPES.length);
			const targetWeaponType = WEAPON_TYPES[randomIndex];//隨機選擇武器關卡
			const difficultyGroup = weaponRes.body[targetDifficulty];
			if (!difficultyGroup) {debugLog(`unknown difficulty. skipping.`);return;}
			let selectedQuest = null;//目標關卡
			for (const key in difficultyGroup) {
				if (difficultyGroup[key].weapon_type === targetWeaponType) {
					selectedQuest = difficultyGroup[key];
					break;
				}
			}
			if (!selectedQuest) {debugLog(`no quest found. skipping.`);return;}
			//取得所有屬性隊應的隊伍
			const partyData = await buildElementPartyMap();
			const ADVANTAGE_MAP = {0: 1,1: 3,2: 0,3: 2,4: 5,5: 4};
			//查表取得克制屬性與對應隊伍
			const element = selectedQuest?.target_element || 0;
			let targetElement = ADVANTAGE_MAP[element];
			let partyId;
			if (targetElement !== undefined && partyData.map[targetElement] !== undefined) {
				partyId = partyData.map[targetElement];
			} else {
				partyId = partyData.defaultPartyId;
				targetElement = partyData.defaultElement;
			}
			if (!partyId) {debugLog(`no valid party found for element ${element}. skipping.`);return;}
			_dailyQuests.push({
				url: `${kh.env.urlRoot}/a_quests/${selectedQuest.quest_id}/start`,
				json: {
					type: selectedQuest.sub_type,
					a_party_id: partyId,
					support_a_summon_id: 0,
					support_summon_tab_element_type: targetElement
				}
			});
		}
	}
	/**
	 * @description 煉獄蘿蔔,查詢活動資訊後執行戰鬥
	 * @returns {boolean} 放行程式繼續執行回傳true,否則回傳false
	 */
	async function robotUnionStart() {
		try {
			_isUnionSearching = true;
			debugLog("Search union...");
			//查詢活動ID
			const bannerRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_banners/event_on_period`},"unblock");
			const unionEventType = "union_raid_event";
			//const unionEventType = "union_raid_event_notice";
			const currentEvent = bannerRes.body.data.find((e) => unionEventType === e.event_type);
			if (!currentEvent) {
				debugLog("no event id.");
				return true;
			}
			_unionEventId = currentEvent.event_id;
			debugLog("union:" + _unionEventId);
			//查詢活動關卡資訊
			const battleRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_battles`,json: {kind: "event",event_id: _unionEventId}},"unblock");
			//排除is_joined產生新陣列,並進行排序
			const battlesData = battleRes?.body?.data || [];
			const availableBattles = battlesData
				.filter(/*保留尚未加入的公會戰場次*/ battle => battle.is_joined === false)
				.map(/*整理啟動公會戰所需的場次欄位並分配隨機權重*/ battle => {
					return {
						a_battle_id: battle.a_battle_id,
						quest_id: battle.quest_id,
						a_quest_id: battle.a_quest_id,
						quest_type: battle.quest_type,
						participants: battle.participants,
						enemy_level: battle.enemy_level,
						is_own_raid: battle.is_own_raid,
						random_weight: Math.random()
					};
				})
				.sort(/*掃蕩模式依敵人等級排序,其他模式優先選參戰人數較少的場次*/ (a,b) => {
					if (_janitorMode) {
						return a.enemy_level - b.enemy_level;//比較敵人等級,等級低的排前面
					} else {
						//人少排前面,同人用隨機
						if (a.participants === b.participants) {
							return a.random_weight - b.random_weight;
						} else {
							return a.participants - b.participants;
						}
					}
				});
			//數量為0退出
			if (availableBattles.length === 0) {
				debugLog("no battle");
				return true;
			}
			//取出第一個
			const targetBattle = availableBattles[0];
			//使用現在的隊伍
			const apiAParties = kh.createInstance("apiAParties");
			const PartyResponse = await apiAParties.getList();
			const partyIds = PartyResponse.body.a_party_ids.slice(0,84);
			for (const id of partyIds) {
				if (typeof id !== 'number') continue;
				const deckData = await apiAParties.getSelectionDeck(id);
				const deck = deckData.body.deck;
				if (deck.selected) {
					_unionPartyID = deck.a_party_id;
					_unionElement = deck.element_type;
					break;
				}
			}
			debugLog("party: " + _unionPartyID);
			debugLog("element: " + _unionElement);
			//取得支援幻獸
			const supportSummonId = await getSupportSummonId(_unionElement);
			if (!supportSummonId) {
				debugLog("no summon,give up");
				return true;//放棄任務
			}

			await refillApBpIfNeeded();//BP確認
			await settleUnverifiedBattles();//已完成關卡處裡
			_unionBattleId = targetBattle.a_battle_id;
			_unionLevel = targetBattle.enemy_level;
			//發送關卡請求
			const apiABattles = kh.createInstance("apiABattles");
			const joinResponse = await apiABattles.joinBattle(
				targetBattle.a_battle_id,
				supportSummonId,
				_unionPartyID,
				targetBattle.quest_type,
				_unionElement);
			const cannotProgressInfo = joinResponse?.body?.cannot_progress_info;
			if (cannotProgressInfo) {
				await showBattleFail(cannotProgressInfo);
				return true;
			}
			//進入戰鬥畫面
			const router = kh.createInstance("router");
			await navigateAndWaitForBattle(router,{
				quest_type: targetBattle.quest_type,
				a_battle_id: targetBattle.a_battle_id,
				a_player_id: _playerId,
				a_quest_id: targetBattle.quest_id,
				is_own_raid: targetBattle.is_own_raid
			});
			return false;
		} catch (error) {
			debugLog("botUnion: " + error);
		} finally {
			_isUnionSearching = false;
		}
		return true;
	}
	/**
	 * @description 煉獄蘿蔔,選擇關卡後執行戰鬥
	 * @returns {boolean} 放行程式繼續執行回傳true,否則回傳false
	 */
	async function robotUnionTrigger() {
		try {
			_isUnionSearching = true;
			debugLog("Search union...");
			await refillApBpIfNeeded();//BP確認
			await settleUnverifiedBattles();//已完成關卡處裡
			//查詢活動關卡資訊
			const battleRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_battles`,json: {kind: "event",event_id: _unionEventId}},"unblock");
			//排除is_joined產生新陣列,並進行排序
			const battlesData = battleRes?.body?.data || [];
			const availableBattles = battlesData
				.filter(/*保留後續尚可加入的公會戰場次*/ battle => battle.is_joined === false)
				.map(/*整理後續公會戰的場次欄位並分配隨機權重*/ battle => {
					return {
						a_battle_id: battle.a_battle_id,
						quest_id: battle.quest_id,
						a_quest_id: battle.a_quest_id,
						quest_type: battle.quest_type,
						participants: battle.participants,
						enemy_level: battle.enemy_level,
						is_own_raid: battle.is_own_raid,
						random_weight: Math.random()
					};
				})
				.sort(/*按掃蕩設定決定優先比較等級或人數,同人數時依隨機權重排序*/ (a,b) => {
					if (_janitorMode) {
						return a.enemy_level - b.enemy_level;//比較敵人等級,等級低的排前面
					} else {
						//人少排前面,同人數用隨機
						if (a.participants === b.participants) {
							return a.random_weight - b.random_weight;
						} else {
							return a.participants - b.participants;
						}
					}
				});
			//數量為0退出,然後取出第一個
			if (availableBattles.length === 0) {
				debugLog("no battle");
				setTimeout(robotUnionTrigger,500);//等待一下再重新執行
				return true;
			}
			const targetBattle = availableBattles[0];
			//取得支援幻獸
			const supportSummonId = await getSupportSummonId(_unionElement);
			if (!supportSummonId) {
				debugLog("no summon,give up");
				return true;//放棄任務
			}
			_unionBattleId = targetBattle.a_battle_id;
			_unionLevel = targetBattle.enemy_level;
			//發送關卡請求
			const apiABattles = kh.createInstance("apiABattles");
			const joinResponse = await apiABattles.joinBattle(
				targetBattle.a_battle_id,
				supportSummonId,
				_unionPartyID,
				targetBattle.quest_type,
				_unionElement);
			const cannotProgressInfo = joinResponse?.body?.cannot_progress_info;
			if (cannotProgressInfo) {
				await showBattleFail(cannotProgressInfo);
				setTimeout(robotUnionTrigger,500);//等待一下再重新執行
				return true;
			}
			//進入戰鬥畫面
			const router = kh.createInstance("router");
			await navigateAndWaitForBattle(router,{
				quest_type: targetBattle.quest_type,
				a_battle_id: targetBattle.a_battle_id,
				a_player_id: _playerId,
				a_quest_id: targetBattle.quest_id,
				is_own_raid: targetBattle.is_own_raid
			});
			return false;
		} catch (error) {
			debugLog("robotUnionTrigger: " + error);
		} finally {
			_isUnionSearching = false;
		}
		return true;
	}
	/**
	 * @description 清掃史詩關卡的蘿蔔
	 * @returns {boolean} 放行程式繼續執行回傳true,否則回傳false
	 */
	async function robotEpicStart() {
		try {
			_isEpicSearching = true;
			//結算畫面時先跳至主頁,避免與結算觸發的程序衝突
			if (_currentSceneName === "q_result") {
				const router = kh.createInstance("router");
				if (router) router.navigate("mypage/my_001");
			}
			_epicQuests.length = 0;//清空目前的任務佇列
			_currentEpicIndex = -1;
			await unlockAllEpicQuests();//解鎖所有史詩關卡
			//查詢用戶的史詩關卡狀態
			const epicRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_epic_subject`},"unblock");
			const epicData = epicRes?.body;
			if (!epicData) {debugLog("epic subject payload is missing. skipping");return true;}
			//取得所有屬性隊應的隊伍
			const partyData = await buildElementPartyMap();
			const ADVANTAGE_MAP = {0: 1,1: 3,2: 0,3: 2,4: 5,5: 4};
			//計算關卡數量
			let totalUnlockedQuests = 0;
			for (const quests of Object.values(epicData)) {
				totalUnlockedQuests += quests.filter(/*挑出用於統計已解鎖數量的史詩關卡*/ quest => quest.is_unlocked === true).length;
			}
			let currentProgress = 0;
			//開始查詢
			for (const [elementStr,quests] of Object.entries(epicData)) {
				const unlockedQuests = quests.filter(/*保留後續可進行的已解鎖史詩關卡*/ quest => quest.is_unlocked === true);
				//查表取得克制屬性與對應隊伍
				const element = parseInt(elementStr,10);
				let targetElement = ADVANTAGE_MAP[element];
				let partyId;
				if (targetElement !== undefined && partyData.map[targetElement] !== undefined) {
					partyId = partyData.map[targetElement];
				} else {
					partyId = partyData.defaultPartyId;
					targetElement = partyData.defaultElement;
				}
				if (!partyId) {debugLog(`No valid party found for element ${elementStr}. Skipping.`);continue;}

				for (const quest of unlockedQuests) {
					currentProgress++;
					const detailRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_epic_subject/${quest.epic_id}`},"unblock");
					const detail = detailRes?.body;
					if (!detail) {sendRobotStrike();return false;}
					const eventName = detail.event_name;
					await sleep(100);
					if (_autonomousRobot !== "epic") {debugLog("stop robot epic");return false;}
					//收集商店還有目標物品沒換的關卡
					let unfinished = false;
					const shopItems = [];
					const shopRes = await _httpClient.get({url:`${kh.env.urlRoot}/shop/${detail.shop_id}`},"unblock");
					const catalogs = shopRes?.body?.catalogs;
					if (!catalogs) {sendRobotStrike();return false;}
					debugLog(`progress: ${currentProgress} / ${totalUnlockedQuests},${eventName}`);
					for (const catalog of catalogs) {
						if (!catalog.products) continue;
						for (const product of catalog.products) {
							const itemId = product.game_item?.item_id;
							const stockAmount = product.stock_info?.amount || 0;
							if (_epicTargetItemIds.includes(itemId)) {
								shopItems.push({name: product.name,productId: product.product_id,amount: stockAmount});
								//debugLog(`${eventName} -> ${product.name} (ID: ${product.product_id}): ${stockAmount} in stock.`);
								if (stockAmount > 0) unfinished = true;
							}
						}
					}
					if (unfinished) {//加入執行列表
						_epicQuests.push({
							eventName: detail.event_name,//史詩事件名稱
							eventId: detail.event_id,//史詩事件識別碼
							epicId: quest.epic_id,//史詩關卡識別碼
							shop: detail.shop_id,//關卡專屬商店
							questId: -1,//貨幣獲取關卡的識別碼
							elementType: element,//關卡敵人屬性
							targetElement: targetElement,//直接寫入已查好的克制屬性
							partyId: partyId,//直接寫入已查好的隊伍ID
							isCleared: false,//關卡開啟檢查
							currencyData: [],//貨幣資訊
							shopData: shopItems//目標商品資訊
						});
					}
				}
				await sleep(500);
				if (_autonomousRobot !== "epic") {debugLog("stop robot epic");return false;}
			}
			//開始清掃史詩關卡
			if (_epicQuests.length === 0) {
				debugLog("Epic bot queue is empty. Going idle");
				sendRobotStrike();
			} else {
				setTimeout(robotEpicTrigger,50);
			}
			return false;
		} catch (error) {
			debugLog("robotEpicStart: " + error);
			return true;
		} finally {
			_isEpicSearching = false;
		}
	}
	/**
	 * @description 史詩蘿蔔,查詢關卡後執行
	 * @returns {boolean} 放行程式繼續執行回傳true,否則回傳false
	 */
	async function robotEpicTrigger() {
		try {
			_isEpicSearching = true;
			//先開啟全關卡
			let isChecked = false;
			for (const epic of _epicQuests) {
				if (epic.isCleared) continue;
				isChecked = true;
				let state = await clearEpicQuest(epic);
				while (state === 1) {
					if (_autonomousRobot !== "epic") return true;//蘿蔔檢查
					state = await clearEpicQuest(epic);
				}
				switch (state) {
				case 0://無未完成的關卡
					epic.isCleared = true;
					break;
				case 2://進入戰鬥關卡
					return false;
				default://未知錯誤
					sendRobotStrike();
					return false;
				}
			}
			if (isChecked) debugLog("all epic quests have been cleared");
			//更新貨幣量
			const shouldContinue = await processEpicCurrencyAndShop();
			if (!shouldContinue) return false;

			if (_currentEpicIndex < 0) {
				//所有關卡完成
				debugLog("currency farming complete for all epics. going idle.");
				sendRobotStrike();
				return true;
			}

			const currentEpic = _epicQuests[_currentEpicIndex];
			//檢查貨幣關卡的識別碼
			if (currentEpic.questId < 0) {
				const questRes = await _httpClient.get({url:`${kh.env.urlRoot}/a_quests`,json:{"type":"epic","event_id":currentEpic.eventId}},"unblock");
				const quests = questRes?.body?.data;
				if (!quests || !Array.isArray(quests)) {
					debugLog("failed to fetch quest details for battle. aborting");
					sendRobotStrike();
					return true;
				}
				const battleQuest = quests.find(/*找出史詩系列內的戰鬥關卡*/ q => q.type === "epic_battle");
				if (battleQuest) {
					currentEpic.questId = battleQuest.quest_id;
				}

				if (currentEpic.questId < 0) {
					debugLog("no valid battle quest found. aborting.");
					sendRobotStrike();
					return true;
				}
			}
			//挑戰關卡累積貨幣數量
			await handleEpicBattle(currentEpic.questId,currentEpic.targetElement,currentEpic.partyId);
			return false;
		} catch (error) {
			debugLog("robotEpicTrigger: " + error);
			return true;
		} finally {
			_isEpicSearching = false;
		}
	}
	/**
	 * @description 依 MY RAID 的勾選,優先自開仍有挑戰次數的低等級關卡
	 * @returns {boolean} 放行程式繼續執行回傳true,否則回傳false
	 */
	async function robotMyRaidStart() {
		let retrySelection = false;
		try {
			_isMyRaidSearching = true;
			if (_autonomousRobot !== "myRaid") return true;
			if (readMyRaidSelection()?.length === 0) {
				sendRobotStrike();
				return true;
			}
			const quests = await fetchRaidQuests();
			if (_autonomousRobot !== "myRaid") return true;
			//查詢期間若有修改,以最新勾選為準,首次啟動才需要建立預選清單
			const selection = readMyRaidSelection() ?? readMyRaidSelection(buildRaidOptions(quests));
			const selected = new Set(selection?.map(raidElementLevelKey));
			//只自開已勾選、已開放且仍有挑戰次數的關卡
			const questList = quests.filter(quest => quest.canStart && selected.has(raidElementLevelKey(quest)));
			//檢查數量
			if (questList.length === 0) {
				debugLog("my raid robot is asleep");
				sendRobotStrike();
				return true;
			}
			//按敵人等級由低至高排列候選自開 Raid
			questList.sort((a,b) => a.level - b.level);
			debugLog("quest count: " + questList.length);
			//選第一個
			const firstRaid = questList[0];
			const firstKey = raidElementLevelKey(firstRaid);
			//查詢支援幻獸或更換隊伍時可能改選,原關卡被取消時,重新依新清單挑選
			function canStartMyRaid() {
				if (_autonomousRobot !== "myRaid") return false;
				if (readMyRaidSelection()?.some(pair => raidElementLevelKey(pair) === firstKey)) return true;
				retrySelection = true;
				return false;
			}
			//檢查AP
			await refillApBpIfNeeded();
			//取得歷史隊伍與幻獸屬性
			const elementPrevInfo = await getQuestPrevious(firstRaid.id,"raid");
			//取得支援幻獸
			const supportSummonId = await getSupportSummonId(elementPrevInfo.prevSummonElement);
			if (!canStartMyRaid()) return true;
			if (!supportSummonId) return false;
			const currentQuest = {
				url: `${kh.env.urlRoot}/a_quests/${firstRaid.id}/start`,
				json: {
					type: "raid",
					a_party_id: elementPrevInfo.prevPartyId,
					support_a_summon_id: supportSummonId,
					support_summon_tab_element_type: elementPrevInfo.prevSummonElement
				}
			}
			//進入戰鬥
			if (!await launchRaidBattle(currentQuest,canStartMyRaid,firstRaid) && !retrySelection) debugLog("botMyRaid fail");
			return false;
		} catch (error) {
			debugLog("robotMyRaidStart: " + error);
		} finally {
			_isMyRaidSearching = false;
			if (retrySelection && _autonomousRobot === "myRaid") robotRun("submitOrder");
		}
		return true;
	}
	/**
	 * @description 當自發的Raid已取得救援碼,將救援碼傳送至DB
	 * @returns {boolean} 放行程式繼續執行回傳true,否則回傳false
	 */
	async function robotMyRaidBattleRescue() {
		try {
			sendStringToFirebase(_lastRescueId);//傳送DB
		} catch (error) {
			debugLog("robotMyRaidBattleRescue: " + error);
		}
		return true;
	}
	/**
	 * @description 救援碼蘿蔔,從DB取得救援碼,然後執行戰鬥
	 */
	async function robotRescueRaidTimer() {
		try {
			debugLog("wait rescue raid...");
			while (_autonomousRobot === "rescue") {
				const rescueId = await fetchStringFromFirebase();
				if (rescueId) {
					//固定取前面9個字元
					const pureRescueId = rescueId.slice(0,9);
					await refillApBpIfNeeded();
					await settleUnverifiedBattles();
					if (await joinRescueRaid(pureRescueId)) {
						await sleep(1000);
						_robotRescueRaidTimerId = null;
						return;
					}
				}
				await sleep(_rescueInterval);
			}
			if (_autonomousRobot !== "rescue") {debugLog("stop RescueRaid");}
		} catch (error) {
			debugLog("robotRescueRaidTimer: " + error);
		}
		_robotRescueRaidTimerId = null;
	}
	/** @description 讀取即時 Raid 資料,選單顯示所有關卡,自開時才檢查剩餘次數與開放狀態 */
	async function fetchRaidQuests() {
		if (!_httpClient) throw new Error("遊戲連線尚未就緒");
		_raidQuestsPromise ??= (async () => {
			const response = await _httpClient.get({url: `${kh.env.urlRoot}/a_quests`,json: {type: "raid"}},"unblock");
			const questLists = response?.body?.raid_quest_lists;
			if (!questLists) throw new Error("缺少 Raid 關卡清單");

			const quests = [];
			for (const group of Object.values(questLists)) {
				const element = getRaidElement(group?.element_type);
				if (!Number.isInteger(element) || !Array.isArray(group?.data)) continue;
				for (const quest of group.data) {
					const level = Number(quest?.raid_info?.enemy_level);
					//Lv.0 是清單內的非戰鬥條目,不提供勾選
					if (!Number.isSafeInteger(level) || level <= 0) continue;
					//編號供自開關卡及轉換舊版 PUBLIC 勾選使用,開場設定只看屬性與等級
					const id = Number(quest.quest_id);
					const canStart = Number.isSafeInteger(id) && id > 0 && !quest.is_new &&
						quest.is_opened !== false && Number(quest.limit_info?.remaining_challenge_count) > 0;
					quests.push({id,element,level,title: quest.title || "",canStart});
				}
			}
			return quests;
		})().finally(() => { _raidQuestsPromise = null; });
		return _raidQuestsPromise;
	}
	/** @description 共用關卡選項,讀取開場設定時不建立或變更 PUBLIC、MY RAID 的勾選 */
	async function loadRaidCatalog(prefix) {
		const quests = await fetchRaidQuests();
		const catalog = buildRaidOptions(quests);
		if (!catalog) throw new Error("沒有可勾選的 Raid 關卡");
		if (prefix === "myRaid") {
			readMyRaidSelection(catalog);
		} else if (prefix === "publicRaid" && readPublicRaidSelection(quests) === null) {
			const selection = initialRaidSelection(catalog,_publicRaidEnemyLevelMin,_publicRaidEnemyLevelMax);
			gameStorage.setValue("publicRaidElementLevels",selection);
		}
		return catalog;
	}
	/** @description 回覆控制面板的關卡更新請求,查詢失敗時保留前一次的清單 */
	async function refreshRaidCatalog(prefix,requestId) {
		const catalogKey = prefix + "Catalog";
		try {
			const quests = await loadRaidCatalog(prefix);
			gameStorage.setValue(catalogKey,{ requestId,version: RAID_CATALOG_VERSION,quests });
		} catch (error) {
			debugLog(`refreshRaidCatalog(${prefix}): ${error}`);
			const quests = readRaidCatalog(gameStorage.getValue(catalogKey));
			gameStorage.setValue(catalogKey,{ requestId,version: RAID_CATALOG_VERSION,quests,failed: true });
		}
	}
	/** @description 首次搜尋時依舊設定建立勾選,已儲存的空清單表示停用公開 Raid */
	async function getPublicRaidSelection() {
		const selection = readPublicRaidSelection();
		if (selection !== null) return selection;
		await loadRaidCatalog("publicRaid");
		return gameStorage.getValue("publicRaidElementLevels",[]);
	}
	/**
	 * @description 依 ROBOT PUBLIC 已勾選的關卡搜尋公開的 Raid
	 */
	async function robotPublicRaidTimer() {
		try {
			_isPublicRaidSearching = true;
			const selection = await getPublicRaidSelection();
			if (_autonomousRobot !== "public" || !selection.length) return;
			debugLog("search some quest...");
			await refillApBpIfNeeded();
			await settleUnverifiedBattles();
			//必須先脫離戰鬥場景,否則難以偵測已經進場
			if (_currentSceneName === "battle") {
				const router = kh.createInstance("router");
				if (router) {
					router.navigate("mypage/my_001");
					for (let j = 1; j < 100; j++) {
						await sleep(100);
						if (_currentSceneName !== "battle") break;
					}
				}
			}
			while (_autonomousRobot === "public" && gameStorage.getValue("publicRaidElementLevels",[]).length) {
				if (await joinPublicRaids(false,"public")) {
					debugLog("get a quest...");
					break;
				}
				debugLog("no quest...");
				for (let i = 0; i < 3; i++) {
					await sleep(1000);
					if (_autonomousRobot !== "public") break;
				}
			}
			if (_autonomousRobot !== "public") {debugLog("stop robotPublicRaid");}
		} catch (error) {
			debugLog("robotPublicRaidTimer: " + error);
		} finally {
			_isPublicRaidSearching = false;
		}
	}
	/**
	 * @description 沿用上次的編成與支援屬性進入主線第 64 章第 2 節
	 */
	async function runMainQuest642() {
		const questType = "main";
		const mainQuestID = 64;
		const episodeNum = 2;
		//取得關卡之前的資訊
		const main642PrevInfo = await getQuestPrevious(mainQuestID,questType,episodeNum);
		const prevPartyId = main642PrevInfo.prevPartyId;
		const prevSummonElement = main642PrevInfo.prevSummonElement;
		//取得支援幻獸
		const supportSummonId = await getSupportSummonId(prevSummonElement);
		//產生入場資訊
		const currentQuest = {
			url: `${kh.env.urlRoot}/a_quests/${mainQuestID}/start`,
			json: {
				type: questType,
				a_party_id: prevPartyId,
				support_a_summon_id: supportSummonId,
				support_summon_tab_element_type: prevSummonElement,
				episode_num: episodeNum
			}
		}
		//進入幻獸點關卡
		if (await launchRaidBattle(currentQuest)) {
			return true;
		} else {
			debugLog("launch fail,give up");
			return false;
		}
	}
	/**
	 * @description 依活動道具持有量選擇 Raid 活動難度並進場
	 */
	async function runRaidEvent() {
		//取得活動道具數量
		const questRes = await _httpClient.get({
			url: `${kh.env.urlRoot}/a_quests`,
			json: { type: "event","event_id": _raidEventID}
		},"unblock");
		if (!questRes) {debugLog("no respone.");return false;}
		if (!questRes.body) {debugLog("no respone.");return false;}
		if (!questRes.body.data) {debugLog("no respone.");return false;}
		const questWithItems = questRes.body.data.find(/*找出含有入場道具資訊的 Raid 活動關卡*/ q => q.required_item && q.required_item.length > 0);
		const itemNum = questWithItems ? questWithItems.required_item[0].possession_amount : 0;
		let targetQuestId = null;
		//道具多就刷ragnarok,否則刷expert
		if (itemNum > 100) {
			const ragnarokQuest = questRes.body.data.find(/*找出 Ragnarok 難度的 Raid 活動關卡*/ (q) => q.difficulty === "ragnarok");
			if (ragnarokQuest) targetQuestId = ragnarokQuest.quest_id;
		} else {
			const expertQuest = questRes.body.data.find(/*出 Expert 難度的 Raid 活動關卡*/ (q) => q.difficulty === "expert");
			if (expertQuest) targetQuestId = expertQuest.quest_id;
		}
		if (!targetQuestId) {debugLog("no quest Id.");return false;}
		const raidEventType = "event_raid";
		//取得關卡之前的資訊
		const questPrevInfo = await getQuestPrevious(targetQuestId,raidEventType);
		const prevPartyId = questPrevInfo.prevPartyId;
		const prevSummonElement = questPrevInfo.prevSummonElement;
		//取得支援幻獸
		const supportSummonId = await getSupportSummonId(prevSummonElement);
		//產生入場資訊
		const currentQuest = {
			url: `${kh.env.urlRoot}/a_quests/${targetQuestId}/start`,
			json: {
				type: raidEventType,
				a_party_id: prevPartyId,
				support_a_summon_id: supportSummonId,
				support_summon_tab_element_type: prevSummonElement,
			}
		}
		//進入關卡
		if (await launchRaidBattle(currentQuest)) {
			return true;
		} else {
			debugLog("launch fail,give up");
			return false;
		}
	}
	/** @description 以房間的敵方屬性與等級比對勾選,推薦隊伍屬性另有用途 */
	function getBattleRaidKey(raid) {
		const pair = getRaidPair(raid.element_type,raid.enemy_level);
		return pair && raidElementLevelKey(pair);
	}
	/**
	 * @description 加入公開的RAID關卡,沒有選擇隊伍進場過的會發生錯誤
	 * @param {Boolean} isEventRaids - 查找公開的 EVENT RAID關卡
	 * @param {"public"|"freeMan"} robotMode - 發起搜尋的模式,用於取消已切換模式的加入請求
	 */
	async function joinPublicRaids(isEventRaids,robotMode) {
		try {
			if(!_httpClient){debugLog("HTTP connection not initialized");return;}
			if (_autonomousRobot !== robotMode) return false;
			const selection = await getPublicRaidSelection();
			if (_autonomousRobot !== robotMode || !selection.length) return false;
			let battleKind = "raid_request";
			if (isEventRaids) battleKind = "in_session_event";
			const raidRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_battles`,json: {kind: battleKind}},"unblock");
			//房間清單回應後採用最新的勾選,查詢途中清空或換模式就結束搜尋
			const selectedRaids = new Set(gameStorage.getValue("publicRaidElementLevels",[]).map(raidElementLevelKey));
			if (_autonomousRobot !== robotMode || !selectedRaids.size) return false;
			//數量檢查
			const rCount = raidRes?.body?.max_record_count;
			if (!rCount || rCount < 1) return false;
			//存在未結算的戰鬥
			if (raidRes.body.unverified_battle_exist) {
				await settleUnverifiedBattles();
				return false;
			}
			//依條件尋找關卡
			const raids = raidRes.body.data;
			const filteredAndSortedRaids = raids.filter(/*依開房者、參戰紀錄、敵方血量、關卡及參戰人數篩選公開 Raid*/ a => {
				if (a.is_own_raid) return false;
				if (a.is_joined) return false;//排除已進入過的關卡
				if ((a.enemy_hp / a.enemy_max) <= (_publicRaidEnemyHp * 0.01)) return false;//排除血量小於30%
				if (!selectedRaids.has(getBattleRaidKey(a))) return false;
				if (a.participants >= _publicRaidParticipants) return false;//排除人數
				return true;
			}).sort(/*優先排列有公會成員的公開 Raid,再依敵人等級與剩餘血量遞減排列*/ (a,b) => {
				//優先選擇公會
				const unionDiff = (b.has_union_member ? 1 : 0) - (a.has_union_member ? 1 : 0);
				if (unionDiff !== 0) return unionDiff;
				//選擇高難度敵人
				const levelDiff = b.enemy_level - a.enemy_level;
				if (levelDiff !== 0) return levelDiff;
				return b.enemy_hp - a.enemy_hp;
			});
			//數量檢查
			if (filteredAndSortedRaids.length < 1) {return false;}
			//以實際房間的 quest_id 查詢前次隊伍與支援幻獸屬性
			const item = filteredAndSortedRaids[0];
			const elementPrevInfo = await getQuestPrevious(item.quest_id,item.quest_type);
			const previousPartyId = elementPrevInfo.prevPartyId;
			const previousSummonElement = elementPrevInfo.prevSummonElement;
			//取得支援幻獸
			const supportSummonId = await getSupportSummonId(previousSummonElement);
			if (!supportSummonId) {return false;}
			//查詢隊伍與幻獸期間可能取消勾選,送出加入前重新確認
			const raidKey = getBattleRaidKey(item);
			if (_autonomousRobot !== robotMode ||
				!gameStorage.getValue("publicRaidElementLevels",[]).some(pair => raidElementLevelKey(pair) === raidKey)) return false;
			//發送關卡請求
			const apiABattles = kh.createInstance("apiABattles");
			const response = await apiABattles.joinBattle(item.a_battle_id,supportSummonId,previousPartyId,item.quest_type,previousSummonElement);
			const cannotProgressInfo = response?.body?.cannot_progress_info;
			if (cannotProgressInfo) {
				await showBattleFail(cannotProgressInfo);
				return false;
			}			
			//const is_own_raid = response.body.is_own_raid;
			//進入戰鬥畫面
			const router = kh.createInstance("router");
			if (item.quest_type === "raid") rememberRaidPair(item.a_battle_id,item.element_type,item.enemy_level);
			await navigateAndWaitForBattle(router,{
				quest_type: item.quest_type,
				a_battle_id: item.a_battle_id,
				a_player_id: _playerId,
				a_quest_id: item.quest_id,
				is_own_raid: false
			},9_800);
			return true;
		} catch (error) {
			debugLog("joinPublicRaids: " + error);
			debugLog(JSON.stringify(error,null,2));
			return false;
		}
	}
	/**
	 * @description 使用救援碼進入關卡
	 *  @param {String} rescueCode - 救援碼
	 */
	async function joinRescueRaid(rescueCode) {
		try {
			if (!_httpClient) {debugLog("HTTP connection not initialized");return;}
			//const apiABattles = kh.createInstance("apiABattles");
			//const rescueRes = await apiABattles.getTwitterRaidRequestList();
			const rescueRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_battles`,
				json: {kind: "raid_rescue_code",rescue_code: rescueCode}
			},"unblock");
			//數量檢查
			if (rescueRes.body.max_record_count < 1) return false;
			//存在未結算的戰鬥
			if (rescueRes.body.unverified_battle_exist) await settleUnverifiedBattles();
			//關卡資訊
			const item = rescueRes.body.data[0];
			//查詢前次隊伍與支援幻獸屬性
			const elementPrevInfo = await getQuestPrevious(item.quest_id,item.quest_type);
			const previousPartyId = elementPrevInfo.prevPartyId;
			const previousSummonElement = elementPrevInfo.prevSummonElement;
			//取得支援幻獸
			const supportSummonId = await getSupportSummonId(previousSummonElement);
			if (!supportSummonId) return false;
			//發送關卡請求
			const apiABattles = kh.createInstance("apiABattles");
			const response = await apiABattles.joinBattle(item.a_battle_id,supportSummonId,previousPartyId,item.quest_type,previousSummonElement);
			const cannotProgressInfo = response?.body?.cannot_progress_info;
			if (cannotProgressInfo) {
				await showBattleFail(cannotProgressInfo);
				return false;
			}
			//進入戰鬥畫面
			const router = kh.createInstance("router");
			if (item.quest_type === "raid") rememberRaidPair(item.a_battle_id,item.element_type,item.enemy_level);
			await navigateAndWaitForBattle(router,{
				quest_type: item.quest_type,
				a_battle_id: item.a_battle_id,
				a_player_id: _playerId,
				a_quest_id: item.quest_id,
				is_own_raid: false
			});
			return true;
		} catch (error) {
			debugLog("botRescueCode: " + error);
			return false;
		}
	}
	/**
	 * @description 使用快速救援關卡
	 */
	async function speedRescueRaid() {
		try {
			if(!_httpClient){debugLog("HTTP connection not initialized");return;}
			//檢查道具數量
			const srRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_quests/speed_rescue_info`},"unblock");
			const itemCount = srRes?.body?.required_item?.possession_amount || 0;
			if (!itemCount || itemCount < 10) return;
			//檢查關卡
			const raidRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_battles`,json: {kind: "raid_request"}},"unblock");
			const rCount = raidRes?.body?.max_record_count;
			if (!rCount || rCount < 1) return;
			//尋找關卡
			const raids = raidRes.body.data;
			const battleIds = raids
				.filter(/*保留支援快速救援的 Raid*/ item => item.can_speed_rescue === true)
				.map(/*擷取可快速救援的 Raid 戰鬥 ID*/ item => item.a_battle_id);
			if (battleIds.length === 0) return;
			//快速救援
			await _httpClient.post({url: `${kh.env.urlRoot}/a_battles/speed_rescues`,json:{battle_ids:battleIds,quest_type:"raid",item_id:50001}},"unblock");
			debugLog(`speed pescue ok: ${battleIds.length}`);
		} catch (error) {
			debugLog("speedRescueRaid: " + debugLog(JSON.stringify(error,null,2)));
		}
	}
	/**
	 * @description 取得此關卡的前一次的隊伍與幻獸屬性頁
	 * @param {String} questId - 關卡ID
	 * @param {String} questType - 關卡類型
	 * @param {number} questNum - 關卡子章節
	 * @returns {boolean} 回傳此關卡前一次的隊伍號碼與使用的幻獸屬性頁
	 */
	async function getQuestPrevious(questId,questType,questNum = 1) {
		const defaultData = { prevPartyId: 0,prevSummonElement: 0 };
		try {
			if (!_httpClient) { debugLog("HTTP connection not initialized");return defaultData;}
			//發送請求取得該關卡的詳細資料
			const detailRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_quests/${questId}`,
				json: { type: questType,account_id: _playerId }
			},"unblock");
			const questIndex = questNum - 1;
			const firstEpisode = detailRes?.body?.episodes?.[questIndex];
			if (!firstEpisode) return defaultData;
			return {
				prevPartyId: firstEpisode.previous_a_party_id || 0,
				prevSummonElement: firstEpisode.previous_support_summon_element_type || 0
			};
		} catch (error) {
			debugLog("getQuestPrevious: " + error);
			return defaultData;
		}
	}
	const SUPPORT_SUMMON_PRIORITIES = new Map([
		//5012炎貴,5021炎皇,5024朱雀,5028炎天獄,5044炎天寶,5052炎機獸,5056炎騎,5060炎鬼神,5066炎鬼裝,5076炎童話,炎大貴
		[0,[5076,5066,5060,5044,5028,5056,5052,5021,5012]],
		//5014水貴,5020水皇,5022青龍,5029冰天獄,5045水天寶 ,5048水機獸,5054水騎,5061水鬼神,5068水鬼裝,5074水童話,水大貴
		[1,[5074,5068,5061,5045,5029,5054,5048,5020,5014]],
		//5015風貴,5017風皇,5025玄武,5030風天獄,5040風天寶,5051風機獸,5058風騎,5064風鬼神,5069風鬼裝,5077風童話,風大貴
		[2,[5077,5069,5064,5040,5030,5058,5051,5017,5015]],
		//5013雷貴,5019雷皇,5023白虎,5031雷天獄,5041雷天寶,5050雷機獸,5059雷騎,5062雷鬼神,5070雷鬼裝,5072雷童話,5078雷大貴
		[3,[5078,5072,5070,5062,5041,5031,5059,5050,5019,5013]],
		//5011闇貴,5046闇皇,5027北斗,5033闇天獄,5042闇天寶,5049闇機獸,5057闇騎,5063闇鬼神,5067闇鬼裝,5073闇童話,闇大貴
		[4,[5073,5067,5063,5042,5033,5057,5049,5046,5011]],
		//5016光貴,5047光皇,5026南斗,5032光天獄,5043光天寶,5053光機獸,5055光騎,5065光鬼神,5071光鬼裝,5075光童話,5079光大貴
		[5,[5075,5071,5065,5043,5032,5055,5053,5047,5016]],
	]);
	/** @description 依屬性順位找出幻獸的列索引,無順位候選時取第一筆幻獸資料 */
	function getPreferredSupportSummonIndex(summonData,elementType) {
		for (const id of SUPPORT_SUMMON_PRIORITIES.get(elementType) ?? []) {
			const index = summonData.findIndex(supporter => supporter?.summon_info?.summon_id === id);
			if (index !== -1) return index;
		}
		return summonData.findIndex(supporter => supporter?.summon_info);
	}
	/**
	 * @description 取得指定屬性分頁中順位最高的支援幻獸持有 ID
	 * @param {number} elementType - 支援幻獸屬性頁,0:火、1:水、2:風、3:雷、4:闇、5:光、8:幻
	 * @returns {Promise<number|null>} 選到的支援幻獸持有 ID
	 */
	async function getSupportSummonId(elementType) {
		try {
			const apiASummons = kh.createInstance("apiASummons");
			const response = await apiASummons.getSupporters(elementType);
			const summonData = response.body.data;
			if (!summonData || summonData.length === 0) {
				debugLog("未找到任何支援幻獸！");
				return null;
			}
			const index = getPreferredSupportSummonIndex(summonData,elementType);
			return summonData[index]?.summon_info?.a_summon_id ?? null;
		} catch (error) {
			debugLog("getSupportSummonId: " + error);
			return null;
		}
	}
	/**
	 * @description 當發送關卡請求回傳錯誤時,顯示其原因
	 * @param {object} cannotProgressInfo - 回傳錯誤時的內容
	 */
	async function showBattleFail(cannotProgressInfo) {
		try {
			switch (cannotProgressInfo.type) {
				case "has_quest_in_progress":
					debugLog("has quest in progress");
					//讓繼續戰鬥視窗跳出並點擊
					await sleep(100);
					await kh.createInstance("router").navigate("quest/q_001");
					break;
				case "has_unconfirmed_battle":
					debugLog("has unconfirmed battle");
					//清除已完成戰鬥
					await settleUnverifiedBattles();
					break;
				case "does_not_have_enough_ap":
					debugLog("does not have enough ap");
					break;
				case "accessory_quest_challenge_limit_reached":
					debugLog("accessory quest challenge limit reached");
					break;
				case "challenge_limit_reached":
					debugLog("challenge limit reached");
					break;
				default:
					debugLog("unknown:" + cannotProgressInfo.type);
					break;
			}
		} catch (error) {
			debugLog("showBattleFail: " + error);
		}
	}
	/**
	 * @description 依任務啟動戰鬥
	 * @param {object} missionQuest - 任務物件
	 * @param {() => boolean} [canStart] - 更換隊伍後、送出開戰請求前再次確認是否執行
	 * @param {object} [raid] - MY RAID 選取的關卡,僅取敵方屬性與等級供開場使用
	 * @returns {boolean} 進入關卡成功回傳true,否則回傳false
	 */
	async function launchRaidBattle(missionQuest,canStart,raid) {
		try {
			const router = kh.createInstance("router");
			const apiParties = kh.createInstance("apiAParties");
			const aQuestInfo = kh.createInstance("aQuestInfo");
			const aQuestType = missionQuest.json.type;
			//選擇隊伍
			await apiParties.changeDeck(missionQuest.json.a_party_id);
			if (canStart && !canStart()) return false;
			//發送開始關卡請求
			const response = await _httpClient.post({url: missionQuest.url,json: missionQuest.json},"unblock");
			const cannotProgressInfo = response?.body?.cannot_progress_info;
			if (cannotProgressInfo) {
				await showBattleFail(cannotProgressInfo);
				return false;
			}
			const responseBody = response.body;
			const nextBattleId = responseBody.next_info.id;
			const nextQuestId = responseBody.a_quest_id;
			const isOwnRaid = (aQuestType === "raid");
			if (isOwnRaid) rememberRaidPair(nextBattleId,raid?.element,raid?.level);
			//清理關卡快取資訊
			aQuestInfo.dispose();
			//進入戰鬥畫面
			await navigateAndWaitForBattle(router,{
				quest_type: aQuestType,
				a_battle_id: nextBattleId,
				a_player_id: _playerId,
				a_quest_id: nextQuestId,
				is_own_raid: isOwnRaid
			});
			return true;
		} catch (error) {
			debugLog("launchRaidBattle: " + error);
			debugLog(JSON.stringify(error,null,2));
			return false;
		}
	}
	/**
	 * @description 依據前一次的戰鬥任務,再次啟動相同的戰鬥
	 * @returns {boolean} 進入關卡成功回傳true,否則回傳false
	 */
	async function launchRaidBattleAgain() {
		try {
			if (!_battleStartInfo) return false;
			const aQuestType = _battleStartInfo.json.type;
			const startUrl = _battleStartInfo.url;
			//選擇隊伍
			const apiParties = kh.createInstance("apiAParties");
			await apiParties.changeDeck(_battleStartInfo.json.a_party_id);
			//重新選擇支援幻獸
			const supportSummonId = await getSupportSummonId(_battleStartInfo.json.support_summon_tab_element_type);
			if (!supportSummonId) {
				debugLog("無法取得支援幻獸");
				return false;
			}
			_battleStartInfo.json.support_a_summon_id = supportSummonId;
			//發送開始關卡請求
			const response = await _httpClient.post({
				url: kh.env.urlRoot + startUrl,
				json: _battleStartInfo.json
			},"unblock");
			const cannotProgressInfo = response?.body?.cannot_progress_info;
			if (cannotProgressInfo) {
				await showBattleFail(cannotProgressInfo);
				return false;
			}
			const responseBody = response.body;
			const nextBattleId = responseBody.next_info.id;
			const nextQuestId = responseBody.a_quest_id;
			const isOwnRaid = (aQuestType === "raid");
			//清理關卡快取資訊
			const aQuestInfo = kh.createInstance("aQuestInfo");
			aQuestInfo.dispose();
			//進入戰鬥畫面
			const router = kh.createInstance("router");
			await navigateAndWaitForBattle(router,{
				quest_type: aQuestType,
				a_battle_id: nextBattleId,
				a_player_id: _playerId,
				a_quest_id: nextQuestId,
				is_own_raid: isOwnRaid
			});
			return true;
		} catch (error) {
			debugLog("launchRaidBattleAgain: " + error);
			debugLog(JSON.stringify(error,null,2));
			return false;
		}
	}
	/**
	 * @description 清除已結束未結算的戰鬥
	 */
	async function settleUnverifiedBattles() {
		try {
			//檢查有無已結束未結算的戰鬥
			//const apiABattles = kh.createInstance("apiABattles");
			//const apiResponse = await apiABattles.getUnverifiedList();
			const apiResponse = await _httpClient.get({url: `${kh.env.urlRoot}/a_battles`,json: {kind: "unverified"}},"unblock");
			const unverifiedRaids = apiResponse?.body?.data;
			if (!unverifiedRaids || unverifiedRaids.length === 0) return;
			//發送結算指令
			for (const raid of unverifiedRaids) {
				const battleId = raid.a_battle_id;
				const questType = raid.quest_type;
				//apiABattles.getBattleResult(battleId,questType);
				await _httpClient.post({
					url: `${kh.env.urlRoot}/a_battles/${battleId}/result`,
					json: {"quest_type": questType}
				},"unblock");
				await sleep(50);
			}
		} catch (error) {
			debugLog("settleUnverifiedBattles: " + error);
			//debugLog(JSON.stringify(error,null,2));
		}
	}
	/**
	 * @description 檢查試運轉蛋次數並執行
	 */
	async function executeLuckGacha() {
		try {
			if (!_httpClient) { debugLog("HTTP connection not initialized");return;}
			debugLog("execute luck gacha");
			const luckCategoriesId = 1000090;//每期加10
			const cat1Res = await _httpClient.get({url: `${kh.env.urlRoot}/gacha_categories`},"unblock");
			const hasTargetCategory = cat1Res.body.tabs.some(/*檢查此頁籤是否有目標轉蛋分類的橫幅*/ tab => 
				tab.banners.some(/*比對橫幅的轉蛋分類 ID*/ banner => banner.category_id === luckCategoriesId)
			);
			if (!hasTargetCategory) {
				debugLog("no luck gacha");
				return;
			}
			//檢查魔寶石數量
			const currencyRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_players/me/currency`},"unblock");
			const stoneAmount = currencyRes?.body?.stone || 0;
			if (stoneAmount < 330) {
				debugLog(`stone balance too low (${stoneAmount}/330). aborting.`);
				return;
			} 
			//find the gacha_id
			const cat2Res = await _httpClient.post({url: `${kh.env.urlRoot}/gacha_category/${luckCategoriesId}`},"unblock");
			const gachaIdArray = cat2Res.body?.gacha_information?.map(/*從轉蛋資訊擷取可執行的轉蛋 ID*/ info => info.gacha_id) || [];
			for (const gachaId of gachaIdArray) {
				try {
					await _httpClient.post({url: `${kh.env.urlRoot}/a_gacha/normal`,json: { gacha_id: gachaId }},"unblock");
				} catch (error) {
					debugLog("luck gacha fail: " + error);
				}
			}
			debugLog("luck gacha finish");
		} catch (error) {
			debugLog("executeLuckGacha: " + error);
			debugLog(JSON.stringify(error,null,2));
		}
	}
	/**
	 * @description 檢查每日寶石轉蛋次數並執行
	 */
	async function executeFreeGacha() {
		try {
			if (!_httpClient) { debugLog("HTTP connection not initialized");return;}
			debugLog("execute free gacha");
			//獲取轉蛋分類
			const freeRes = await _httpClient.get({url: `${kh.env.urlRoot}/gacha_categories`},"unblock");
			const tabs = freeRes.body && freeRes.body.tabs;
			if (!tabs) return;
			let free10CategoryId = "";
			for (const tab of tabs) {
				if (!tab.banners) continue;
				for (const banner of tab.banners) {
					if (banner.is_normal_gacha) {
						free10CategoryId = banner.category_id;
						break;
					}
				}
				if (free10CategoryId) break;
			}
			//沒找到
			if (!free10CategoryId) {
				debugLog("no free gacha");
				return;
			}
			//開始抽轉蛋
			for (let i = 0; i < 11; i++) {
				const catRes = await _httpClient.post({url: `${kh.env.urlRoot}/gacha_category/${free10CategoryId}`},"unblock");
				if (catRes.body.is_max_weapon_or_summon) {
					debugLog("weapons or summon are full");
					break;//跳出無限迴圈,結束動作
				}
				//檢查剩餘次數
				if (catRes.body.rest_times) {
					const gachaId = catRes.body.gacha_information[0].gacha_id;
					await _httpClient.post({
						url: `${kh.env.urlRoot}/a_gacha/normal`,
						json: { gacha_id: catRes.body.rest_times === 1 ? 191 : gachaId }
					},"unblock");
					debugLog("free gacha OK (" + (i+1) + ")");
					//等待後再繼續
					await sleep(100);
				} else {
					break;
				}
			}
			debugLog("free gacha finish");
		} catch (error) {
			debugLog("executeFreeGacha: " + error);
			debugLog(JSON.stringify(error,null,2));
		}
	}
	/**
	 * @description 檢查當期Raid活動的轉蛋券,並全部抽取
	 */
	async function executeRaidGacha() {
		try {
			if (!_httpClient) {
				debugLog("HTTP connection not initialized");
				return;
			}
			debugLog("execute Raid gacha");
			//取得活動ID
			const eventRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_banners/event_on_period`},"unblock");
			const raidEventType = "raid_event";
			const currentEvent = eventRes.body.data.find(/*從進行中的活動找出 Raid 活動*/ (e) => raidEventType === e.event_type);
			if (!currentEvent) {
				debugLog("no event id.");
				return;
			}
			const raidEventId = currentEvent.event_id;
			//取得轉蛋分類
			const catRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_gacha_categories`,
				json: { "type": "event","event_id": raidEventId }
			},"unblock");
			const gachaCategory = catRes.body.data[0];
			if (!gachaCategory || !gachaCategory.groups || !gachaCategory.groups[1]) {
				debugLog("no raid gacha");
				return;
			}
			const gachaId1 = gachaCategory.groups[0].gacha_id;
			const gachaId10 = gachaCategory.groups[1].gacha_id;
			const infoRes = await _httpClient.get({
				url: "/v1/events/raid_event/" + raidEventId
			},"unblock");
			const basicInfo = infoRes.body.basic_info;
			debugLog("name:" + basicInfo.title);
			debugLog("description:" + basicInfo.description);
			//查詢Raid券數量
			const ticketRes = await _httpClient.get({
				url: "/v1/a_events/raid_event/" + raidEventId
			},"unblock");
			let amount = 0;
			if (ticketRes.body && Array.isArray(ticketRes.body.event_tickets)) {
				for (const ticket of ticketRes.body.event_tickets) {
					amount = ticket.amount;
					debugLog("tickets count:" + amount);
				}
			}
			let magicJewels = 0;
			while (amount > 0) {
				let gachaType = gachaId10;
				let gachaNum = 10;
				if (amount < 10) {
					gachaType = gachaId1;//票券小於 10 張時改為單抽
					gachaNum = 1;
				} else {
					//隨機改成抽1張
					if (Math.floor(Math.random() * 10) < 4) {
						gachaType = gachaId1;
						gachaNum = 1;
					}
				}
				//抽
				let itemRes = await kh.createInstance("apiAGacha").playEventGacha(raidEventId,gachaType);
				//統計魔寶石
				const obtainedItems = itemRes?.body?.obtained_info || [];
				for (const info of obtainedItems) {
					if (info?.item_info?.id === 1) {
						magicJewels += 1;
					}
				}
				amount -= gachaNum;
				debugLog("Remaining tickets:" + amount);
				await sleep(200);//延遲再抽
			}
			magicJewels = magicJewels * 5;
			debugLog("magic jewels: " + magicJewels);
		} catch (error) {
			debugLog("executeRaidGacha: " + error);
		}
		debugLog("raid gacha end.");
	}
	/**
	 * @description 檢查即期Raid活動的轉蛋券,並全部抽取
	 */
	async function executeExpiringRaidGacha() {
		try {
			if (!_httpClient) {
				debugLog("HTTP connection not initialized");
				return;
			}
			debugLog("execute due Raid gacha");
			//取得過期但可領獎的活動
			const eventRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_banners/event_after_period`},"unblock");
			const eventList = eventRes.body.data;
			const raidEvent = eventList.find(/*找出已結束但仍開放領獎的 Raid 活動*/ item => item.event_type === 'raid_event_receive_reward');
			if (!raidEvent) return;
			//從活動資料中取出該活動的 event_id
			const eventId = raidEvent.event_id;
			debugLog("event id: " + eventId);
			//查詢該活動對應的轉蛋/抽獎卡池分類 ID
			const gachaCatRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_gacha_categories`,
				json: { type: "event",event_id : eventId }
			},"unblock");
			const raidGachaData = gachaCatRes.body.data[0];
			const _single_gacha = raidGachaData.gacha_information.find(/*找出活動的單抽卡池*/ item => item.gacha_count === 1);
			const _ten_gacha = raidGachaData.gacha_information.find(/*找出活動的十連抽卡池*/ item => item.gacha_count === 10);
			if (!_single_gacha) debugLog("no gacha 1");
			if (!_ten_gacha) debugLog("no gacha 10");
			//單抽的卡池 gacha_id
			const raidGachaId1 = _single_gacha ? _single_gacha.gacha_id : '';
			//十連抽的卡池 gacha_id
			const raidGachaId10 = _ten_gacha ? _ten_gacha.gacha_id : '';
			//獲取該活動的抽獎券數量
			const eventDetailRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_events/raid_event/${eventId}`},"unblock");
			let eventTickets = eventDetailRes.body.event_tickets;
			let eventTicketsCount = 0;
			if (eventTickets && eventTickets.length > 0) {
				let firstTicket = eventTickets[0];
				if (firstTicket && firstTicket.amount !== undefined && firstTicket.amount !== null && firstTicket.amount !== "") {
					eventTicketsCount = firstTicket.amount;
				}
			}
			debugLog("tickets count:" + eventTicketsCount);
			if (eventTicketsCount === 0) return;
			//開始循環抽獎
			let magicJewels = 0;
			while (eventTicketsCount > 0) {
				let isMultiDraw = false;
				if (eventTicketsCount > 10) {
					if (Math.floor(Math.random() * 10) < 6) isMultiDraw = true;
				}
				let ticketsCost = isMultiDraw ? 10 : 1;
				let gachaId = isMultiDraw ? raidGachaId10 : raidGachaId1;
				//抽抽
				let itemRes = await _httpClient.post({url: `${kh.env.urlRoot}/a_gacha/event`,json: {gacha_id: gachaId}},"unblock");
				eventTicketsCount -= ticketsCost;
				debugLog("tickets count:" + eventTicketsCount);
				//統計魔寶石
				const obtainedItems = itemRes?.body?.obtained_info || [];
				for (const info of obtainedItems) {
					if (info?.item_info?.id === 1) {
						magicJewels += 1;
					}
				}
				//還有剩餘的券,等待一下再抽
				if (eventTicketsCount > 0) await sleep(200);
			}
			magicJewels = magicJewels * 5;
			debugLog("magic jewels: " + magicJewels);
		} catch (error) {
			debugLog("executeExpiringRaidGacha: " + error);
			debugLog(JSON.stringify(error,null,2));
		}
		debugLog("due raid gacha end");
	}
	/**
	 * @description 領取已完成任務的獎勵
	 */
	async function claimMissionRewards() {
		try {
			debugLog("clear Missions");
			const missionTypes = ["daily","weekly","event","normal","premium_pass_daily","premium_pass_weekly"];
			for (const type of missionTypes) {
				const res = await _httpClient.get({url: `${kh.env.urlRoot}/a_missions/${type}`},"unblock");
				const body = res?.body;
				if (!body || body.complete) continue;
				const missions = body.missions || [];
				for (const item of missions) {
					if (item.clear) {
						await _httpClient.post({url: `${kh.env.urlRoot}/a_missions/${type}/${item.a_mission_id}/receive`},"unblock");
					}
				}
			}
			const premiumRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_premium_pass/`},"unblock");
			const premiumBody = premiumRes?.body;
			if (!premiumBody) {
				debugLog("no premium pass");
				return;
			}
			const premiumId = premiumBody.id;
			await _httpClient.post({"url":`${kh.env.urlRoot}/a_premium_pass/${premiumId}/receive/`},"unblock");
			debugLog("Missions cleared");
		} catch (error) {
			debugLog("claimMissionRewards: " + JSON.stringify(error,null,2));
		}
	}
	/**
	 * @description 將禮物箱中的物品全部領取
	 */
	async function collectAllPresents() {
		try {
			const presentTypes = ["normal","timelimit"];
			for (const presentType of presentTypes) {
				debugLog(`clear presents: ${presentType}`);
				for (let i = 0; i < 9999; i++) {
					try {
						//查詢禮物資訊
						const getRes = await _httpClient.get({
							url: `${kh.env.urlRoot}/a_presents_receive`,
							json: {type: presentType,page: 1,per_page: 10000}
						},"unblock");
						const receivedInfo = getRes.body?.received_info;
						const presentIds = getRes.body?.receive_present_ids;
						//判斷禮物箱是否空了
						if (!receivedInfo || receivedInfo.length === 0) {
							debugLog("no present");
							break;//跳出迴圈
						}
						//收取禮物
						const postRes = await _httpClient.post({
							url: `${kh.env.urlRoot}/a_presents_receive`,
							json: { present_ids: presentIds}
						},"unblock");
						const postBody = postRes.body || {};
						//檢查是否有未收取的
						if (postBody.not_received_info && postBody.not_received_info.length > 0) {
							debugLog("There are uncollected gifts from the same batch.");
							break;//沒領成功就停止
						}
						//每次領取間加上微小延遲
						debugLog(`${presentType} progress: ${i}`);
						await sleep(20);
					} catch (error) {
						debugLog("presents: " + error);
						break;
					}
				}
			}
			debugLog("clear presents end");
		} catch (error) {
			debugLog("collectAllPresents: " + error);
		}
	}
	/**
	 * @description 獸人商店交換物品
	 */
	async function purchaseOrcShopItems() {
		try {
			const eventRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_banners/event_on_period`},"unblock");
			const currentEvent = eventRes.body.data.find(/*從進行中的活動找出獸人活動*/ (e) => "rush_event" === e.event_type);
			const orcEventID = currentEvent?.event_id;
			if (!orcEventID) {debugLog("no orc event");return;}
			debugLog("orc event id: " + orcEventID);
			//道具數量
			const treasures = await _httpClient.get({url: `${kh.env.urlRoot}/a_events/rush_event/${orcEventID}`},"unblock");
			let sticks = treasures?.body?.event_treasures?.[0]?.amount ?? 0;
			//獸人商店
			const orcShopRes = await _httpClient.get({url: `${kh.env.urlRoot}/shop/treasures`,json: {event_id:orcEventID}},"unblock");
			if (orcShopRes?.body?.data) {
				//944	(1/10)SSR確定轉蛋券
				//11	豪華轉蛋券
				//13	神姬解放武器轉蛋券
				//4001	幻魔核心
				//10002	幻獸寶珠
				//40154	英氣儲存器
				//126	神龍眼碎片
				//6010	蒼銀果實格洛斯
				//6101	奧利哈鋼
				//1		魔水晶
				//3		魂玉
				const targetItemIds = [1,944,11,13,4001,10002,40154,126,6010,3];
				for (const targetItemId of targetItemIds) {
					const targetItem = orcShopRes.body.data.find(/*依道具 ID 找出獸人商店的目標商品*/ (item) => item.game_item?.item_id === targetItemId);
					if (!targetItem) continue;
					const requiredSticks = targetItem.exchange_items?.[0]?.required_num || Infinity;
					const stockLimit = targetItem.stock_info.has 
						? parseInt(targetItem.stock_info.amount,10) 
						: Infinity;
					const affordableNum = Math.floor(sticks / requiredSticks);
					const buyNum = Math.min(affordableNum,stockLimit);
					if (buyNum > 0) {//兌換
						await _httpClient.post({
							url: `${kh.env.urlRoot}/shop/exchange`,
							json: {shop_treasure_id: targetItem.shop_treasure_id,shop_type: "event",event_id: orcEventID,num: buyNum}
						},"unblock");
						sticks -= (buyNum * requiredSticks);
						await sleep(500);
					}
				}
			}
		} catch (error) {
			debugLog("purchaseOrcShopItems: " + error);
		}
	}
	/**
	 * @description 商店交換物品,主要是每月限量交換的物品
	 * @returns {number} 回傳成功次數
	 */
	async function autoPurchaseShopItems() {
		let successCount = 0;//記錄成功次數
		try {
			if (!_httpClient) { debugLog("HTTP connection not initialized");return;}
			const purchaseQueue = [];
			//星紋幣,魔水晶交換
			//11018 免費水晶
			const coinShopRes = await _httpClient.get({url: `${kh.env.urlRoot}/shop/1`},"unblock");
			if (coinShopRes?.body?.catalogs) {
				const freeJewelsProduct = coinShopRes.body.catalogs
					.flatMap(/*攤平星紋幣商店各分類的商品清單*/ catalog => catalog.products)
					.find(/*找出可兌換的免費水晶商品*/ product => product.product_id === 11018);
				if (freeJewelsProduct && freeJewelsProduct.stock_info.amount > 0) {
					purchaseQueue.push({
						product_id: freeJewelsProduct.product_id,
						amount: freeJewelsProduct.stock_info.amount
					});
				}
			}
			//RAID獎章
			//100001 豪華轉蛋券(Premium Gacha Ticket)
			//100002 神龍眼(Draconic Eye)
			//100003 神龍眼碎片(Draconic Eye Shard)
			//100005 奧利哈鋼(Orichalcon)
			//100099 慈愛結晶(Crystal of Compassion)
			//100100 哀憐結晶(Crystal of Pity)
			//100101 勇敢結晶(Crystal of Valor)
			//100201 剎那水晶(Instant Crystal)
			//100143 英氣儲存器
			const raidShopRes = await _httpClient.get({url: `${kh.env.urlRoot}/shop/19`},"unblock");
			if (raidShopRes?.body?.catalogs) {
				const RAID_TARGET_IDS = [100001,100002,100003,100005,100099,100100,100101,100201,100143];
				const allRaidProducts = raidShopRes.body.catalogs.flatMap(/*攤平 Raid 獎章商店各分類的商品清單*/ c => c.products);
				const itemsToExchange = allRaidProducts.filter(/*保留有庫存且已列入 Raid 獎章兌換清單的商品*/ p => 
					RAID_TARGET_IDS.includes(p.product_id) && p.stock_info.amount > 0
				);
				for (const item of itemsToExchange) {
					purchaseQueue.push({
						product_id: item.product_id,
						amount: item.stock_info.amount
					});
				}
			}
			//活動獎章,無限制的請自己換
			//72001 公會獎牌,幻獸界限突破組合
			//72017 公會獎牌,魔水晶x300
			//73001 公會勳章,魔水晶x100
			//73011 公會勳章,混沌魔導金剛(5000)
			//73003 公會勳章,神龍眼
			//73021 公會勳章,神龍眼碎片
			//75002 伏魔殿勳章,SSR確定轉蛋券
			//75004 伏魔殿勳章,神龍眼
			const eventShopRes = await _httpClient.get({url: `${kh.env.urlRoot}/shop/7`},"unblock");
			if (eventShopRes?.body?.catalogs) {
				const EVENT_TARGET_IDS = [73001,73003,75002];
				const allEventProducts = eventShopRes.body.catalogs.flatMap(/*攤平活動獎章商店各分類的商品清單*/ c => c.products);
				const itemsToExchange = allEventProducts.filter(/*保留有庫存且已列入活動獎章兌換清單的商品*/ p => 
					EVENT_TARGET_IDS.includes(p.product_id) && p.stock_info.amount > 0
				);
				for (const item of itemsToExchange) {
					purchaseQueue.push({
						product_id: item.product_id,
						amount: item.stock_info.amount
					});
				}
			}
			//神龍眼
			//41010 神龍眼碎片
			const draconicShopRes = await _httpClient.get({url: `${kh.env.urlRoot}/shop/10`},"unblock");
			if (draconicShopRes?.body?.catalogs) {
				const draconicProduct = draconicShopRes.body.catalogs
					.flatMap(/*攤平神龍眼商店各分類的商品清單*/ catalog => catalog.products)
					.find(/*找出神龍眼商店的神龍眼碎片商品*/ product => product.product_id === 41010);
				if (draconicProduct && draconicProduct.stock_info.amount > 0) {
					purchaseQueue.push({
						product_id: draconicProduct.product_id,
						amount: draconicProduct.stock_info.amount
					});
				}
			}
			//滅寶/天寶/詩篇
			//43046 道具,奧利哈鋼
			//93049 道具,魔導秘本[封魔]
			//93050 道具,魔導秘本[星辰]
			const labroShopRes = await _httpClient.get({url: `${kh.env.urlRoot}/shop/16`},"unblock");
			if (labroShopRes?.body?.catalogs) {
				const LABRO_TARGET_IDS = [43046,93049,93050];
				const allLabroProducts = labroShopRes.body.catalogs.flatMap(/*攤平滅寶、天寶與詩篇商店各分類的商品清單*/ c => c.products);
				const itemsToExchange = allLabroProducts.filter(/*保留有庫存的指定奧利哈鋼與魔導秘本*/ p => 
					LABRO_TARGET_IDS.includes(p.product_id) && p.stock_info.amount > 0
				);
				for (const item of itemsToExchange) {
					purchaseQueue.push({
						product_id: item.product_id,
						amount: item.stock_info.amount
					});
				}
			}
			//神想真化
			//201001 真愛聖結晶
			//201003 真哀聖結晶
			//201005 真勇聖結晶
			const awakenshopRes = await _httpClient.get({url: `${kh.env.urlRoot}/shop/21`},"unblock");
			if (awakenshopRes?.body?.catalogs) {
				const AWAKEN_TARGET_IDS = [201001,201003,201005];
				const allAwakenProducts = awakenshopRes.body.catalogs.flatMap(/*攤平神想真化商店各分類的商品清單*/ c => c.products);
				const itemsToExchange = allAwakenProducts.filter(/*保留有庫存的指定聖結晶*/ p => 
					AWAKEN_TARGET_IDS.includes(p.product_id) && p.stock_info.amount > 0
				);
				for (const item of itemsToExchange) {
					purchaseQueue.push({
						product_id: item.product_id,
						amount: item.stock_info.amount
					});
				}
			}
			//幻獸寶珠
			//61011 神龍眼碎片
			const eidolonshopRes = await _httpClient.get({url: `${kh.env.urlRoot}/shop/6`},"unblock");
			if (eidolonshopRes?.body?.catalogs) {
				const draconicProduct = eidolonshopRes.body.catalogs
					.flatMap(/*攤平幻獸寶珠商店各分類的商品清單*/ catalog => catalog.products)
					.find(/*找出幻獸寶珠商店的神龍眼碎片商品*/ product => product.product_id === 61011);
				if (draconicProduct && draconicProduct.stock_info.amount > 0) {
					purchaseQueue.push({
						product_id: draconicProduct.product_id,
						amount: draconicProduct.stock_info.amount
					});
				}
			}
			//兵仗
			//131001 靈氣核心
			//132017 靈氣方塊
			const titanShopRes = await _httpClient.get({url: `${kh.env.urlRoot}/shop/13`},"unblock");
			if (titanShopRes?.body?.catalogs) {
				const TITAN_TARGET_IDS = [132017,131001];
				const titanProducts = titanShopRes.body.catalogs.flatMap(/*攤平兵仗商店各分類的商品清單*/ c => c.products);
				const itemsToExchange = titanProducts.filter(/*保留有庫存的靈氣核心與靈氣方塊*/ p => 
					TITAN_TARGET_IDS.includes(p.product_id) && p.stock_info.amount > 0
				);
				for (const item of itemsToExchange) {
					purchaseQueue.push({
						product_id: item.product_id,
						amount: item.stock_info.amount
					});
				}
			}
			if (purchaseQueue.length === 0) {
				debugLog("No items available for exchange at this time.");
				return;
			}
			//逐個兌換
			for (const item of purchaseQueue) {
				let keepPurchasing = true;
				while (keepPurchasing) {
					try {
						const shopRes = await _httpClient.post({url: `${kh.env.urlRoot}/shop`,json: item},"unblock");
						if (shopRes?.body?.result === true) {
							debugLog(`Exchange successful for product ID: ${item.product_id}`);
							successCount++;
						} else {
							keepPurchasing = false;
						}
						await sleep(30);
					} catch (error) {
						//debugLog(`Exchange failed for product ID: ${item.product_id}.`);
						keepPurchasing = false;
					}
				}
			}
			debugLog(`autoPurchaseShopItems: ${successCount}`);
		} catch (error) {
			debugLog("autoPurchaseShopItems: " + error);
		}
		return successCount;
	}
	/**
	 * @description 還原不需要的持有物品,將其轉為資源
	 */
	async function executeItemReclamation() {		
		try {
			await reclaimWeapons();//還原武器
			await reclaimSummons();//還原幻獸
			await reclaimAccessories();//還原飾品
			await reclaimDeviceacces();//還原終端
		} catch (error) {
			debugLog("executeItemReclamation: " + error);
		}
	}
	/**
	 * @description 還原武器為材料與點數
	 */
	async function reclaimWeapons() {
		try {
			//清除過濾條件
			const responseFilter = await _httpClient.post({
				url: kh.env.urlRoot + "/a_players/me/display_filter/book_weapon",
				json: {grade: [],special_weapon_type: [],weapon_type: [],weapon_skill: [],skill_effect_size: [],rarity: [],element_type: []}
			},"unblock");
			if (responseFilter?.body?.result !== true) debugLog("fail,set filter");
			//取得武器清單
			const response = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_weapons`,
				json: {display_filter_name: "book_weapon",page: 1,per_page: 1000}
			},"unblock");
			const weaponList = response?.body?.data;
			if (!weaponList || weaponList.length === 0) {
				return;
			}
			//稀有度SR以下
			const TARGET_RARITIES = new Set(["N","R","SR"]);
			//活動武器ID
			const EVENT_WEAPON_IDS = new Set([
				//Flame
				2006,2009,2013,2016,2037,2043,2044,2055,2059,2063,
				2072,2090,2091,2094,2100,2101,2143,2144,2145,2165,
				2173,2181,2182,2186,2204,2205,2211,2241,2248,2249,
				2261,2270,2290,2297,2304,2305,2312,2325,2349,2357,
				//Water
				2008,2015,2062,2085,2021,2022,2035,2038,2039,2052,
				2064,2071,2096,2097,2102,2155,2156,2157,2162,2166,
				2170,2177,2194,2199,2203,2209,2210,2230,2231,2239,
				2240,2247,2266,2277,2302,2303,2307,2316,2319,2320,
				2333,2343,2350,2358,
				//Wind
				2004,2011,2023,2025,2032,2041,2053,2054,2065,2075,
				2093,2098,	2123,2124,2140,2141,2142,2159,2167,2180,
				2189,2195,2196,2202,	2228,2229,2234,2242,2243,2258,
				2263,2264,2273,2291,2292,2295,	2306,2317,2332,2340,
				2348,2356,
				//Thunder
				2003,2005,2010,2012,2017,2036,2040,2061,2066,2069,
				2070,2092,2095,2125,2152,2153,2154,2163,2164,2168,
				2174,2175,2184,2185,2190,2206,2226,2235,2236,2244,
				2245,2257,2265,2271,2272,2293,2299,2301,2308,2318,
				2323,2324,2334,2344,2351,2352,2354,
				//Darkness
				2001,2007,2014,2018,2028,2045,2056,2060,2068,2086,
				2087,2089,2099,2121,2127,2146,2147,2148,2158,2169,
				2171,2172,2178,2179,2183,2193,2197,2200,2201,2207,
				2208,2227,2237,2256,2259,2260,2269,2275,2276,2294,
				2298,2311,2314,2315,2321,2335,2337,2338,2346,2353,
				2360,2361,
				//Light
				2002,2042,2020,2027,2033,2034,2058,2067,2073,2088,
				2122,2126,2149,2150,2151,2160,2161,2176,2187,2188,
				2191,2192,2198,2224,2225,2232,2233,2238,2246,2262,
				2267,2268,2274,2300,2309,2310,2313,2322,2336,2341,
				2342,2347,2355,
				//Phantom
				2296
			]);
			//Raid掉落物
			const RAID_WEAPON_IDS = new Set([
				//70
				441,442,443,444,445,446,447,448,449,450,451,452,
				453,454,455,456,457,458,
				//100
				2103,2104,2105,2106,2107,2108,2109,2110,2111,
				2112,2113,2114,2115,2116,2117,2118,2119,2120,
				2326,2327,2328,2329,2330,2331,
				//140
				2278,2279,2280,2281,2282,2283,2284,2285,
				2286,2287,2288,2289,
				//160
				515,516,517 ,518,519,520,521,522,523,524,525,526
			]);
			const targetWeaponIds = weaponList
				.filter(/*保留未裝備且未鎖定的武器*/ item => !item.is_equipped && !item.is_locked)
				.filter(/*依稀有度或指定武器ID篩選回收候選*/ item => TARGET_RARITIES.has(item.rare) || EVENT_WEAPON_IDS.has(item.weapon_id) || RAID_WEAPON_IDS.has(item.weapon_id))
				.map(/*擷取回收候選在玩家背包中的武器ID*/ item => item.a_weapon_id);
			debugLog("weapon count: " + targetWeaponIds.length);
			if (targetWeaponIds.length == 0) return;
			//還原
			while (targetWeaponIds.length > 0) {
				const batch = targetWeaponIds.splice(0,20);
				await _httpClient.post({
					url: `${kh.env.urlRoot}/a_weapons_reduct`,
					json: {ids: batch}
				},"unblock");
				if (targetWeaponIds.length > 0) {
					debugLog("weapon count: " + targetWeaponIds.length);
					await sleep(300);
				}
			}
			debugLog("reclaimWeapons OK");
		} catch (error) {
			debugLog("reclaimWeapons: " + error);
		}
	}
	/**
	 * @description 還原幻獸為材料與點數
	 */
	async function reclaimSummons() {
		try {
			//清除過濾條件
			const responseFilter = await _httpClient.post({
				url: kh.env.urlRoot + "/a_players/me/display_filter/book_summon",
				json: { grade: [],rarity: [],element_type: [] }
			},"unblock");
			if (responseFilter?.body?.result !== true) debugLog("fail,set filter");
			//求取得幻獸清單
			const response = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_summons`,
				json: {display_filter_name: "book_summon",selectable_base_filter: "reductable",page: 1,per_page: 100000}
			},"unblock");
			const summonList = response?.body?.data;
			if (!summonList || summonList.length === 0) {
				return;
			}
			//篩選
			const targetSummonIds = [];
			summonList.forEach(/*將可出售且未裝備、未鎖定的指定稀有度幻獸加入回收清單*/ item => {
				const isTargetRarity = ["N","R","SR"].includes(item.rare);
				const isAvailable = item.can_sell && !item.is_equipped && !item.is_locked;
				if (isTargetRarity && isAvailable) {
					targetSummonIds.push(item.a_summon_id);
				}
			});
			debugLog("summon count: " + targetSummonIds.length);
			if (targetSummonIds.length === 0) return;
			//還原
			while (targetSummonIds.length > 0) {
				const batch = targetSummonIds.splice(0,20);
				await _httpClient.post({
					url: `${kh.env.urlRoot}/a_summons_reduct`,
					json: { ids: batch }
				},"unblock");
				if (targetSummonIds.length > 0) {
					debugLog("summon count: " + targetSummonIds.length);
					await sleep(300);
				}
			}
			debugLog("reclaimSummons OK");
		} catch (error) {
			debugLog("reclaimSummons: " + error);
		}
	}
	/**
	 * @description 還原飾品為材料與點數
	 */
	async function reclaimAccessories() {
		try {
			const targetAccessoriesIds = [];
			const ssrEarrings2KeptMap = {};
			//要刪除的SSR
			const ssrAccessories = [
				401,402,403,404,405,406,
				407,408,409,410,411,412,
				413,414,415,416,417,418,
				419,420,421,422,423,424,
				425,426,427,428,429,430,
				431,432,433,434,435,436,
				1101,1102,1103,1104,1105,1106,
				1107,1108,1109,1110,1111,1112,
				1113,1114,1115,1116,1117,1118,
				1119,1120,1121,1122,1123,1124,
				1125,1126,1127,1128,1129,1130,
				1131,1132,1133,1134,1135,1136,
				1221,1222,1223,1224,1225,1226,
				1231,1232,1233,1234,1235,1236,
				1241,1242,1243,1244,1245,1246,
				1251,1252,1253,1254,1255,1256,
				1331,1332,1333,1334,1335,1336,
				1341,1342,1343,1344,1345,1346,
				2001,2002,2003,2004,2005,2006,
				3001,3002,3003,3004,3005,3006];
			const ssrCrown1 = [1201,1202,1203,1204,1205,1206];//惡魔王冠
			const ssrBracelet1 = [1211,1212,1213,1214,1215,1216];//惡魔手鐲
			const ssrCrown2 = [1301,1302,1303,1304,1305,1306];//天使王冠
			const ssrNecklace2 = [1351,1352,1353,1354,1355,1356];//天使項鍊
			const ssrBracelet2 = [1311,1312,1313,1314,1315,1316];//天使手鐲
			const ssrEarrings2 = [1321,1322,1323,1324,1325,1326];//天使耳環
			//護符 3001~3006
			//懷錶 2001~2006
			//清除過濾條件
			const responseFilter1 = await _httpClient.post({
				url: kh.env.urlRoot + "/a_players/me/display_filter/acce_category",
				json: { category: "accessory" }
			},"unblock");
			if (responseFilter1?.body?.result !== true) debugLog("fail,set filter 1");
			const responseFilter2 = await _httpClient.post({
				url: kh.env.urlRoot + "/a_players/me/display_filter/book_acce",
				json: { rarity: [],element_type: [] }
			},"unblock");
			if (responseFilter2?.body?.result !== true) debugLog("fail,set filter 2");
			//搜索
			for (let pageIndex = 1; pageIndex <= 60; pageIndex++) {
				try {
					//取得飾品清單
					const response = await _httpClient.get({
						url: `${kh.env.urlRoot}/a_accessories/`,
						json: {display_filter_name: "book_acce",page: pageIndex,per_page: 100000,panels_per_page: 18}
					},"unblock");
					if (response && response.body && response.body.data) {
						const accessoriesList = response.body.data;
						if (accessoriesList.length === 0) break;
						//篩選
						accessoriesList.forEach(/*依裝備、鎖定、等級、稀有度及詞條規則篩選飾品回收候選*/ item => {
							if (item.is_equipped) return;
							if (item.is_locked) return;
							if (item.level > 1) return;

							if (["N","R","SR"].includes(item.rare)) {
								targetAccessoriesIds.push(item.a_accessory_id);
								return;
							}
							//要刪除的SSR
							if (ssrAccessories.includes(item.accessory_id)) {
								targetAccessoriesIds.push(item.a_accessory_id);
								return;
							}
							//惡魔王冠,只留二攻要檢查 effect_rate 數值
							if (ssrCrown1.includes(item.accessory_id)) {
								if (item.sub_effects[0].name !== item.sub_effects[1].name) {
									targetAccessoriesIds.push(item.a_accessory_id);
									return;
								}
							}
							//惡魔手鐲,只留四攻要檢查 effect_rate 數值
							if (ssrBracelet1.includes(item.accessory_id)) {
								if (item.sub_effects[0].name !== item.sub_effects[1].name) {
									targetAccessoriesIds.push(item.a_accessory_id);
									return;
								} else if (item.sub_effects[0].name !== item.sub_effects[2].name) {
									targetAccessoriesIds.push(item.a_accessory_id);
									return;
								}
							}
							//天使王冠,只留二攻要檢查 effect_rate 數值
							if (ssrCrown2.includes(item.accessory_id)) {
								if (item.sub_effects[0].name !== item.sub_effects[1].name) {
									targetAccessoriesIds.push(item.a_accessory_id);
									return;
								}
							}
							//天使項鍊 
							if (ssrNecklace2.includes(item.accessory_id)) {
								if (item.sub_effects[0].name !== item.sub_effects[2].name) {
									targetAccessoriesIds.push(item.a_accessory_id);
									return;
								}
							}	
							//天使手鐲
							if (ssrBracelet2.includes(item.accessory_id)) {
								if (item.sub_effects[0].name !== item.sub_effects[2].name) {
									targetAccessoriesIds.push(item.a_accessory_id);
									return;
								}
							}
							//天使耳環 
							if (ssrEarrings2.includes(item.accessory_id)) {
								if (item.sub_effects[0].name !== item.sub_effects[1].name) {
									targetAccessoriesIds.push(item.a_accessory_id);
									return;
								}
								const groupKey = item.accessory_id + "_" + item.sub_effects[0].name;
								if (!ssrEarrings2KeptMap[groupKey]) {
									ssrEarrings2KeptMap[groupKey] = [];
								}
								ssrEarrings2KeptMap[groupKey].push(item.a_accessory_id);
							}
						});
					}
					await sleep(100);
				} catch (error) {
					debugLog("reclaimAccessories loop: " + error);
					break;
				}
			}
			//每種效果的天使耳環最多留6個
			for (const groupKey in ssrEarrings2KeptMap) {
				const list = ssrEarrings2KeptMap[groupKey];
				if (list.length > 6) {
					const excessIds = list.slice(6);
					targetAccessoriesIds.push(...excessIds);
				}
			}
			debugLog("accessories count: " + targetAccessoriesIds.length);
			if (targetAccessoriesIds.length === 0) return;
			//還原
			while (targetAccessoriesIds.length > 0) {
				const batch = targetAccessoriesIds.splice(0,20);
				await _httpClient.post({
					url: `${kh.env.urlRoot}/a_accessories_reduct`,
					json: {ids: batch}
				},"unblock");
				if (targetAccessoriesIds.length > 0) {
					debugLog("accessories count: " + targetAccessoriesIds.length);
					await sleep(300);
				}
			}
			debugLog("reclaimAccessories OK");
		} catch (error) {
			debugLog("reclaimAccessories: " + error);
		}
	}
	/**
	 * @description 還原終端為材料與點數
	 */
	async function reclaimDeviceacces() {
		try {
			//清除過濾條件
			const responseFilter1 = await _httpClient.post({
				url: kh.env.urlRoot + "/a_players/me/display_filter/acce_category",
				json: { category: "deviceacce" }
			},"unblock");
			if (responseFilter1?.body?.result !== true) debugLog("fail,set filter 1");
			const responseFilter2 = await _httpClient.post({
				url: kh.env.urlRoot + "/a_players/me/display_filter/book_deviceacce",
				json: { element_type: [],tier: [] }
			},"unblock");
			if (responseFilter2?.body?.result !== true) debugLog("fail,set filter 2");
			//搜索
			const targetDeviceacceIds = [];
			for (let pageIndex = 1; pageIndex <= 60; pageIndex++) {
				//取得終端清單
				try {
					const response = await _httpClient.get({
						url: `${kh.env.urlRoot}/a_accessories/`,
						json: {display_filter_name: "book_deviceacce",panels_per_page: 18,selectable_base_filter: "reductable",page: pageIndex,per_page:100000}
					},"unblock");
					if (response && response.body && response.body.data) {
						const deviceaccesList = response.body.data;
						if (deviceaccesList.length === 0) break;
						//篩選
						deviceaccesList.forEach(/*將未裝備、未鎖定且未強化的一、二階飾品加入回收清單*/ item => {
							if (item.is_equipped) return;
							if (item.is_locked) return;
							if (item.level > 1) return;

							if (["1","2"].includes(item.tier)) {
								targetDeviceacceIds.push(item.a_accessory_id);
								return;
							}
							//只留指定項
						});
					}
					await sleep(100);
				} catch (error) {
					debugLog("reclaimDeviceacces loop: " + error);
					break;
				}
			}
			debugLog("deviceacces count: " + targetDeviceacceIds.length);
			if (targetDeviceacceIds.length === 0) return;
			//還原
			while (targetDeviceacceIds.length > 0) {
				const batch = targetDeviceacceIds.splice(0,20);
				await _httpClient.post({
					url: `${kh.env.urlRoot}/a_accessories_reduct`,
					json: {ids: batch}
				},"unblock");
				if (targetDeviceacceIds.length > 0) {
					debugLog("deviceacces count: " + targetDeviceacceIds.length);
					await sleep(300);
				}
			}
			debugLog("reclaimDeviceacces OK");
		} catch (error) {
			debugLog("reclaimDeviceacces: " + error);
		}
	}
	/**
	 * @description 背景閱讀寢室劇情,領取魔水晶
	 */
	async function autoPlayUnreadEpisodes() {
		try {
			const allEpisodes = [];
			//取得角色劇情
			const charRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_library/character_episodes`,
				json: {harem: true,page: 1,per_page: 100000,display_filter_name: "episode_chara"}
			},"unblock");
			const characters = charRes.body.data.filter(/*保留有未閱讀劇情的神姬*/ c => c.unread_episode);
			if (characters.length > 0) {
				//取得未閱讀角色劇情
				for (const character of characters) {
					try {
						const questRes = await _httpClient.get({
							url: `${kh.env.urlRoot}/a_quests`,
							json: {type: "harem-character",character_id: character.character_id}
						},"unblock");
						//篩選出尚未通關的劇情
						const quests = questRes.body.data.filter(/*保留尚未通關且有關卡 ID 的神姬劇情*/ q => !q.is_cleared && q.a_quest_id);
						if (quests.length > 0) {
							allEpisodes.push(...quests);
						} else {
							//查詢有無覺醒角色ID
							const promotionsRes = await _httpClient.get({
								url: `${kh.env.urlRoot}/a_library/characters/${character.character_id}/promotions`,
								json: {}
							},"unblock");
							const arousedCharacterId = promotionsRes.body && promotionsRes.body.aroused_character_id;
							//取得覺醒角色劇情
							if (arousedCharacterId) {
								const arousedQuestRes = await _httpClient.get({
									url: `${kh.env.urlRoot}/a_quests`,
									json: { type: "harem-character",character_id: arousedCharacterId }
								},"unblock");
								//篩選出覺醒角色尚未通關的劇情
								const arousedQuests = arousedQuestRes.body.data.filter(/*保留尚未通關且有關卡 ID 的覺醒神姬劇情*/ q => !q.is_cleared && q.a_quest_id);
								allEpisodes.push(...arousedQuests);
							}
						}
					} catch (error) {
						debugLog("get character ID (:" + character.character_id + ") fail.");
					}
				}
			} else {
				debugLog(`episode count: ${characters.length}`)
			}
			//取得幻獸劇情
			const summonRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_library/summon_episodes`,
				json: {harem: true,page: 1,per_page: 100000,display_filter_name: "episode_summ"}
			},"unblock");
			const summons = summonRes.body.data.filter(/*保留有未閱讀劇情的幻獸*/ c => c.unread_episode);
			//取得未閱讀幻獸劇情
			if (summons.length > 0) {
				for (const summon of summons) {
					try {
						const questRes = await _httpClient.get({
							url: `${kh.env.urlRoot}/a_quests`,
							json: {type: "harem-summon",summon_id: summon.summon_id}
						},"unblock");
						//篩選出尚未通關的劇情
						const quests = questRes.body.data.filter(/*保留尚未通關且有關卡 ID 的幻獸劇情*/ q => !q.is_cleared && q.a_quest_id);
						allEpisodes.push(...quests);
					} catch (error) {
						debugLog("get summon ID (:" + summon.summon_id + ") fail.");
					}
				}
			}
			//取得英靈劇情
			const jobRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_library/jobs`,
				json: {harem: true,page: 1,per_page: 100000}
			},"unblock");
			const souls = jobRes.body.data.filter(/*保留有未閱讀劇情的英靈*/ c => c.unread_episode);
			if (souls.length > 0) {
				for (const soul of souls) {
					try {
						const questRes = await _httpClient.get({
							url: `${kh.env.urlRoot}/a_quests`,
							json: {type: "harem-job",job_id: soul.job_id}
						},"unblock");
						//篩選出尚未通關的劇情
						const quests = questRes.body.data.filter(/*保留尚未通關且有關卡 ID 的英靈劇情*/ q => !q.is_cleared && q.a_quest_id);
						allEpisodes.push(...quests);
					} catch (error) {
						debugLog("get soul ID (:" + soul.job_id + ") fail.");
					}
				}
			}
			//Extra_skin
			const skinsRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_library/skins`,
				json: {harem: true,page: 1,per_page: 100000}
			},"unblock");
			const skins = skinsRes.body.data.filter(/*保留有未閱讀劇情的造型*/ c => c.unread_episode);
			if (skins.length > 0) {
				for (const skin of skins) {
					try {
						const questRes = await _httpClient.get({
							url: `${kh.env.urlRoot}/a_quests`,
							json: {type: "harem-character",character_id: skin.id}
						},"unblock");
						const quests = questRes.body.data.filter(/*保留尚未通關且有關卡 ID 的造型劇情*/ q => !q.is_cleared && q.a_quest_id);
						allEpisodes.push(...quests);
					} catch (error) {
						debugLog("get skin ID (:" + skin.character_id + ") fail.");
					}
				}
			}
			//Extra_memorial
			const memorialRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_library/memorial_illusts`,
				json: { harem: true,page: 1,per_page: 100000,filter: "all" }
			},"unblock");
			const memorialData = memorialRes.body.data.filter(/*篩選尚未通關的紀念插畫資料*/ c => !c.is_cleared);
			if (memorialData.length > 0) {
				for (const memorial of memorialData) {allEpisodes.push(...memorial);}
			} else {
				debugLog(`memorial count: ${memorialData.length}`);
			}
			//{"url":"/a_library/burst_skins","json":{"harem":true,"page":1,"per_page":100000}}
			//Others劇情
			//{"url":"/a_quests","json":{"type":"harem-ex","page":1,"per_page":100000}}
			//{"url":"/a_library/harem_main_quests","json":{"page":1,"per_page":100000}}
			if (allEpisodes.length === 0) return;
			//閱讀劇情
			for (let i = 0; i < allEpisodes.length; i++) {
				const episode = allEpisodes[i];
				//const aQuestId = episode.a_quest_id;
				const questId = episode.quest_id;
				const questType = episode.type;
				debugLog("watch: " + episode.title);
				try {
					//進入劇情
					const episodeRes = await _httpClient.post({
						url: `${kh.env.urlRoot}/a_quests/${questId}/start`,
						json: {type: questType}
					},"unblock");
					const aQuestId = episodeRes?.body?.a_quest_id;
					//完成劇情
					await _httpClient.post({
						url: `${kh.env.urlRoot}/a_battles/${aQuestId}/result`,
						json: {quest_type: questType}
					},"unblock");
				} catch (error) {
					debugLog("watch fail: " + error);
				}
			}
			debugLog("clear episodes ok");
		} catch (error) {
			debugLog("autoPlayUnreadEpisodes: " + error);
		}
	}
	/**
	 * @description Helper function to download string content as a text file
	 * @param {string} content - The text content to download
	 * @param {string} fileName - The name of the file
	 */
	function exportToTxtFile(content,fileName) {
		try {
			const blob = new Blob([content],{ type: "text/plain;charset=utf-8" });
			const link = document.createElement("a");
			link.href = URL.createObjectURL(blob);
			link.download = `${fileName}.txt`;
			link.style.display = "none";
			document.body.appendChild(link);
			link.click();//Trigger the download
			document.body.removeChild(link);
			URL.revokeObjectURL(link.href);
			debugLog(`[Download Started] File saved as ${fileName}.txt`);
		} catch (error) {
			debugLog("exportToTxtFile: " + error);
		}
	}
	/**
	 * @description 將輸入文字轉為檔案下載到本地
	 * @param {String} title - 下載的檔案標題名稱
	 * @param {String} source - 要轉為檔案下載的文字內容
	 */
	function exportToJsonFile(title,source) {
		try {
			const blob = new Blob([source],{ type: "application/json;charset=utf-8;" });
			//產生一個暫時性下載網址
			const downloadUrl = URL.createObjectURL(blob);
			const downloadLink = document.createElement("a");
			downloadLink.href = downloadUrl;
			//下載的檔案名稱
			const now = new Date();
			const dateStr = now.getFullYear() + String(now.getMonth() + 1).padStart(2,'0') + String(now.getDate()).padStart(2,'0');
			downloadLink.download = `${title}_${dateStr}.json`;
			//塞入網頁的body
			downloadLink.style.display = "none";
			document.body.appendChild(downloadLink);
			//模擬點擊超連結
			downloadLink.click();
			//移除建立的隱藏標籤並釋放記憶體
			document.body.removeChild(downloadLink);
			URL.revokeObjectURL(downloadUrl);
			debugLog(`Download successful! Please check your browser's downloads folder.`);
		} catch (error) {
			debugLog("exportToJsonFile: " + error);
		}
	}
	/**
	 * @description (海豹連結)沿用 MyInfo 指令與 runTaskSafely 的防連點鎖,資料只在按下按鈕時查詢
	 * 海豹表按自己的資料排列位置讀取持有狀態,必須使用網站目前的版本,不可直接依遊戲回傳順序編碼
	 */
	async function downloadMyInformation() {
		try {
			debugLog("海豹連結｜讀取海豹表資料");
			const catalog = await loadSealCatalog();
			debugLog("海豹連結｜讀取持有的神姬、武器、幻獸及英靈");
			const players = kh.createInstance("apiAPlayers");
			const name = _playerNickname || (await players?.getMeNumeric?.())?.body?.name;
			const characters = await readSealBook(players,"神姬","book_chara","a_characters",{
				rarity: [],element_type: [],character_type: [],proper_weapon_type: []
			});
			const weapons = await readSealBook(players,"武器","book_weapon","a_weapons",{
				grade: [],special_weapon_type: [],weapon_type: [],weapon_skill: [],skill_effect_size: [],rarity: [],element_type: []
			});
			const summons = await readSealBook(players,"幻獸","book_summon","a_summons",{
				rarity: [],element_type: [],grade: []
			});
			const jobs = await readSealList("英靈","a_jobs");
			const url = generateSealUrl(catalog,{
				name,
				characters: new Set(characters.map(item => Number(item.character_id))),
				summons: new Set(summons.map(item => Number(item.summon_id))),
				jobs: new Set(jobs.filter(item => item.is_acquired).map(item => Number(item.job_id)))
			});
			openSealTab(url,groupSealWeapons(weapons));
			debugLog("海豹連結｜已開啟海豹表");
		} catch(error) {
			debugLog("海豹連結失敗｜" + (error?.message || error));
		}
	}
	/** @description 讀取持有清單,回覆缺少 data 時中止,避免把讀取失敗編成全部未持有 */
	async function readSealList(label,resource,json) {
		const request = { url: kh.env.urlRoot + "/" + resource };
		if (json) request.json = json;
		const response = await _httpClient.get(request,"unblock");
		if (!Array.isArray(response?.body?.data)) throw new Error(label + "清單讀取失敗");
		return response.body.data;
	}
	/** @description 用圖鑑清單查詢背包,篩選只清一次,能取得原設定時在查詢結束或失敗後還原 */
	async function readSealBook(players,label,filterName,resource,emptyFilter) {
		const previous = (await players?.getDisplayFilterConfig?.(filterName))?.body?.filter_config;
		const url = kh.env.urlRoot + "/a_players/me/display_filter/" + filterName;
		const query = { display_filter_name: filterName,page: 1,per_page: 100000 };
		if (filterName === "book_chara") query.from_tower = false;
		const fields = Object.keys(emptyFilter);
		//圖鑑未開啟任何篩選時不必改動設定,舊版沒有讀取介面時沿用遊戲助手原本的清除流程
		if (previous && !fields.some(key => previous[key]?.length)) return readSealList(label,resource,query);
		const cleared = await _httpClient.post({ url,json: emptyFilter },"unblock");
		if (cleared?.body?.result !== true) throw new Error(label + "篩選清除失敗");
		try {
			return await readSealList(label,resource,query);
		} finally {
			if (previous) {
				const json = Object.fromEntries(fields.map(key => [key,previous[key] ?? []]));
				const restored = await _httpClient.post({ url,json },"unblock");
				if (restored?.body?.result !== true) debugLog("海豹連結｜" + label + "篩選未能還原");
			}
		}
	}
	/** @description 只讀取海豹站上的公開資料,不傳遊戲憑證或玩家資料 */
	function readSealText(url,label) {
		return new Promise((resolve,reject) => {
			GM_xmlhttpRequest({
				method: "GET",url,anonymous: true,timeout: 15000,
				onload(response) {
					if (response.status >= 200 && response.status < 300) resolve(response.responseText);
					else reject(new Error(label + " HTTP " + response.status));
				},
				onerror: () => reject(new Error(label + " 網路錯誤")),
				onabort: () => reject(new Error(label + " 讀取中斷")),
				ontimeout: () => reject(new Error(label + " 讀取逾時"))
			});
		});
	}
	/**
	 * @description 海豹資料檔只有陣列賦值,缺值用 NaN,略過字串內的 NaN,其他缺值轉成 JSON 的 null
	 * 只解析資料,不在遊戲頁執行外站的 JavaScript,若網站改版,拒絕產生可能錯位的連結
	 */
	function parseSealData(text,name) {
		const match = text.trim().match(/^(?:(?:const|let|var)\s+)?(\w+)\s*=\s*(\[[\s\S]*\])\s*;?$/);
		if (match?.[1] !== name) throw new Error(name + " 資料格式不符");
		const json = match[2].replace(/"(?:[^"\\]|\\.)*"|\bNaN\b/g,token => token === "NaN" ? "null" : token);
		const rows = JSON.parse(json);
		if (!rows.length) throw new Error(name + " 沒有資料");
		return rows;
	}
	/** @description 由海豹頁的 script 路徑取得版本參數,幻獸檔名 EidolonsData 是複數,檔內變數 EidolonData 是單數 */
	async function loadSealCatalog() {
		const html = await readSealText(SEAL_URL,"海豹表");
		const scripts = [];
		for (const match of html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi)) {
			const url = new URL(match[1],SEAL_URL);
			if (url.origin === new URL(SEAL_URL).origin) scripts.push(url);
		}
		async function load(name,file) {
			const source = scripts.find(url => file.test(url.pathname));
			if (!source) throw new Error("海豹表找不到 " + name);
			return parseSealData(await readSealText(source.href,name),name);
		}
		const [himes,eidolons,souls] = await Promise.all([
			load("HimeData",/\/HimeData\.js$/i),
			load("EidolonData",/\/Eidolons?Data\.js$/i),
			load("SoulData",/\/SoulData\.js$/i)
		]);
		return { himes,eidolons,souls };
	}
	/** @description 按海豹表原始順序編碼,0 未持有、1 基礎、2 覺醒、3 真化,只附暱稱,不附玩家 ID 或平台 */
	function generateSealUrl({ himes,eidolons,souls },owned) {
		const url = new URL(SEAL_URL);
		const groups = { fire: "hfi",water: "hwa",wind: "hwi",thunder: "hth",light: "hli",dark: "hda" };
		function setGroup(key,rows,ids,idKey) {
			if (!rows.length || !rows.every(row => Number(row[idKey]) > 0)) throw new Error("海豹表資料異常 " + key);
			const states = rows.map(row => {
				if (row.maka > 0 && ids.has(Number(row.maka))) return "3";
				if (row.awake > 0 && ids.has(Number(row.awake))) return "2";
				return ids.has(Number(row[idKey])) ? "1" : "0";
			});
			url.searchParams.set(key,states.join(""));
		}
		for (const [prefix,key] of Object.entries(groups)) {
			//awake、maka 開頭的圖片是同一格的替換圖,不能另外占一格
			setGroup(key,himes.filter(row => String(row.img_id).startsWith(prefix)),owned.characters,"hime_id");
		}
		const hasImage = row => row.img_id && String(row.img_id).trim();
		setGroup("ei",eidolons.filter(hasImage),owned.summons,"summon_id");
		setGroup("so",souls.filter(hasImage),owned.jobs,"job_id");
		if (owned.name) url.searchParams.set("un",owned.name);
		return url;
	}
	/** @description 同款以武器圖鑑 ID 合計件數,不帶出背包實例 a_weapon_id、編成或其他玩家資料 */
	function groupSealWeapons(weapons) {
		const grouped = new Map();
		const types = { sword: "劍",special_sword: "特殊劍",spear: "槍",ax: "斧",hammer: "鎚",staff: "杖",gun: "銃",bow: "弓",magic_item: "魔導具" };
		for (const weapon of weapons) {
			const id = Number(weapon.weapon_id);
			if (!Number.isSafeInteger(id) || id <= 0) continue;
			const current = grouped.get(id);
			if (current) {
				current.count++;
				continue;
			}
			grouped.set(id,{
				id,name: weapon.name || "武器 #" + id,rare: weapon.rare || "—",
				element: RAID_ELEMENT_NAMES[getRaidElement(weapon.element_type)] ?? "—",
				type: types[weapon.weapon_type] ?? weapon.weapon_type ?? "—",count: 1
			});
		}
		return Array.from(grouped.values()).sort((a,b) => a.id - b.id);
	}
	/**
	 * @description 網站原生網址沒有武器欄位,每次開頁用一組新識別碼交接這一次的武器清單,
	 * 避免不同平台、不同分頁互相覆蓋,網址片段不送給伺服器,接收後即刪除暫存
	 */
	function openSealTab(url,weapons) {
		const token = crypto.randomUUID();
		const key = SEAL_WEAPONS_PREFIX + token;
		url.hash = "pk-weapons=" + token;
		GM_setValue(key,{ expires: Date.now() + SEAL_TRANSFER_MS,weapons });
		try {
			GM_openInTab(url.href,{ active: true,insert: true,setParent: true });
		} catch(error) {
			GM_deleteValue(key);
			throw error;
		}
		//網頁未能載入時也要清掉尚未領取的資料
		setTimeout(() => GM_deleteValue(key),SEAL_TRANSFER_MS);
	}
	/**
	 * @description 將持有的神姬資料轉為檔案下載到本地
	 */
	async function exportOwnedHimeData() {
		try {
			//設置神姬過濾條件
			await _httpClient.post({
				url: `${kh.env.urlRoot}/a_players/me/display_filter/book_chara`,
				json: {rarity: [],element_type: [],character_type: [],proper_weapon_type: []}
			},"unblock");
			//獲取持有的神姬列表
			const charactersRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_characters`,
				json: {display_filter_name: "book_chara",page: 1,per_page: 100000,from_tower: false}
			},"unblock");
			const charas = [];
			if (charactersRes && charactersRes.body && charactersRes.body.data) {
				charactersRes.body.data.forEach(/*收集已持有的神姬 ID*/ function (item) {
					charas.push(item.character_id);
				});
			}
			//查詢神姬
			const himeList = [];
			for (let i = 0; i < charas.length; i++) {
				await sleep(200);
				debugLog("load " + (i+1) + " | " + charas.length)
				const chara = charas[i];
				//查詢神姬詳細資料
				const detailRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_characters/${chara}`},"unblock");
				if (detailRes && detailRes.body) {
					//名稱,稀有度,id
					const himeData = {
						name: detailRes.body.name,
						rare: detailRes.body.rare,
						element: detailRes.body.element_type,
						character_id: detailRes.body.character_id
					};
					himeList.push(himeData);
				}
			}
			//自動轉文字檔並下載
			if (himeList.length === 0) {
				debugLog("No Hime");
				return;
			}
			switch (_language) {
				case 0:exportToJsonFile("MyHimeJP",JSON.stringify(himeList,null,2));break;
				case 1:exportToJsonFile("MyHimeCHT",JSON.stringify(himeList,null,2));break;
				case 2:exportToJsonFile("MyHimeEN",JSON.stringify(himeList,null,2));break;
				default:exportToJsonFile("MyHime",JSON.stringify(himeList,null,2));break;
			}
		} catch (error) {
			debugLog("exportOwnedHimeData: " + error);
		}
	}
	/**
	 * @description 將所有的神姬資料轉為檔案下載到本地
	 */
	async function exportAllHimeData() {
		try{
			const charas = [];
			for (let i = 1; i < 100; i++) {charas.push(i);}//早期編號
			for (let i = 7001; i < 7300; i++) {charas.push(i);}//R
			for (let i = 6001; i < 6400; i++) {charas.push(i);}//SR
			for (let i = 5001; i < 5600; i++) {charas.push(i);}//SSR
			for (let i = 9001; i < 9040; i++) {charas.push(i);}//真化
			//查詢神姬
			const himeMap = {};
			for (let i = 0; i < charas.length; i++) {
				await sleep(500);
				const chara = charas[i];
				try {
					//查詢神姬詳細資料
					const detailRes = await _httpClient.get({url: `${kh.env.urlRoot}/characters/${chara}`},"unblock");
					if (detailRes && detailRes.body) {
						const himeName = detailRes.body.name;//取得神姬名字
						debugLog("load " + (i+1) + " | " + charas.length + ",id = " + chara + "," + himeName);
						let currentData = "";
						switch (_language) {
							case 0:currentData = transformCharaData_jp(detailRes.body);break;
							case 1:currentData = transformCharaData_cht(detailRes.body);break;
							case 2:currentData = transformCharaData_en(detailRes.body);break;
							default:currentData = detailRes.body;break;
						}
						//以名字作為 Key 存入物件
						if (himeMap[himeName]) {debugLog("重複資料: " + himeName + " (" + chara + ")");}
						himeMap[himeName] = currentData;
					}
				} catch (error) {
					debugLog("id(" + chara + "):" + error.toString());
				}
			}
			const himeList = Object.values(himeMap);
			if (himeList.length === 0) {
				debugLog("No Hime");
				return;
			}
			debugLog("hime count: " + himeList.length);
			switch (_language) {
				case 0:
					exportToJsonFile("HimeDataJP","HimeDataJP=" + JSON.stringify(himeList) + ";");
					break;
				case 1:
					exportToJsonFile("HimeDataCHT","HimeDataCHT=" + JSON.stringify(himeList) + ";");
					break;
				case 2:
					exportToJsonFile("HimeDataEN","HimeDataEN=" + JSON.stringify(himeList) + ";");
					break;
				default:
					exportToJsonFile("HimeData","HimeData=" + JSON.stringify(himeList) + ";");
					break;
			}
		} catch (error) {
			debugLog("exportAllHimeData: " + error);
		}
		/**
		 * @description 中文版神姬要儲存的欄位與資訊
		 */
		function transformCharaData_cht(source) {
			if (!source) return null;
			return {
				hime_id: source.character_id ?? "",							//查詢用ID
				name_cht: source.name ?? "",								//名稱
				rarity: source.rare ?? "",									//稀有度
				element: source.element_type ?? "",							//元素屬性
				personality: source.character_type ?? "",					//類型
				weapon_favorite_1: source.proper_weapon?.[0] ?? "",			//得意武器1
				weapon_favorite_2: source.proper_weapon?.[1] ?? "",			//得意武器2
				burst_name_cht: source.burst.name ?? "",					//burst名稱
				burst_effect_cht: source.burst.description ?? "",			//burst描述
				ability_1_name_cht : source.abilities?.[0]?.name ?? "",		//1技名稱
				ability_1_effect_cht : source.abilities?.[0]?.description ?? "",//1技描述
				ability_1_color : source.abilities?.[0]?.category ?? "",	//1技顏色
				ability_1_cooldown: source.abilities?.[0]?.recast ?? 0,		//1技冷卻回合
				ability_2_name_cht : source.abilities?.[1]?.name ?? "",		//2技名稱
				ability_2_effect_cht : source.abilities?.[1]?.description ?? "",//2技描述
				ability_2_color : source.abilities?.[1]?.category ?? "",	//2技顏色
				ability_2_cooldown: source.abilities?.[1]?.recast ?? 0,		//2技冷卻回合
				ability_3_name_cht : source.abilities?.[2]?.name ?? "",		//3技名稱
				ability_3_effect_cht : source.abilities?.[2]?.description ?? "",//3技描述
				ability_3_color : source.abilities?.[2]?.category ?? "",	//3技顏色
				ability_3_cooldown: source.abilities?.[2]?.recast ?? 0,		//3技冷卻回合
				ability_4_name_cht : source.abilities?.[3]?.name ?? "",		//4技名稱
				ability_4_effect_cht : source.abilities?.[3]?.description ?? "",//4技描述
				ability_4_color : source.abilities?.[3]?.category ?? "",	//4技顏色
				ability_4_cooldown: source.abilities?.[3]?.recast ?? 0,		//4技冷卻回合
				assist_1_name_cht : source.assists?.[0]?.name ?? "",		//被動1名稱
				assist_1_effect_cht : source.assists?.[0]?.description ?? "",//被動1說明
				assist_2_name_cht : source.assists?.[1]?.name ?? "",		//被動2名稱
				assist_2_effect_cht : source.assists?.[1]?.description ?? "",//被動2說明
				assist_3_name_cht : source.assists?.[2]?.name ?? "",		//被動3名稱
				assist_3_effect_cht : source.assists?.[2]?.description ?? ""//被動3說明
			};
		}
		/**
		 * @description 英文版神姬要儲存的欄位與資訊
		 */
		function transformCharaData_en(source) {
			if (!source) return null;
			return {
				hime_id: source.character_id ?? "",							//查詢用ID
				name_en: source.name ?? "",									//名稱
				rarity: source.rare ?? "",									//稀有度
				element: source.element_type ?? "",							//元素屬性
				personality: source.character_type ?? "",					//類型
				weapon_favorite_1: source.proper_weapon?.[0] ?? "",			//得意武器1
				weapon_favorite_2: source.proper_weapon?.[1] ?? "",			//得意武器2
				burst_name_en: source.burst.name ?? "",						//burst名稱
				burst_effect_en: source.burst.description ?? "",			//burst描述
				ability_1_name_en : source.abilities?.[0]?.name ?? "",		//1技名稱
				ability_1_effect_en : source.abilities?.[0]?.description ?? "",//1技描述
				ability_1_color : source.abilities?.[0]?.category ?? "",	//1技顏色
				ability_1_cooldown: source.abilities?.[0]?.recast ?? 0,		//1技冷卻回合
				ability_2_name_en : source.abilities?.[1]?.name ?? "",		//2技名稱
				ability_2_effect_en : source.abilities?.[1]?.description ?? "",//2技描述
				ability_2_color : source.abilities?.[1]?.category ?? "",	//2技顏色
				ability_2_cooldown: source.abilities?.[1]?.recast ?? 0,		//2技冷卻回合
				ability_3_name_en : source.abilities?.[2]?.name ?? "",		//3技名稱
				ability_3_effect_en : source.abilities?.[2]?.description ?? "",//3技描述
				ability_3_color : source.abilities?.[2]?.category ?? "",	//3技顏色
				ability_3_cooldown: source.abilities?.[2]?.recast ?? 0,		//3技冷卻回合
				ability_4_name_en : source.abilities?.[3]?.name ?? "",		//4技名稱
				ability_4_effect_en : source.abilities?.[3]?.description ?? "",//4技描述
				ability_4_color : source.abilities?.[3]?.category ?? "",	//4技顏色
				ability_4_cooldown: source.abilities?.[3]?.recast ?? 0,		//4技冷卻回合
				assist_1_name_en : source.assists?.[0]?.name ?? "",			//被動1名稱
				assist_1_effect_en : source.assists?.[0]?.description ?? "",//被動1說明
				assist_2_name_en : source.assists?.[1]?.name ?? "",			//被動2名稱
				assist_2_effect_en : source.assists?.[1]?.description ?? "",//被動2說明
				assist_3_name_en : source.assists?.[2]?.name ?? "",			//被動3名稱
				assist_3_effect_en : source.assists?.[2]?.description ?? ""	//被動3說明
			};
		}
		/**
		 * @description 日文版神姬要儲存的欄位與資訊
		 */
		function transformCharaData_jp(source) {
			if (!source) return null;
			return {
				hime_id: source.character_id ?? "",							//查詢用ID
				name_jp: source.name ?? "",									//名稱
				rarity: source.rare ?? "",									//稀有度
				element: source.element_type ?? "",							//元素屬性
				personality: source.character_type ?? "",					//類型
				weapon_favorite_1: source.proper_weapon?.[0] ?? "",			//得意武器1
				weapon_favorite_2: source.proper_weapon?.[1] ?? "",			//得意武器2
				burst_name_jp: source.burst.name ?? "",						//burst名稱
				burst_effect_jp: source.burst.description ?? "",			//burst描述
				ability_1_name_jp : source.abilities?.[0]?.name ?? "",		//1技名稱
				ability_1_effect_jp : source.abilities?.[0]?.description ?? "",//1技描述
				ability_1_color : source.abilities?.[0]?.category ?? "",	//1技顏色
				ability_1_cooldown: source.abilities?.[0]?.recast ?? 0,		//1技冷卻回合
				ability_2_name_jp : source.abilities?.[1]?.name ?? "",		//2技名稱
				ability_2_effect_jp : source.abilities?.[1]?.description ?? "",//2技描述
				ability_2_color : source.abilities?.[1]?.category ?? "",	//2技顏色
				ability_2_cooldown: source.abilities?.[1]?.recast ?? 0,		//2技冷卻回合
				ability_3_name_jp : source.abilities?.[2]?.name ?? "",		//3技名稱
				ability_3_effect_jp : source.abilities?.[2]?.description ?? "",//3技描述
				ability_3_color : source.abilities?.[2]?.category ?? "",	//3技顏色
				ability_3_cooldown: source.abilities?.[2]?.recast ?? 0,		//3技冷卻回合
				ability_4_name_jp : source.abilities?.[3]?.name ?? "",		//4技名稱
				ability_4_effect_jp : source.abilities?.[3]?.description ?? "",//4技描述
				ability_4_color : source.abilities?.[3]?.category ?? "",	//4技顏色
				ability_4_cooldown: source.abilities?.[3]?.recast ?? 0,		//4技冷卻回合
				assist_1_name_jp : source.assists?.[0]?.name ?? "",			//被動1名稱
				assist_1_effect_jp : source.assists?.[0]?.description ?? "",//被動1說明
				assist_2_name_jp : source.assists?.[1]?.name ?? "",			//被動2名稱
				assist_2_effect_jp : source.assists?.[1]?.description ?? "",//被動2說明
				assist_3_name_jp : source.assists?.[2]?.name ?? "",			//被動3名稱
				assist_3_effect_jp : source.assists?.[2]?.description ?? ""	//被動3說明
			};
		}
	}
	/**
	 * @description 將所有的武器資料轉為檔案下載到本地
	 */
	async function exportAllWeaponData() {
		try {
			const weaponIds = [];
			for (let i = 1; i < 9999; i++) {weaponIds.push(i);}
			const weaponMap = {};
			for (let i = 0; i < weaponIds.length; i++) {
				await sleep(50);
				const weaponId = weaponIds[i];
				try {
					const detailRes = await _httpClient.get({
						url: `${kh.env.urlRoot}/weapons/${weaponId}`
					},"unblock");
					if (detailRes && detailRes.body) {
						const weaponName = detailRes.body.name;
						debugLog("load " + (i+1) + " | " + weaponIds.length + ",id = " + weaponId + "," + weaponName);
						let currentData = "";
						switch (_language) {
							case 0:currentData = transformWeaponData_jp(detailRes.body);break;
							case 1:currentData = transformWeaponData_cht(detailRes.body);break;
							case 2:currentData = transformWeaponData_en(detailRes.body);break;
							default:currentData = detailRes.body;break;
						}
						weaponMap[weaponName] = currentData;
					}
				} catch (error) {
					debugLog("id(" + weaponId + "):" + error.toString());
				}
			}
			const weaponList = Object.values(weaponMap);
			if (weaponList.length === 0) {
				debugLog("No weapon");
				return;
			}
			debugLog("weapons count: " + weaponList.length);
			switch (_language) {
				case 0:
					exportToJsonFile("WeaponDataJP","WeaponDataJP=" + JSON.stringify(weaponList) + ";");
					break;
				case 1:
					exportToJsonFile("WeaponDataCHT","WeaponDataCHT=" + JSON.stringify(weaponList) + ";");
					break;
				case 2:
					exportToJsonFile("WeaponDataEN","WeaponDataEN=" + JSON.stringify(weaponList) + ";");
					break;
				default:
					exportToJsonFile("WeaponData","WeaponData=" + JSON.stringify(weaponList) + ";");
					break;
			}
		} catch(error) {
			debugLog("exportAllWeaponData: " + error);
		}
		/**
		 * @description 中文版武器要儲存的欄位與資訊
		 */
		function transformWeaponData_cht(source) {
			if (!source) return null;
			if (source.can_arouse) {
				return {
					weapon_id: source.weapon_id ?? "",//查詢用ID
					name_cht: source.name ?? "",//名稱
					rarity: source.rare ?? "",//稀有度
					element_type: source.element_type ?? 0,//元素屬性
					weapon_type: source.weapon_type ?? "",//種類
					can_arouse: source.can_arouse ?? false,//終突
					skill_1_name_cht: source.aroused_2_status?.skills?.[0]?.name ?? "",//1技名稱
					skill_1_description_cht: source.aroused_2_status?.skills?.[0]?.description ?? "",//1技描述
					skill_1_type: source.aroused_2_status?.skills?.[0]?.type,//1技類型
					skill_2_name_cht: source.aroused_2_status?.skills?.[0]?.name ?? "",//2技名稱
					skill_2_description_cht: source.aroused_2_status?.skills?.[0]?.description ?? "",//2技描述
					skill_2_type: source.aroused_2_status?.skills?.[0]?.type,//2技類型
					burst_name_cht: source.aroused_2_status?.burst?.name,//爆發名稱
					burst_description_cht: source.aroused_2_status?.burst?.description//爆發描述
				};
			} else {
				return {
					weapon_id: source.weapon_id ?? "",//查詢用ID
					name_cht: source.name ?? "",//名稱
					rarity: source.rare ?? "",//稀有度
					element_type: source.element_type ?? 0,//元素屬性
					weapon_type: source.weapon_type ?? "",//種類
					can_arouse: source.can_arouse ?? false,//終突
					skill_1_name_cht: source.aroused_status?.skills?.[0]?.name ?? "",//1技名稱
					skill_1_description_cht: source.aroused_status?.skills?.[0]?.description ?? "",//1技描述
					skill_1_type: source.aroused_status?.skills?.[0]?.type,//1技類型
					skill_2_name_cht: source.aroused_status?.skills?.[0]?.name ?? "",//2技名稱
					skill_2_description_cht: source.aroused_status?.skills?.[0]?.description ?? "",//2技描述
					skill_2_type: source.aroused_status?.skills?.[0]?.type,//2技類型
					burst_name_cht: source.aroused_status?.burst?.name,//爆發名稱
					burst_description_cht: source.aroused_status?.burst?.description//爆發描述
				};
			}
		}
		/**
		 * @description 英文版武器要儲存的欄位與資訊
		 */
		function transformWeaponData_en(source) {
			if (!source) return null;
			if (source.can_arouse) {
				return {
					weapon_id: source.weapon_id ?? "",//查詢用ID
					name_en: source.name ?? "",//名稱
					rarity: source.rare ?? "",//稀有度
					element_type: source.element_type ?? 0,//元素屬性
					weapon_type: source.weapon_type ?? "",//種類
					can_arouse: source.can_arouse ?? false,//終突
					skill_1_name_en: source.aroused_2_status?.skills?.[0]?.name ?? "",//1技名稱
					skill_1_description_en: source.aroused_2_status?.skills?.[0]?.description ?? "",//1技描述
					skill_1_type: source.aroused_2_status?.skills?.[0]?.type,//1技類型
					skill_2_name_en: source.aroused_2_status?.skills?.[0]?.name ?? "",//2技名稱
					skill_2_description_en: source.aroused_2_status?.skills?.[0]?.description ?? "",//2技描述
					skill_2_type: source.aroused_2_status?.skills?.[0]?.type,//2技類型
					burst_name_en: source.aroused_2_status?.burst?.name,//爆發名稱
					burst_description_en: source.aroused_2_status?.burst?.description//爆發描述
				};
			} else {
				return {
					weapon_id: source.weapon_id ?? "",//查詢用ID
					name_en: source.name ?? "",//名稱
					rarity: source.rare ?? "",//稀有度
					element_type: source.element_type ?? 0,//元素屬性
					weapon_type: source.weapon_type ?? "",//種類
					can_arouse: source.can_arouse ?? false,//終突
					skill_1_name_en: source.aroused_status?.skills?.[0]?.name ?? "",//1技名稱
					skill_1_description_en: source.aroused_status?.skills?.[0]?.description ?? "",//1技描述
					skill_1_type: source.aroused_status?.skills?.[0]?.type,//1技類型
					skill_2_name_en: source.aroused_status?.skills?.[0]?.name ?? "",//2技名稱
					skill_2_description_en: source.aroused_status?.skills?.[0]?.description ?? "",//2技描述
					skill_2_type: source.aroused_status?.skills?.[0]?.type,//2技類型
					burst_name_en: source.aroused_status?.burst?.name,//爆發名稱
					burst_description_en: source.aroused_status?.burst?.description//爆發描述
				};
			}
		}
		/**
		 * @description 日文版武器要儲存的欄位與資訊
		 */
		function transformWeaponData_jp(source) {
			if (!source) return null;
			if (source.can_arouse) {
				return {
					weapon_id: source.weapon_id ?? "",//查詢用ID
					name_jp: source.name ?? "",//名稱
					rarity: source.rare ?? "",//稀有度
					element_type: source.element_type ?? 0,//元素屬性
					weapon_type: source.weapon_type ?? "",//種類
					can_arouse: source.can_arouse ?? false,//終突
					skill_1_name_jp: source.aroused_2_status?.skills?.[0]?.name ?? "",//1技名稱
					skill_1_description_jp: source.aroused_2_status?.skills?.[0]?.description ?? "",//1技描述
					skill_1_type: source.aroused_2_status?.skills?.[0]?.type,//1技類型
					skill_2_name_jp: source.aroused_2_status?.skills?.[0]?.name ?? "",//2技名稱
					skill_2_description_jp: source.aroused_2_status?.skills?.[0]?.description ?? "",//2技描述
					skill_2_type: source.aroused_2_status?.skills?.[0]?.type,//2技類型
					burst_name_jp: source.aroused_2_status?.burst?.name,//爆發名稱
					burst_description_jp: source.aroused_2_status?.burst?.description//爆發描述
				};
			} else {
				return {
					weapon_id: source.weapon_id ?? "",//查詢用ID
					name_jp: source.name ?? "",//名稱
					rarity: source.rare ?? "",//稀有度
					element_type: source.element_type ?? 0,//元素屬性
					weapon_type: source.weapon_type ?? "",//種類
					can_arouse: source.can_arouse ?? false,//終突
					skill_1_name_jp: source.aroused_status?.skills?.[0]?.name ?? "",//1技名稱
					skill_1_description_jp: source.aroused_status?.skills?.[0]?.description ?? "",//1技描述
					skill_1_type: source.aroused_status?.skills?.[0]?.type,//1技類型
					skill_2_name_jp: source.aroused_status?.skills?.[0]?.name ?? "",//2技名稱
					skill_2_description_jp: source.aroused_status?.skills?.[0]?.description ?? "",//2技描述
					skill_2_type: source.aroused_status?.skills?.[0]?.type,//2技類型
					burst_name_jp: source.aroused_status?.burst?.name,//爆發名稱
					burst_description_jp: source.aroused_status?.burst?.description//爆發描述
				};
			}
		}
	}
	/**
	 * @description 將所有的幻獸資料轉為檔案下載到本地
	 */
	async function exportAllSummonData() {
		try {
			const summonsIds = [];
			for (let i = 1; i < 300; i++) {summonsIds.push(i);}
			for (let i = 1000; i < 1100; i++) {summonsIds.push(i);}
			for (let i = 2000; i < 2100; i++) {summonsIds.push(i);}
			for (let i = 5000; i < 5100; i++) {summonsIds.push(i);}
			for (let i = 6000; i < 6200; i++) {summonsIds.push(i);}
			for (let i = 9000; i < 9100; i++) {summonsIds.push(i);}
			for (let i = 9200; i < 9300; i++) {summonsIds.push(i);}
			for (let i = 9500; i < 9600; i++) {summonsIds.push(i);}
			const summonsMap = {};
			for (let i = 0; i < summonsIds.length; i++) {
				await sleep(50);
				const summonId = summonsIds[i];
				try {
					//查詢幻獸詳細資料
					const detailRes = await _httpClient.get({
						url: `${kh.env.urlRoot}/summons/${summonId}`
					},"unblock");
					if (detailRes && detailRes.body) {
						const summonName = detailRes.body.name;//取得幻獸名字
						debugLog("load " + (i+1) + " | " + summonsIds.length + ",id = " + summonId + "," + summonName);
						let currentData = "";
						switch (_language) {
							case 0:currentData = transformSummonnData_jp(detailRes.body);break;
							case 1:currentData = transformSummonnData_cht(detailRes.body);break;
							case 2:currentData = transformSummonnData_en(detailRes.body);break;
							default:currentData = detailRes.body;break;
						}
						summonsMap[summonName] = currentData;
					}
				} catch (error) {
					//debugLog("id(" + summonId + "):" + error.toString());
				}
			}
			const summonList = Object.values(summonsMap);
			if (summonList.length === 0) {
				debugLog("No summon");
				return;
			}
			debugLog("summon count: " + summonList.length);
			switch (_language) {
				case 0:
					exportToJsonFile("SummonDataJP","SummonDataJP=" + JSON.stringify(summonList) + ";");
					break;
				case 1:
					exportToJsonFile("SummonDataCHT","SummonDataCHT=" + JSON.stringify(summonList) + ";");
					break;
				case 2:
					exportToJsonFile("SummonDataEN","SummonDataEN=" + JSON.stringify(summonList) + ";");
					break;
				default:
					exportToJsonFile("SummonData","SummonData=" + JSON.stringify(summonList) + ";");
					break;
			}

		} catch(error) {
			debugLog("exportAllSummonData: " + error);
		}
		/**
		 * @description 中文版幻獸要儲存的欄位與資訊
		 */
		function transformSummonnData_cht(source) {
			if (!source) return null;
			const finalStatus = source.status?.final;
			return {
				summon_id: source.summon_id ?? "",//查詢用ID
				name_cht: source.name ?? "",//名稱
				rarity: source.rare ?? "",//稀有度
				element_type: source.element_type ?? 0,//元素屬性
				can_final_evolve: source.can_final_evolve ?? false,//終突
				attack_name_cht: finalStatus?.attack?.name ?? "",//招喚攻擊名稱
				attack_description_cht: finalStatus?.attack?.description ?? "",//招喚攻擊描述
				attack_turn: finalStatus?.attack?.turn ?? 0,//招喚攻擊冷卻回合
				main_effect_name_cht: finalStatus?.summon_main_effect?.[0]?.name ?? "",//主幻效果名稱
				main_effect_description_cht: finalStatus?.summon_main_effect?.[0]?.description ?? "",//主幻效果描述
				sub_effect_name_cht: finalStatus?.summon_sub_effect?.[0]?.name ?? "",//副幻效果名稱
				sub_effect_description_cht: finalStatus?.summon_sub_effect?.[0]?.description ?? ""//副幻效果描述
			};
		}
		/**
		 * @description 英文版幻獸要儲存的欄位與資訊
		 */
		function transformSummonnData_en(source) {
			if (!source) return null;
			const finalStatus = source.status?.final;
			return {
				summon_id: source.summon_id ?? "",//查詢用ID
				name_en: source.name ?? "",//名稱
				rarity: source.rare ?? "",//稀有度
				element_type: source.element_type ?? 0,//元素屬性
				can_final_evolve: source.can_final_evolve ?? false,//終突
				attack_name_en: finalStatus?.attack?.name ?? "",//招喚攻擊名稱
				attack_description_en: finalStatus?.attack?.description ?? "",//招喚攻擊描述
				attack_turn: finalStatus?.attack?.turn ?? 0,//招喚攻擊冷卻回合
				main_effect_name_en: finalStatus?.summon_main_effect?.[0]?.name ?? "",//主幻效果名稱
				main_effect_description_en: finalStatus?.summon_main_effect?.[0]?.description ?? "",//主幻效果描述
				sub_effect_name_en: finalStatus?.summon_sub_effect?.[0]?.name ?? "",//副幻效果名稱
				sub_effect_description_en: finalStatus?.summon_sub_effect?.[0]?.description ?? ""//副幻效果描述
			};
		}
		/**
		 * @description 日文版幻獸要儲存的欄位與資訊
		 */
		function transformSummonnData_jp(source) {
			if (!source) return null;
			const finalStatus = source.status?.final;
			return {
				summon_id: source.summon_id ?? "",//查詢用ID
				name_jp: source.name ?? "",//名稱
				rarity: source.rare ?? "",//稀有度
				element_type: source.element_type ?? 0,//元素屬性
				can_final_evolve: source.can_final_evolve ?? false,//終突
				attack_name_jp: finalStatus?.attack?.name ?? "",//招喚攻擊名稱
				attack_description_jp: finalStatus?.attack?.description ?? "",//招喚攻擊描述
				attack_turn: finalStatus?.attack?.turn ?? 0,//招喚攻擊冷卻回合
				main_effect_name_jp: finalStatus?.summon_main_effect?.[0]?.name ?? "",//主幻效果名稱
				main_effect_description_jp: finalStatus?.summon_main_effect?.[0]?.description ?? "",//主幻效果描述
				sub_effect_name_jp: finalStatus?.summon_sub_effect?.[0]?.name ?? "",//副幻效果名稱
				sub_effect_description_jp: finalStatus?.summon_sub_effect?.[0]?.description ?? ""//副幻效果描述
			};
		}
	}
	/**
	 * @description 將所有的英靈資料轉為檔案下載到本地
	 */
	async function exportAllSoulData() {
		try {
			const jobIds = [];
			for (let i = 1; i < 70; i++) {jobIds.push(i);}
			const jobMap = {};
			for (let i = 0; i < jobIds.length; i++) {
				await sleep(50);
				const jobId = jobIds[i];
				try {
					//查詢英靈詳細資料
					const detailRes = await _httpClient.get({
						url: `${kh.env.urlRoot}/a_jobs/${jobId}`
					},"unblock");
					if (detailRes && detailRes.body) {
						const jobName = detailRes.body.name;//取得英靈名字
						debugLog("load " + (i+1) + " | " + jobIds.length + ",id = " + jobId + "," + jobName);
						let currentData = "";
						switch (_language) {
							case 0:currentData = transformSoulData_jp(detailRes.body);break;
							case 1:currentData = transformSoulData_cht(detailRes.body);break;
							case 2:currentData = transformSoulData_en(detailRes.body);break;
							default:currentData = detailRes.body;break;
						}

						jobMap[jobName] = currentData;
					}
				} catch (error) {
					//debugLog("id(" + jobId + "):" + error.toString());
				}
			}
			const jobList = Object.values(jobMap);
			if (jobList.length === 0) {
				debugLog("No job");
				return;
			}
			debugLog("job count: " + jobList.length);
			switch (_language) {
				case 0:
					exportToJsonFile("SoulDataJP","SoulDataJP=" + JSON.stringify(jobList) + ";");
					break;
				case 1:
					exportToJsonFile("SoulDataCHT","SoulDataCHT=" + JSON.stringify(jobList) + ";");
					break;
				case 2:
					exportToJsonFile("SoulDataEN","SoulDataEN=" + JSON.stringify(jobList) + ";");
					break;
				default:
					exportToJsonFile("SoulData","SoulData=" + JSON.stringify(jobList) + ";");
					break;
			}
		} catch(error) {
			debugLog("exportAllSoulData: " + error);
		}
		/**
		 * @description 中文版英靈要儲存的欄位與資訊
		 */
		function transformSoulData_cht(source) {
			if (!source) return null;
			return {
				job_id: source.job_id ?? "",//查詢用ID
				name_cht: source.name ?? "",//名稱
				personality: source.type ?? "",//類型
				rank: source.rank ?? "",//階級
				rank_type: source.rank_type ?? "",//階級
				weapon_favorite_1: source.proper_weapon?.[0] ?? "",//得意武器1
				weapon_favorite_2: source.proper_weapon?.[1] ?? "",//得意武器2
				burst_name_cht: source.burst.name ?? "",//burst名稱
				burst_effect_cht: source.burst.description ?? "",//burst描述
				ability_1_name_cht : source.abilities?.[0]?.[0]?.name ?? "",//1技名稱
				ability_1_effect_cht : source.abilities?.[0]?.[0]?.description ?? "",//1技描述
				ability_1_color : source.abilities?.[0]?.[0]?.category ?? "",//1技顏色
				ability_1_cooldown: source.abilities?.[0]?.[0]?.recast ?? 0,//1技冷卻回合
				ability_2_name_cht : source.abilities?.[1]?.[0]?.name ?? "",//2技名稱
				ability_2_effect_cht : source.abilities?.[1]?.[0]?.description ?? "",//2技描述
				ability_2_color : source.abilities?.[1]?.[0]?.category ?? "",//2技顏色
				ability_2_cooldown: source.abilities?.[1]?.[0]?.recast ?? 0,//2技冷卻回合
				ability_3_name_cht : source.abilities?.[2]?.[0]?.name ?? "",//3技名稱
				ability_3_effect_cht : source.abilities?.[2]?.[0]?.description ?? "",//3技描述
				ability_3_color : source.abilities?.[2]?.[0]?.category ?? "",//3技顏色
				ability_3_cooldown: source.abilities?.[2]?.[0]?.recast ?? 0,//3技冷卻回合
				assist_1_name_cht : source.assists?.[0]?.name ?? "",//被動1名稱
				assist_1_effect_cht : source.assists?.[0]?.description ?? "",//被動1說明
				assist_2_name_cht : source.assists?.[1]?.name ?? "",//被動2名稱
				assist_2_effect_cht : source.assists?.[1]?.description ?? "",//被動2說明
				assist_3_name_cht : source.assists?.[2]?.name ?? "",//被動3名稱
				assist_3_effect_cht : source.assists?.[2]?.description ?? ""//被動3說明
			};
		}
		/**
		 * @description 英文版英靈要儲存的欄位與資訊
		 */
		function transformSoulData_en(source) {
			if (!source) return null;
			return {
				job_id: source.job_id ?? "",//查詢用ID
				name_en: source.name ?? "",//名稱
				personality: source.type ?? "",//類型
				rank: source.rank ?? "",//階級
				rank_type: source.rank_type ?? "",//階級
				weapon_favorite_1: source.proper_weapon?.[0] ?? "",//得意武器1
				weapon_favorite_2: source.proper_weapon?.[1] ?? "",//得意武器2
				burst_name_en: source.burst.name ?? "",//burst名稱
				burst_effect_en: source.burst.description ?? "",//burst描述
				ability_1_name_en : source.abilities?.[0]?.[0]?.name ?? "",//1技名稱
				ability_1_effect_en : source.abilities?.[0]?.[0]?.description ?? "",//1技描述
				ability_1_color : source.abilities?.[0]?.[0]?.category ?? "",//1技顏色
				ability_1_cooldown: source.abilities?.[0]?.[0]?.recast ?? 0,//1技冷卻回合
				ability_2_name_en : source.abilities?.[1]?.[0]?.name ?? "",//2技名稱
				ability_2_effect_en : source.abilities?.[1]?.[0]?.description ?? "",//2技描述
				ability_2_color : source.abilities?.[1]?.[0]?.category ?? "",//2技顏色
				ability_2_cooldown: source.abilities?.[1]?.[0]?.recast ?? 0,//2技冷卻回合
				ability_3_name_en : source.abilities?.[2]?.[0]?.name ?? "",//3技名稱
				ability_3_effect_en : source.abilities?.[2]?.[0]?.description ?? "",//3技描述
				ability_3_color : source.abilities?.[2]?.[0]?.category ?? "",//3技顏色
				ability_3_cooldown: source.abilities?.[2]?.[0]?.recast ?? 0,//3技冷卻回合
				assist_1_name_en : source.assists?.[0]?.name ?? "",//被動1名稱
				assist_1_effect_en : source.assists?.[0]?.description ?? "",//被動1說明
				assist_2_name_en : source.assists?.[1]?.name ?? "",//被動2名稱
				assist_2_effect_en : source.assists?.[1]?.description ?? "",//被動2說明
				assist_3_name_en : source.assists?.[2]?.name ?? "",//被動3名稱
				assist_3_effect_en : source.assists?.[2]?.description ?? ""//被動3說明
			};
		}
		/**
		 * @description 日文版英靈要儲存的欄位與資訊
		 */
		function transformSoulData_jp(source) {
			if (!source) return null;
			return {
				job_id: source.job_id ?? "",//查詢用ID
				name_jp: source.name ?? "",//名稱
				personality: source.type ?? "",//類型
				rank: source.rank ?? "",//階級
				rank_type: source.rank_type ?? "",//階級
				weapon_favorite_1: source.proper_weapon?.[0] ?? "",//得意武器1
				weapon_favorite_2: source.proper_weapon?.[1] ?? "",//得意武器2
				burst_name_jp: source.burst.name ?? "",//burst名稱
				burst_effect_jp: source.burst.description ?? "",//burst描述
				ability_1_name_jp : source.abilities?.[0]?.[0]?.name ?? "",//1技名稱
				ability_1_effect_jp : source.abilities?.[0]?.[0]?.description ?? "",//1技描述
				ability_1_color : source.abilities?.[0]?.[0]?.category ?? "",//1技顏色
				ability_1_cooldown: source.abilities?.[0]?.[0]?.recast ?? 0,//1技冷卻回合
				ability_2_name_jp : source.abilities?.[1]?.[0]?.name ?? "",//2技名稱
				ability_2_effect_jp : source.abilities?.[1]?.[0]?.description ?? "",//2技描述
				ability_2_color : source.abilities?.[1]?.[0]?.category ?? "",//2技顏色
				ability_2_cooldown: source.abilities?.[1]?.[0]?.recast ?? 0,//2技冷卻回合
				ability_3_name_jp : source.abilities?.[2]?.[0]?.name ?? "",//3技名稱
				ability_3_effect_jp : source.abilities?.[2]?.[0]?.description ?? "",//3技描述
				ability_3_color : source.abilities?.[2]?.[0]?.category ?? "",//3技顏色
				ability_3_cooldown: source.abilities?.[2]?.[0]?.recast ?? 0,//3技冷卻回合
				assist_1_name_jp : source.assists?.[0]?.name ?? "",//被動1名稱
				assist_1_effect_jp : source.assists?.[0]?.description ?? "",//被動1說明
				assist_2_name_jp : source.assists?.[1]?.name ?? "",//被動2名稱
				assist_2_effect_jp : source.assists?.[1]?.description ?? "",//被動2說明
				assist_3_name_jp : source.assists?.[2]?.name ?? "",//被動3名稱
				assist_3_effect_jp : source.assists?.[2]?.description ?? ""//被動3說明
			};
		}
	}
	/**
	 * @description 改變攻擊動畫的演出速度
	 */
	function applyAnimationSpeed() {
		try {
			kh.PlayerGameConfig.prototype.BATTLE_SPEED_SETTINGS.quick = _animationSpeedFactor;
			debugLog('Animation Speed: ' + _animationSpeedFactor);
			//戰鬥中及時改變
			const battleWorld = kh.createInstance("battleWorld");
			if (battleWorld && battleWorld.battleUI) {
				const gameConfig = kh.createInstance("playerGameConfig");
				if (gameConfig && gameConfig.BATTLE_SPEED_SETTINGS) {
					gameConfig.BATTLE_SPEED_SETTINGS.quick = _animationSpeedFactor;
				}
			}
		} catch(error) {
			debugLog("applyAnimationSpeed: " + error);
		}
	}
	/**
	 * @description 調整 Cocos2d 遊戲速度
	 */
	function applyGlobalTimeScale() {
		try {
			if (typeof cc !== 'undefined' && cc.director && cc.director.getScheduler) {
				cc.director.getScheduler().setTimeScale(_cocosTimeScale);
			}
			debugLog("TimeScale: " + _cocosTimeScale);
		} catch (error) {
			debugLog("applyGlobalTimeScale: " + error);
		}
	}
	/**
	 * @description 調整 Cocos2d 遊戲FPS
	 */
	function applyFPS() {
		try {
			if (typeof cc !== 'undefined' && cc.game && typeof cc.game.setFrameRate === 'function') {
				cc.game.setFrameRate(_cocosFps);
				if (cc.macro) {
					cc.macro.FPS = _cocosFps;
				}
				debugLog("fps: " + _cocosFps);
			}
		} catch (error) {
			debugLog("applyFPS: " + error);
		}
	}
	/**
	 * @description 將救援碼字串發送到資料庫(Firebase)
	 */
	async function sendStringToFirebase(rescueId) {
		if (!_firebaseDbUrl) {
			debugLog("null url");
			return;
		}
		GM_xmlhttpRequest({
			method: "PUT",//覆蓋掉該節點原本的資料
			url: _firebaseDbUrl,
			headers: {
				"Content-Type": "application/json"
			},
			data: JSON.stringify({message: rescueId}),
			onload: function(response) {
				if (response.status === 200) {
					debugLog("[Firebase] successfully:" + rescueId);
				} else {
					debugLog("[Firebase] failed,status code: " + response.status);
				}
			},
			onerror: function(error) {
				debugLog("[Firebase] network request error: " + error);
			}
		});
	}
	/**
	 * @description 從資料庫(Firebase)讀取救援碼字串
	 * @returns {string} 回傳救援碼字串,失敗回傳null
	 */
	async function fetchStringFromFirebase() {
		if (!_firebaseDbUrl) {
			debugLog("null url");
			return null;
		}
		return new Promise(/*為讀取救援碼的請求建立非同步結果*/ (resolve,reject) => {
			GM_xmlhttpRequest({
				method: "GET",
				url: _firebaseDbUrl,
				onload: function(response) {
					if (response.status === 200) {
						try {
							if (response.responseText === "null") {
								resolve(null);
								return;
							}
							const data = JSON.parse(response.responseText);
							const newRescueId = data.message;
							if (newRescueId && newRescueId !== _lastRescueId) {
								_lastRescueId = newRescueId;
								debugLog("[Firebase] received! Content: " + newRescueId);
								resolve(newRescueId);
							} else {
								resolve(null);
							}
						} catch (error) {
							debugLog("[Firebase] Failed: " + error);
							reject(error);
						}
					} else {
						reject(new Error("HTTP Error: " + response.status));
					}
				},
				onerror: function(error) {
					debugLog("[Firebase] Network Error: " + error);
					reject(error);
				}
			});
		});
	}
	/**
	 * @description 取得聖靈藥(AP)與能量種子(BP)的物品ID
	 */
	async function gatItemApBp() {
		try {
			const e = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_items`,
				json: { "type": "cure_evolution",page: 1,per_page: 100 }
			},"unblock");
			if (e && e.body && e.body.data) {
				_ap2ItemId = e.body.data[0].a_item_id;
				_apItemId = e.body.data[1].a_item_id;
				_bp2ItemId = e.body.data[2].a_item_id;
				_bpItemId = e.body.data[3].a_item_id;
				debugLog("gatItemApBp OK");
			}
		} catch(error) {
			debugLog("gatItemApBp: " + error);
		}
	}
	/**
	 * @description 取得當前的AP與BP,不足自動補給
	 */
	async function refillApBpIfNeeded() {
		try {
			const pointsRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_players/me/quest_points`},"unblock");
			const points = pointsRes?.body?.quest_points;
			if (points) {
				if (points.ap < 100) {
					await increaseAP();
				} else if (points.bp < 10) {
					await increaseBP();
				}
			} else {
				debugLog("refillApBpIfNeeded no quest points");
			}
		} catch(error) {
			debugLog("refillApBpIfNeeded: " + error);
		}
	}
	/**
	 * @description 取得當前的AP,不足自動補給
	 */
	async function refillApIfNeeded() {
		try {
			const apRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_players/me/quest_points`},"unblock");
			const apItemCount = apRes.body.quest_points.ap;
			if (apItemCount < 100) await increaseAP();
		} catch(error) {
			debugLog("refillApIfNeeded: " + error);
		}
	}
	/**
	 * @description 消耗小聖靈藥增加AP
	 */
	async function increaseAP(count = 5) {
		try {
			await kh.createInstance("apiAItems").useItem(_apItemId,count);
			debugLog("increase AP: " + count);
		} catch (error) {
			debugLog("increaseAP: " + error);
		}
	}
	/**
	 * @description 取得當前的BP,不足自動補給
	 */
	async function refillBpIfNeeded() {
		try {
			const bpRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_players/me/quest_points`},"unblock");
			const bpItemCount = bpRes.body.quest_points.bp;
			if (bpItemCount < 10) await increaseBP();
		} catch(error) {
			debugLog("refillBpIfNeeded: " + error);
		}
	}
	/**
	 * @description 消耗能量種子增加BP
	 */
	async function increaseBP(count = 10) {
		try {
			await kh.createInstance("apiAItems").useItem(_bpItemId,count);
			debugLog("increase BP: " + count);
		} catch (error) {
			debugLog("increaseBP: " + error);
		}
	}
	/**
	 * @description 首次進入一般或活動 Raid 時,透過功績指令實例取得共用原型,套用功績分頁的四項時間
	 */
	async function battleRaidPointsDelay() {
		try {
			//取得一次即可,後續面板變更會直接更新同一個原型,無須每次進場都建立指令實例
			if (_raidPointsPrototype || !_animationDelays) return;
			if (_questType === "raid" || _questType === "raid_event") {
				const bcrrp = kh.createInstance("BattleCommandReceiveRaidPoints");
				if (bcrrp) {
					_raidPointsPrototype = Object.getPrototypeOf(bcrrp);
					//只補上先前尚未取得原型的功績設定,包含首次進入 Raid 之前已儲存的修改
					applyAnimationDelays(true);
					debugLog("hook BattleCommandReceiveRaidPoints ok");
				} else {
					debugLog("no BattleCommandReceiveRaidPoints!");
				}
			}
		} catch (error) {
			debugLog("battleRaidPointsDelay: " + error);
		}
	}
	/**
	 * @description 自動傳送支援,進場時發送支援會導致所有人卡頓,越多人發越卡
	 */
	async function battleSendHelp(loop) {
		try {
			if (_enemyLevel <= _raidHelpLevel) return;

			const questInfo = kh.createInstance("questInfo");
			if (questInfo._isOwnRaid) {
				const rescueId = await battleGetRescueId();//救援碼
				assertBattleLoopActive(loop);
				if (rescueId) {
					_lastRescueId = rescueId;
					await robotRun("BattleRescue");
					assertBattleLoopActive(loop);
				}
				//自己的場子,根據UI選擇設定發送對象
				let toUnion = false;
				let toFriends = false;
				let toAll = false;
				switch (_myHelpTarget) {
					case "union":toUnion = true;break;
					case "friend":toFriends = true;break;
					case "unf":toUnion = true;toFriends = true;break;
					case "all":toAll = true;toFriends = true;toUnion = true;break;
					default: return;
				}
				await _httpClient.post({
					url: `${kh.env.urlRoot}/a_battles/${_battleId}/help_request`,
					json: {quest_type: _questType,to_all: toAll,to_friends: toFriends,to_union_members: toUnion}
				},"unblock");
			} else if (questInfo._isJoinedRaid) {
				//別人的場子,根據UI選擇設定發送對象
				let toUnion = false;
				let toFriends = false;
				let toAll = false;
				switch (_othersHelpTarget) {
					case "union":toUnion = true;break;
					case "friend":toFriends = true;break;
					case "unf":toUnion = true;toFriends = true;break;
					case "all":toAll = true;toFriends = true;toUnion = true;break;
					default: return;
				}
				await _httpClient.post({
					url: `${kh.env.urlRoot}/a_battles/${_battleId}/help_request`,
					json: {quest_type: _questType,to_all: toAll,to_friends: toFriends,to_union_members: toUnion}
				},"unblock");
			}
		} catch(error) {
			if (!loop.controller.signal.aborted) debugLog("battleSendHelp: " + error);
		}
	}
	/**
	 * @description 多人戰鬥中傳送貼圖,可以取得小聖靈藥
	 */
	async function battleSendStamp() {
		try {
			const apiBattle = _battleWorld?.backendAPI;
			if(!apiBattle) return;
			//隨機貼圖
			const stampNum = Math.floor(Math.random() * 10);
			apiBattle.postStamp(_questType,stampNum);
		} catch(error) {
			debugLog("BattleSendStamp: " + error);
		}
	}
	/**
	 * @description 獲取本場多人戰鬥的救援碼
	 */
	async function battleGetRescueId() {
		let result = "";
		try {
			if (_questType === "raid" || _questType === "event_raid"){
				const apiBattle = _battleWorld?.backendAPI;
				if(!apiBattle) return "";
				const rescueIdRes = await apiBattle.postRescueId(_questType);
				result = rescueIdRes.body.rescue_code;
			}
		} catch(error) {
			debugLog("GetRescueId: " + error);
		}
		return result;
	}
	/**
	 * @description 依目前 Raid 的戰鬥 ID 取得或初始化戰況資料
	 */
	function getRaidOverviewData(scene) {
		if (scene?.getQuestType?.() !== "raid") return null;
		const battleId = scene.getBattleId();
		if (_raidOverviewData?.battleId !== battleId) {
			_raidOverviewData = { battleId,ranking: null,rankingReads: 0,activePlayers: new Map(),playerNames: new Map() };
		}
		return _raidOverviewData;
	}
	/**
	 * @description 將數字或十進位數字字串讀成非負的安全整數
	 */
	function readRaidNumber(value) {
		const number = typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value;
		return Number.isSafeInteger(number) && number >= 0 ? number : null;
	}
	/**
	 * @description 儲存目前戰鬥最新收到的原生排行名單
	 */
	async function observeRaidRanking(scene,rankingResult) {
		try {
			const data = getRaidOverviewData(scene);
			if (!data) return;
			const read = ++data.rankingReads;
			const response = await rankingResult;
			if (cc.director.getRunningScene() !== scene || read < (data.ranking?.read ?? 0) ||
				!Array.isArray(response?.body)) return;

			const players = response.body
				.filter(/*排除缺少玩家物件的排行資料列*/ player => player && typeof player === "object")
				.map(/*整理排行列的玩家 ID、暱稱與自身標記*/ player => ({
					id: readRaidNumber(player.a_player_id ?? player.player_id),
					name: typeof player.player_name === "string" ? player.player_name.trim() : "",
					isMine: player.is_mine === true || player.is_mine === 1
				}));
			data.ranking = { read,players };
		} catch(error) {
			debugLog("observeRaidRanking: " + error);
		}
	}
	/**
	 * @description 優先從當前 Raid 場景取得自己的玩家 ID
	 */
	function getRaidSelfId(scene) {
		return readRaidNumber(scene._raidParticipantAPlayerId) || readRaidNumber(_playerId);
	}
	/**
	 * @description 從 Raid 事件的發送者資料、表情或戰鬥紀錄辨識暱稱
	 */
	function readRaidActivityName(data,playerId,knownName) {
		const messages = Array.isArray(data.messages) ? data.messages : [];
		const scenario = Array.isArray(data.scenario) ? data.scenario : [];
		//ActionData.getLogMessage() 會把 message1 當作紀錄第一行
		const scenarioLogs = scenario.map(/*將戰鬥場景內的動作轉成可查找暱稱的紀錄資料*/ action => {
			if (action?.cmd === "message") {
				return { line_1_action: action.message1,from_player_info: action.from_player_info };
			}
			return action?.raid_message;
		});
		const matchingSender = [...messages.map(/*從 Raid 訊息項目取出內層訊息內容*/ item => item?.message),...scenarioLogs]
			.map(/*讀取每則 Raid 訊息的發送者資料*/ message => message?.from_player_info)
			.find(/*尋找與事件玩家 ID 相符且具有暱稱的發送者*/ sender => readRaidNumber(sender?.a_player_id) === playerId &&
				typeof sender.name === "string" && sender.name.trim());
		//單一表情訊息有時只附暱稱,沿用該事件的發送者 ID
		const stamp = messages.length === 1 && messages[0]?.type === "stamp" ? messages[0].message?.from_player_info : null;
		const sender = matchingSender ?? (stamp?.a_player_id == null ? stamp : null);
		const name = typeof sender?.name === "string" ? sender.name.trim() : "";
		if (name || knownName) return name || knownName;

		const logs = messages.filter(/*挑出屬於戰鬥紀錄的訊息*/ item => item?.type === "log").map(/*取出戰鬥紀錄訊息的內容*/ item => item.message).concat(scenarioLogs);
		const names = new Set();
		for (const log of logs) {
			const senderId = readRaidNumber(log?.from_player_info?.a_player_id);
			const title = log?.line_1_action;
			if ((senderId && senderId !== playerId) || typeof title !== "string") continue;
			const nickname = title.trim().match(/^(.+?)(?:['’]s party|的隊伍)\s*[:：]?$/i)?.[1].trim();
			if (nickname) names.add(nickname);
		}
		//同一個事件若帶有多個隊伍暱稱,保留 ID 顯示
		return names.size === 1 ? names.values().next().value : "";
	}
	/**
	 * @description 記錄 Raid 玩家的最新活動時間並儲存可辨識的暱稱
	 */
	function recordRaidActivity(loop,data) {
		const playerId = readRaidNumber(data?.publisher_a_player_id);
		if (!playerId || playerId === getRaidSelfId(loop.scene)) return;

		const { activePlayers,playerNames } = loop.raidOverview.data;
		const knownName = playerNames.get(playerId);
		const name = readRaidActivityName(data,playerId,knownName);
		if (name && name !== knownName) playerNames.set(playerId,name);
		activePlayers.delete(playerId);
		activePlayers.set(playerId,Date.now());
	}
	/**
	 * @description 依原生排行或近期活動整理 Raid 面板要顯示的玩家
	 */
	function getRaidOverviewPlayers(loop) {
		const { ranking,activePlayers,playerNames } = loop.raidOverview.data;
		const selfId = getRaidSelfId(loop.scene);
		const self = { id: selfId,name: _playerNickname || "我",isMine: true };
		if (!ranking) {
			const recentPlayers = [...activePlayers.keys()].reverse()
				.filter(/*從近期活動名單排除已另外加入的自己*/ id => id !== selfId)
				.slice(0,RAID_OVERVIEW_ROWS_PER_COLUMN - 1)
				.map(/*將近期活躍玩家的 ID 及暱稱轉成面板資料列*/ id => ({ id,name: playerNames.get(id) || "",isMine: false }));
			return [self,...recentPlayers];
		}

		const knownIdsByName = new Map();
		for (const [id,name] of playerNames) {
			if (id !== selfId) knownIdsByName.set(name,knownIdsByName.has(name) ? null : id);
		}
		const rankedNameCounts = new Map();
		const rankedIds = new Set();
		for (const player of ranking.players) {
			rankedNameCounts.set(player.name,(rankedNameCounts.get(player.name) || 0) + 1);
			if (player.id) rankedIds.add(player.id);
		}
		const selfIndex = ranking.players.findIndex(/*找出排行中對應自己的資料列*/ player => player.isMine || (selfId && player.id === selfId));
		const players = ranking.players.map(/*沿用原生排行列的順序並補上可配對的玩家資訊*/ (player,index) => {
			const isMine = index === selfIndex;
			//排行沒附 ID 時,只補上能在同一場 Raid 唯一配對的暱稱
			const knownId = rankedNameCounts.get(player.name) === 1 ? knownIdsByName.get(player.name) : null;
			const nameMatchId = rankedIds.has(knownId) ? null : knownId;
			const id = player.id || (isMine ? selfId : nameMatchId);
			const name = player.name || (isMine ? self.name : playerNames.get(id)) || "";
			return { id,name,isMine };
		});
		if (selfIndex === -1) players.push(self);
		return players;
	}

	/**
	 * @description 更新目前 Raid 的玩家名單、排序和自身標示
	 */
	function updateRaidOverview(loop,battleWorld) {
		const overview = loop.raidOverview;
		if (!overview || battleWorld !== loop.battleWorld) return;

		try {
			const { activePlayers } = overview.data;
			const cutoff = Date.now() - RAID_ACTIVITY_WINDOW_MS;
			for (const [playerId,lastSeen] of activePlayers) {
				if (lastSeen < cutoff) activePlayers.delete(playerId);
			}
			if (!overview.panel) {
				const layer = battleWorld.UIBackLayer;
				if (!_isRaidOverviewEnabled || !layer) return;
				const panel = new cc.Node();
				panel.setName("raidOverview");
				layer.addChild(panel);
				overview.panel = panel;
			}
			const panel = overview.panel;
			if (panel.isVisible() !== _isRaidOverviewEnabled) {
				panel.setVisible(_isRaidOverviewEnabled);
			}
			if (!_isRaidOverviewEnabled) return;

			const rows = getRaidOverviewPlayers(loop).map(/*將玩家資訊格式化為顯示文字與自身顏色標記*/ ({ id,name,isMine }) => ({
				text: name && id ? `${name}(${id})` : name || (id ? `#${id}` : "玩家"),
				isMine
			}));
			if (rows.length === overview.rows.length &&
				rows.every(/*比較目前與上次顯示的資料列,判斷是否需要重繪*/ (row,index) => row.text === overview.rows[index].text && row.isMine === overview.rows[index].isMine)) return;

			let x = 4;
			let columnWidth = 0;
			for (const [index,row] of rows.entries()) {
				const rowInColumn = index % RAID_OVERVIEW_ROWS_PER_COLUMN;
				if (index > 0 && rowInColumn === 0) {
					x += columnWidth + 16;
					columnWidth = 0;
				}
				let label = overview.labels[index];
				if (!label) {
					label = new ccui.Text();
					label.setFontSize(12);
					label.setFontName("GameFont");
					label.setAnchorPoint(0,0);
					label.enableOutline(cc.color.BLACK,2);
					panel.addChild(label);
					overview.labels[index] = label;
				}
				const previous = overview.rows[index];
				if (previous?.text !== row.text) label.setText(row.text);
				if (previous?.isMine !== row.isMine) label.setTextColor(row.isMine ? cc.color(100,200,255) : cc.color.WHITE);
				label.setPosition(x,460 - rowInColumn * 20);
				label.setVisible(true);
				columnWidth = Math.max(columnWidth,label.getContentSize().width);
			}
			for (const label of overview.labels.slice(rows.length)) {
				label.setVisible(false);
			}
			overview.rows = rows;
		} catch(error) {
			debugLog("updateRaidOverview: " + error);
		}
	}
	/**
	 * @description 發送救援討伐 (Raid level 90以下可用,戰鬥5分鐘以上有效)
	 */
	async function battleReliefSubjugation() {
		try {
			const apiBattle = _battleWorld?.backendAPI;
			if(apiBattle) {
				debugLog("Run Relief Subjugation!");
				await apiBattle.postReliefSubjugation(_questType);
			} else {
				debugLog("no battle World");
			}
		} catch(error) {
			debugLog("battleReliefSubjugation: " + error);
		}
	}
	/**
	 * @description 指定攻擊目標
	 * @param {number} index - 目標索引
	 */
	async function battleSelectEnemy(index) {
		try {
			const statusBar = _battleWorld?.enemyStatusBarList?.[index];
			if (!statusBar) return;
			statusBar._targetEnemy(statusBar,2);
		} catch (error) {
			debugLog("battleSelectEnemy: " + error);
		}
	}
	/** @description 原生紅、綠 AUTO 或腳本戰法都算自動,開場設定只負責選模式,不能代表當下正在自動戰鬥 */
	function isAutomaticBattle(battleWorld) {
		if (_autoAttackEnabled) return true;
		const state = battleWorld.autoScenarioHandler?._stateHandler?.getViewState?.()?.STATE;
		return state === 1 || state === 2;
	}
	/** @description 原生重整或卸載已經開始時,停止送出戰鬥指令,等待下一個場景接手 */
	function isBattleTransitioning(battleWorld) {
		return battleWorld.isReloaded?.() || battleWorld.isNextReloaded?.() || battleWorld.isDisposed?.();
	}
	//原生死亡演出、過關、Next 與結算切場會依序發生,只在首次進入下一步時重新給予演出時間
	const BATTLE_FINISH = { dead: 1,cleared: 2,next: 3,ready: 4,result: 5 };
	/**
	 * @description Die 會先將 HP 歸零、停用 Reload,播完才把敵方欄位換成 {}
	 * Win 則可能已設勝利旗標,敵方物件還留在畫面上,兩種狀況都要監控,不能只檢查陣列長度
	 */
	function getBattleFinishStep(battleWorld) {
		const { stage,battleUI,enemyList } = battleWorld;
		const panel = battleUI?.CenterPanel;
		if (!stage || !panel?.BUTTONS || stage.isStageLost?.() || panel._visibleButton === panel.BUTTONS.REVIVE) return 0;
		if (panel._visibleButton === panel.BUTTONS.NEXT) {
			return battleUI.NextButton?._widget?.isEnabled?.() ? BATTLE_FINISH.ready : BATTLE_FINISH.next;
		}
		if (stage.isStageWon?.()) return BATTLE_FINISH.cleared;
		const remaining = stage.getRemainingEnemyCount?.();
		if (remaining > 0 || !Array.isArray(enemyList)) return 0;
		let defeated = remaining === 0;
		for (const enemy of enemyList) {
			if (!enemy) continue;
			const hp = enemy.hp ?? enemy._avatarData?.hp;
			if (hp == null && !Object.keys(enemy).length) continue;
			//只要還有活敵或尚未讀到有效 HP,就不以全滅為由解除重整按鈕的限制
			if (hp !== 0 && hp !== "0") return 0;
			defeated = true;
		}
		if (stage.isStageCleared?.()) return BATTLE_FINISH.cleared;
		//載入中的空陣列缺乏全滅證據,須有零血、剩餘數為零或遊戲確認已無敵人
		return defeated || battleWorld._hasEnemies?.() === false ? BATTLE_FINISH.dead : 0;
	}
	/** @description 一般戰鬥與勝利等待都排除我方全滅、敗北、復活和 Raid 時間到 */
	function canRecoverBattle(battleWorld,finishing = false) {
		const { stage,battleUI,characterList } = battleWorld;
		const panel = battleUI?.CenterPanel;
		if (!stage || !panel?.BUTTONS || stage.isStageLost?.() || battleWorld.raidInfo?.checkTimeup?.() ||
			panel._visibleButton === panel.BUTTONS.REVIVE) return false;
		if (!finishing && (stage.isStageCleared?.() || stage.isStageWon?.() || panel._visibleButton === panel.BUTTONS.NEXT)) return false;
		return characterList?.some(member => (member?.hp ?? member?._avatarData?.hp) > 0);
	}
	/** @description 只移除這個場景登記的回呼,不影響遊戲自己及其他功能的監聽 */
	function unbindBattleProgress(loop) {
		const watch = loop.watch;
		if (!watch.onActionEnd) return;
		try {
			loop.battleWorld.removeActionEndEventCallback?.(watch.onActionEnd);
		} catch(error) {
			debugLog("removeActionEndEventCallback: " + error);
		}
		watch.onActionEnd = null;
	}
	/** @description 同一場景更換 battleWorld 時重新綁定,原生事件也會收到其他 Raid 玩家的行動,只通知下一輪提早核對 */
	function bindBattleProgress(loop,battleWorld) {
		unbindBattleProgress(loop);
		loop.battleWorld = battleWorld;
		const watch = loop.watch;
		watch.since = null;
		watch.snapshot = null;
		watch.finishStep = 0;
		if (!battleWorld.addActionEndEventCallback) return;
		//遊戲會等所有 callback 結束,這裡不執行非同步操作,也不直接刷新閒置計時
		const onActionEnd = () => {
			if (watch.onActionEnd === onActionEnd && !loop.controller.signal.aborted) watch.dirty = true;
		};
		try {
			battleWorld.addActionEndEventCallback(onActionEnd,loop);
			watch.onActionEnd = onActionEnd;
		} catch(error) {
			debugLog("addActionEndEventCallback: " + error);
		}
	}
	/**
	 * @description 比較我方結算後的資料,只看階段、回合、前排狀態及實際剩餘冷卻
	 * Raid 廣播也會改動敵方 HP、時間戳記；重送攻擊、佇列增減也不能證明指令已成功
	 * 沒有收到事件時每秒補查,重整前和工作逾時時再確認一次,以免剛完成的行動被誤判
	 */
	function sampleBattleProgress(loop,battleWorld,now,force = false) {
		const { watch,recovery } = loop;
		if (!force && !watch.dirty && now < watch.nextSample) return;
		watch.dirty = false;
		watch.nextSample = now + 1000;
		const stage = Number(battleWorld.stage._currentStage);
		const turn = Number(battleWorld.turn?.turnNumber);
		const status = battleWorld.battleStatus;
		const members = battleWorld.characterList.map(member => member &&
			[member.id,member.hp ?? member._avatarData?.hp,member.burst ?? member._avatarData?.burst]);
		const snapshot = JSON.stringify([members,status?._abilityTurns,status?._summonTurns]);
		//同場重載可能先看到第 0 回合,再恢復原值,只認列向前推進的階段與回合,換階段才重新記回合
		const nextStage = Number.isFinite(stage) && recovery.stage != null && stage > recovery.stage;
		const nextTurn = Number.isFinite(turn) && recovery.turn != null && turn > recovery.turn;
		const advanced = nextStage || nextTurn || (watch.snapshot !== null && snapshot !== watch.snapshot);
		if (Number.isFinite(stage) && (recovery.stage == null || nextStage)) recovery.stage = stage;
		if (nextStage) recovery.turn = null;
		if (Number.isFinite(turn) && (recovery.turn == null || nextTurn)) recovery.turn = turn;
		watch.snapshot = snapshot;
		if (advanced) {
			watch.since = now;
			recovery.attempts = 0;
		}
	}
	/**
	 * @description 所有腳本重整共用同一入口,原本的召喚換階段、技能失同步修復仍可單獨使用
	 * _onReload() 沒有完成通知,先上鎖再呼叫,場景未切換時,鎖到期仍能監控,不能每輪重送
	 */
	function requestBattleReload(loop,battleWorld,reason,finishing = false) {
		if (loop.controller.signal.aborted || !isCurrentBattleLoop(loop) || loop.battleWorld !== battleWorld ||
			isBattleTransitioning(battleWorld) || !isAutomaticBattle(battleWorld) || !canRecoverBattle(battleWorld,finishing)) return false;
		const { recovery,watch } = loop;
		const now = performance.now();
		if (now < watch.lockUntil || now - recovery.lastReload < BATTLE_WATCHDOG.cooldown ||
			recovery.attempts >= BATTLE_WATCHDOG.maxAttempts) return false;
		//原生按鈕會操作當下的 battleWorld,不能讓舊工作在換階段後重整新世界
		if (kh.createInstance("battleWorld") !== battleWorld) return false;
		const button = battleWorld.battleUI.ReloadButton;
		const canPress = typeof button?._onReload === "function" && button._widget?.isEnabled?.() !== false;
		//Die / Win 演出會停用 Reload,只有勝利等待已逾時,才允許直接走按鈕原本的 reloadBattle(false)
		if (!canPress && !(finishing && typeof battleWorld.reloadBattle === "function")) return false;
		watch.lockUntil = now + BATTLE_WATCHDOG.lock;
		recovery.lastReload = now;
		recovery.attempts++;
		debugLog("戰鬥重整 " + recovery.attempts + "/" + BATTLE_WATCHDOG.maxAttempts + "," + reason);
		try {
			Promise.resolve(canPress ? button._onReload() : battleWorld.reloadBattle(false)).catch(error => debugLog("battleReload: " + error));
		} catch(error) {
			debugLog("battleReload: " + error);
		}
		if (recovery.attempts === BATTLE_WATCHDOG.maxAttempts) debugLog("重整已達上限,等候戰鬥有新進度");
		return true;
	}
	/** @description 依目前等待的動作給予不同寬限,按鈕被演出隱藏時保留較長的時間 */
	function getBattleIdlePhase(loop,battleWorld) {
		if (loop.openingState !== "done") return "opening";
		const panel = battleWorld.battleUI.CenterPanel;
		if (panel._visibleButton === panel.BUTTONS.NONE || battleWorld.scenarioPlayer?._channels?.default?.isPlaying) return "animation";
		if (battleWorld.bufferedInputController?.getLength?.() > 0) return "queue";
		return isAttackButtonReady(battleWorld) ? "attack" : "idle";
	}
	/**
	 * @description 每輪出手前檢查,逾時時也走同一套規則,回傳 true 表示本輪先暫停下指令
	 * 手動期間不累積閒置時間,重新開啟 AUTO 或防卡後從當下計時,不因切換開關而清空重試次數
	 */
	function checkBattleIdle(loop,battleWorld,timeoutReason) {
		const { watch } = loop;
		const now = performance.now();
		try {
			if (now < watch.lockUntil || isBattleTransitioning(battleWorld)) return true;
			const step = loop.ending ? BATTLE_FINISH.result : getBattleFinishStep(battleWorld);
			//一旦全滅就停止尚未完成的開場工作,Next 仍由原來的戰鬥流程處理
			if (step) {
				loop.openingController?.abort();
				if (loop.openingState === "pending") loop.openingState = "done";
			}
			const stage = battleWorld.stage._currentStage;
			if (!step || watch.finishStage !== stage) {
				if (watch.finishStep) watch.since = null;
				watch.finishStep = 0;
				watch.finishStage = stage;
			}
			if (step > watch.finishStep) {
				watch.finishStep = step;
				watch.since = now;
			}
			if (!_autoReloadEnabled || !isAutomaticBattle(battleWorld) || !canRecoverBattle(battleWorld,!!step)) {
				watch.since = null;
				return false;
			}
			//從背景分頁恢復時只計算排程後多等的時間,不把慢速戰鬥操作誤當成背景暫停
			if (watch.since === null || (!timeoutReason && now - watch.scheduledAt > BATTLE_WATCHDOG.attack)) {
				watch.since = now;
				watch.dirty = true;
			}
			if (step) {
				//不沿用攻擊時累積的閒置,也不讓反覆按 Next、Raid 廣播或按鈕閃動無限延後重整
				if (now - watch.since < BATTLE_WATCHDOG.animation) return false;
				const reason = loop.ending ? "勝利後結算未切場" : step >= BATTLE_FINISH.next ? "Next 未切場" : "敵方全滅後演出停滯";
				return requestBattleReload(loop,battleWorld,reason,true);
			}
			const phase = getBattleIdlePhase(loop,battleWorld);
			//演出結束後給下一次操作寬限；如果一直切換演出且我方完全沒有進度,仍受演出總期限限制
			if (watch.phase === "animation" && phase !== "animation") watch.afterAnimation = now;
			watch.phase = phase;
			const limit = BATTLE_WATCHDOG[phase];
			const due = now - watch.since >= limit;
			sampleBattleProgress(loop,battleWorld,now,!!timeoutReason || due);
			if (loop.openingState === "running" && !timeoutReason) return false;
			if (now - watch.since < limit) return false;
			if (now - watch.afterAnimation < limit && now - watch.since < BATTLE_WATCHDOG.animation) return false;
			return requestBattleReload(loop,battleWorld,timeoutReason || "閒置 " + phase);
		} catch(error) {
			//原生狀態暫時讀不到時略過防卡,不讓額外的進度檢查阻止戰鬥決策
			watch.since = null;
			debugLog("checkBattleIdle: " + error);
			return false;
		}
	}
	/**
	 * @description 設定自動攻擊模式
	 * @param {number} targetState - 0:手動,1:綠自動,2:紅自動
	 */
	async function setBattleAutoState(targetState) {
		try {
			const autoButton = _battleWorld?.battleUI?.AutoButton;
			if (!autoButton) return;
			//與戰鬥監控讀取同一個 AUTO 狀態,避免新建的狀態處理器與畫面不一致
			const currentState = _battleWorld.autoScenarioHandler?._stateHandler?.getViewState?.()?.STATE ??
				kh.createInstance("AutoScenarioStateHandler")?.getViewState()?.STATE;
			if (![0,1,2].includes(currentState)) return;
			//計算點擊次數
			const clicksNeeded = (targetState - currentState + 3) % 3;
			for (let i = 0; i < clicksNeeded; i++) {
				autoButton._onTouchEvent(autoButton._widget,ccui.Widget.TOUCH_ENDED);
			}
		} catch (error) {
			debugLog("setBattleAutoState: " + error);
		}
	}
	/** @description PUBLIC、FREE MAN、救援碼與自開 Raid 都記下本場的敵方資料,場次編號只防止沿用上一場 */
	function rememberRaidPair(battleId,element,level) {
		const pair = getRaidPair(element,level);
		_raidBattlePair = battleId != null && pair ? { battleId: String(battleId),...pair } : null;
	}
	/** @description 手動進場、再次挑戰或重載時,依本場的關卡分類及敵人資料判定,不使用我方的推薦屬性 */
	function getBattleRaidPair(scene) {
		const battleId = String(_battleId);
		if (_raidBattlePair?.battleId === battleId) return _raidBattlePair;
		const params = scene?._sceneNavigate?.getRouterParams?.() ?? scene?.routerParams;
		const sameBattle = params?.a_battle_id == null || String(params.a_battle_id) === battleId;
		const element = sameBattle ? getRaidElement(params?.quest_sub_category) : undefined;
		return getRaidPair(element ?? _enemyElement,_enemyLevel);
	}
	/**
	 * @description 只在新戰鬥開場讀取一次目前平台的設定,維持原狀時不點 AUTO,遊戲中的手動切換也不會被覆蓋
	 */
	async function battleAdjustAutoState(scene) {
		try {
			const raid = _questType === "raid" ? getBattleRaidPair(scene) : null;
			const row = getBattleAutoModeRow(_questType,raid?.level ?? _enemyLevel,_unionLevel,raid?.element);
			const mode = readBattleAutoMode(row,gameStorage.getValue("battleAutoModes"));
			//自訂優先沿用原本的開關判斷,未開自動攻擊時,高等 Raid 改用紅自動,單人關卡維持原狀
			const target = mode ?? (_autoAttackEnabled ? 0 : row.state ?? -1);
			if (target !== -1) await setBattleAutoState(target);
		} catch(error) {
			debugLog("battleAdjustAutoState: " + error);
		}
	}
	/**
	 * @description 依據敵人名稱比對關鍵字並回傳對應元素屬性
	 * @param {String} enemyName - 敵人名稱
	 */
	function getElementByEnemyName(enemyName) {
		//敵人名稱與屬性的關鍵字
		const ENEMY_ELEMENT_KEYWORDS = {
			flame: ["炎","火","PB01","茨木童子","Fire"],
			water: ["氷","水","PB02","牛鬼","Aqua"],
			wind: ["風","PB03","天邪鬼","Wind"],
			thunder: ["雷","PB04","大嶽丸","Bolt"],
			darkness: ["闇","PB06","両面宿儺","Dark"],
			light: ["光","PB05","酒呑童子","Ray"],
			phantom: ["幻","ロキ","オク","洛基","歐柯"]
		};
		for (const [element,keywords] of Object.entries(ENEMY_ELEMENT_KEYWORDS)) {
			//只要符合其中一個關鍵字就回傳該屬性
			if (keywords.some(/*判斷敵人名稱是否包含這個屬性的關鍵字*/ keyword => enemyName.includes(keyword))) {
				return element;
			}
		}
		return "";
	}
	/**
	 * @description 戰鬥開始時,取得關卡資訊
	 */
	function battleUpdateData(battleWorld) {
		try {
			const questInfo = kh.createInstance("questInfo");
			const infoBattleId = questInfo?.getBattleId?.();
			const sameBattle = infoBattleId == null || String(infoBattleId) === String(_battleId);
			const category = sameBattle ? getRaidElement(questInfo?.getQuestSubCategory?.()) : undefined;
			const enemies = Array.isArray(battleWorld.enemyList) ? battleWorld.enemyList : [];
			_enemyCount = enemies.length;
			_enemyLevel = 0;
			const elements = new Set();
			for (const enemy of enemies) {
				const avatar = enemy?._avatarData;
				const level = Number(avatar?.level);
				if (!Number.isSafeInteger(level) || level <= 0 || level < _enemyLevel) continue;
				//以最高等級的敵人為準,避免先出現的小怪決定整場屬性
				if (level > _enemyLevel) {
					_enemyLevel = level;
					elements.clear();
				}
				if (category != null) continue;
				const element = getRaidElement(enemy.elementType) ?? getRaidElement(avatar.element_type) ??
					getRaidElement(getElementByEnemyName(avatar.name || ""));
				if (element != null) elements.add(element);
			}
			//同級敵人屬性不一致時不猜測,交回等級區間,自動選敵仍使用原本的英文屬性名稱
			const element = category ?? (elements.size === 1 ? elements.values().next().value : undefined);
			_enemyElement = [...RAID_ELEMENTS].find(([,code]) => code === element)?.[0] ?? element ?? "";
			return true;
		} catch(error) {
			debugLog("battleUpdateData: " + error);
			return false;
		}
	}
	/**
	 * @description 依關卡選擇指定敵方,邏輯依人而定
	 */
	async function battleAutoSelectEnemy() {
		try {
			//debugLog('Element: ' + _enemyElement + ",level: " + _enemyLevel + ",count: " + _enemyCount);
			if (_questType === "raid" && _enemyCount > 1 && _enemyLevel > 100) {
				switch (_enemyElement) {
				case "flame":
					if (_enemyLevel === 130 && _enemyCount === 2) {await battleSelectEnemy(Math.floor(Math.random()*2));}
					break;
				case "water":
					if (_enemyLevel === 130 && _enemyCount === 3) {await battleSelectEnemy(2);}
					break;
				case "wind":
					if (_enemyLevel === 130 && _enemyCount === 3) {await battleSelectEnemy(2);}
					break;
				case "thunder":
					if (_enemyLevel === 130 && _enemyCount === 2) {await battleSelectEnemy(1);}
					break;
				case "darkness":
					if (_enemyLevel === 130 && _enemyCount === 2) {await battleSelectEnemy(1);}
					break;
				case "light":
					if (_enemyLevel === 130 && _enemyCount === 3) {await battleSelectEnemy(2);}
					break;
				case "phantom":
					if (_enemyLevel === 140 && _enemyCount === 3) {await battleSelectEnemy(2);}
					break;
				}
			}
		} catch(error) {
			debugLog("battleAutoSelectEnemy: " + error);
		}
	}
	/**
	 * @description 自動選擇幻獸攻擊
	 */
	async function battleAutoSummon(canSummon = () => true) {
		try {
			if (_battleWorld.battleUI.SummonButton && _battleWorld.battleUI.SummonButton._widget && _battleWorld.battleUI.SummonButton._widget.isEnabled()) {
				if (_battleWorld.battleUI.SummonPanelGroup) {
					const panelList = _battleWorld.battleUI.SummonPanelGroup.panelList;
					//簡易版,使用第一支能用的幻獸
					for (const summon of panelList) {
					if (summon.isUsable() && canSummon(summon)) {
							//識別幻獸
							//_battleWorld.summonList[summon.index].id
							//招喚幻獸
							_battleWorld.summonAttack(summon.index);
							await sleep(300);
							//debugLog("run summon");
							break;
						}
					}
				}
			}
		} catch(error) {
			debugLog("battleAutoSummon: " + error);
		}
	}
	/**
	 * @description 選擇Burst啟用狀態
	 */
	async function setBattleBurstState(enabled,battleWorld = _battleWorld) {
		try {
			const currentState = battleWorld.battleUI.isFlgUseSpecialAttack();
			if (enabled === currentState) return;
			await battleWorld._onPushBurstButtonCallback(battleWorld.battleUI.BurstButton._widget,ccui.Widget.TOUCH_ENDED);
		} catch(error) {
			debugLog("setBattleBurstState: " + error);
		}
	}
	/**
	 * @description 確認戰鬥仍可操作,且 Attack 按鈕可觸控
	 * @returns {boolean} Attack可點擊回傳true,否則回傳false
	 */
	function isAttackButtonReady(battleWorld = _battleWorld) {
		try {
			const battleUI = battleWorld.battleUI;
			const centerPanel = battleUI.CenterPanel;
			const btnAttack = battleUI.AttackButton._widget;
			return (
				!battleWorld.stage?.isStageCleared?.() &&
				!battleWorld.raidInfo?.checkTimeup?.() &&
				centerPanel._visibleButton === centerPanel.BUTTONS.ATTACK &&
				btnAttack.isVisible() &&
				btnAttack.isEnabled() &&
				btnAttack.isTouchEnabled()
			);
		} catch (error) {
			return false;
		}
	}
	/**
	 * @description 檢查 Next 按鈕是否已啟用
	 */
	async function isNextButtonReady(battleWorld = _battleWorld) {
		try {
			const battleUI = battleWorld.battleUI;
			const centerPanel = battleUI.CenterPanel;
			const btnNext = battleUI.NextButton._widget;
			return (!battleUI.NextButton.disposed && centerPanel._visibleButton === centerPanel.BUTTONS.NEXT && btnNext.isEnabled());
		} catch (error) {
			return false;
		}
	}
	/**
	 * @description 登記目標戰鬥後發起導航,等待新場景進場或逾時
	 * @param {Object} router - 遊戲路由物件
	 * @param {Object} params - 戰鬥路由參數,包含目標 a_battle_id
	 * @param {number} [timeoutMs=29800] - 等待進場的期限(毫秒)
	 * @returns {Promise<boolean>} 確認進場回傳 true,逾時回傳 false；導航錯誤由呼叫端處理
	 */
	async function navigateAndWaitForBattle(router,params,timeoutMs = 29_800) {
		const waiter = {
			battleId: String(params.a_battle_id),
			previousScene: cc.director.getRunningScene(),
			resolve: null
		};
		let timeoutId;
		try {
			//等待進場事件、導航錯誤或逾時
			const entered = await new Promise((resolve,reject) => {
				waiter.resolve = resolve;
				_battleNavigationWaiters.add(waiter);
				//結束未確認進場的等待
				timeoutId = setTimeout(() => resolve(false),timeoutMs);
				//導航成功時仍等進場事件,導航錯誤則交由呼叫端處理
				void Promise.resolve(router.navigate("battle",params)).catch(reject);
			});
			if (!entered) debugLog(`wait timeout: battle ${waiter.battleId}`);
			return entered;
		} finally {
			clearTimeout(timeoutId);
			_battleNavigationWaiters.delete(waiter);
		}
	}
	/**
	 * @description 初始化關卡資料,並啟動這個戰鬥場景的監控
	 */
	async function onBattleStart(scene,sceneInstanceId,battleWorld) {
		let loop;
		try {
			if (cc.director.getRunningScene() !== scene || scene.__instanceId !== sceneInstanceId || typeof scene.sceneName !== "undefined") return;
			if (_battleLoop?.scene === scene && _battleLoop.sceneInstanceId === sceneInstanceId) return;
			const battleId = scene.getBattleId();
			const isNewBattle = String(_battleId) !== String(battleId);
			_battleId = battleId;
			_questType = scene.getQuestType();
			if (String(_unionBattleId) !== String(battleId)) _unionLevel = 0;
			_battleWorld = battleWorld;
			_currentSceneName = "battle";
			_currentStage = battleWorld.stage._currentStage;
			_maxStage = battleWorld.stage._maxStage;
			sendSceneText(_currentSceneName);
			sendQuestText(_questType);
			sendTurnText(`(${_currentStage}/${_maxStage}),1`);
			const shouldRunOpening = isNewBattle && battleUpdateData(battleWorld);
			loop = startBattleLoop(scene,sceneInstanceId,battleWorld,shouldRunOpening);
			if (!loop) return;
			const navigationBattleId = battleId == null ? null : String(battleId);
			for (const waiter of _battleNavigationWaiters) {
				if (waiter.battleId === navigationBattleId && waiter.previousScene !== scene) waiter.resolve(true);
			}
		} catch(error) {
			if (!loop?.controller.signal.aborted) debugLog("onBattleStart: " + error);
		}
	}
	/** @description 開場獨立計時,主監控仍可按 Next,逾時不重跑已送出的召喚、求援或貼圖 */
	async function startBattleOpening(loop,battleWorld) {
		loop.openingState = "running";
		loop.openingController = new AbortController();
		try {
			await withTimeout(work => runBattleOpening(work,battleWorld),loop,BATTLE_WATCHDOG.opening,loop.openingController);
		} catch(error) {
			if (loop.controller.signal.aborted || !isCurrentBattleLoop(loop)) return;
			if (error === BATTLE_LOOP_TIMEOUT) {
				debugLog("戰鬥開場逾時,略過未完成的步驟");
				checkBattleIdle(loop,battleWorld,"開場逾時");
			} else if (!loop.openingController.signal.aborted) {
				debugLog("startBattleOpening: " + error);
			}
		} finally {
			loop.openingController = null;
			loop.openingState = "done";
			loop.watch.since = null;
		}
	}
	/**
	 * @description 由監控迴圈在可操作時啟動一次開場動作
	 */
	async function runBattleOpening(loop,battleWorld) {
		try {
			assertBattleLoopActive(loop);
			if (_autoBattleModeEnabled) {
				await battleAdjustAutoState(loop.scene);
				assertBattleLoopActive(loop);
			}
			if (_autoSummonEnabled) {
				const autoState = battleWorld.autoScenarioHandler?._stateHandler?.getViewState?.()?.STATE ?? 0;
				const job = battleWorld.characterList?.find(character => character?.isJob);
				const customBattle = _autoAttackEnabled && autoState === 0;
				//克麗奧佩脫拉先用 1 技,赫克托爾先算兩輪接力的充能需求,兩者交由自訂戰法選幻獸
				if (!(customBattle && job?.hp > 0 && (job.id === 48 || job.id === 35))) {
					const useYorimitsuPlan = customBattle && job?.id === 40;
					await battleAutoSummon(useYorimitsuPlan ?
						summon => !isHokutoSummon(battleWorld,summon) : undefined);
					assertBattleLoopActive(loop);
				}
			}
			if (_questType === "raid") {
				await battleSendHelp(loop);
				assertBattleLoopActive(loop);
			}
			if ((_questType === "raid" || _questType === "raid_event") &&
				(_autoStampEnabled || (_questType === "raid" && _enemyLevel === 200))) {
				await battleSendStamp();
				assertBattleLoopActive(loop);
			}
			await battleAutoSelectEnemy();
			assertBattleLoopActive(loop);
			await battleRaidPointsDelay();
			assertBattleLoopActive(loop);
			if (_autoAttackEnabled) await setBattleBurstState(true,battleWorld);
		} catch(error) {
			if (!loop.controller.signal.aborted) debugLog("runBattleOpening: " + error);
		} finally {
			if (!loop.controller.signal.aborted) loop.openingState = "done";
		}
	}
	/**
	 * @description 原生 endBattle() 只發起結算路由,真正離場要等 onExit
	 * 已確認勝利的自動戰鬥只保留換場監控,立即取消還在等待的操作,不補按 Next 或重複發送結算
	 */
	function waitForBattleExit(loop,battleWorld) {
		if (loop.ending) return true;
		try {
			if (!_autoReloadEnabled || loop.controller.signal.aborted || !isCurrentBattleLoop(loop) ||
				isBattleTransitioning(battleWorld) || !isAutomaticBattle(battleWorld) ||
				!getBattleFinishStep(battleWorld) || !canRecoverBattle(battleWorld,true)) return false;
			loop.ending = true;
			loop.openingController?.abort();
			loop.taskController?.abort();
			unbindBattleProgress(loop);
			return true;
		} catch(error) {
			debugLog("waitForBattleExit: " + error);
			return false;
		}
	}
	/**
	 * @description 只處理指定場景,endBattle 可保留勝利後的換場監控,onExit 一律停止
	 */
	function stopBattleForScene(scene,battleWorld,waitForResult = false) {
		if (!scene) return;
		const sceneInstanceId = scene.__instanceId;
		if (_pendingBattleStart?.scene === scene && _pendingBattleStart.sceneInstanceId === sceneInstanceId &&
			(!battleWorld || _pendingBattleStart.battleWorld === battleWorld)) {
			_pendingBattleStart = null;
		}
		const loop = _battleLoop;
		if (loop?.scene === scene && loop.sceneInstanceId === sceneInstanceId &&
			(!battleWorld || loop.battleWorld === battleWorld)) {
			if (!waitForResult || !waitForBattleExit(loop,battleWorld)) stopBattleLoop(loop);
			return loop;
		}
	}
	/**
	 * @description 離開戰鬥場景時停用對應的監控並清除畫面狀態
	 */
	function onBattleSceneExit(scene) {
		if (!stopBattleForScene(scene)) return;
		_battleLoop = null;
		if (_currentSceneName === "battle") {
			_currentSceneName = "*";
			sendSceneText(_currentSceneName);
			sendTurnText("*");
		}
	}
	/**
	 * @description 確認指定場景仍是當前的戰鬥場景
	 */
	function isRunningBattleScene(scene,sceneInstanceId) {
		return _currentSceneName === "battle" && scene &&
			cc.director.getRunningScene() === scene && scene.__instanceId === sceneInstanceId &&
			typeof scene.sceneName === "undefined";
	}
	/**
	 * @description 確認指定監控仍屬於正在執行的戰鬥場景
	 */
	function isCurrentBattleLoop(loop) {
		return _battleLoop === (loop.owner ?? loop) && isRunningBattleScene(loop.scene,loop.sceneInstanceId);
	}
	/**
	 * @description 建立新場景的戰鬥監控並安排首次執行
	 */
	function startBattleLoop(scene,sceneInstanceId,battleWorld,shouldRunOpening) {
		if (!isRunningBattleScene(scene,sceneInstanceId)) return;
		//同一場景只啟動一次,重複的開始事件也不能重啟已停止的迴圈
		if (_battleLoop?.scene === scene && _battleLoop.sceneInstanceId === sceneInstanceId) return;
		stopBattleLoop();
		const openingState = shouldRunOpening ? "pending" : "done";
		const raidData = getRaidOverviewData(scene);
		const raidOverview = raidData ? { data: raidData,panel: null,labels: [],rows: [] } : null;
		const battleId = String(scene.getBattleId());
		if (_battleRecovery?.battleId !== battleId) {
			_battleRecovery = { battleId,attempts: 0,lastReload: -Infinity };
		}
		const watch = { since: null,scheduledAt: performance.now(),afterAnimation: -Infinity,lockUntil: 0,dirty: true,nextSample: 0 };
		const loop = { scene,sceneInstanceId,battleWorld,openingState,raidOverview,controller: new AbortController(),
			timerId: null,watch,recovery: _battleRecovery };
		_battleLoop = loop;
		bindBattleProgress(loop,battleWorld);
		loop.timerId = setTimeout(/** @description 執行新戰鬥場景的第一輪監控 */ () => onBattling(loop),0);
		return loop;
	}
	/**
	 * @description 清除指定監控的排程並通知等待中的工作結束
	 */
	function stopBattleLoop(loop = _battleLoop) {
		if (!loop) return;
		clearTimeout(loop.timerId);
		loop.timerId = null;
		loop.controller.abort();
		unbindBattleProgress(loop);
	}
	/**
	 * @description 確認戰鬥監控仍有效,必要時中止過期工作
	 */
	function assertBattleLoopActive(loop) {
		if (!loop.controller.signal.aborted && !isCurrentBattleLoop(loop)) stopBattleLoop(loop.owner ?? loop);
		loop.controller.signal.throwIfAborted();
	}
	/**
	 * @description 每個戰鬥場景依序執行監控,前一輪完成後才排下一輪
	 */
	async function onBattling(loop) {
		loop.timerId = null;
		if (!isCurrentBattleLoop(loop) || loop.controller.signal.aborted) {
			stopBattleLoop(loop);
			return;
		}

		let battleWorld;
		try {
			//換階段時可能短暫拿不到 battleWorld,保留原來的監聽對象,等新介面就緒再換綁
			battleWorld = kh.createInstance("battleWorld");
			_battleWorld = battleWorld;
			if (!battleWorld?.battleUI || !battleWorld.stage) {
				loop.watch.since = null;
				return;
			}
			if (loop.ending && battleWorld !== loop.battleWorld) {
				stopBattleLoop(loop);
				return;
			}
			if (battleWorld !== loop.battleWorld) {
				loop.openingController?.abort();
				bindBattleProgress(loop,battleWorld);
			}
			if (!loop.ending) updateRaidOverview(loop,battleWorld);
			if (checkBattleIdle(loop,battleWorld) || loop.ending) return;
			loop.taskController = new AbortController();
			const result = await withTimeout(work => processCoreBattleLogic(work,battleWorld),loop,BATTLE_WATCHDOG.task,loop.taskController);
			if (result === "STOP_LOOP") stopBattleLoop(loop);
		} catch(error) {
			if (loop.ending || loop.controller.signal.aborted || !isCurrentBattleLoop(loop)) return;
			if (error === BATTLE_LOOP_TIMEOUT) {
				debugLog("戰鬥決策逾時,取消這次操作");
				checkBattleIdle(loop,battleWorld,"戰鬥決策逾時");
			} else {
				debugLog("onBattling error: " + error);
			}
		} finally {
			loop.taskController = null;
			//單輪失敗、重整沒有換場或暫時沒有 UI,都要回來檢查,只有離場或明確停止才結束監控
			if (!loop.controller.signal.aborted && isCurrentBattleLoop(loop)) {
				loop.watch.scheduledAt = performance.now();
				loop.timerId = setTimeout(() => onBattling(loop),300);
			} else {
				stopBattleLoop(loop);
			}
		}
	}
	/**
	 * @description 處理開場、攻擊、Next 與戰況更新
	 * @returns {Promise<string|void>} 回傳 "STOP_LOOP" 表示要求停止腳本
	 */
	async function processCoreBattleLogic(loop,battleWorld) {
		assertBattleLoopActive(loop);
		const battleUI = battleWorld.battleUI;
		const attackReady = !loop.watch.finishStep && isAttackButtonReady(battleWorld);
		if (attackReady) {
			if (loop.openingState === "pending" && battleWorld.bufferedInputController?.getLength?.() === 0) {
				//開場可跨越多輪監控,掛在場景下,避免被這一次戰鬥決策的期限截斷
				void startBattleOpening(loop.owner ?? loop,battleWorld);
				return;
			}
			if (loop.openingState === "done" && _autoAttackEnabled) {
				//取得當前自動攻擊設定狀態 (0:手動,1:綠,2:紅)
				const currentState = battleWorld.autoScenarioHandler._stateHandler.getViewState()?.STATE ?? 0;
				if (currentState > 0) {
					//自動點Attack
					await battleUI.AttackButton.simulateAttack();
				} else {
					const labelError = loop.scene.seekWidgetByName("a_q_001_process_header_label");
					if (labelError) {
						requestBattleReload(loop,battleWorld,"技能錯誤訊息");
						return;
					} else {
						await processAutoBattleTurn(loop,battleWorld);//使用自訂技能施放順序
					}
				}
			}
		} else {
			const nextReady = await isNextButtonReady(battleWorld);
			assertBattleLoopActive(loop);
			if (nextReady && battleUI.NextButton._onTouchCallback !== null) {
				loop.openingController?.abort();
				if (loop.openingState === "pending") loop.openingState = "done";
				battleUI.NextButton.emulateNextButtonPress();
			}
		}
		assertBattleLoopActive(loop);
		if (loop.openingState === "running") return;
		const currentTime = Date.now();//更新時間戳記,確認執行狀況
		if (currentTime - _lastBattleTimestamp > 1000) {
			_lastBattleTimestamp = currentTime;
			//更新顯示時間
			let textTime = battleUI?.BattleUIHeader?._timeLimitLabel?.getString();//取得畫面中的時間戳記
			if (!textTime) textTime = _currentSceneName;
			sendSceneText(textTime);
			//死亡檢查
			const allDead = await hasNoLivingCharacters(battleWorld);
			assertBattleLoopActive(loop);
			if (allDead) {
				sendQuestText(`${_questType};died`);
				const keepRunning = await robotRun("died");
				assertBattleLoopActive(loop);
				if (!keepRunning) {
					debugLog("battle quit,robot start");
					return "STOP_LOOP";
				}
			}
			//獸人完成檢查
			if (_questType === "orc_quest") {
				const button = await getNodeByPath(loop.scene,"Scene(C)/UIFrontLayer/Layer/touch_btn");
				assertBattleLoopActive(loop);
				await simulateTouch(button);
			}
		}
		assertBattleLoopActive(loop);
	}
	/**
	 * @description 場景結束會取消所有工作；單次工作逾時只取消自己的等待
	 * 英靈的戰術紀錄與開場狀態仍寫入同一個 loop,透過代理固定每次工作的 controller,
	 * 避免上一輪等待的 getTarget 等操作晚到時,誤用下一輪的 signal 繼續出招
	 */
	async function withTimeout(task,loop,ms,controller = new AbortController()) {
		const parent = loop.controller.signal;
		parent.throwIfAborted();
		const work = new Proxy(loop,{
			get(target,key) {
				if (key === "controller") return controller;
				if (key === "owner") return target;
				return target[key];
			}
		});
		const { signal } = controller;
		const onAbort = () => controller.abort(parent.reason);
		parent.addEventListener("abort",onAbort,{ once: true });
		let onCancel;
		const aborted = new Promise((_,reject) => {
			onCancel = () => reject(signal.reason);
			signal.addEventListener("abort",onCancel,{ once: true });
		});
		const timerId = setTimeout(() => controller.abort(BATTLE_LOOP_TIMEOUT),ms);
		try {
			return await Promise.race([aborted,Promise.resolve().then(() => task(work))]);
		} finally {
			clearTimeout(timerId);
			parent.removeEventListener("abort",onAbort);
			signal.removeEventListener("abort",onCancel);
		}
	}
	const SKILL_COLOR_PRIORITIES = {"green": 35,"yellow": 45,"blue": 55,"red": 65};
	/**
	 * @description 依目前英靈選擇戰法,這裡保留戰鬥監控呼叫的入口
	 */
	async function processAutoBattleTurn(loop,battleWorld) {
		try {
			if (battleWorld.bufferedInputController.getLength() > 0) return;
			if ((battleWorld.enemyList || []).length === 0) return;

			const characterList = battleWorld.characterList || [];
			const jobIndex = characterList.findIndex(/*辨識目前的英靈*/ character => character?.isJob);
			const turn = { loop,battleWorld,characterList,jobIndex };
			switch (characterList[jobIndex]?.id) {
				case 34://美狄亞
					return await processMedeaBattleTurn(turn);
				case 35://赫克托爾
					return await processHectorBattleTurn(turn);
				case 43://愛迪生
					return await processEdisonBattleTurn(turn);
				case 46://項羽
					return await processXiangYuBattleTurn(turn);
				case 48://克麗奧佩脫拉
					return await processCleopatraBattleTurn(turn);
				case 50://貝多芬
					return await processBeethovenBattleTurn(turn);
				case 40://賴光
					return await processYorimitsuBattleTurn(turn);
				default:
					return await processGeneralBattleTurn(turn);
			}
		} catch(error) {
			assertBattleLoopActive(loop);
			debugLog("processAutoBattleTurn: " + error);
		}
	}
	/**
	 * @description 依愛迪生的技能優先級執行本輪戰鬥決策
	 */
	function processEdisonBattleTurn(turn) {
		return processGeneralBattleTurn(turn,{
			soulSkillPriorities: { 0: 10,1: 12,2: 81,3: 14 }
		});
	}
	/**
	 * @description 依扣血後的血線安排項羽的士魂、破防、共享與專用 EX
	 */
	function processXiangYuBattleTurn(turn) {
		const { loop,battleWorld,characterList,jobIndex } = turn;
		const job = characterList[jobIndex];
		if (!(job?.hp > 0)) return processGeneralBattleTurn(turn);

		const SPIRIT_ID = 13623;
		const turnNumber = battleWorld.turn?.turnNumber;
		const stage = battleWorld.stage?._currentStage;
		const frontline = characterList.filter(character => character?.hp > 0);
		//戰法固定使用項羽專武槍與第 4 格的專用 EX神槍乱撃
		const [first,second,third,ex] = battleWorld.characterAbilityList?.[jobIndex] ?? [];
		//共享快照按施放回合保留,換回合或階段時,清除待確認與暫緩施放的紀錄
		const plan = loop.xiangYu ??= { shared: null };
		if (plan.turnNumber !== turnNumber || plan.stage !== stage || !plan.deferred) {
			plan.turnNumber = turnNumber;
			plan.stage = stage;
			plan.deferred = new Set();
			plan.pending = null;
		}

		const thirdCooldown = remainingCooldown(2);
		const currentBurst = countBurst();
		//滿五人且項羽能 Burst、3 技仍差至少兩回合時,開 Burst 取得專武槍的減冷卻
		//其餘情況沿用共用戰法的 Burst 判斷,前排不足五人時已會開啟
		const burstOnAttack = frontline.length >= 5 && currentBurst.jobReady && thirdCooldown >= 2 ? true : undefined;
		//每次只執行一招,候選人只在本輪有效,送出前再由共用流程檢查禁選名單
		const support = new Map();
		plan.usedResets ??= new Set();
		let spirits;

		return processGeneralBattleTurn(turn,{
			burstOnAttack,
			selectLivingTarget(caster,skill,eligible) {
				const action = support.get(skill);
				if (!action?.targets) return undefined;
				return selectHimeSupportTarget(caster,eligible,action.targets,action.includeSelf);
			},
			/** @description 每次施放後重新讀取士魂、冷卻與血線,再決定這輪技能順位 */
			prepareSkillPriority(needRecover,findAbilityTarget) {
				spirits = readSpirits();
				confirmPreviousSkill(needRecover);
				const firstReady = isSkillReady(first) && !plan.deferred.has(first);
				const secondReady = isSkillReady(second) && !plan.deferred.has(second);
				const thirdReady = isSkillReady(third) && !plan.deferred.has(third);
				const exReady = isSkillReady(ex) && !plan.deferred.has(ex);
				//3 技共享施放當時的士魂層數,已確認的快照在施放回合與下一回合內有效
				const shared = plan.shared && turnNumber != null && turnNumber >= plan.shared.turn &&
					turnNumber - plan.shared.turn < 2 ? plan.shared : null;
				const chargedEnemy = battleWorld.enemyStatusBarList?.some((bar,index) => {
					const max = bar?.getMaxChargeTurnDots?.();
					return battleWorld.enemyList?.[index]?.hp > 0 && max > 0 && bar.getActiveChargeTurnDots?.() >= max;
				});
				//逐一檢查存活前排,平時扣血後至少保留 25% HP,有存活敵人滿珠時提高至 50%
				const hpFloor = chargedEnemy ? 0.5 : 0.25;
				//護盾可能讓低 HP 隊員仍能安全支付,以實際扣血後的比例決定誰需要先補
				const unsafe = frontline.filter(member => hpAfterFirst(member) < hpFloor)
					.sort((a,b) => hpAfterFirst(a) - hpAfterFirst(b));
				const spendIsSafe = unsafe.length === 0;
				//3 技通常等到至少 5 層,再依共享快照判斷是否值得續放,若 +20 能接起 Burst,則可提前結算
				const burstAfterThird = countBurst(() => 20);
				const opensBurst = improvesBurst(burstAfterThird);
				const canShare = thirdReady && (opensBurst || spirits >= 5 && (!shared || spirits > shared.level ||
					spirits === shared.level && shared.turn !== turnNumber));
				//士魂目標依用途選擇,一般維持 5 層,2 技破防保守抓 8 層,準備共享時追求 10 層
				const wantStrongShare = thirdReady && (!shared || shared.level < 10 || shared.turn !== turnNumber);
				const spiritGoal = wantStrongShare ? 10 : secondReady ? 8 : 5;
				//3 技安排的清魂即將結算時,只為本回合會用到的技能或 Burst 花血補魂
				const clearAtTurnEnd = shared && turnNumber - shared.turn === 1;
				const useSpiritsNow = secondReady || canShare || exReady || currentBurst.jobReady;
				const wantsSpirit = firstReady && spirits !== null && spirits < spiritGoal && (!clearAtTurnEnd || useSpiritsNow);
				const urgent = wantsSpirit ? unsafe : [];

				//項羽技能依順位值由小到大執行,符合血線的 1 技先蓄魂,2 技先破防給後續傷害受益
				//已就緒的 EX 排在 3 技前,3 技重置後,等下一輪確認 EX 可用再施放
				//共用佇列仍會檢查原生發動條件,隊友急救、減冷卻與充槽可依各自順位插入
				const priorities = [wantsSpirit && spendIsSafe ? 8 : 99,12,canShare ? 26 : 99,22];
				return (character,skill,priority) => {
					if (plan.deferred.has(skill)) return 99;
					if (character === job) return priorities[skill._index] ?? priority;
					const effect = getHimeSkillEffect(character,skill);
					//一般順位也須先過扣槽檢查,避免未獲支援加權的技能照常施放而破壞接力
					if (!canPayBurstCost(character,effect)) return 99;
					if (effect?.hpCost && urgent.length && hpAfterFirst(character,effect.hpCost) < hpFloor) return 99;

					const action = support.get(skill) ?? pickSupport(character,skill,effect,urgent,needRecover,canShare,exReady);
					if (action) {
						support.set(skill,action);
						//風屬阿圖姆的 1 技消耗矢束才會減冷卻,確認能指定項羽後,讓下一格的補箭技先出手
						//補箭後會重新檢查 1 技及項羽的冷卻,不能預先把縮短的回合數算進去
						if (effect?.cooldownSetup !== undefined && findAbilityTarget(character,skill) === job) {
							const setup = battleWorld.characterAbilityList[character.index]?.[effect.cooldownSetup];
							if (isSkillReady(setup)) support.set(setup,{ priority: action.priority - 1 });
						}
						return Math.min(priority,action.priority);
					}
					//專門給項羽的單體減冷卻沒有收益時先留著,不讓一般增益流程隨機指定隊友
					if (effect?.cooldownTarget === "ally" && !effect.heal) return 99;
					//エレイン的減冷卻可獨立使用,但未滿槽且無減冷卻需求時保留整招
					if (effect?.requiresFullJob && !jobFull()) return 99;
					return priority;
				};
			},
			/** @description 只追蹤實際送出的動作,技能排序時還不知道哪一招能通過最後的選人檢查 */
			onSkillAttempt(character,index) {
				const skill = battleWorld.characterAbilityList?.[character.index]?.[index];
				if (!skill) return;
				const effect = getHimeSkillEffect(character,skill);
				if (effect?.firstResetOnly) plan.usedResets.add(effect);
				const action = support.get(skill);
				if (character !== job && !action) return;
				plan.pending = { character,index,skill,spirits,cleanse: action?.cleanse,
					cooldown: remainingCooldown(index,character.index),
					soulTurns: [second,third,ex].map((ability,i) => ({
						turns: remainingCooldown(i + 1),ready: isSkillReady(ability)
					})),
					allies: frontline.map(member => ({ member,hp: member.hp,banned: isCharacterBurstBanned(member),
						gauge: member.burst ?? member._avatarData?.burst })) };
			}
		});
		/** @description 從原生角色狀態讀取士魂,角色狀態未載入時,保留未知 */
		function readSpirits() {
			const member = battleWorld.battleStatus?._partyMembers?.[jobIndex];
			const statuses = member?.status_effects;
			if (statuses != null && typeof statuses !== "object") return null;
			//原生巢狀紀錄的最後一筆代表目前狀態,轉成數字後比對士魂 ID 13623
			const effect = Object.values(statuses ?? {}).map(entry => Array.isArray(entry) ? entry.at(-1) : entry)
				.find(entry => Number(entry?.id) === SPIRIT_ID);
			//角色快照尚未載入,或已找到士魂但缺少層數時,改向原生狀態追蹤器取最新一筆
			const tracked = member == null || effect && effect.level == null
				? battleWorld.statusEffectList?.[SPIRIT_ID]?.getCooldownInfoCharacter?.(jobIndex)
				: null;
			const latest = Array.isArray(tracked) ? tracked.at(-1) : undefined;
			const active = effect ?? latest;
			//已收到角色或追蹤器的狀態資料且找不到士魂時,視為 0 層,無資料或無法取得層數時回傳 null
			if (!active) return member != null || Array.isArray(tracked) ? 0 : null;
			const level = Number(active.level ?? latest?.level ?? NaN);
			return Number.isInteger(level) && level >= 0 ? Math.min(10,level) : null;
		}
		/** @description 先按最大 HP 扣除治療技可能消耗的血量,再計入護盾能抵銷的 1 技自傷 */
		function hpAfterFirst(member,healCost = 0) {
			const max = member.maxHp ?? member._avatarData?.hpmax ?? member.hpmax;
			if (!(max > 0)) return -Infinity;//資料不足時不冒險使用 1 技
			const shield = Number(member.shield ?? member._avatarData?.shield ?? 0);
			const cost = Math.max(0,Math.floor(max / 4) - (Number.isFinite(shield) ? Math.max(0,shield) : 0));
			return (member.hp - Math.floor(max * healCost / 100) - cost) / max;
		}
		/** @description 僅以施放前的實際槽量判斷滿槽附加效果,不預支本招或接力的充能 */
		function jobFull() {
			return (job.burst ?? job._avatarData?.burst) >= 100;
		}
		/** @description 依站位估算已知槽量的接力,另記錄項羽本人能否發動 */
		function countBurst(addGauge = () => 0) {
			let count = 0;
			let jobReady = false;
			for (const character of frontline) {
				if (isCharacterBurstBanned(character)) continue;
				const gauge = character.burst ?? character._avatarData?.burst;
				//前面確定能 Burst 的隊員各提供 10 點,addGauge 可試算加槽或扣槽,後續站位隨之重算
				if (!Number.isFinite(gauge) || gauge + addGauge(character) < 100 - count * 10) continue;
				count++;
				if (character === job) jobReady = true;
			}
			return { count,jobReady };
		}
		/** @description 判斷加槽能否增加 Burst 人數並接起所需人數,或讓項羽本人發動以縮短 3 技冷卻 */
		function improvesBurst(projected) {
			//一般以三人為門檻,前排少於三人時,以存活人數為準
			return projected.count > currentBurst.count && (projected.count >= Math.min(3,frontline.length) ||
				projected.jobReady && !currentBurst.jobReady && thirdCooldown >= 2);
		}
		/** @description 項羽保住專武槍 Burst 與原本能達到的三人接力,賴光仍要求存活前排全員接力 */
		function canPayBurstCost(caster,effect) {
			if (!effect?.cost) return true;
			const after = countBurst(member => -getHimeBurstCost(member,caster,effect));
			if (currentBurst.jobReady && !after.jobReady) return false;
			const threshold = Math.min(3,frontline.length);
			return currentBurst.count < threshold || after.count >= threshold;
		}
		/** @description 按角色位置及從零起算的技能索引讀取原生剩餘冷卻 */
		function remainingCooldown(index,position = jobIndex) {
			return battleWorld.battleStatus?._abilityTurns?.[position]?.[index];
		}
		/** @description 用實際士魂、冷卻或槽量變化確認上一招,成功的 3 技才紀錄共享 */
		function confirmPreviousSkill(needRecover) {
			const previous = plan.pending;
			if (!previous) return;
			plan.pending = null;

			const { character,index,skill } = previous;
			const currentSkill = battleWorld.characterAbilityList?.[character.index]?.[index];
			const cooldown = remainingCooldown(index,character.index);
			const enteredCooldown = currentSkill?._abilityData?.ready === false ||
				(cooldown > 0 && cooldown !== previous.cooldown);
			let confirmed = enteredCooldown;
			//0 冷卻的 1 技靠士魂增加確認,支援技可由冷卻縮短、技能重置、回血、加槽或解除異常確認
			if (character === job && index === 0) confirmed = spirits !== null && spirits > previous.spirits;
			if (character !== job) {
				confirmed ||= previous.soulTurns.some(({ turns,ready },i) =>
					turns > remainingCooldown(i + 1) || (!ready && isSkillReady([second,third,ex][i]))) ||
					previous.allies.some(({ member,hp,gauge,banned }) => member.hp > hp ||
						(member.burst ?? member._avatarData?.burst) > gauge || (banned && !isCharacterBurstBanned(member))) ||
					previous.cleanse?.some(member => !isCharacterBurstBanned(member) && !needRecover(member));
			}
			if (!confirmed) {
				//回傳未顯示生效時,暫緩本回合重送,等換回合、階段,或由已確認的 3 技重置 EX
				plan.deferred.add(currentSkill ?? skill);
			} else if (character === job && index === 2) {
				//共享快照記施放前的士魂,因為隊友取得的是 3 技當下的效果
				plan.shared = previous.spirits === null ? null : { turn: turnNumber,level: previous.spirits };
				//成功的 3 技會重置 EX,新的可用狀態可重新列入,也仍由遊戲檢查發動條件
				plan.deferred.delete(ex);
			}
		}
		/** @description 逐招選出目前最有用的支援效果,實際施放仍由共用佇列按順位與合法目標決定 */
		function pickSupport(caster,skill,effect,urgent,needRecover,canShare,exReady) {
			const data = skill._abilityData;
			const selectable = skill.isPartyMemberSelectable?.() ?? data.party_member_selectable;
			if (urgent.length) {
				const heal = planHeal(caster,effect,urgent,selectable,
					skill.getPartyMemberSelectableType?.() ?? data.party_member_selectable_type);
				if (heal) return heal;
			}
			if (effect?.cleanse) {
				const cleanse = getHimeCleanseTargets(frontline,job,caster,skill,effect,needRecover);
				if (cleanse.length) {
					//即使 HP 已滿也能指定禁爆者,只有單體技會把候選名單交給選人回呼
					return { priority: cleanse.some(isCharacterBurstBanned) ? 13 : 14,cleanse,
						targets: selectable ? cleanse : undefined,includeSelf: effect.includeSelf };
				}
			}
			const reduction = cooldownPriority(effect,canShare,exReady);
			if (reduction && (effect.cooldownTarget !== "ally" || selectable)) {
				return { priority: reduction,targets: selectable ? [job] : undefined };
			}
			//即時充能仍用共用充能表,未確認的版本差異不預支,エレイン也須滿槽才可試算全隊 +100
			if (selectable) return null;
			const gauge = getHimeBurstGaugeEffect(caster,skill,job,{ readDescription: false });
			if (gauge?.amount > 0 && gauge.scope !== "ally" &&
				improvesBurst(countBurst(member => receivesHimeGauge(member,caster,gauge) ? gauge.amount : 0))) {
				return { priority: 18 };
			}
			return null;
		}
		/** @description 僅為 1 技扣血後會低於安全線的成員安排急救,施放後重新檢查實際 HP,再決定能否使用 1 技 */
		function planHeal(caster,effect,urgent,selectable,targetType) {
			if (effect?.requiresFullJob && !jobFull()) return null;
			let scope = effect?.heal;
			//未收錄的新技能只採用原生的單體治療類型,不從顏色、技能名稱或說明猜測全體回復
			if (!effect && selectable && targetType === "heal") scope = "ally";
			if (scope === "ally" && effect?.healCanExpand && selectable === false) scope = "party";
			if (!scope || (scope === "ally" && !selectable)) return null;
			const lowest = scope === "lowestHp" ? getLowestHpMember(frontline) : null;
			const targets = urgent.filter(member => {
				if (effect?.healExcludesSelf && member === caster) return false;
				if (effect?.healIncludesSelf && member === caster) return true;
				if (!matchesGaugeElement(member,effect?.healElement)) return false;
				if (scope === "self") return member === caster;
				if (scope === "selfJob") return member === caster || member === job;
				if (scope === "lowestHp") return member === lowest;
				return true;
			});
			if (!targets.length) return null;
			//多人危急時先用能涵蓋多人的回復,單體技按扣血後的餘量選人,條件式回復排在穩定回復之後
			const multi = targets.length > 1 && (scope !== "ally" || effect?.healIncludesSelf && targets.includes(caster));
			//兼補自身時先指定其他傷員,保留施術者在末位,其他傷員被禁選時仍能觸發自身回血
			if (scope === "ally" && multi) {
				targets.splice(targets.indexOf(caster),1);
				targets.push(caster);
			}
			return { priority: effect?.conditionalHeal ? 7 : multi ? 4 : 6,
				targets: selectable ? targets : undefined,includeSelf: effect?.healIncludesSelf };
		}
		/** @description 比對英靈屬性、技能顏色與實際冷卻,只安排支援順位,後續仍以遊戲回報的可用狀態為準 */
		function cooldownPriority(effect,canShare,exReady) {
			if (!effect?.cooldown || effect.cooldownRisk || plan.usedResets.has(effect) ||
				!matchesGaugeElement(job,effect.cooldownElement)) return;
			//只有同色重置才檢查技能顏色,一般減冷卻按表內回合數估算,不套用到已可施放的技能
			function remaining(index,ability) {
				if (!ability || isSkillReady(ability) ||
					effect.cooldownColor && effect.cooldownColor !== ability._abilityData?.color) return 0;
				return remainingCooldown(index) ?? 0;
			}
			const exTurns = remaining(3,ex);
			const shareTurns = remaining(2,third);
			const reduction = effect.cooldown === "reset" ? Infinity : effect.cooldown;
			//EX 已可用時先施放,之後再縮短 3 技冷卻,3 技已可共享時,只搶先安排能刷回 EX 的減冷卻
			if (exReady) return shareTurns > 0 ? 24 : undefined;
			if (exTurns > 0 && exTurns <= reduction) return effect.conditionalCooldown ? 17 : 15;
			if (canShare) return;
			if (shareTurns > 0 && shareTurns <= reduction) return effect.conditionalCooldown ? 17 : 16;
			if (shareTurns > 0 || exTurns > 0 || remaining(1,second) > 0) return 24;
		}
	}
	/**
	 * @description 依遊戲回傳的旋律、樂譜與隊友冷卻調整貝多芬的技能順位
	 */
	function processBeethovenBattleTurn(turn) {
		const { loop,battleWorld,characterList,jobIndex } = turn;
		//旋律是 1 技的三音材料,樂譜是 2、3 技結算效果的依據,各自用已確認的狀態 ID 取值
		const MELODY_BUFF_IDS = { red: 13848,green: 13849,yellow: 13850,blue: 13851 };
		const SCORE_BUFF_IDS = { red: 13852,green: 13853,yellow: 13854,blue: 13855 };
		const colors = ["yellow","red","blue","green"];
		const turnNumber = battleWorld.turn?.turnNumber;
		let insertion;

		return processGeneralBattleTurn(turn,{
			//1 技是否可施放由共用的原生技能檢查決定,第 4 格固定為專用 EX,索引為 3
			soulSkillPriorities: { 0: 5,1: 86,2: 85,3: 8 },
			/** @description 用本次監控讀到的旋律、樂譜、HP 和冷卻,調整共用技能佇列的順位 */
			prepareSkillPriority(needRecover,findAbilityTarget) {
				const [first,second,third] = battleWorld.characterAbilityList?.[jobIndex] ?? [];
				const { melodies,scores } = readMusicState();
				const melodyCount = Object.values(melodies).reduce((total,level) => total + level,0);
				const firstReady = isSkillReady(first);
				const canInsert = melodyCount === 3 && turnNumber != null && loop.beethovenInsertTurn !== turnNumber;
				//遊戲允許 1 技時直接保留順位 5,只有已確認滿三音且本回合尚未嘗試插招,才評估其他候選
				if (firstReady && !canInsert) return;
				const secondReady = isSkillReady(second);
				const thirdReady = isSkillReady(third);
				const { ready,cooling,unknownCooldown,lowestHp } = readTeamSkills(scores,findAbilityTarget);
				const needsCleanse = needRecover();
				const enemyCharged = battleWorld.enemyStatusBarList?.some((bar,index) => {
					const max = bar?.getMaxChargeTurnDots?.();
					return battleWorld.enemyList?.[index]?.hp > 0 && max > 0 && bar.getActiveChargeTurnDots?.() >= max;
				});
				const available = Object.fromEntries(colors.map(color => [color,0]));
				for (const { color } of ready) available[color]++;
				//先找此刻可以完成的下一組,每次施放後重新讀取遊戲狀態,再挑下一招
				const plan = findCombinations(melodies,available)[0];
				let targetSkill;
				let targetPriority = 20;
				let secondPriority = 86;
				let thirdPriority = 85;

				if (firstReady) {
					//三音已滿時,新技能的顏色不會取代現有旋律,從清空後能完成的所有配方找出要保留的顏色
					const futureColors = new Set(findCombinations({},available).flatMap(recipe => Object.keys(recipe.needed)));
					insertion = ready.find(({ skill,color,priority }) => {
						//保留下組會用到的技能與零冷卻技,其餘只考慮可提供支援或減冷卻的技能
						if (futureColors.has(color) || !(skill._abilityData.turn > 0)) return false;
						const support = color === "yellow" || color === "blue" || color === "green" && (needsCleanse || lowestHp < 0.65);
						return support || priority === 70 || priority === 71 || priority === 80;
					});
					targetSkill = insertion?.skill;
					//插招順位 4 只提早本次選中的技能,找不到合適技能時,由順位 5 的 1 技先結算
					targetPriority = 4;
				} else {
					//2 技可立即結算現有樂譜,兩綠可解異常,有綠且最低血量低於 35% 時優先回血,敵滿珠時可用三藍減傷
					const needsRecovery = scores.green >= 2 && needsCleanse || scores.green > 0 && lowestHp < 0.35;
					const needsDamageCut = scores.blue >= 3 && enemyCharged;
					const hasDamageSkill = ready.some(({ color }) => color === "red");
					const canMakeFifthYellow = scores.yellow === 4 && colors.every(color => color === "yellow" || melodies[color] === 0) &&
						available.yellow + melodies.yellow >= 3;
					//四黃的附加傷害可提前套給剩餘紅技,有純黃路線能到五譜時,先把第五張做出來
					if (secondReady && (needsRecovery || needsDamageCut || scores.yellow >= 4 && hasDamageSkill && !canMakeFifthYellow)) {
						secondPriority = 12;
					}

					if (thirdReady && Object.values(scores).some(Boolean)) {
						//每張譜縮短隊友同色技能 1 回合,能立即刷回技能時,3 技可提高到一般湊音技能之前
						const matchingCooldown = cooling.some(({ color }) => scores[color] > 0);
						const unlocksNow = cooling.some(({ color,remaining }) => scores[color] >= remaining);
						//下一張譜剛好能刷回更多技能,或目前有技能可以先用掉時,先保留 3 技
						const shouldWaitForScore = plan && cooling.some(({ color,remaining }) =>
							plan.color === color && scores[color] < 5 && remaining === scores[color] + 1);
						const useBeforeReset = ready.find(({ skill,color,priority }) =>
							priority < 70 && skill._abilityData.turn > 0 && skill._abilityData.turn <= scores[color]);
						if (unlocksNow && !shouldWaitForScore && !useBeforeReset) thirdPriority = 16;
						//冷卻資訊齊全且目前無法縮短或刷回隊友技能時,這次略過 3 技
						if (!matchingCooldown && !unknownCooldown && !useBeforeReset) thirdPriority = 99;
						//可立即刷回的就緒技能先放,讓 3 技下一次評估時能讀到它的實際冷卻
						if (!plan && useBeforeReset) targetSkill = useBeforeReset.skill;
					}
					if (canMakeFifthYellow && secondReady && hasDamageSkill) {
						targetSkill = ready.find(({ color }) => color === "yellow")?.skill;
					} else if (plan) {
						targetSkill = ready.find(({ color }) => plan.needed[color] > 0)?.skill;
					}
				}

				//只調整選中的隊友技能與 2、3 技,各技能仍由共用流程檢查原生的可用狀態
				return (character,skill,priority) => {
					if (skill === targetSkill) return Math.min(priority,targetPriority);
					if (character.isJob && skill._index === 1) return secondPriority;
					if (character.isJob && skill._index === 2) return thirdPriority;
					return priority;
				};

				/**
				 * @description 列出與現有旋律相容且能靠就緒技能完成的三音組合
				 * 三同色會做出同色譜,三異色會做出缺色譜,needed 存下一組還缺的各色技能數
				 */
				function findCombinations(notes,stock) {
					const combinations = [];
					for (const color of colors) {
						const patterns = [
							{ [color]: 3 },
							Object.fromEntries(colors.filter(other => other !== color).map(other => [other,1]))
						];
						for (const pattern of patterns) {
							const needed = {};
							let possible = true;
							for (const noteColor of colors) {
								//先扣掉已取得的旋律,再用目前各色就緒技能數檢查能否補足
								const count = (pattern[noteColor] ?? 0) - (notes[noteColor] ?? 0);
								if (count < 0 || count > stock[noteColor]) {
									possible = false;
									break;
								}
								if (count > 0) needed[noteColor] = count;
							}
							if (!possible || Object.keys(needed).length === 0) continue;
							const count = scores[color];
							//先用戰況選譜色,再看張數門檻,每次施放後會用回傳狀態規劃下一招
							let value = { yellow: 6,red: 5,blue: 3,green: 2 }[color];
							if (color === "green" && (needsCleanse || lowestHp < 0.65)) value += 6;
							if (color === "blue" && enemyCharged) value += 5;
							if (color === "yellow" && count === 3 && secondReady) value += 4;
							if (count >= 5) value = color === "red" ? 2 : 1;
							combinations.push({ color,needed,value });
						}
					}
					return combinations.sort((a,b) => b.value - a.value);
				}
			},
			/** @description 記錄插招已送出,同一回合最多嘗試一次,下一輪監控回到 1 技的原生順位 */
			onSkillAttempt(character,index) {
				if (insertion?.character === character && insertion.skill._index === index) {
					loop.beethovenInsertTurn = turnNumber;
				}
			}
		});
		/** @description 按已確認的狀態 ID 讀層數,支援遊戲原生的巢狀狀態 */
		function readMusicState() {
			const rawEffects = battleWorld.battleStatus?._partyMembers?.[jobIndex]?.status_effects;
			const effects = new Map();
			for (const entry of Object.values(rawEffects ?? {})) {
				//遊戲以巢狀紀錄的最後一筆作為目前狀態,先把原始 ID 轉成數字,再建立索引
				const effect = Array.isArray(entry) ? entry.at(-1) : entry;
				if (effect) effects.set(Number(effect.id),effect);
			}
			return {
				melodies: readCounts(MELODY_BUFF_IDS,3),
				scores: readCounts(SCORE_BUFF_IDS,5)
			};

			/** @description 把指定 ID 的啟用狀態轉成四色層數,並套用每色上限 */
			function readCounts(ids,cap) {
				return Object.fromEntries(Object.entries(ids).map(([color,id]) => {
					//角色狀態清單尚未回傳時,改查遊戲的狀態追蹤器,已有清單時直接以該快照為準
					const tracked = rawEffects == null ? battleWorld.statusEffectList?.[id]?._characters?.[jobIndex] : undefined;
					const effect = effects.get(id) ?? (Array.isArray(tracked) ? tracked.at(-1) : tracked);
					//有效狀態未附 level 時算一層,查無狀態則為零,旋律每色最多三音,樂譜每色最多五張
					const level = effect ? Number(effect.level ?? 1) : 0;
					return [color,Number.isInteger(level) && level > 0 ? Math.min(level,cap) : 0];
				}));
			}
		}
		/** @description 收集能湊音的隊友技能與 3 技可縮短的實際剩餘冷卻 */
		function readTeamSkills(scores,findAbilityTarget) {
			const ready = [];
			const cooling = [];
			const abilityList = battleWorld.characterAbilityList ?? [];
			const cooldowns = battleWorld.battleStatus?._abilityTurns;
			let unknownCooldown = false;
			let lowestHp = 1;
			for (const [index,character] of characterList.entries()) {
				if (!(character?.hp > 0)) continue;
				const maxHp = character.maxHp ?? character._avatarData?.hpmax ?? character.hpmax;
				if (maxHp > 0) lowestHp = Math.min(lowestHp,character.hp / maxHp);
				if (character.isJob) continue;

				//隊伍按同屬性配置,存活隊友可用且有有效目標的四色技能,才納入湊音候選
				const skills = abilityList[index] ?? [];
				for (const skill of skills) {
					const data = skill?._abilityData;
					if (!colors.includes(data?.color) || data.is_banned || data.is_condition_satisfy === false) continue;
					const priority = getSkillPriority(character,skill);
					if (priority === 99 || (data.party_member_selectable && !findAbilityTarget(character,skill))) continue;
					const color = data.color;
					if (isSkillReady(skill)) {
						//個人減冷卻技能等自己順位較前的技能先用完
						if ((priority === 70 || priority === 71) && hasLowerPriorityReadySkills(character,skill,skills,priority)) continue;
						ready.push({ character,skill,color,priority });
					} else {
						//依角色位置及技能索引讀取剩餘冷卻,未知的同色冷卻會保留 3 技原有的後段順位
						const remaining = cooldowns?.[index]?.[skill._index];
						if (Number.isFinite(remaining) && remaining > 0) cooling.push({ color,remaining });
						if (scores[color] > 0 && !Number.isFinite(remaining)) unknownCooldown = true;
					}
				}
			}
			ready.sort((a,b) => a.priority - b.priority);
			//隊伍減冷卻技能留在一般技能之後,避免還沒用完就先重置
			const usable = ready.some(({ priority }) => priority < 80) ? ready.filter(({ priority }) => priority < 80) : ready;
			return { ready: usable,cooling,unknownCooldown,lowestHp };
		}
	}
	/**
	 * @description 克麗奧佩脫拉,預設全隊同屬性、裝備專武且第 4 格為專用 EX
	 * 同一個遊戲回合可多次進入這裡,每次至多送出一招,1 技只要就緒且有合適對象就排第一
	 * 例如開場零燈、隊員充足且無人遇險時,可依序施放 1 技 (A) → 3 技 → 1 技 (B) → EX → 1 技 (C)
	 * 每次減冷卻後重新讀取技能與隊伍狀態,隊友仍能縮短冷卻時,也可接回 1 技
	 */
	function processCleopatraBattleTurn(turn) {
		const { loop,battleWorld,characterList,jobIndex } = turn;
		const job = characterList[jobIndex];
		if (!(job?.hp > 0)) return processGeneralBattleTurn(turn);

		//煙絆之燈取自英靈的效果 13705,隊友實際陣亡或神傷觸發才會累積,施放 1 技時不自行加燈
		//煙之加護看隊友身上有無效果 13709,帶煙者在回合末可能退場,若靠不屈存活,實際燈數就可能低於預估
		const LIGHT_ID = 13705;
		const SMOKE_ID = 13709;
		const turnNumber = battleWorld.turn?.turnNumber;
		const stage = battleWorld.stage?._currentStage;
		const abilities = battleWorld.characterAbilityList ?? [];
		const [first,,third,ex] = abilities[jobIndex] ?? [];
		const frontline = characterList.filter(member => member?.hp > 0);
		//僅採用遊戲回報的層數,限制在 0～10,讀不到時先按零燈規劃
		const lights = Math.min(10,Math.max(0,Number(readEffect(job,LIGHT_ID)?.level) || 0));

		//同一回合、同一階段共用施放紀錄,換回合或階段時清空,再以當下的遊戲狀態為準
		//waiting 按施技者 ID 和技能索引記錄待確認的招式,pending 只記上一招,控制是否多等一次更新
		//marked 按角色 ID 記錄本回合可能退場的人,避免換人後把原本的標記套到同一位置的替補
		if (!loop.cleopatra || loop.cleopatra.turnNumber !== turnNumber || loop.cleopatra.stage !== stage) {
			loop.cleopatra = { turnNumber,stage,waiting: new Map(),marked: new Set() };
		}
		const plan = loop.cleopatra;
		//原生 execute 可能自行處理失敗,呼叫結束仍須確認技能有進入冷卻,換人或技能消失則清除舊紀錄
		for (const [key,attempt] of plan.waiting) {
			const { caster,index,target } = attempt;
			const current = abilities[caster.index]?.[index];
			if (characterList[caster.index]?.id !== caster.id || !current) {
				plan.waiting.delete(key);
			} else if (isCooling(caster,current)) {
				//已看到 1 技進入冷卻,即使 13709 尚未同步也先避開同一人,等遊戲回報就緒才可再放
				if (caster.isJob && index === 0 && target) plan.marked.add(target.id);
				if (caster.id === 5473 && index === 3) plan.marked.add(caster.id);//自身破滅也占一次退場
				plan.waiting.delete(key);
			}
		}
		//若 1 技被禁用或發動條件明確不符,即使縮短冷卻也無法接招
		const firstCooling = isCooling(job,first) && !first._abilityData?.is_banned &&
			first._abilityData?.is_condition_satisfy !== false;
		const previous = plan.pending;
		plan.pending = null;
		//エレイン的 4 技消耗契晶且自身冷卻為 0,改以英靈 1 技確實重置作為下一次施放的依據
		if (previous?.resetFirst && previous.id === 5496 && canUse(job,first)) plan.waiting.delete(previous.key);
		//送招後狀態仍未變,先讓監控多等一輪,之後僅略過未確認的招式,不讓整場戰鬥停住
		if (previous && (plan.waiting.has(previous.key) || previous.resetFirst && firstCooling)) return;
		//markedCount 只估算可能退場的人數,即使 lights + markedCount 達標,仍以 lights 判斷當前技能效果
		const markedCount = frontline.filter(hasSmoke).length;
		const firstReady = canUse(job,first);
		//任一存活前排的 HP 降到 40% 以下(含),或存活敵人滿珠時,提早施放弱化與減傷技能
		const danger = frontline.some(member => member.hp <= (member.maxHp ?? member._avatarData?.hpmax) * 0.4) ||
			battleWorld.enemyStatusBarList?.some((bar,i) => {
				const max = bar?.getMaxChargeTurnDots?.();
				return battleWorld.enemyList?.[i]?.hp > 0 && max > 0 && bar.getActiveChargeTurnDots?.() >= max;
			});
		//專武 Burst 可縮短英靈技能冷卻,本人不能 Burst 時保留原本的三人接力及缺員判斷
		const burstOnAttack = !isCharacterBurstBanned(job) && (job.burst ?? job._avatarData?.burst) >= 100 ? true : undefined;

		return processGeneralBattleTurn(turn,{
			burstOnAttack,
			/**
			 * @description 共用流程會先檢查幻獸,有合法的 1 技目標,且 1 技就緒或有招式能縮短冷卻時,先暫緩召喚
			 * 連招結束或找不到合法目標時放行,交給共用流程選擇可用幻獸
			 */
			canSummon(_summon,findAbilityTarget) {
				if (!(firstReady || firstCooling) || !findAbilityTarget(job,first)) return true;
				if (firstReady || canUse(job,ex) || canUse(job,third) && canAim(job,third)) return false;
				return !frontline.some(member => {
					const skill = abilities[member.index]?.[getCleopatraReducerSlot(member)];
					return canUse(member,skill) && allowReducer(member) && canAim(member,skill);
				});
				/** @description 需要指定隊友的減冷卻技能必須有合法對象,無需選人的全體技可直接列入考慮 */
				function canAim(caster,skill) {
					return !(skill.isPartyMemberSelectable?.() ?? skill._abilityData.party_member_selectable) ||
						!!findAbilityTarget(caster,skill);
				}
			},
			/**
			 * @description 共用選人流程已排除陣亡者與 getNotSelectableMembers() 禁選的角色,實際送招前會再選一次
			 * 1 技交給專用選人規則,單體減冷卻固定給英靈,英靈被禁選就回傳 null,避免浪費在其他人身上
			 * 未指定規則的技能回傳 undefined,沿用共用流程的補血或增益選人方式
			 */
			selectLivingTarget(caster,skill,eligible) {
				if (caster.isJob && skill._index === 0) return findSmokeTarget(eligible);
				//若 3 技在該版本仍需選單體,也要讓滿血的英靈吃到減冷卻
				if (caster.isJob && skill._index === 2 || isReducer(caster,skill)) {
					return eligible.find(member => member.isJob && member.id === job.id) ?? null;
				}
			},
			/**
			 * @description 為這次決策建立技能排序規則,順位值越小越早施放,99 代表本次不加入佇列
			 * 共用流程只執行第一個可行動作,因此每次 1 技恢復就緒,都有機會插在下一招減冷卻之前
			 */
			prepareSkillPriority(_needRecover,findAbilityTarget) {
				//canRepeat 表示 1 技在冷卻中且目前仍有可選的隊友,真正重放前還需確認技能就緒並重新選人
				const canRepeat = firstCooling && findAbilityTarget(job,first) != null;
				//2 技從三燈起追加四種持續傷害與神傷,若未遇險且預計回合末可達三燈,優先保留這招
				//例如目前兩燈、一人帶煙,先等下回合確認燈數,若敵人滿珠,則立即利用 2 技的必中弱化
				const holdSecond = !danger && lights < 3 && lights + markedCount >= 3;
				//不需保留時,已達三燈、遇險或無法接回 1 技就排 8,其餘排 85,等連招後重新估算退場人數
				const secondPriority = holdSecond ? 99 : lights >= 3 || danger || !canRepeat ? 8 : 85;
				//jobCooling 排除已由 canRepeat 評估的 1 技,teamCooling 另計存活隊友的冷卻
				const jobCooling = abilities[jobIndex]?.some(skill => skill && skill !== first && isCooling(job,skill));
				const teamCooling = jobCooling || frontline.some(member => !member.isJob &&
					abilities[member.index]?.some(skill => isCooling(member,skill)));
				//3 技補血、減傷 40% 並縮短全隊冷卻 1 回合,三燈起追加防禦,十燈時可回滿全隊 HP並提升特殊攻擊
				//能接回 1 技、遇險或已滿十燈時排 12,其他情況只在隊中還有其他技能冷卻時排 78
				const thirdPriority = canRepeat || danger || lights >= 10 ? 12 : teamCooling ? 78 : 99;
				//專用 EX 未滿五燈只縮短自身冷卻 1 回合,能接回 1 技才排 14
				//五燈起全隊冷卻縮短 2 回合,若能接回 1 技或隊中還有其他技能冷卻,就排 79,讓隊友先用一般技能
				const exPriority = lights >= 5 && (canRepeat || teamCooling) ? 79 : canRepeat ? 14 : 99;
				//陣列依序對應 1、2、3 技及專用 EX,1 技固定排 1,若無合法對象,共用流程會改試下一招
				const priorities = [1,secondPriority,thirdPriority,exPriority];
				//逐招調整共用流程提供的順位,只有英靈、指定的準備技能和減冷卻技能套用專屬規則
				return (caster,skill,priority) => {
					const index = skill._index;
					if (caster.isJob) return canUse(caster,skill) ? priorities[index] ?? priority : 99;
					//水ニャルラトホテプ、フルーレティ可先掛神傷,無須等英靈累積三燈
					if (isSetupSkill(caster,index)) {
						if (!canUse(caster,skill)) return 99;
						//風アトゥム先用 2 技補箭,再用 1 技指向英靈,避免 3 技先消耗矢束
						if (caster.id === 5134) return canRepeat ? 15 : priority;
						return 9;
					}
					if (!isReducer(caster,skill)) return priority;
					if (!canUse(caster,skill) || !allowReducer(caster)) return 99;
					//英靈沒有可縮短的冷卻時,保留單體減冷卻及需要消耗契晶的招式
					if (!canRepeat && !jobCooling && [5052,6060,5134,5496].includes(caster.id)) return 99;
					//能接回 1 技且未滿五燈時排 16,其餘排 80,讓五燈以上的全隊 EX 有機會先施放
					//風アトゥム例外,只要能接回 1 技就排 16,緊接在順位 15 的補箭之後
					return canRepeat && (lights < 5 || caster.id === 5134) ? 16 : 80;
				};
			},
			/**
			 * @description 共用流程確定施技者和目標後、送出請求前記下本次嘗試,此時尚未確認成功
			 * resetFirst 記錄送出減冷卻技能時 1 技是否仍在冷卻,供下一次監控確認是否恢復就緒
			 */
			onSkillAttempt(caster,index,target) {
				const reducer = caster.isJob ? index === 2 || index === 3 : getHimeSkill(caster,index)?.cleopatraReducer === true;
				if (caster.isJob || reducer || isSetupSkill(caster,index)) {
					const key = caster.id + ":" + index;
					plan.waiting.set(key,{ caster,index,target });
					plan.pending = { key,id: caster.id,resetFirst: firstCooling && reducer };
				}
			}
		});
		/**
		 * @description 依站位讀取 status_effects,每個項目若是陣列就取最後一筆,並把效果 ID 轉成數字比對
		 * 13705 要讀取 level,找不到效果或缺少層數時改查追蹤器
		 * 13709 只判斷有無,僅在角色狀態清單尚未載入時查追蹤器,避免把已移除的加護算回來
		 */
		function readEffect(member,id) {
			const statuses = battleWorld.battleStatus?._partyMembers?.[member.index]?.status_effects;
			for (const entry of Object.values(statuses ?? {})) {
				const effect = Array.isArray(entry) ? entry.at(-1) : entry;
				if (Number(effect?.id) === id && (id !== LIGHT_ID || effect.level != null)) return effect;
			}
			if (statuses != null && id === SMOKE_ID) return null;
			const tracker = battleWorld.statusEffectList?.[id];
			const tracked = tracker?.getCooldownInfoCharacter?.(member.index) ?? tracker?._characters?.[member.index];
			return tracked?.at(-1);
		}
		/**
		 * @description 判斷選人及估算退場時是否要把這名隊員當作已帶煙
		 * 除了 13709,也納入已確認 1 技進入冷卻但狀態尚未同步的對象,以及 5473 自身破滅的退場風險
		 */
		function hasSmoke(member) {
			return plan.marked.has(member.id) || !!readEffect(member,SMOKE_ID);
		}
		/** @description 技能回報尚未就緒,或該站位及技能格的剩餘冷卻大於零,任一成立就先視為冷卻中 */
		function isCooling(caster,skill) {
			return !!skill && (skill._abilityData?.ready === false ||
				battleWorld.battleStatus?._abilityTurns?.[caster.index]?.[skill._index] > 0);
		}
		/** @description 同時檢查原生就緒、禁用及發動條件,再排除仍在冷卻或已送出但尚未確認的同一招 */
		function canUse(caster,skill) {
			return isSkillReady(skill) && !isCooling(caster,skill) && !plan.waiting.has(caster.id + ":" + skill._index);
		}
		/** @description 召喚判斷及退場評分只知道角色,從本人最多四個欄位找指定減冷卻技,索引 0 也有效 */
		function getCleopatraReducerSlot(member) {
			const skills = HIME_SKILLS[member.id];
			if (member.isJob || !skills) return undefined;
			for (const index in skills) {
				if (skills[index].cleopatraReducer) return Number(index);
			}
			return undefined;
		}
		/** @description 辨認隊友的準備技能,5386 的 3 技、9016 的 2 技可附加神傷,5134 的 2 技可補充矢束 */
		function isSetupSkill(caster,index) {
			return (caster.id === 5386 && index === 2) || (caster.id === 9016 && index === 1) ||
				(caster.id === 5134 && index === 1);
		}
		/** @description 依神姬 ID 和從 0 起算的技能索引比對減冷卻清單,英靈的 3 技與 EX 另行排序 */
		function isReducer(caster,skill) {
			return getHimeSkill(caster,skill._index)?.cleopatraReducer === true;
		}
		/** @description 檢查減冷卻技能的附帶效果,避免阻止預期的退場,或讓退場人數超過隊伍能承受的範圍 */
		function allowReducer(caster) {
			//かぐや姫會給全隊不屈,未滿十燈且有人預計退場時,只有遇險才優先保命
			if (caster.id === 5516) return lights >= 10 || danger || !markedCount;
			//光プロセルピナ會給自己破滅,若她已算入預計退場者,無須再扣一次,否則先檢查能否多退一人
			if (caster.id === 5473) return hasSmoke(caster) || canMarkAnother();
			return true;
		}
		/** @description 陣亡名單中要有具備角色 ID 的紀錄,才把 1 技的隨機復活列入考量 */
		function hasFallen() {
			return battleWorld.fallenList?.some(member => member?.id != null);
		}
		/** @description 判斷本次能否再讓一名隊友承擔退場風險,只計入現有隊員,尚未發生的復活不算在內 */
		function canMarkAnother() {
			//後備空位可能是 {},有效後備則可能只有 ID 而沒有 HP,排除英靈、陣亡紀錄及已知 HP 為零者
			const reserves = (battleWorld.subList ?? []).filter(member => member?.id != null && !member.isJob &&
				!member.hasFallen && !member.has_fallen && (member.hp == null || member.hp > 0));
			//實際送招前可能剛完成替補或復活,重新核對前排與帶煙人數
			const alive = battleWorld.characterList.filter(member => member?.hp > 0);
			const marked = alive.filter(hasSmoke).length;
			//safe 是這次新增標記前,扣除預計退場者後還能出戰的總人數,包含英靈與有效後備
			const safe = alive.length - marked + reserves.length;
			//safe 至少 4 人可再標記一人,剛好 3 人時,必須尚無人被標記,或已有陣亡者可救
			//剩 2 人以下就不再新增標記,避免連最後一名隊友都退場
			return safe > 3 || safe === 3 && (!marked || hasFallen());
		}
		/**
		 * @description 1 技指定存活神姬,隨機復活由遊戲另外處理,即使全員滿血、無人陣亡,也能先放 1 技
		 * 優先讓不同隊友取得煙之加護,增加回合末累積燈數的機會,需要救人時才考慮重選
		 */
		function findSmokeTarget(eligible) {
			const allies = eligible.filter(member => !member.isJob && member.id != null);
			const fresh = allies.filter(member => !hasSmoke(member));
			//沒有新對象、退場保護不允許,或滿十燈且已有人預計退場,就停止新增標記
			//此時只有在有人陣亡且能重選帶煙隊友時,才對第一個符合者施放以觸發復活,否則回傳 null 略過
			if (!fresh.length || !canMarkAnother() || lights >= 10 && battleWorld.characterList.some(member => member?.hp > 0 && hasSmoke(member))) {
				return hasFallen() ? allies.find(hasSmoke) ?? null : null;
			}
			//只對尚未帶煙的候選人評分,分數由高到低排列,同分時沿用前排順序
			return fresh.sort((a,b) => targetScore(b) - targetScore(a))[0];
		}
		/** @description 比較每個 1 技候選人的退場效益、對隊伍的支援價值、可接力 Burst 的人數及補血效益 */
		function targetScore(member) {
			let score = 0;
			//未滿十燈時,5378 風フレイヤ、5338 貞德、5259 闇及 5473 光プロセルピナ因退場或自動復活收益加 20 分
			//這裡按角色 ID 估計收益,沒有追蹤戰鬥中限用一次的被動是否已觸發
			if (lights < 10 && [5378,5338,5259,5473].includes(member.id)) score += 20;
			//減冷卻或可附加神傷的隊友扣 10 分,盡量留在場上支援,仍可在其他人選不足時接受 1 技
			if (getCleopatraReducerSlot(member) != null || [5386,9016].includes(member.id)) score -= 10;
			//光プロセルピナ的 4 技自帶破滅,能自行退場時將煙留給其他人
			if (member.id === 5473 && canUse(member,abilities[member.index]?.[3])) score -= 30;
			//假設候選人獲得 1 技的 100 點 Burst 槽,依前排順序試算,每人發動後可替後續角色補 10 點
			//被禁止 Burst 的角色即使吃到 1 技也不計入,這裡只評估選人效益,不改變實際槽量
			let count = 0;
			for (const ally of frontline) {
				if (isCharacterBurstBanned(ally)) continue;
				if (ally === member || (ally.burst ?? ally._avatarData?.burst) >= 100 - count * 10) count++;
			}
			//每多一人能 Burst 加 2 分,最後加上缺血比例,讓其他條件相同時優先補滿傷勢較重的角色
			const maxHp = member.maxHp ?? member._avatarData?.hpmax;
			return score + count * 2 + (maxHp > 0 ? 1 - member.hp / maxHp : 0);
		}
	}
	/**
	 * @description 依裝備、技能、道具及戰況選擇本輪動作,並套用英靈專屬的優先級
	 */
	async function processGeneralBattleTurn(turn,{
		soulSkillPriorities,prepareSkillPriority,burstOnAttack,canSummon,onSkillAttempt,selectLivingTarget,plannedSummon,canCommit
	} = {}) {
		const { loop,battleWorld,characterList,jobIndex } = turn;
		const queuedAbilities = [];
		const isParacelsus = characterList[jobIndex]?.id === 39;
		//自訂戰法可指定本輪幻獸及順位,null 表示保留召喚,未指定時仍先使用第一隻可用幻獸
		if (plannedSummon) queuedAbilities.push({ type: "summon",...plannedSummon });
		if (jobIndex > -1 && plannedSummon === undefined) {
			//取得UI面板上的幻獸
			const summonList = battleWorld?.battleUI?.SummonPanelGroup?.panelList || [];
			//取得所有能用的幻獸
			//依幻獸ID取得優先級,目前還沒想到怎麼排
			//battleWorld.summonList[summon.index].id
			//5012炎貴,5021炎皇,5024朱雀,5028炎天獄,5044炎天寶,5052炎機獸,5056炎騎,5060炎鬼神,5066炎鬼裝,5076炎童話,炎大貴
			//5014水貴,5020水皇,5022青龍,5029冰天獄,5045水天寶 ,5048水機獸,5054水騎,5061水鬼神,5068水鬼裝,5074水童話,水大貴
			//5015風貴,5017風皇,5025玄武,5030風天獄,5040風天寶,5051風機獸,5058風騎,5064風鬼神,5069風鬼裝,5077風童話,風大貴
			//5013雷貴,5019雷皇,5023白虎,5031雷天獄,5041雷天寶,5050雷機獸,5059雷騎,5062雷鬼神,5070雷鬼裝,5072雷童話,5078雷大貴
			//5011闇貴,5046闇皇,5027北斗,5033闇天獄,5042闇天寶,5049闇機獸,5057闇騎,5063闇鬼神,5067闇鬼裝,5073闇童話,闇大貴
			//5016光貴,5047光皇,5026南斗,5032光天獄,5043光天寶,5053光機獸,5055光騎,5065光鬼神,5071光鬼裝,5075光童話,光大貴
			//1. 存在27貝西摩斯時,檢查隊伍有無異常狀態 needRecover();
			//2. 存在5013雷貴時,檢查隊伍有無異常盾
			//3. 存在5011闇貴時,檢查敵人能量珠
			//4. 存在5027北斗時,檢查隊伍能量狀態
			//5. 存在5022青龍時,檢查隊伍HP

			//簡易版,使用第一個能用的幻獸
			const targetSummon = summonList.find(/* 找出召喚面板中第一隻可用的幻獸*/ summon =>
				summon.isUsable() && (!canSummon || canSummon(summon,findAbilityTarget)));
			//招喚幻獸
			if (targetSummon) {
				try {
					//排入駐列招喚幻獸
					const bufferedInput = kh.createInstance("SummonBufferedInput",[targetSummon.index]);
					await bufferedInput.execute();
					//不排入駐列直接招喚幻獸
					//await battleWorld.summonAttackExecute(targetSummon.index);
					assertBattleLoopActive(loop);
					//切換階段後有時候會顯示錯誤
					if (battleWorld.stage._currentStage > 1) {
						await sleep(100);
						assertBattleLoopActive(loop);
						requestBattleReload(loop,battleWorld,"換階段後召喚");
					}
				} catch (error) {
					assertBattleLoopActive(loop);
					if (error && error.bufferedInputLength >= 2) {
						debugLog("Summon attack execution failed.");
					}
					requestBattleReload(loop,battleWorld,"召喚資料不同步");
				}
				return;
			}
		}
		const adjustSkillPriority = prepareSkillPriority?.(needRecover,findAbilityTarget);
		const abilityList = battleWorld.characterAbilityList;
		let characterCount = 0;
		for (let i = 0; i < characterList.length; i++) {
			const character = characterList[i];
			if (!(character?.hp > 0)) continue;
			characterCount++;

			const skills = abilityList[i];
			if (!Array.isArray(skills)) continue;

			for (const skill of skills) {
				if (!isSkillReady(skill)) continue;
				const skillIdx = skill._index;
				const abilityData = skill._abilityData;
				const skillColor = abilityData.color || "unknown";
				let priority = getSkillPriority(character,skill,soulSkillPriorities);
				if (character.isJob) {
					if (isParacelsus) {
						if (skillIdx === 1 && abilityData.type === 55) priority = 81;//暴走
						if (skillIdx === 2 && abilityData.type === 1) priority = 82;//全體即座普攻
					}
				} else if ((priority === 70 || priority === 71) && !hasLowerPriorityReadySkills(character,skill,skills,priority)) {
					//同角色較早的技能都用過後,重置技回到顏色順位,沿用這次已查到的順位,不重複查表
					priority = SKILL_COLOR_PRIORITIES[skillColor] || 70;
				}
				if (adjustSkillPriority) priority = adjustSkillPriority(character,skill,priority);
				if (priority === 99) continue;
				queuedAbilities.push({
					type: "skill",
					characterIndex: i,
					abilityIndex: skillIdx,
					priority
				});
			}
		}
		if (characterCount === 0) return;
		//評估使用道具補血
		const cureItems = battleWorld?.battleStatus?._cureItems;
		const hasPotion = (cureItems?.[0]?.count ?? 0) > 0;
		const hasSuperPotion = (cureItems?.[1]?.count ?? 0) > 0;
		const potionStatus = evaluatePotionNeeds();
		//排在綠技最後
		if (potionStatus.needs > 0 && hasPotion) {
			queuedAbilities.push({
				type: "item",
				itemKey: "cure-bottle",
				targetIndex: potionStatus.highestPriorityTargetIndex,
				priority: 38
			});
		} else if (hasSuperPotion && potionStatus.shouldUse && !hasPotion) {
			queuedAbilities.push({
				type: "item",
				itemKey: "cure-medic",
				targetIndex: null,
				priority: 39
			});
		}
		//檢查技能數量
		if (queuedAbilities.length > 0) {
			//依照 priority 由小到大排序
			queuedAbilities.sort(/*依優先級數值由小到大排列可選動作*/ (a,b) => a.priority - b.priority);
			//使用技能
			const abilityUsed = await executePrioritizedAbilities();
			assertBattleLoopActive(loop);
			if (abilityUsed) return;
		}
		//英靈指定值優先,煉金預設普攻,一般戰法前排不足五人時開 Burst,滿五人時評估三人接力
		const useBurst = burstOnAttack ?? (!isParacelsus && (characterCount < 5 || countPossibleBurstMembers() >= 3));
		return attackWithBurstState(loop,battleWorld,useBurst,canCommit);
		/**
		 * @description 依優先級施放技能或使用道具
		 * @returns {Promise<boolean>} 是否成功施放了技能
		 */
		async function executePrioritizedAbilities() {
			try {
				const attackTargetPos = await battleWorld.getTarget();
				assertBattleLoopActive(loop);
				//取得目標期間若隊員、禁爆或槽量已改變,取消這次決策,交給下一輪重算
				if (canCommit && !canCommit()) return true;
				for (const abilityItem of queuedAbilities) {
					if (abilityItem.type === "summon") {
						const { panel,onAttempt } = abilityItem;
						if (!panel.isUsable()) return true;
						onAttempt();
						await kh.createInstance("SummonBufferedInput",[panel.index]).execute();
						return true;
					}
					//道具使用
					if (abilityItem.type === "item") {
						try {
							if (abilityItem.targetIndex !== null && abilityItem.targetIndex !== undefined) {
								await battleWorld.useItem(abilityItem.itemKey,abilityItem.targetIndex);
							} else {
								await battleWorld.useItem(abilityItem.itemKey);
							}
							return true;//先不連續執行
						} catch (itemError) {
							assertBattleLoopActive(loop);
							debugLog(`useItem fail: ${itemError}`);
							continue;
						}
					}
					//技能施放
					const character = battleWorld.characterList[abilityItem.characterIndex];
					const abilityPos = abilityItem.abilityIndex;
					//取得敵方目標後再讀取本次技能,避免沿用排序時的選人設定與禁止名單
					const skill = battleWorld.characterAbilityList?.[abilityItem.characterIndex]?.[abilityPos];
					if (!(character?.hp > 0) || !isSkillReady(skill)) continue;
					let targetChara = null;
					if (skill.isPartyMemberSelectable?.() ?? skill._abilityData.party_member_selectable) {
						targetChara = findAbilityTarget(character,skill);
						//沒有合法對象就改試下一招,不送出空目標,也不記錄為已嘗試
						if (!targetChara) continue;
					}
					try {
						//排入駐列施放技能
						onSkillAttempt?.(character,abilityPos,targetChara);
						const bufferedInput = kh.createInstance("AbilityBufferedInput",[character,abilityPos,attackTargetPos,targetChara]);
						await bufferedInput.execute();
						//不排入駐列直接施放技能
						//await battleWorld._useAbility(bufferedInput._character,bufferedInput._abilityPos,bufferedInput._attackTargetPos,bufferedInput._abilityTarget);
					} catch(error2) {
						assertBattleLoopActive(loop);
						const errorMsg = (error2 && error2.message) ? error2.message : String(error2);
						const isDesyncError = errorMsg.includes("characterAbilityList") || errorMsg.includes("undefined") || errorMsg === "{}";
						if (isDesyncError) {
							requestBattleReload(loop,battleWorld,"技能資料不同步");
						} else {
							debugLog(`useAbility fail: ${errorMsg}`);
							//if (error2 && error2.stack) {debugLog(`[Stack Trace]: ${error2.stack}`);}
						}
					}
					return true;//先不連續執行
				}
				return false;
			} catch(error) {
				assertBattleLoopActive(loop);
				debugLog("executePrioritizedAbilities: " + error);
				//自訂戰法可能還有未送出的 EX,即使召喚或選取目標失敗,也要重新決策才可攻擊
				return Boolean(canCommit);
			}
		}
		/**
		 * @description 英靈戰法規劃技能及實際施放時,共用同一套指定對象限制
		 * @param {Object} caster - 施技者
		 * @param {Object} skill - 遊戲中的技能實例
		 * @returns {Object|null} 可直接交給 AbilityBufferedInput 的角色,沒有合法目標時回傳 null
		 */
		function findAbilityTarget(caster,skill) {
			try {
				const data = skill._abilityData;
				const abilityType = skill.getPartyMemberSelectableType?.() ?? data.party_member_selectable_type;
				const restricted = Object.values(skill.getNotSelectableMembers?.() ?? data.not_selectable_members ?? {});
				//保留孔明與克麗奧佩脫拉 1 技不能指定自己的限制,選人前就先排除
				const excludeSelf = caster.isJob && (caster.id === 41 || caster.id === 48) && skill._index === 0;

				//英靈與神姬可能共用相同 ID,依遊戲規則同時比對 avatar_id 與 is_job
				//陣亡資料可能只保留 id、isJob,不能依目前前排位置推斷角色身分
				const canTarget = member => {
					if (!member || (excludeSelf && member === caster)) return false;
					if (!restricted.length) return true;
					const avatar = member._avatarData ?? member;
					const avatarId = avatar.avatar_id ?? member.id;
					const isJob = avatar.is_job ?? member.isJob ?? false;
					return avatarId != null && !restricted.some(blocked =>
						blocked?.avatar_id === avatarId && blocked.is_job === isJob);
				};

				//復活直接回傳陣亡紀錄,其 index 可能已由替補隊員占用,或超出前排範圍
				if (abilityType === "revive") {
					const fallen = (battleWorld.fallenList ?? []).filter(member =>
						member?.id != null && Number.isInteger(member.index) && member.index >= 0 && canTarget(member));
					return fallen.length ? fallen[Math.floor(Math.random() * fallen.length)] : null;
				}
				const eligible = battleWorld.characterList.filter(member => member?.hp > 0 && canTarget(member));
				//專屬戰法只能從合法存活者中選人,明確回傳 null 時不得再隨機指定其他人
				const selected = selectLivingTarget?.(caster,skill,eligible);
				if (selected !== undefined) return selected;
				if (abilityType === "buff") {
					//優先隨機選其他隊友,沒有隊友時才考慮合法的施技者
					const allies = eligible.filter(member => member !== caster);
					if (allies.length) return allies[Math.floor(Math.random() * allies.length)];
					return eligible.includes(caster) ? caster : null;
				}
				if (abilityType === "heal") {
					//從可指定的傷員中選 HP 比例最低者,全員滿血時略過
					let target = null;
					let lowestHpRatio = 1;
					for (const member of eligible) {
						const maxHp = member.maxHp ?? member._avatarData?.hpmax ?? member.hpmax;
						if (!(maxHp > 0)) continue;
						const ratio = member.hp / maxHp;
						if (ratio < lowestHpRatio) {
							lowestHpRatio = ratio;
							target = member;
						}
					}
					return target;
				}
				debugLog("unknown ability type: " + abilityType);
				return null;
			} catch(error) {
				debugLog("findAbilityTarget: " + error);
				return null;
			}
		}
		/**
		 * @description 判斷是否解除負面狀態
		 * @param {object} [member] - 指定時只檢查這位前排隊員,未指定時維持全隊檢查
		 * @returns {Boolean} 是否達到解除條件
		 */
		function needRecover(member) {
			const BAD_STATUS_IDS = new Set([
				10,11,12,16,17,18,22,25,26,
				54,55,56,57,58,59,60,61,62,63,64,65,69,89,134
			]);
			const characterPanelList = battleWorld.characterPanelList;
			if (!characterPanelList || characterPanelList.length === 0) return false;
			const statusEffectList = battleWorld.statusEffectList;
			if (!statusEffectList) return false;
			//前排清單與狀態面板依相同站位排列,避免把其他人的異常當成自身技能可以解除
			const targetIndex = member ? characterList.indexOf(member) : null;
			return characterPanelList.some(/*檢查該角色是否帶有要解除的負面狀態*/ (_,characterIndex) => {
				if (targetIndex !== null && targetIndex !== characterIndex) return false;
				for (const statusId of BAD_STATUS_IDS) {
					const statusData = statusEffectList[statusId];
					if (statusData && statusData._characters && statusData._characters[characterIndex]) {
						const characterData = statusData._characters[characterIndex][0];
						if (characterData !== undefined && characterData !== null) {
							return true;
						}
					}
				}
				return false;
			});
		}
		/**
		 * @description 依前排順序估算最多有幾人能發動 Burst,並計入每次 Burst 提供給後續角色的 10 點能量
		 */
		function countPossibleBurstMembers() {
			let possibleCount = 0;
			for (const character of battleWorld.characterList ?? []) {
				if (!(character?.hp > 0) || isCharacterBurstBanned(character)) continue;
				const gauge = Number.isFinite(character.burst) ? character.burst : character._avatarData?.burst;
				//槽量未回傳時先視為可能發動,確認連這個上限都不足三人時才關閉
				if (!Number.isFinite(gauge) || gauge >= 100 - possibleCount * 10) possibleCount++;
			}
			return possibleCount;
		}
		/**
		 * @description 評估是否需要喝水
		 * @returns {{ needs: number,highestPriorityTargetIndex: number,lowestHpRatio: number,shouldUse: boolean }}
		 * - needs: 血量低於 50% 且需要喝水的角色總數
		 * - highestPriorityTargetIndex: 最優先需要喝水的角色陣列索引
		 * - lowestHpRatio: 優先目標的血量比例
		 * - shouldUse: 是否喝水
		 */
		function evaluatePotionNeeds() {
			const status = { needs: 0,highestPriorityTargetIndex: -1,lowestHpRatio: 1,shouldUse: false };
			try {
				const characterList = battleWorld.characterList;
				characterList.forEach(/*統計低血量角色並決定藥水的優先目標*/ (character,index) => {
					const data = character?._avatarData;
					if (!data || data.hp === 0 || data.hpmax === 0) return;

					const hpRatio = data.hp / data.hpmax;
					if (hpRatio < 0.5) {//50%
						status.needs += 1;
						const isFirstTargetFound = status.highestPriorityTargetIndex === -1;
						const isJobCharacter = data.is_job;
						const isLowerHpRatio = hpRatio < status.lowestHpRatio;
						if (isFirstTargetFound || isJobCharacter || isLowerHpRatio) {
							status.highestPriorityTargetIndex = index;
							status.lowestHpRatio = isJobCharacter ? -1 : hpRatio;
						}
					}
				});
				status.shouldUse = (status.needs > 1) || (status.needs > 0 && status.lowestHpRatio === -1);
			} catch(error) {
				debugLog(`evaluatePotionNeeds Exception: ${error.message || error}`);
			}
			return status;
		}
	}
	/**
	 * @description 檢查技能是否處於可施放狀態
	 */
	function isSkillReady(skill) {
		const data = skill?._abilityData;
		return Boolean(data && data.ready && !data.is_banned && data.is_condition_satisfy !== false);
	}
	/**
	 * @description 取得技能的計算優先級
	 */
	function getSkillPriority(character,skill,soulSkillPriorities) {
		const priority = character.isJob ? soulSkillPriorities?.[skill._index] : getHimeSkill(character,skill._index)?.priority;
		if (priority !== undefined) return priority;
		const color = skill?._abilityData?.color || "unknown";
		return SKILL_COLOR_PRIORITIES[color] || 99;
	}
	/**
	 * @description 檢查同角色的其他技能中,是否有優先級小於目前技能且 Ready 的技能
	 */
	function hasLowerPriorityReadySkills(character,currentSkill,skills,currentPriority) {
		return skills.some(/*檢查另一個已就緒的技能是否應先於指定技能使用*/ otherSkill => {
			if (!isSkillReady(otherSkill) || otherSkill._index === currentSkill._index) return false;
			const otherPriority = getSkillPriority(character,otherSkill);
			return otherPriority < currentPriority;
		});
	}
	/**
	 * @description 背景使用大瓶藥水
	 */
	async function useSuperPotion() {
		try {
			const superPotionCount = _battleWorld?.battleStatus?._cureItems?.[1]?.count ?? 0;
			if (superPotionCount > 0) {
				const potionRes = await _httpClient.post({
					url: `${kh.env.urlRoot}/a_battles/${_battleId}/cure-medic/use`,
					json: {quest_type: _questType}
				},"unblock");
				if (potionRes && potionRes.body) {
					debugLog(JSON.stringify(potionRes.body,null,2));
					_battleWorld.battleStatus._cureItems[1]--;
				}
			} else {
				debugLog("no super potion");
			}
		} catch(error) {
			debugLog("useSuperPotion: " + error);
		}
	}
	/**
	 * @description 背景使用小瓶藥水
	 */
	async function usePotion(charaIdx) {
		try {
			const potionCount = _battleWorld?.battleStatus?._cureItems?.[0]?.count ?? 0;
			if (potionCount > 0) {
				const potionRes = await _httpClient.post({
					url: `${kh.env.urlRoot}/a_battles/${_battleId}/cure-bottle/use`,
					json: {quest_type: _questType,chara_pos: charaIdx}
				},"unblock");
				if (potionRes && potionRes.body) {
					debugLog(JSON.stringify(potionRes.body,null,2));
					_battleWorld.battleStatus._cureItems[0]--;
				}
			} else {
				debugLog("no potion");
			}
		} catch(error) {
			debugLog("usePotion: " + error);
		}
	}
	/**
	 * @description 檢查隊伍是否已經全滅
	 * @returns {Boolean} 若全滅回傳 true,否則回傳 false
	 */
	async function hasNoLivingCharacters(battleWorld) {
		try {
			const allCharacters = (battleWorld.characterList || []).concat(battleWorld.subList || []);
			const livingCharacters = allCharacters.filter(/*從前排與後備陣列排除空白角色項目*/ char => {
				return char != null && Object.keys(char).length > 0;
			});
			return livingCharacters.length === 0;
		} catch(error) {
			debugLog("hasNoLivingCharacters: " + error);
			return false;
		}
	}
	/**
	 * @typedef {object} HimeSkillEffect
	 * @description 項羽、賴光與赫克托爾共用神姬技能資料,各自決定施放時機,未填的旗標視為關閉,未填的限制不套用
	 * @property {boolean} [buff] 可在 Burst 前提高我方輸出,包含攻擊、急所、傷害上限及 Burst 增傷
	 * @property {boolean} [debuff] 可降低敵方防禦、屬性或 Burst 耐性,或提高敵方所受傷害
	 * @property {"party"|"ally"|"self"|"lowestHp"} [cleanse] 解除範圍,party 檢查全隊,ally 需指定一人,
	 *     self 只檢查施術者,lowestHp 由遊戲選 HP 比例最低者,單純異常免疫不列為解除
	 * @property {number} [element] 限制解除對象的屬性,火 0、水 1、風 2、雷 3、闇 4、光 5,省略時不限屬性
	 * @property {boolean} [excludeSelf] 排除施術者,即使本人符合屬性也不計入
	 * @property {boolean} [includeSelf] 附帶解除施術者自身的異常,本人不受 element 限制
	 * @property {boolean} [requiresFullJob] 施放前英靈槽量須達 100 才有全隊回復、解除等效果,不限制獨立的減冷卻
	 * @property {boolean} [requiresParty] 須確認技能已全體化、無須指定隊友,才把解除效果列入考量
	 * @property {"party"|"ally"|"self"|"selfJob"|"lowestHp"} [heal] 即時回復對象,selfJob 同時治療自身與英靈
	 * @property {number} [healElement] 只限制回復屬性,與解除用的 element 分開,例如(5423:2)全隊回血但解除限水
	 * @property {boolean} [healIncludesSelf] 回復另含施術者本人
	 * @property {boolean} [healExcludesSelf] 回復排除施術者本人
	 * @property {boolean} [healCanExpand] 遊戲明確回報不再需要單體選人時,改按全體回復評估
	 * @property {boolean} [conditionalHeal] 需額外觸發條件,急救時優先使用其他穩定的回復
	 * @property {number} [hpCost] 施術者支付的最大 HP 百分比
	 * @property {number|"reset"} [cooldown] 縮短的技能冷卻回合數,reset 代表直接重置指定顏色
	 * @property {"job"|"selfJob"|"ally"|"party"} [cooldownTarget] 英靈、自身與英靈、指定隊員或全隊
	 * @property {number} [cooldownElement] 減冷卻的受益屬性
	 * @property {"red"|"blue"} [cooldownColor] 僅限指定顏色的技能
	 * @property {number} [cooldownSetup] 減冷卻技之後的準備技能索引,從 0 起算,可指定英靈時優先安排
	 * @property {boolean} [conditionalCooldown] 受資源或發動次數限制,只預估機會,不直接判為就緒
	 * @property {boolean} [firstResetOnly] 僅戰鬥中第一次施放有全隊重置效果
	 * @property {boolean} [cooldownRisk] 有自滅或全隊降血等代價,不為縮短冷卻提前施放
	 * @property {number} [cost] 接力就緒時,預先扣除這招可能消耗的 Burst 槽量,省略時不扣
	 * @property {boolean} [partyCost] 全體每人各扣 cost 點,省略時只檢查施術者
	 */
	/**
	 * @typedef {object} HimeBurstGauge
	 * @description 只記錄直接加槽,(即座にバースト発動可能)按補足 100 計,直接打出 Burst、提高獲槽率或被動效果不折算
	 * @property {"party"|"ally"|"self"} scope 全隊、指定隊員或施術者自身
	 * @property {number|null} amount 可預估的充能量,null 代表已知有充能但數值待確認,不能當作 0 或滿槽
	 * @property {number} [element] 受益者的屬性,與 effect.element 的解除異常範圍各自判斷
	 * @property {boolean} [includeSelf] 單體充能另含施術者
	 * @property {boolean} [excludeSelf] 全隊充能排除施術者
	 * @property {boolean} [includeJob] 自身充能另含英靈
	 * @property {number} [firstParty] 首次施放的全隊充能量,只有追蹤首次施放的戰法才採用
	 * @property {number} [firstElement] 首次充能限定的屬性
	 * @property {boolean} [oncePerBattle] 每場限用一次
	 * @property {boolean} [requiresFullJob] 英靈已滿 100 才計入充能
	 * @property {boolean} [partyWhenNotSelectable] 遊戲確認免選人時改為全隊充能
	 * @property {number} [partyElement] 全體化時的受益屬性
	 * @property {number} [expandWith] 觸發全體化的前置技能索引
	 * @property {boolean} [requiresInstantBurst] 需確認當前技能版本有立即充滿效果
	 * @property {boolean} [requiresGaugeUp] 需確認當前技能版本確實加槽
	 * @property {boolean} [checkGaugeAmount] 依版本核對說明中的充能量
	 * @property {number} [minimumAmount] 不讀說明時可確認的最低充能量
	 */
	/**
	 * @typedef {object} HimeSkill
	 * @property {number} [priority] 自訂順位,數字小的先施放,省略時依 SKILL_COLOR_PRIORITIES 排序
	 *     34、44 用於先啟動狀態,61～64 先於一般紅技,黑、白技沒有預設顏色順位,須逐招指定
	 *     70、71 等同角色其他技能用過後再重置,80、81 則留到隊伍一般技能之後
	 * @property {HimeBurstGauge} [gauge] 直接充能及其條件,沒有這個欄位時不列為充能技
	 * @property {HimeSkillEffect} [effect] 增減益、解除、回血、減冷卻及消耗,純普攻、連擊或技能傷害提升不列為 Burst 增傷
	 * @property {boolean} [abilityBuff] 附帶全隊或英靈技能增傷的非黃技,美狄亞會在主要連招前優先使用
	 * @property {boolean} [instantBurst] 首發不扣槽的立即 Burst,Hector 通常排在 EX 後,也可提前補接力,再發費用看 effect.cost
	 * @property {boolean} [cleopatraReducer] Cleopatra 戰法指定可縮短 1 技冷卻的技能,其他減冷卻技能不自動列入
	 */
	/**
	 * @description hime_id 分組,組內用從 0 起算的技能索引,名稱註解只供核對
	 * 例如 HIME_SKILLS[5496][3] 同時記錄第 4 技的順位、充能、其他效果及 Cleopatra 用法
	 * 只存固定規則,首次使用、當下槽量、選人限制及可用狀態由各戰法在每次決策時重新判斷
	 * @type {Record<number, Record<number, HimeSkill>>}
	 */
	const HIME_SKILLS = {
		1: { //サタン
			0: { effect: { debuff: true } },//デッドエンド+
		},
		3: { //ソル
			0: { effect: { cleanse: "party",heal: "party" } },//太陽光炉+
		},
		7: { //ガイア
			0: { effect: { heal: "self" } },//エターナルゲイル+
		},
		11: { //テュール
			0: { effect: { debuff: true } },//スタンショッカー+
			1: { effect: { buff: true } },//ルーンティール+
			2: { effect: { buff: true } },//フィニッシュインパクト
		},
		12: { //アレス
			1: { effect: { buff: true } },//マルス・フレア+
		},
		16: { //シヴァ
			1: { effect: { buff: true } },//リグ・ヴェーダ+
		},
		19: { //ベルゼブブ
			2: { effect: { buff: true } },//ダークライオット
		},
		24: { //アルテミス
			2: { effect: { buff: true } },//フルムーンブラッド
		},
		26: { //ニケ
			1: { effect: { heal: "party" } },//エンジェルフェザー+
		},
		28: { //キュベレー
			0: { effect: { debuff: true } },//ミスルトゥドレイン+
			1: { effect: { buff: true } },//イデア・マーテル+
		},
		33: { //クロノス
			1: { effect: { buff: true } },//独裁+
		},
		36: { //ラミエル
			1: { effect: { buff: true } },//ライジングハート+
			2: { gauge: { scope: "party",amount: 10 } },//プリティーショック
		},
		45: { //ブリュンヒルデ
			1: { effect: { heal: "party" } },//火の抱擁+
			2: { effect: { buff: true } },//ヴァルキリーアサルト
		},
		61: { //ベルフェゴール
			2: { effect: { buff: true,debuff: true } },//七つの大罪
		},
		69: { //ゼピュロス
			0: { effect: { heal: "party" } },//豊穣の風+
		},
		70: { //ボレアス
			0: { effect: { buff: true } },//イビルアクィロー+
		},
		75: { //インドラ
			0: { effect: { heal: "self" } },//ボルテージヒール+
			1: { effect: { cleanse: "party" } },//アクティブエレキ
		},
		78: { //ネルガル
			0: { effect: { debuff: true } },//黒炎破+
		},
		87: { //イグニス
			1: { effect: { buff: true } },//ラブラブヒート
		},
		88: { //アモン
			2: { gauge: { scope: "party",amount: 10 } },//心眼
		},
		89: { //アモン[魔力解放]
			2: { effect: { debuff: true } },//冥界破
		},
		5001: { //ミカエル
			1: { gauge: { scope: "party",amount: 20 } },//サン・ミシェル+
			2: { effect: { buff: true } },//セイクリッドコンビクト
		},
		5002: { //アマテラス
			2: { effect: { debuff: true } },//日蝕
		},
		5003: { //スサノオ
			1: { effect: { heal: "self" } },//黒神の血+
			2: { effect: { buff: true } },//狂暴化
		},
		5004: { //トール
			1: { effect: { heal: "self" } },//ヘイトスマッシュ+
		},
		5005: { //不動明王
			0: { gauge: { scope: "self",amount: 20 } },//煩焼烈火+
			1: { effect: { buff: true } },//怒髪天+
		},
		5006: { //ティターニア
			0: { effect: { buff: true } },//フェアリーソング+
			1: { gauge: { scope: "ally",amount: 30 } },//ラブバラード+
		},
		5010: { //アプロディーテ
			0: { effect: { heal: "party" } },//ビューティーアクア+
			1: { effect: { cleanse: "party" } },//ウォッシュデトックス+
		},
		5011: { //クー・フーリン
			0: { gauge: { scope: "self",amount: 20 } },//クー・ド・ヴァン+,覺醒前 +20,覺醒後 ++ 見 5111:0
			1: { effect: { buff: true } },//アンティシペイト・アイ+
		},
		5012: { //スヴァローグ
			1: { gauge: { scope: "self",amount: 20 },effect: { buff: true } },//サンスプレッド+
		},
		5013: { //[真夏の太陽]ソル
			0: { effect: { debuff: true } },//シャインプロミネンス+
			1: { effect: { cleanse: "party",heal: "party" } },//サンセットキュア+
			2: { effect: { buff: true } },//コロナフラワー
		},
		5014: { //ニケ[魔力解放]
			0: { effect: { debuff: true } },//ヒュドールショット+
			1: { effect: { buff: true } },//デアウイング+
			2: { effect: { heal: "party" } },//リカバリーフェザー
		},
		5015: { //オーディン
			0: { gauge: { scope: "self",amount: 20 } },//ルーンストーム+
			2: { effect: { buff: true } },//ガグンラーズ
		},
		5017: { //龍王
			1: { effect: { debuff: true } },//超圧水牙砲+
		},
		5018: { //メタトロン
			0: { effect: { buff: true } },//カウントダウン+
			1: { effect: { buff: true } },//オーバーリミット +
			2: { gauge: { scope: "self",amount: 100 } },//ラウンチアウト
		},
		5019: { //ブラフマー
			1: { effect: { heal: "self" } },//コスモチャージ+
		},
		5020: { //閻魔
			0: { effect: { debuff: true } },//魂絶獄裁+
			1: { effect: { buff: true } },//護心炎活+
		},
		5021: { //クトゥルフ
			0: { gauge: { scope: "self",amount: null } },//異界からの呼び声+
			1: { effect: { debuff: true } },//メンタルアベレーション+
			2: { effect: { buff: true } },//マッドカルティズム
		},
		5022: { //アザゼル
			0: { effect: { buff: true } },//ストームズィール+
		},
		5023: { //[雷鳴の魔女]ミカエル
			1: { effect: { buff: true } },//スウィートセント+
			2: { effect: { buff: true } },//ハロウィンフェイテ
		},
		5024: { //エア
			1: { gauge: { scope: "self",amount: 20 } },//ディメンション・バリア+
			2: { effect: { buff: true } },//エヌマ・エリシュ
		},
		5025: { //オシリス
			2: { gauge: { scope: "party",amount: 15 },effect: { heal: "party" } },//闇の豊穣
		},
		5026: { //[光の使徒]サタン
			1: { effect: { buff: true } },//サンクトプラエダム+
		},
		5027: { //ユピテル
			1: { gauge: { scope: "self",amount: 30 },effect: { buff: true,heal: "self" } },//レゾリューション+
			2: { effect: { buff: true } },//リーンフォース
		},
		5029: { //[白雪の天使]ラファエル
			0: { effect: { debuff: true } },//アイシクルプリズン+
		},
		5030: { //ウリエル
			1: { effect: { buff: true } },//クリムゾンフューリー+
		},
		5031: { //ハスター
			1: { effect: { debuff: true } },//エメラルド・ラマ+
			2: { effect: { buff: true } },//ルクス・アルデバラン
		},
		5032: { //[日蝕姫]アマテラス
			1: { effect: { debuff: true } },//皆既日蝕+
		},
		5033: { //[月光の巫女]ツクヨミ
			1: { effect: { buff: true } },//明月之珠+
			2: { effect: { debuff: true } },//月影発矢
		},
		5034: { //セト
			2: { effect: { cleanse: "party",heal: "party" } },//マキーナリジェネイト
		},
		5036: { //サラスヴァティー
			0: { effect: { buff: true } },//ガッガルティハイ+
			1: { gauge: { scope: "ally",amount: 30,includeSelf: true },effect: { heal: "ally",healIncludesSelf: true } },//ガットハークラー+
		},
		5038: { //テュール[神化覚醒]
			0: { effect: { debuff: true } },//スタンショッカー++
			1: { effect: { buff: true } },//ルーンティール++
			2: { gauge: { scope: "self",amount: 100,requiresInstantBurst: true },effect: { buff: true } },//フィニッシュインパクト+
		},
		5039: { //トール[神化覚醒]
			1: { effect: { heal: "self" } },//ヘイトスマッシュ++
			2: { effect: { buff: true } },//メギンギョルズ+
		},
		5041: { //スサノオ[神化覚醒]
			1: { effect: { heal: "self" } },//黒神の血++
			2: { effect: { buff: true } },//狂暴化+
		},
		5042: { //ネフティス
			1: { effect: { buff: true } },//フュリーターン+
			2: { effect: { buff: true } },//ハンマーチェイス
		},
		5043: { //マルドゥーク
			1: { effect: { buff: true } },//ロイヤルタクティクス+
			2: { gauge: { scope: "self",amount: 100 } },//キングリーベル
		},
		5044: { //マルス
			0: { effect: { debuff: true } },//グラディウスバースト+
			2: { effect: { buff: true } },//タイクーンオーダー
		},
		5045: { //ヴィシュヌ
			0: { effect: { buff: true } },//ロールアクセラレイト+
			1: { effect: { buff: true } },//マキシマムベロシティ+
		},
		5046: { //キュベレー[魔力解放]
			0: { effect: { debuff: true } },//レオンミストラル+
			1: { effect: { heal: "self" } },//ポトニア・テローン+
			2: { effect: { buff: true } },//ベースティアハンチ
		},
		5047: { //スヴァローグ[神化覚醒]
			1: { gauge: { scope: "self",amount: 20 },effect: { buff: true } },//サンスプレッド++
		},
		5048: { //タナトス
			0: { gauge: { scope: "self",amount: 25 } },//グリムリーパー+
			1: { effect: { debuff: true } },//ハロスオブリージュ+
		},
		5049: { //アーシラト
			0: { gauge: { scope: "party",amount: 20 } },//ビロウスパウト+
			1: { effect: { buff: true } },//ブレイブフレート+
			2: { effect: { buff: true } },//フィレナソング
		},
		5050: { //アテナ
			1: { effect: { buff: true } },//パラスエレオス+
		},
		5051: { //アレス[神化覚醒]
			1: { effect: { buff: true } },//マルス・フレア++
			2: { effect: { buff: true } },//滾る血潮+
		},
		5052: { //アトゥム
			0: { priority: 70,effect: { cooldown: 1,cooldownTarget: "ally" },cleopatraReducer: true },//カーテイルラウンド+
			1: { effect: { buff: true,heal: "ally" } },//リクレイムフォート+
		},
		5053: { //プルート
			2: { effect: { buff: true } },//タクティークスタック
		},
		5054: { //ティターニア[神化覚醒]
			0: { effect: { buff: true } },//フェアリーソング++
			1: { gauge: { scope: "ally",amount: 30 } },//ラブバラード++
		},
		5055: { //シャマシュ
			1: { effect: { heal: "self" } },//イデアプルーフ+
			2: { effect: { buff: true } },//レークスアプライド
		},
		5056: { //スィーリア
			0: { effect: { debuff: true } },//リッターグランツ+
			2: { effect: { buff: true } },//プレズィデントヴェルデ
		},
		5058: { //マモン
			1: { effect: { debuff: true } },//オプティマスレビン+
		},
		5059: { //ソル[神化覚醒]
			0: { effect: { cleanse: "party",heal: "party" } },//太陽光炉++
		},
		5061: { //フレイ
			0: { gauge: { scope: "self",amount: 20 } },//ラージェデメリション+
			1: { effect: { buff: true } },//グランドシャーンス+
			2: { effect: { buff: true } },//ヴォーパルシュトラーレン
		},
		5062: { //ネプチューン
			1: { gauge: { scope: "ally",amount: 25 } },//アミークスエール+
		},
		5063: { //[夏夜の爆華]メタトロン
			0: { effect: { buff: true } },//アッドガンパウダー+
			1: { effect: { buff: true } },//マズルプレイス+
			2: { gauge: { scope: "self",amount: 100 } },//ホールイグニッション
		},
		5065: { //エア[神化覚醒]
			1: { gauge: { scope: "self",amount: 30 } },//ディメンション・バリア++
			2: { effect: { buff: true } },//エヌマ・エリシュ+
		},
		5066: { //ラー
			0: { gauge: { scope: "self",amount: 10 } },//アラウンドザアーラム+
			1: { gauge: { scope: "self",amount: 10 } },//ループザショーラ+
			2: { effect: { buff: true } },//ムハーファザストリング
		},
		5067: { //[紅雷撫子]龍王
			2: { effect: { cleanse: "ally",heal: "ally" } },//破魔衝雷
		},
		5068: { //[月下繚乱]アルテミス
			1: { effect: { debuff: true } },//アーミナペネトレイト+
			2: { effect: { buff: true } },//ロンポットサポート
		},
		5069: { //サタン[神化覚醒]
			0: { effect: { debuff: true } },//デッドエンド++
			2: { gauge: { scope: "self",amount: null } },//ダークネスロスト+
		},
		5070: { //チェルノボーグ
			0: { gauge: { scope: "self",amount: 30 } },//グルームウラップ+
			2: { effect: { buff: true } },//ドゥシアーボロウ
		},
		5071: { //アリアンロッド
			2: { gauge: { scope: "self",amount: 100 },effect: { buff: true } },//エステリックセット
		},
		5072: { //バアル[魔力解放]
			1: { effect: { debuff: true } },//ウィークニングスパーク+
			2: { priority: 70,effect: { heal: "self" } },//ユニットチャージ
		},
		5073: { //ウリエル[神化覚醒]
			1: { effect: { buff: true } },//クリムゾンフューリー++
			2: { effect: { buff: true } },//サーマルストレージ+
		},
		5075: { //[万霊と死神]オシリス
			2: { effect: { heal: "party",cost: 20 } },//アズィームオシレイオン
		},
		5076: { //オーディン[神化覚醒]
			0: { gauge: { scope: "self",amount: 30 } },//ルーンストーム++
			2: { effect: { buff: true } },//ガグンラーズ+
		},
		5077: { //ベリト
			0: { effect: { buff: true } },//オーアズシュート+
			2: { effect: { buff: true } },//デリュードセルフ
		},
		5078: { //孫策[雪蓮]
			1: { gauge: { scope: "party",amount: 10 },effect: { buff: true } },//大号令+
		},
		5079: { //アイテール
			0: { gauge: { scope: "party",amount: 20 } },//ディールエネルゲイア+
			1: { effect: { buff: true } },//リトリーヴアウラー+
			2: { effect: { buff: true,cost: 10 } },//アエルコンフリクト
		},
		5080: { //ブラフマー[神化覚醒]
			0: { gauge: { scope: "self",amount: 20 } },//ライトニングミサイル++
			1: { effect: { heal: "self" } },//コスモチャージ++
		},
		5081: { //サマエル
			1: { effect: { debuff: true } },//コラープスディフェンド+
		},
		5082: { //不動明王[神化覚醒]
			0: { gauge: { scope: "self",amount: 20 } },//煩焼烈火++
			1: { effect: { buff: true } },//怒髪天++
			3: { effect: { buff: true } },//怒気調伏
		},
		5083: { //[神楽巫女]ニケ
			1: { effect: { buff: true } },//援力符陣+
			2: { gauge: { scope: "party",amount: 100 } },//符力供給,消耗 7 枚護符,由遊戲判斷可用狀態
		},
		5084: { //[麗しの羽]アプロディーテ
			0: { effect: { buff: true } },//軒昂の粧+
			2: { effect: { heal: "party" } },//活性華流
		},
		5085: { //[翠角の使徒]ネフティス
			0: { effect: { debuff: true } },//ブロウアントラー+
			1: { effect: { buff: true } },//スティッフリゾルブ+
			2: { gauge: { scope: "self",amount: 30 },effect: { buff: true } },//フォーシブパルション
		},
		5086: { //ティシュトリヤ
			0: { effect: { debuff: true } },//グリッセンミーティア+
			1: { effect: { buff: true } },//フォンドインパート+
			2: { effect: { heal: "ally",hpCost: 20 } },//ティアデヴォーション
		},
		5087: { //イシス
			1: { effect: { buff: true } },//タクティカルスウィッチ+
			2: { effect: { heal: "self" } },//スターディーインテント
		},
		5088: { //[黒衣の愛猫]バステト
			2: { effect: { buff: true } },//ねこまんまドネーション
		},
		5089: { //ユースティティア
			0: { gauge: { scope: "self",amount: 100 },effect: { buff: true } },//フォースフルアサルト+
			2: { effect: { cleanse: "self",cost: 30,heal: "self" } },//エヴァーリゲイン
		},
		5090: { //ウォフ・マナフ
			2: { effect: { debuff: true,cost: 30 } },//リキッドケイジ
		},
		5091: { //タケミナカタ
			1: { effect: { heal: "self" } },//君命無弐+
			2: { effect: { buff: true } },//参界流転
		},
		5092: { //ミカエル[神化覚醒]
			1: { gauge: { scope: "party",amount: 20 },effect: { buff: true } },//サン・ミシェル++,沿用原表,HimeData 未列數值
			2: { effect: { buff: true } },//セイクリッドコンビクト+
		},
		5093: { //カーリー
			0: { effect: { buff: true } },//イグザルトコンバット+
			2: { gauge: { scope: "self",amount: 100 } },//メディシナルパウアー
		},
		5094: { //エール
			1: { effect: { heal: "self" } },//エリシェーヴァ+
		},
		5095: { //[黒焔のメイド]アモン
			1: { gauge: { scope: "party",amount: 20 },effect: { buff: true } },//レイスドブランディ+
			2: { effect: { buff: true } },//ヴァレットレリージオ
		},
		5097: { //ディアンケヒト
			0: { effect: { cleanse: "party",heal: "party" } },//メディカルチェック+
		},
		5098: { //ラクシュミー
			0: { effect: { buff: true } },//クリスタルエッジ+
		},
		5100: { //メタトロン[神化覚醒]
			0: { effect: { buff: true } },//カウントダウン++
			1: { effect: { buff: true } },//オーバーリミット++
			2: { gauge: { scope: "self",amount: 100 } },//ラウンチアウト+
		},
		5102: { //ユミル
			2: { gauge: { scope: "self",amount: 30 },effect: { buff: true } },//ソウルサティエティー
		},
		5103: { //ミネルヴァ
			0: { effect: { buff: true } },//プルーマブリーズ+
		},
		5104: { //マルドゥーク[神化覚醒]
			1: { effect: { buff: true } },//ロイヤルタクティクス++
			2: { gauge: { scope: "self",amount: 100 } },//キングリーベル+
		},
		5105: { //[妖焔なる女帝]マモン
			0: { gauge: { scope: "self",amount: 15 } },//メルトテンプレチャー+
			1: { effect: { buff: true } },//クイーンリワード+
		},
		5106: { //ルー
			0: { effect: { debuff: true } },//ブアフネッフ+
			1: { gauge: { scope: "self",amount: 20 } },//フォガブラギ+
			2: { priority: 70,effect: { buff: true } },//サウィルダーナハ
		},
		5107: { //[波乗り獣王]キュベレー
			0: { effect: { debuff: true } },//スラッピーセクション+
		},
		5110: { //ヴァハグン
			0: { effect: { debuff: true } },//インビンシブルブロウ+
			1: { effect: { buff: true } },//アメイジングローア+
		},
		5111: { //クー・フーリン[神化覚醒]
			0: { gauge: { scope: "self",amount: 40 } },//クー・ド・ヴァン++
			1: { effect: { buff: true } },//アンティシペイト・アイ+
		},
		5112: { //[闇夜の婚礼]ガイア
			2: { effect: { heal: "self" } },//フェアウェルギフト
		},
		5113: { //イリス
			1: { effect: { debuff: true,cost: 20 } },//シェイドブレイク+
			2: { gauge: { scope: "self",amount: 10 } },//グロリアスセイバー
		},
		5114: { //[夢綿の芳旋]ウリエル
			1: { effect: { heal: "ally" } },//スウィートクッション+
		},
		5115: { //シヴァ[神化覚醒]
			1: { effect: { buff: true } },//リグ・ヴェーダ++
			2: { gauge: { scope: "self",amount: 20 } },//マハーカーラ+
		},
		5116: { //女媧
			0: { effect: { debuff: true } },//崩陸響+
			1: { effect: { buff: true } },//拍動律志+
		},
		5117: { //フリッグ
			0: { effect: { buff: true,debuff: true } },//スプレンディッドエア+
			1: { effect: { buff: true } },//リパルスアンブレラ+
			2: { effect: { heal: "party" } },//テイクアレスト
		},
		5118: { //[千変万化の炎撃刃]フレイ
			0: { effect: { debuff: true,cost: 40 } },//メルトクラッシュ+
			1: { gauge: { scope: "self",amount: 40 } },//コンセントレイト+
			3: { effect: { cost: 200 } },//パーフェクトアーミー
		},
		5119: { //アザゼル[神化覚醒]
			0: { effect: { buff: true } },//ストームズィール++
		},
		5120: { //松嶋みちる
			0: { effect: { buff: true } },//全霊スターライト+
			2: { effect: { heal: "party" } },//救済フレンドシップ
		},
		5121: { //[黄衣の吸血王]ハスター
			2: { effect: { heal: "self" } },//サッキングワイン
		},
		5122: { //クトゥルフ[神化覚醒]
			0: { gauge: { scope: "party",amount: null } },//異界からの呼び声++
			1: { effect: { debuff: true } },//メンタルアベレーション+
			2: { effect: { buff: true } },//フレンジトゥーチャー
		},
		5123: { //涼宮ハルヒ
			2: { gauge: { scope: "self",amount: 100 } },//ウォークライ
		},
		5124: { //エレボス
			0: { effect: { buff: true } },//アンリッシュランプ+
			2: { effect: { buff: true,cost: 50 } },//インヴォークアイア
		},
		5125: { //雷公[神化覚醒]
			1: { effect: { buff: true } },//意気招雷
		},
		5126: { //[神彩の聖樹]ソル
			1: { gauge: { scope: "party",amount: 20 },effect: { heal: "party" } },//インヒアレントフォース+
		},
		5129: { //[猛火絢爛]アルテミス
			1: { effect: { heal: "party" } },//清癒ノ焔+
			2: { effect: { buff: true } },//激越鼓舞
		},
		5130: { //[鏡華氷月]ディアナ
			0: { effect: { heal: "party" } },//氷華冷雪+
			1: { effect: { buff: true } },//融心烈破+
			2: { gauge: { scope: "self",amount: 100 },effect: { buff: true } },//雪嵐怒涛
		},
		5131: { //ペルケレ
			0: { gauge: { scope: "self",amount: 100 } },//ストライキングサージ+
			2: { effect: { buff: true } },//イグゾルトフィーンド
		},
		5133: { //シャイターン
			0: { effect: { debuff: true } },//ジャリドサハム+
			1: { effect: { buff: true } },//ナシャートサハム+
		},
		5134: { //[翠蛇の弓導者]アトゥム
			0: { //エナジーインジェクション+,消耗矢束才縮短 3 回合
				priority: 70,
				effect: { cooldown: 3,cooldownTarget: "ally",cooldownSetup: 1,conditionalCooldown: true },
				cleopatraReducer: true,
			},
		},
		5135: { //ネフェルトゥム
			0: { gauge: { scope: "self",amount: 30 } },//イリュージョンフロック+
			1: { effect: { cleanse: "party",heal: "party" } },//シュードロータス+
			2: { effect: { debuff: true,cost: 30 } },//スタンピードヴィジョン
		},
		5136: { //[憂慮する天雷]サマエル
			2: { gauge: { scope: "self",amount: 20 },effect: { debuff: true } },//ストラグルデシジョン
		},
		5137: { //タナトス[神化覚醒]
			0: { gauge: { scope: "self",amount: 25 } },//グリムリーパー+
			1: { effect: { debuff: true } },//ハロスオブリージュ++
		},
		5138: { //イシュタル
			1: { effect: { debuff: true } },//ロイヤルマジェスティ+
		},
		5139: { //[氷霧の獄長]プルート
			2: { effect: { debuff: true } },//ヘイルサンクティオ
		},
		5140: { //アポロン
			0: { effect: { cleanse: "party" } },//ポイニクスピュリファイ+
		},
		5141: { //[躍進雷姫]アリアンロッド
			1: { effect: { buff: true } },//エレキコンバージェンス+
		},
		5142: { //アーシラト[神化覚醒]
			0: { gauge: { scope: "party",amount: 20 } },//ビロウスパウト++
			1: { effect: { buff: true } },//ブレイブフレート++
			2: { effect: { buff: true } },//フィレナソング+
		},
		5144: { //[暖海の守護者]シャマシュ
			2: { effect: { heal: "self" } },//ギフトフロムザシー
		},
		5145: { //[月華撫子]タケミナカタ
			0: { gauge: { scope: "self",amount: 15 } },//陌華斉放+
			1: { effect: { buff: true } },//飛雪阡里+
		},
		5147: { //閻魔[神化覚醒]
			0: { effect: { debuff: true } },//魂絶獄裁++
			1: { effect: { buff: true } },//護心炎活++
		},
		5148: { //[雷銃の射的手]ヴィシュヌ
			0: { gauge: { scope: "self",amount: 15 } },//ライブリーサンダー+
		},
		5149: { //[輝兵軍団王]キングー
			0: { effect: { debuff: true } },//光輝リッパー+
			1: { effect: { buff: true } },//昂りシャイニング+
			2: { priority: 70 },//至高の王様タイム
		},
		5150: { //アンシャル
			0: { effect: { debuff: true } },//ブロッキ・ル・デルジュ+
		},
		5151: { //[想念斬姫]スヴァローグ
			1: { gauge: { scope: "party",amount: 10 } },//アライズセンセーション+
			2: { effect: { buff: true } },//イノセントオリジン
		},
		5152: { //ハスター[神化覚醒]
			1: { effect: { debuff: true } },//エメラルド・ラマ++
			2: { effect: { buff: true } },//ルクス・アルデバラン+
		},
		5153: { //DWU
			1: { gauge: { scope: "party",amount: null } },//想起する黒歴史+
		},
		5154: { //[激情癒術]ディアンケヒト
			0: { effect: { heal: "party" } },//ディシンフェクト+
			1: { effect: { buff: true } },//ローフルドーピング+
		},
		5155: { //[氷面の影]チェルノボーグ
			2: { gauge: { scope: "self",amount: 100 } },//ギベリ・ジャートヴァ
		},
		5156: { //関羽
			0: { effect: { debuff: true } },//義刃一閃+
			1: { gauge: { scope: "self",amount: 100 },effect: { buff: true } },//忠勇義烈+
		},
		5157: { //[聖夜の交響曲]女媧
			2: { gauge: { scope: "self",amount: 100 } },//比肩継唱
		},
		5158: { //ネフティス[神化覚醒]
			1: { effect: { buff: true } },//フュリーターン++
			2: { effect: { buff: true } },//ハンマーチェイス+
		},
		5159: { //[浄化の光杖]シヴァ
			0: { gauge: { scope: "self",amount: 10 } },//アントールドレイ+
			1: { effect: { buff: true } },//スピリットインライブン+
		},
		5160: { //[御雷光の夢]ソル
			0: { effect: { cleanse: "party",heal: "party" } },//フォーチュネイトホープ+
			2: { gauge: { scope: "party",amount: 5 } },//ラッキーチャーム
		},
		5161: { //[純粋悪]ニャルラトホテプ
			0: { effect: { debuff: true } },//始原の恐怖+
			1: { effect: { debuff: true } },//終焉の絶望+
		},
		5162: { //[志操嵐砲]ウォフ・マナフ
			2: { effect: { debuff: true,cost: 30 } },//ブロウビートゲイル
		},
		5163: { //[紅醇麗姫]ティシュトリヤ
			0: { effect: { debuff: true } },//ラシャスミーティア+
			2: { effect: { cleanse: "ally",heal: "ally",hpCost: 10 } },//ティアオブハピネス
		},
		5164: { //[煌めく初心]エア
			1: { effect: { buff: true } },//アングリネスバガー+
			2: { gauge: { scope: "self",amount: 100 } },//ブリングアウト
		},
		5165: { //[水剣諜者]アガリアレプト
			1: { gauge: { scope: "self",amount: 10 } },//リザルトリフレクション+
			2: { effect: { debuff: true } },//ナレッジテイクオーバー
		},
		5166: { //フレイ[神化覚醒]
			0: { gauge: { scope: "self",amount: 20 } },//ラージェデメリション++
			1: { effect: { buff: true } },//グランドシャーンス++
			2: { effect: { buff: true } },//ヴォーパルシュトラーレン
			3: { effect: { cost: 50 } },//パーヴェイドグリント
		},
		5167: { //[戦友想う刃]ルー
			0: { priority: 64 },//召剣イヴァル+
			2: { effect: { debuff: true } },//パルバライズブレイド
		},
		5169: { //アプロディーテ[神化覚醒]
			0: { effect: { heal: "party" } },//ビューティーアクア++
			1: { effect: { cleanse: "party" } },//ウォッシュデトックス++
		},
		5171: { //[氷鴉の豪傑]オーディン
			1: { effect: { buff: true } },//デライトアドヴァシティ+
		},
		5175: { //マルス[神化覚醒]
			0: { effect: { debuff: true } },//グラディウスバースト++
			2: { effect: { buff: true } },//タイクーンオーダー+
		},
		5176: { //[砂海の風王]オシリス
			0: { effect: { buff: true } },//テイルウィンドラップ+
			1: { gauge: { scope: "party",amount: 30,checkGaugeAmount: true,minimumAmount: 20 } },//ラビディティシムーン+,日、中版 +30,英文版 +20
		},
		5177: { //川神百代
			1: { effect: { buff: true } },//生命入魂+
			2: { effect: { heal: "self" } },//瞬間回復
		},
		5178: { //[飴色の光彩]アナヒット
			0: { gauge: { scope: "party",amount: 10 } },//キャンディメイキング+
			1: { effect: { debuff: true } },//スペリオルアプライ+
		},
		5179: { //アリアンロッド[神化覚醒]
			2: { gauge: { scope: "self",amount: 100 },effect: { buff: true } },//エステリックセット+
			3: { effect: { buff: true } },//デサイドトゥーライブ
		},
		5182: { //[焔葬の死神]タナトス
			2: { effect: { buff: true } },//キラーボンファイア
		},
		5183: { //劉備[桃香]
			0: { effect: { cleanse: "party",heal: "party" } },//蜀王乃愛+
			1: { effect: { heal: "lowestHp" } },//深慈助愛+
			2: { effect: { buff: true } },//蜀国進軍
		},
		5184: { //[広精風]サラスヴァティー
			0: { effect: { buff: true } },//アドヴァーシティヘッジ+
			2: { effect: { debuff: true } },//ラムベントアナリシス
		},
		5185: { //[月下の魔宴]ベレヌス
			2: { effect: { debuff: true } },//顕現せし深淵
		},
		5186: { //プルート[神化覚醒]
			2: { effect: { buff: true } },//タクティークスタック+
		},
		5187: { //[想情交渦]ユピテル
			0: { effect: { debuff: true } },//ワールプールガルフ+
		},
		5188: { //[聖夜の勇気]イリス
			1: { effect: { debuff: true } },//エレクトリックブレイク+
			2: { gauge: { scope: "self",amount: 100 } },//プリズムブレイブ
		},
		5189: { //マモン[神化覚醒]
			1: { effect: { debuff: true } },//オプティマスレビン++
		},
		5190: { //[光翼の大天使]ラミエル
			0: { effect: { buff: true } },//コールアンドレスポンス+
			2: { effect: { heal: "party" } },//エノーマスリィタイム
		},
		5191: { //[炎蛇の進行者]アトゥム
			1: { effect: { heal: "lowestHp" } },//ヒーリングトーン+
		},
		5192: { //[光明の先導者]ウリエル
			0: { gauge: { scope: "self",amount: 100 } },//召遊スピンアトップ+
			1: { gauge: { scope: "self",amount: 100 } },//召遊バトルドア+
			2: { effect: { debuff: true } },//サンライズニューイヤー
		},
		5193: { //[舞い踊る天女]ボレアス
			0: { gauge: { scope: "self",amount: 30 } },//バニシングストーム+
		},
		5195: { //[報恩の神医]ブエル
			2: { priority: 70 },//ファストエイドプレプ
		},
		5196: { //チェルノボーグ[神化覚醒]
			0: { gauge: { scope: "self",amount: 30 } },//グルームウラップ++
			2: { effect: { buff: true } },//ドゥシアーボロウ+
		},
		5198: { //[蒼白の料理魔]ミカエル
			0: { effect: { buff: true } },//スウィートチョコレート+
			1: { gauge: { scope: "party",amount: 20 } },//ストレンジテイスト+
			2: { effect: { buff: true } },//天使のスペシャリティー
		},
		5199: { //[爆心乙女]メタトロン
			1: { effect: { buff: true },instantBurst: true },//エイクウェスアッパー+
			2: { gauge: { scope: "self",amount: 120 } },//ジェットブラスト,基礎 +100,符合得意武器的自身至少再 +20
		},
		5200: { //[深淵の想い]ラートリー
			1: { effect: { debuff: true } },//ウグルラ・ムゥドルラー+
		},
		5202: { //[無窮の懇情]ネプチューン
			0: { effect: { buff: true } },//ショウルブースト+
		},
		5203: { //[奮迅せし戦斧]ベリト
			0: { effect: { debuff: true } },//カラミティフレア+
			1: { effect: { cost: 100 } },//クリムゾンヒート+
		},
		5205: { //鉄乙女
			1: { effect: { buff: true } },//体育会系根性論+
			2: { gauge: { scope: "self",amount: null } },//愛のある説教
		},
		5206: { //椰子なごみ
			0: { effect: { buff: true } },//心抉る罵倒+
		},
		5207: { //[円舞の姫君]ネフティス
			1: { effect: { debuff: true } },//ロイヤルフォール+
		},
		5209: { //[魂結ぶ絆]フルーレティ
			0: { effect: { buff: true } },//ラクスグラーティア+
			2: { effect: { debuff: true } },//モーヴェエタンドル
		},
		5211: { //龍王[神化覚醒]
			1: { effect: { debuff: true } },//超圧水牙砲++
		},
		5213: { //[追憶の彼方]ポイベー
			0: { effect: { cleanse: "party",heal: "party" } },//カムフォートイアンボ+
			1: { effect: { heal: "lowestHp" } },//テナスティロイ+
			2: { effect: { buff: true } },//タクトカーディア
		},
		5214: { //[盲愛の花嫁]ガイア
			1: { effect: { debuff: true } },//フラワーシャワー+
			2: { effect: { buff: true,heal: "self" } },//ラブオーバーフロー
		},
		5215: { //[美の極致]アプロディーテ
			0: { effect: { buff: true } },//カリスマブライダル+
			1: { effect: { cleanse: "party",heal: "party" } },//アイディアルメイデン+
		},
		5216: { //アイテール[神化覚醒]
			0: { gauge: { scope: "party",amount: 20 },effect: { buff: true } },//ディールエネルゲイア++
			1: { effect: { buff: true } },//リトリーヴアウラー++
			2: { effect: { buff: true,cost: 10 } },//アエルコンフリクト+
			3: { instantBurst: true },//最強の絆
		},
		5217: { //[獣心通士]ネフェルトゥム
			0: { effect: { debuff: true,cost: 10 } },//バンドディレイジメント+
			1: { gauge: { scope: "self",amount: 20 },effect: { debuff: true,heal: "party",conditionalHeal: true } },//ラビドゥアグリベイト+
			2: { gauge: { scope: "self",amount: 20 },effect: { heal: "party",conditionalHeal: true } },//ビースティアンブッシュ
		},
		5218: { //[忘我の大奇術]ヘルメス
			2: { gauge: { scope: "party",amount: 10 } },//ワンダーボックス
		},
		5219: { //[海辺の光輝]アポロン
			0: { effect: { heal: "party" } },//エンジョイアクテー+
		},
		5220: { //[清雅な冥王]ハデス
			1: { effect: { debuff: true } },//グレースアティチュード+
			2: { effect: { debuff: true } },//エルダーディグニティ
		},
		5221: { //[追想の憤炎]ネルガル
			2: { effect: { buff: true,heal: "self" } },//ヒーテッドローカス
		},
		5223: { //[海原の疾走者]アルテミス
			0: { effect: { debuff: true } },//レックレススプラッシュ+
			2: { gauge: { scope: "self",amount: 100 } },//トリックインダクション
		},
		5224: { //[砂浜の誘惑]ディアナ
			0: { effect: { buff: true } },//イヴァカティヴプレイ+
			2: { effect: { cleanse: "party",heal: "party" } },//エレキマッサージ
		},
		5225: { //ユピテル[神化覚醒]
			1: { gauge: { scope: "self",amount: 30 },effect: { buff: true,heal: "self" } },//レゾリューション++
			2: { effect: { buff: true } },//リーンフォース+
		},
		5226: { //[絆ぐ風の音色]イタクァ
			1: { gauge: { scope: "party",amount: 20,element: 2,excludeSelf: true } },//ブリーズ・タイ+
			2: { effect: { debuff: true } },//マイナーコード・カーム
		},
		5227: { //[闇照らす灯]ハスター
			1: { effect: { debuff: true } },//アルコーニック・ジャマー+
		},
		5228: { //[天下無敵の大首領]コンス
			2: { effect: { buff: true } },//秘技カマルヴァーヴ
		},
		5230: { //[決意の護衛者]ラー
			2: { priority: 70 },//ハイスピンチャージ
		},
		5232: { //桐島レイン
			2: { effect: { buff: true } },//エイドフィールド
		},
		5235: { //[百錬成鋼]クー・フーリン
			1: { effect: { heal: "self",conditionalHeal: true } },//ペネトレイトストレングス+
		},
		5236: { //[薔薇の輪舞曲]ヴィシュヌ
			1: { effect: { buff: true } },//ローズイリュージョン+
			2: { priority: 70,gauge: { scope: "self",amount: null } },//トリッキープロムナード,持有深紅薔薇時才改為立即可 Burst
		},
		5237: { //妲己[神化覚醒]
			2: { effect: { buff: true } },//妖艶なる煽動+
		},
		5238: { //[黒翼の魔女]アモン
			0: { gauge: { scope: "party",amount: 20 } },//レイヴン・スペル+
			2: { effect: { buff: true } },//マジカル・テンペスト
		},
		5239: { //[王様街道驀進中]キングー
			0: { effect: { buff: true } },//火事場のキングパワー+
			2: { effect: { heal: "self" } },//癒しのトルネード
		},
		5240: { //[空断の騎士]アガートラム
			2: { effect: { buff: true } },//エクエススペルビア
		},
		5241: { //シャマシュ[神化覚醒]
			1: { effect: { heal: "self" } },//イデアプルーフ++
			2: { effect: { buff: true } },//レークスアプライド+
		},
		5242: { //[聖夜の使命]フレイ
			0: { gauge: { scope: "self",amount: 100 } },//ミッドナイト・ブースター+
			2: { effect: { debuff: true } },//ギフト・イン・シャドウ
		},
		5243: { //[聖夜の約束]フレイヤ,四技先讓本回合技能全體化,含綠色一技
			0: { effect: { heal: "ally",healIncludesSelf: true } },//プロミスミルキーウェイ+
			1: { effect: { buff: true } },//ウィッシュトゥザスター+
			2: { //ハピネスオーバーレイ,四技全體化時不需指定目標
				gauge: { scope: "ally",amount: 100,includeSelf: true,partyWhenNotSelectable: true,expandWith: 3 },
			},
			3: { priority: 34 },//カインドネスホリデー
		},
		5245: { //[冬霞の告白]エリゴス
			1: { effect: { buff: true } },//パルスフィール+
		},
		5246: { //[年魂水冷煙塵]セクアナ
			1: { gauge: { scope: "party",amount: 20 } },//ブチ上げ全開アクセル+
			2: { instantBurst: true },//ぶっこみ夜露死苦ターボ
		},
		5247: { //[賀びの雷霆]プルート
			0: { effect: { cost: 10 } },//サンダーボルトゲネシス+
			1: { effect: { buff: true } },//ニューイヤーフォエドゥス+
			2: { effect: { buff: true } },//フェストゥスドリーム
		},
		5248: { //[百花繚乱の領袖]バアル
			2: { priority: 70 },//ブレスドワセイル
		},
		5249: { //[夢見る怠惰]アマナー
			1: { effect: { buff: true } },//フレキシブルアタック+
			3: { priority: 70,gauge: { scope: "self",amount: 100 } },//ハイパーレアシリアスリー
		},
		5250: { //[平和の守護神]マルス
			0: { effect: { debuff: true } },//グラディウスストリーク+
			2: { effect: { buff: true } },//アドリナライズブロント
		},
		5251: { //[天上の慈愛]ソル
			0: { effect: { heal: "party" } },//愛情光炉+
			2: { effect: { debuff: true } },//女神の無限光
		},
		5252: { //[ビターな海軍]アーシラト
			0: { gauge: { scope: "party",amount: 20 } },//エキサイティング・オペラ+
			1: { effect: { buff: true } },//スマイル・ザッハトルテ+
			2: { effect: { buff: true } },//カインド・メルヴェイユ
		},
		5253: { //フリッグ[神化覚醒]
			0: { effect: { buff: true,debuff: true } },//スプレンディッドエア++
			1: { effect: { buff: true } },//リパルスアンブレラ++
			2: { effect: { heal: "party" } },//テイクアレスト+
		},
		5254: { //[認容せし煌翼]ベロボーグ
			0: { gauge: { scope: "party",amount: 20 } },//エレヴェイションレイ+
			2: { effect: { debuff: true } },//エヴィルカサースィス
		},
		5256: { //アスカ
			2: { effect: { buff: true } },//剣舞・怒髪突
		},
		5257: { //イズナ
			1: { effect: { buff: true } },//大妖狐之舞+
			2: { effect: { heal: "party" } },//飯綱流・活人波
		},
		5258: { //[無垢なる本能]カーリー
			0: { effect: { buff: true } },//プログレッシブファイト+
		},
		5259: { //[深淵の緋眼]プロセルピナ
			0: { effect: { buff: true } },//アビスフォール+
			1: { //レムナントエイド+
				effect: { cleanse: "party",element: 4,excludeSelf: true,heal: "party",healElement: 4,healExcludesSelf: true },
			},
		},
		5260: { //[神幻一体]ディアボロス
			1: { effect: { buff: true,cost: 100,partyCost: true } },//トランセンドフォース+
			2: { gauge: { scope: "party",amount: null } },//ディア・オリジン
		},
		5261: { //[約束の守護者]オク
			0: { gauge: { scope: "party",amount: 20 } },//浄化の光彩+
		},
		5262: { //ベリト[神化覚醒]
			0: { effect: { buff: true } },//オーアズシュート++
			2: { effect: { buff: true } },//デリュードセルフ+
		},
		5264: { //[究極の抱愛]エロース
			0: { abilityBuff: true },//ヒュージハグ+
			1: { effect: { buff: true } },//ハーモニックアクア+
		},
		5265: { //[心の在処]TG-99
			2: { effect: { debuff: true } },//ハードディスアームド
		},
		5266: { //[怠惰な愛娘家]ダグザ
			2: { effect: { buff: true } },//ベネフィットシャイン
		},
		5267: { //[幸福の涙]ミネルヴァ
			0: { effect: { buff: true } },//ミセリコルディアティアー+
			2: { effect: { heal: "self" } },//イノセントスペルビア
		},
		5269: { //[幸せの花束]アンシャル
			0: { effect: { debuff: true } },//スリール・アミュレット+
		},
		5270: { //[幸福の守り手]キシャル
			2: { effect: { debuff: true } },//パシオン・フルール
		},
		5271: { //ルー[神化覚醒]
			0: { effect: { debuff: true } },//ブアフネッフ++
			1: { gauge: { scope: "self",amount: 20 },effect: { buff: true } },//フォガブラギ++
			2: { priority: 70,effect: { buff: true } },//サウィルダーナハ+
		},
		5272: { //[時空を超える絆]アンダカ
			0: { effect: { buff: true } },//ミッドナイトタリスマン+
		},
		5273: { //[過当の熱誠]ティターニア
			2: { gauge: { scope: "party",amount: 5 } },//偉大なる愛の力
		},
		5275: { //[冷涼なる癒し手]ニケ
			0: { gauge: { scope: "party",amount: 20 } },//フレンドリーナイトメア+
			2: { effect: { debuff: true } },//カインドネスシャドウ
		},
		5276: { //[誓いの大剣]エレボス
			0: { gauge: { scope: "party",amount: 20 } },//アンリッシュライズ+
		},
		5277: { //[極光の聖戦士]アテン
			1: { priority: 61 },//天道断罪閃+
			2: { priority: 66,effect: { cleanse: "self",heal: "self" } },//日輪の祝福
		},
		5278: { //[多忙な夏姿]ネフティス
			1: { effect: { debuff: true } },//ブレイズダイヴ+
			2: { gauge: { scope: "self",amount: 100 },effect: { buff: true } },//サマーテンション
		},
		5279: { //[漣の青薔薇]ベレヌス
			1: { effect: { buff: true } },//青薔薇に愛された堕天使+
			2: { effect: { debuff: true } },//気高き不可侵の荊
		},
		5280: { //ネプチューン[神化覚醒]
			1: { gauge: { scope: "ally",amount: 30 } },//アミークスエール++
		},
		5281: { //[未来に備えて]ジェフティ
			2: { priority: 70,effect: { heal: "self" } },//クロックハンズアクセル
		},
		5282: { //[夏の恋模様]キュクロプス
			2: { effect: { cleanse: "party" } },//祭りはこれから！
		},
		5283: { //[千姿万化の猫]ダプネー
			2: { effect: { debuff: true } },//冥呪破
		},
		5284: { //[竜の切札]ジャバウォック
			0: { effect: { heal: "party",conditionalHeal: true } },//ハートフルダイヤモンド+
		},
		5286: { //[守護者の自覚]エール
			0: { effect: { buff: true } },//カメアガナン+
		},
		5287: { //[月刃の武芸者]ツクヨミ
			0: { effect: { debuff: true } },//幽暗結界+
			2: { effect: { buff: true } },//太陰冥護
		},
		5288: { //[豪放白蛇]スサノオ
			0: { gauge: { scope: "self",amount: 100 },effect: { buff: true } },//血気解放+
			1: { effect: { buff: true,heal: "self" } },//白蛇の気位+
			2: { instantBurst: true },//極光一閃
		},
		5289: { //アマテラス[神化覚醒]
			2: { effect: { debuff: true } },//日蝕+
			3: { effect: { cleanse: "party",heal: "party" } },//天照一望
		},
		5290: { //[統率炎剣]ブリュンヒルデ
			1: { effect: { buff: true } },//共闘陣形+
		},
		5291: { //[剣と秤]ユースティティア
			0: { gauge: { scope: "self",amount: 100,firstParty: 100,firstElement: 4 },effect: { buff: true } },//トラストダイヴ+,首次擴及全隊闇屬,其後僅自身
			2: { effect: { buff: true } },//ファクトオブリゲート
		},
		5292: { //[篤実大鎌]バイアティス
			0: { effect: { debuff: true } },//テネシティ・テンペスト+
			1: { effect: { debuff: true } },//アンコンシャス・ゲイル+
			2: { effect: { buff: true } },//ソニック・テイルウィンド
		},
		5293: { //[甘き夢の魔法使い]マモン
			1: { effect: { buff: true } },//トリッキーガムボール+
		},
		5295: { //[必護の決意]ラクシュミー
			2: { effect: { buff: true } },//カースコンバージョン
		},
		5296: { //[夢の運び手]タナトス
			2: { effect: { debuff: true } },//クリスマスデコレーション
		},
		5297: { //[伝心雪華]アガリアレプト
			2: { effect: { debuff: true } },//インビジブルトリック
		},
		5298: { //女媧[神化覚醒]
			0: { effect: { debuff: true } },//崩陸響++
			1: { effect: { buff: true } },//拍動律志++
		},
		5299: { //[可憐の蕾]メティス
			0: { gauge: { scope: "self",amount: 100 } },//シャイネス・ディボート+
		},
		5300: { //[贈愛の爛漫]シャイターン
			0: { effect: { buff: true } },//アスファ・リーフ+
			1: { effect: { debuff: true } },//ヤドハク・アーセファ+
			2: { //ザーケラ・アーイラ
				priority: 80,
				effect: { cooldown: "reset",cooldownTarget: "party",cooldownColor: "red",cooldownElement: 2,firstResetOnly: true },
			},
		},
		5301: { //[初夢の護法者]ヒュプノス
			0: { effect: { buff: true } },//ライジンググロウ+
		},
		5302: { //[迎春舞初]アポロン
			0: { effect: { cleanse: "party",heal: "party" } },//アグノス・フォニィ+
			1: { effect: { buff: true } },//アフティピトス・サブマ+
		},
		5303: { //[淑女の寿餅]オフィエル
			2: { effect: { debuff: true } },//エクセレティコ・ドロ
		},
		5304: { //[修練の果て]ヴァハグン
			0: { effect: { buff: true } },//ノイジーアジテーション+
			2: { effect: { debuff: true } },//スケイルブレイク
		},
		5305: { //[烈火の教官]レートー
			1: { effect: { buff: true } },//アプティマムガイダンス+
		},
		5307: { //[ピュアハート]テルース
			0: { effect: { debuff: true } },//ラブリーシャワー+
			2: { gauge: { scope: "self",amount: 100,includeJob: true },effect: { heal: "selfJob",conditionalHeal: true } },//ハピネスシュガー
		},
		5308: { //[帝王の栄光]クロノス
			0: { effect: { buff: true } },//マナークアムビト+
			1: { effect: { buff: true } },//嵐の前触れ+
		},
		5309: { //[気儘な探究]プロメテウス
			1: { gauge: { scope: "party",amount: 15 } },//ルミネッセンスプリズム+
		},
		5310: { //[永訣の魔槌]ポイベー
			1: { effect: { buff: true,cleanse: "party",heal: "party" } },//ケアリングゼスタシア+
		},
		5311: { //[仔猫奮迅]キャスパリーグ
			2: { priority: 70,gauge: { scope: "self",amount: 100 } },//グルームリンギング
		},
		5312: { //[友尋の旅路]アストレア
			1: { effect: { buff: true } },//カウザジャッジ+
			2: { effect: { buff: true } },//星乙女の輝き
		},
		5313: { //[疾風凱旋]マルドゥーク
			1: { effect: { buff: true } },//マジェスティガスト+
		},
		5314: { //マリー＆ソフィア
			1: { effect: { debuff: true } },//ボークショックウェーブ+
			3: { priority: 70 },//ウィムジーアフレイタス
		},
		5315: { //[想いの先]ブリギッド
			0: { gauge: { scope: "party",amount: 20 } },//戦術運用システム+
			1: { effect: { debuff: true } },//弱点情報コミット+
			2: { instantBurst: true },//緊急攻戦プログラム
		},
		5316: { //[継想の力]ザバーニヤ
			1: { effect: { debuff: true } },//ヒュージヘイル+
		},
		5318: { //ヘカテー
			0: { //クレプスキュル・リュヌ+,首次擴及全隊雷屬,其後僅自身
				gauge: { scope: "self",amount: 100,firstParty: 100,firstElement: 3 },
				effect: { buff: true },
			},
			2: { effect: { buff: true } },//ミニュイ・アコニ
		},
		5319: { //[闊達な映写]カスピエル
			1: { gauge: { scope: "self",amount: 150 } },//シェアリングスポンサー+
			2: { effect: { cost: 40 },instantBurst: true },//スペシャルVFX,按再發動所需槽量預留
		},
		5320: { //[祝福の爆嫁]メタトロン
			1: { effect: { debuff: true } },//エキサイトランデブー+
			2: { gauge: { scope: "self",amount: 100 },effect: { buff: true } },//セレブレイトローンチ
		},
		5321: { //[想いの修繕者]フリーン
			1: { effect: { debuff: true } },//フィンネスベール+
		},
		5322: { //カーリー[神化覚醒]
			0: { effect: { buff: true } },//イグザルトコンバット++
			2: { gauge: { scope: "self",amount: 150 } },//メディシナルパウアー+
		},
		5323: { //[待春の憐花]フィア,先用二、三技,再以一技重置
			0: { priority: 70 },//デザイアエフュージョン+
			2: { effect: { cleanse: "party",heal: "party" } },//マーシーグレイス
		},
		5324: { //[月下の誓い]ディアボロス
			0: { effect: { heal: "self" } },//エンゲージフォース+
			2: { gauge: { scope: "party",amount: 10 } },//ディア・トゥ・ユー,未吸收強化仍有 +10,吸收 1／2 個時為 +15／+30
		},
		5325: { //ユミル[神化覚醒]
			2: { gauge: { scope: "self",amount: 30 },effect: { buff: true } },//ソウルサティエティー+
		},
		5326: { //趙雲
			0: { gauge: { scope: "self",amount: 25 } },//尽忠報刃+
		},
		5327: { //呂布
			0: { effect: { heal: "self" } },//山牙虎咆撃+
			1: { effect: { buff: true } },//宿命への反旗+
			2: { priority: 70 },//勾玉呼応
		},
		5328: { //イシス[神化覚醒]
			1: { effect: { buff: true } },//タクティカルスウィッチ++
			2: { effect: { heal: "self" } },//スターディーインテント+
		},
		5329: { //[癒しの音色]女媧
			0: { gauge: { scope: "party",amount: 15,element: 2,firstParty: 150 } },//和風奏+,首次 +150,後續按 +15 計
			2: { effect: { debuff: true } },//崩海響
		},
		5330: { //[ひと夏の余暇]テイア
			0: { effect: { cost: 20 } },//クリエイトジュエリー+,按第二次起的用量預留
			1: { effect: { buff: true } },//ストレングスジュエリー+
			2: { effect: { cleanse: "party",requiresParty: true,heal: "ally",healCanExpand: true } },//リカバリージュエリー
		},
		5331: { //[超克の戦斧]スヴァローグ
			0: { effect: { debuff: true } },//サーチャージスラッシュ+
			1: { effect: { buff: true } },//フォーススプラッシュ+
			2: { effect: { buff: true } },//ライズマインド
		},
		5332: { //[禁火の管理官]オティス
			1: { gauge: { scope: "party",amount: null } },//ゴエティアロックマジック+
			2: { gauge: { scope: "party",amount: 20,element: 0,firstParty: 200 } },//キャリーチェーン
		},
		5337: { //ウカノミタマ
			2: { effect: { debuff: true } },//妖謀術策
		},
		5338: { //ジャンヌ・ダルク
			1: { effect: { buff: true } },//本気カウンター！+
		},
		5339: { //[真夏の修練]アモン
			0: { gauge: { scope: "party",amount: 10,element: 5 },effect: { buff: true } },//イムぺカブルサーブ+
			1: { effect: { buff: true } },//ミッドサマーグレース+
			2: { effect: { debuff: true } },//シビアエンターテイン
		},
		5340: { //[忠義の双弾]プルフラス
			0: { effect: { debuff: true } },//メナスディストラクション+
			1: { effect: { buff: true } },//ナイトサマーグレース+
		},
		5341: { //ミネルヴァ[神化覚醒]
			0: { effect: { buff: true } },//プルーマブリーズ++
			2: { effect: { buff: true } },//アニマスプリット+
		},
		5342: { //[紅口白牙]アプロディーテ
			0: { effect: { buff: true } },//追焔ノ和傘+
			2: { effect: { cleanse: "self" } },//優艶の癒し
		},
		5343: { //[快刀乱麻]カリス
			0: { effect: { buff: true } },//美麗剣劇+
			1: { effect: { heal: "party" } },//千鳥乱舞+
		},
		5344: { //[中秋の名兎]オシリス
			0: { priority: 70 },//リープアクセル+
			2: { effect: { debuff: true } },//ホップペネトレイト
		},
		5345: { //[怠惰の兎機]ダグザ
			1: { effect: { buff: true } },//ムーンアクセラレーション+
		},
		5346: { //[王喜の祝杯]ソル
			0: { effect: { debuff: true } },//クラウンディライト+
			1: { effect: { cleanse: "party",heal: "party" } },//ブレスキュア+
			2: { effect: { buff: true } },//トーストインスパイアー
		},
		5347: { //[照座の女王]オク
			0: { gauge: { scope: "party",amount: 10 } },//浄化の水靭+
			1: { effect: { buff: true } },//虹色の交錯+
		},
		5348: { //[陽炎の淫魔]キュクロプス
			0: { effect: { debuff: true } },//セデゥースフレイム+
		},
		5349: { //[屍の天使]ディアンケヒト
			0: { effect: { heal: "party" } },//タブレットバレット+
			1: { gauge: { scope: "party",amount: 15 },effect: { buff: true } },//プリベントアンドトリート+
		},
		5350: { //[灯宴の輝王]ゼウス
			2: { effect: { buff: true } },//ゴッズシリアスネス
		},
		5351: { //[愛怨の魔女]ヘーラー
			0: { priority: 70 },//バーンジェラシー+
			1: { effect: { debuff: true } },//カースジャッジメント+
			2: { abilityBuff: true },//バンプディストレス
		},
		5352: { //[タイプΖ]風音日和
			2: { effect: { buff: true } },//日和の野菜
		},
		5353: { //[タイプβ]ニンフ
			0: { effect: { buff: true } },//ハッキングリージョン+
			2: { effect: { debuff: true } },//ステルスハック
		},
		5354: { //[タイプΔ]アストレア
			0: { effect: { heal: "self" } },//一時の休息+
			1: { effect: { buff: true } },//アクセラレータフェザー+
			2: { gauge: { scope: "self",amount: 100 } },//セーブアップフルパワー
		},
		5355: { //[夢贈る堕天使]ベレヌス
			0: { priority: 61 },//堕天使の贈り物+
			1: { priority: 62 },//舞い散る裁きの赤薔薇+
			2: { effect: { debuff: true } },//讃美歌響きし煉獄
		},
		5356: { //[聖夜射手]アリアンロッド
			0: { gauge: { scope: "party",amount: 5 } },//コンセクティブバレット+
			1: { effect: { buff: true } },//ローディングギフト+
			2: { effect: { cost: 40 },instantBurst: true },//トゥワイスパーフェクション,按再發動所需槽量預留
		},
		5357: { //[聖夜の輝服]アポロン
			0: { effect: { cleanse: "party",heal: "party" } },//ランプシーティスニータス+
			2: { effect: { buff: true } },//アギアニタ・エフィニア
		},
		5358: { //[煌めく恋]チェルノボーグ
			0: { effect: { buff: true } },//ツゥナ・オブリガシー+
			2: { effect: { debuff: true } },//スヴェタヤノーチ・アタカ
		},
		5359: { //[纏払の独楽遊び]龍王
			0: { effect: { debuff: true } },//黒闇破刃斬+
			2: { gauge: { scope: "party",amount: null } },//龍流封舞
		},
		5360: { //[可憐な舞袖]ネフティス
			0: { gauge: { scope: "party",amount: 20,element: 1,firstParty: 200 } },//ワンタイムニューイヤー+
			1: { effect: { buff: true } },//ベストクロースショウオフ+
			2: { effect: { debuff: true } },//クールマルチプルビート
		},
		5361: { //[破魔の凛弓]フレイ
			0: { gauge: { scope: "self",amount: 10 },effect: { buff: true } },//ディストラクトアロー+
			2: { effect: { debuff: true,cost: 30 } },//エイムフォーヴァイタル
		},
		5362: { //[天月爛漫]ディアナ
			1: { effect: { heal: "ally" } },//アリヴィエイトカバー+
			2: { effect: { buff: true } },//パンプトカレジ
		},
		5363: { //[血鬼王の従者]マネス
			1: { effect: { heal: "party" } },//ドラクルフロック+
		},
		5364: { //[甘苦い感情]TG-99
			0: { effect: { buff: true } },//ラピッドプレパレーション+
			2: { effect: { debuff: true } },//スイートネスメルト
		},
		5366: { //モイラ
			0: { effect: { buff: true } },//キャットアシスタント+
			2: { effect: { debuff: true } },//グリーフストライク
			3: { effect: { buff: true,cleanse: "party",heal: "party" } },//オールリストア
		},
		5367: { //[再起の炎翼]ホルス
			1: { gauge: { scope: "party",amount: 15 } },//ブレイズマジック+
			2: { gauge: { scope: "party",amount: null } },//プリベントサポート
		},
		5368: { //[学舎の青き春]ポセイドン
			1: { effect: { buff: true } },//アセットヒンドランス+
			2: { effect: { cleanse: "party" } },//インヴィンシブルガード
		},
		5369: { //[あなたへの文]イリス
			1: { gauge: { scope: "self",amount: 40 } },//ヨウスエンハンスメント+
			2: { effect: { debuff: true } },//メランコリーライトダウン
		},
		5370: { //エピメテウス
			0: { effect: { heal: "party",conditionalHeal: true } },//ルースレスアナリシス+
			2: { priority: 70,effect: { buff: true,cooldown: 1,cooldownTarget: "selfJob" },cleopatraReducer: true },//リブートデバイス
		},
		5371: { //[覚醒の魔導士]アリサ
			0: { gauge: { scope: "party",amount: 20,element: 0 },effect: { buff: true } },//ポテンシャルエンハンス+
			2: { effect: { debuff: true } },//インハーリット・イヴ
			3: { priority: 70,effect: { buff: true,heal: "party",healElement: 0,conditionalHeal: true } },//リアリゼイション・アリサ
		},
		5372: { //[和風慶雲]ディアボロス
			0: { priority: 70 },//ファントムフォース+
			2: { effect: { debuff: true } },//マングルブレイク
		},
		5373: { //[神代の始祖]イヴ
			0: { priority: 61 },//ラグナロクテンペスト+
			1: { priority: 62,effect: { buff: true,cost: 20 } },//クルーエルディザスター+,按再發動所需槽量預留
			2: { gauge: { scope: "party",amount: 20 },effect: { buff: true } },//グロリスブレシング
		},
		5374: { //[帰還せし従姫]サタナキア
			1: { effect: { buff: true } },//アドバンスオリジン+
		},
		5375: { //[望白の花嫁]サリエル
			0: { gauge: { scope: "party",amount: 20 } },//ホワイトサイズ+
			1: { effect: { cost: 20 },instantBurst: true },//オーバーフロー・カレィジ+
			2: { effect: { debuff: true } },//オラクルアフェクト
		},
		5376: { //[赫黒の花嫁]サタン
			0: { effect: { buff: true } },//アックスパッション+
			2: { effect: { cleanse: "self" } },//セルフグレイス
		},
		5377: { //[薫風水花]ボレアス
			0: { instantBurst: true },//ウォーターデモリッシュ+
			1: { effect: { buff: true } },//エンタイアブースト+
			2: { effect: { buff: true } },//ファカルティブルーム
		},
		5378: { //[絢飾の聖域]フレイヤ
			1: { effect: { buff: true } },//セリノルーディン+
			2: { effect: { heal: "ally",healIncludesSelf: true,healCanExpand: true } },//ソウルアクティベート
		},
		5379: { //有瀬かぐや
			2: { //洗練された指揮,完成 3 個任務時
				priority: 80,
				effect: { buff: true,cooldown: 1,cooldownTarget: "party",cooldownElement: 5,conditionalCooldown: true },
			},
		},
		5380: { //本郷虹夢
			1: { effect: { buff: true } },//熱烈な応援+
			2: { //リフレッシュタイム,雷屬性且須有 20 個強化效果
				priority: 70,
				effect: { heal: "ally",cooldown: 1,cooldownTarget: "ally",cooldownElement: 3,conditionalCooldown: true },
			},
		},
		5382: { //シャルロット・イェーズ
			0: { effect: { buff: true } },//加速する捜査+
			1: { effect: { heal: "self" } },//バリツ式超回復！+
			2: { effect: { buff: true } },//強引な追跡
		},
		5383: { //[湖畔の監視者]アザゼル
			0: { effect: { buff: true } },//ズィールエンハンスメント+
			1: { effect: { heal: "self" } },//サマーリヴァイタライズ+
		},
		5384: { //[秘蜜の指導者]ユピテル
			1: { effect: { buff: true } },//ドリルリザルト+
			2: { effect: { debuff: true } },//ハードパニッシュメント
		},
		5385: { //[燦々たる笑み]プルート
			0: { effect: { buff: true,debuff: true } },//ブロックジェネレイト+
		},
		5386: { //[水這艶]ニャルラトホテプ
			0: { effect: { buff: true } },//変異の施し+
			2: { effect: { debuff: true } },//絶望への誘惑
		},
		5387: { //[宵夏の奉仕]フリッグ
			0: { gauge: { scope: "party",amount: 20 } },//クリーンアップアウェイ+
			1: { effect: { buff: true,debuff: true } },//バリアスヘルプ+
			2: { effect: { cleanse: "party",heal: "party" } },//デリバーピース
		},
		5388: { //[幻灯の夜華]バルドル
			1: { effect: { debuff: true } },//アンダーシンクス+
			3: { effect: { buff: true } },//デイナイトリバーサル
		},
		5389: { //[或る夏の一幕]ファレグ
			0: { abilityBuff: true },//キャノンラウンチ+
			1: { effect: { debuff: true } },//プロージョンクラッシュ+
			2: { //スピリットインスパイアー
				priority: 80,
				effect: { cooldown: "reset",cooldownTarget: "party",cooldownColor: "red",cooldownElement: 0,firstResetOnly: true },
			},
		},
		5390: { //[夏憩う艶花]アラトロン
			0: { effect: { buff: true,cost: 10 } },//グラマラスブルーム+
			1: { effect: { debuff: true,cost: 10 } },//プランプスムゥーズ+
			2: { effect: { heal: "party",cost: 10 } },//サマーワンレスト
		},
		5391: { //渡来明日香
			0: { gauge: { scope: "self",amount: 5 } },//前向きにいこー！+
			1: { effect: { debuff: true } },//お仕置き前の準備+
		},
		5392: { //玉泉日和子
			0: { priority: 70 },//出勤時間+
			2: { effect: { debuff: true } },//我慢の限界です！
		},
		5393: { //鳳鳴
			1: { effect: { cleanse: "self",heal: "self" } },//相性チェック成功ですねー+
			2: { effect: { buff: true } },//色香の漂う魔性の女(予定)
		},
		5394: { //羽田小鳩
			0: { instantBurst: true },//あくまでもカバンです！+
			2: { //ぽっぽの思いやり,需玩具數量及指定發動次數
				priority: 70,
				effect: { heal: "party",cooldown: 1,cooldownTarget: "job",conditionalCooldown: true },
			},
		},
		5395: { //[暁の救世姫]ロキ,等光屬紅技用過再重置
			0: { gauge: { scope: "party",amount: null },effect: { buff: true } },//マルチエンゲージ+
			1: { effect: { cleanse: "ally",includeSelf: true,heal: "ally",healIncludesSelf: true } },//チアリングレスト+,條件式解除
			2: { effect: { buff: true } },//レイトオポチュニティ
			3: { //暁のメシア
				priority: 80,
				gauge: { scope: "party",amount: 100,element: 5,oncePerBattle: true },
				effect: { cooldown: "reset",cooldownTarget: "party",cooldownColor: "red",cooldownElement: 5 },
			},
		},
		5396: { //[ずっといっしょ]ヘル
			0: { gauge: { scope: "party",amount: 20 } },//うぉーむすしぇあ+
			1: { priority: 70,effect: { buff: true } },//おーぷんざへるへいむ+
			2: { effect: { buff: true,debuff: true,cost: 20 } },//びじらんでぃしぷりん
			3: { instantBurst: true },//はぴねすふぉーす
		},
		5397: { //[蒼雷の庇護者]ステュクス
			0: { gauge: { scope: "party",amount: 20 } },//ブレイブインスパイア+
			2: { gauge: { scope: "party",amount: null },effect: { debuff: true } },//トゥルーアドモニッシュ
			3: { priority: 70 },//蒼雷の威光
		},
		5398: { //[紅蓮継火]ヱレミア
			1: { effect: { debuff: true } },//ヘルファイアテナシティ+
			2: { //プロデュースドホープ,義炎時才減冷卻,並有全隊降血風險
				priority: 70,
				effect: { buff: true,cooldown: 1,cooldownTarget: "selfJob",conditionalCooldown: true,cooldownRisk: true },
			},
		},
		5399: { //[おもてなし小兎]ベリト
			1: { effect: { debuff: true } },//トリックエレクトリック+
		},
		5400: { //[大人の悪戯]アルゴス
			1: { effect: { debuff: true } },//トリムウィンド+
			2: { gauge: { scope: "self",amount: 15 },effect: { heal: "self" } },//ベネフィットゲイル
		},
		5401: { //[喫茶浪漫]アマナー
			0: { effect: { debuff: true } },//アメイジングブラスト+
			1: { gauge: { scope: "party",amount: 3 } },//バリアブルラッシュ+
			2: { effect: { cleanse: "party",heal: "party" } },//メディカルケアゴーレム,條件式解除
			3: { priority: 70,gauge: { scope: "self",amount: 100 } },//エレガンスシリアスリー
		},
		5402: { //[雅流欧花]セレネー
			1: { effect: { debuff: true } },//ファステストカッター+
		},
		5403: { //[聖夜の天使]ラファエル
			0: { //ホーリープロテクション+,部分版本未列充能,需由當前技能說明確認
				gauge: { scope: "ally",amount: 100,includeSelf: true,checkGaugeAmount: true,requiresGaugeUp: true },
			},
			1: { effect: { buff: true,debuff: true } },//ルースレスジャッジメント+
		},
		5404: { //[愛運ぶ天使]サマエル
			0: { effect: { buff: true,cost: 10 } },//インスパイアブレス+
			1: { effect: { debuff: true,cost: 10 } },//ウィークンリミット+
			2: { effect: { heal: "party",cost: 10 } },//リライフエイド
		},
		5405: { //リアス・グレモリー
			1: { effect: { debuff: true,heal: "party" } },//クリムゾン・ムーヴ+
			2: { effect: { buff: true } },//プロモーション
		},
		5406: { //[青春の恋憧]フルーレティ
			0: { gauge: { scope: "party",amount: 5,requiresGaugeUp: true },effect: { buff: true } },//ストエレフルメン+
			1: { priority: 70,effect: { debuff: true } },//ルインファンタズマ+
			3: { effect: { heal: "party",healElement: 3 } },//紅雷の聖域
		},
		5407: { //アーシア・アルジェント
			0: { effect: { buff: true,cleanse: "party",heal: "party",conditionalHeal: true } },//聖女の祈り+,條件式解除
			1: { effect: { cleanse: "ally",includeSelf: true,heal: "ally",healIncludesSelf: true,healCanExpand: true } },//グレイスアフェクション+
			2: { effect: { debuff: true,cost: 5 } },//セイントパニッシャー
		},
		5408: { //[正月満喫]ベトール
			1: { gauge: { scope: "party",amount: 5 } },//デュアルウィンド+,依召喚數變動,採玩家測得的最低 +5
		},
		5409: { //[雪魄遊姿]ハギト
			0: { effect: { buff: true } },//フルトレイン+
			2: { instantBurst: true },//デストロイレイ
		},
		5410: { //アンラ・マンユ[純想悪],先疊防禦下降,消耗反想後再結算四技
			1: { priority: 70,effect: { cooldown: 1,cooldownTarget: "job",conditionalCooldown: true } },//ハイドロイヤリティ+,每 5 次發動
			2: { priority: 61,effect: { debuff: true } },//グリムリープインダクト
			3: { priority: 66,effect: { cleanse: "party",heal: "party" } },//antifall[アンラ・マンユ]
		},
		5411: { //フレイ[反心想],先取得三連擊與兩次普攻
			1: { effect: { heal: "party" } },//ルーンオブサニティ+
			2: { effect: { debuff: true } },//クラッシュリジェクト
			3: { priority: 34 },//antifall[フレイ]
		},
		5412: { //[真白の造形家]フル
			1: { effect: { debuff: true } },//シャットダウンテンペスト+
			2: { gauge: { scope: "self",amount: 30 },effect: { buff: true } },//トランセンデンスボルト
		},
		5413: { //[優等生の導き]シャマシュ
			1: { effect: { debuff: true } },//パーソナルコレクション+
		},
		5414: { //[甘苦の深愛]ゼウス
			2: { effect: { buff: true } },//ブレイブコンテイジョン
		},
		5415: { //[燃える情念]ヘーラー
			0: { priority: 70 },//スイートジェラシー+
			1: { effect: { heal: "party" } },//ディストートチョコレート+
		},
		5416: { //[愛及屋烏]エレシュキガル
			2: { effect: { cleanse: "party",heal: "lowestHp" } },//クレイヴストーカー,條件式解除
		},
		5417: { //[惑溺のふわもふ]モイラ
			0: { effect: { heal: "party" } },//キャットニップヒーリング+
			1: { effect: { buff: true } },//ナイトゴーンキャット+
			2: { effect: { buff: true } },//ヤーンピース
			3: { priority: 70,effect: { cleanse: "party",heal: "party" } },//ワームリストア
		},
		5418: { //プルフラス[反心想],重置召喚並強化普攻
			2: { effect: { buff: true } },//ディスオーダーサービス
			3: { priority: 44 },//antifall[プルフラス]
		},
		5419: { //ネフティス[反心想],火屬充能並提高一技使用次數
			0: { instantBurst: true },//イノセンスバラーレ+
			1: { gauge: { scope: "party",amount: null } },//ディペンダンスプリンス+,每逢第 5 次效果十倍,基礎值未確認
			2: { effect: { buff: true } },//ピュアフレイムダンス
			3: { priority: 44,gauge: { scope: "party",amount: 100,element: 0 } },//antifall[ネフティス]
		},
		5420: { //[虹の名優]アガリアレプト
			2: { effect: { buff: true } },//フラウドディスカバリー
		},
		5421: { //オルセン
			0: { effect: { buff: true } },//セルフプロデュース+
			1: { gauge: { scope: "party",amount: 15 } },//アセットインパクト+
			2: { effect: { debuff: true } },//オーポネントデクライン
		},
		5422: { //[虹の護り手]アンシャル
			0: { effect: { buff: true } },//タージュ・アヴァンセ+
			1: { effect: { debuff: true } },//デクリーヌ・フォルセ+
		},
		5423: { //サーニャ
			0: { effect: { heal: "party" } },//ミラクルアウトリーチ+
			1: { effect: { buff: true } },//ホワイトトリアージュ+
			2: { //オールエント,條件式解除,每 3 次發動
				priority: 80,
				effect: { cleanse: "party",element: 1,heal: "party",cooldown: 1,cooldownTarget: "party",cooldownElement: 1,conditionalCooldown: true },
			},
		},
		5424: { //[麗衣の代理人]アモン
			0: { priority: 61,effect: { buff: true } },//ハイドロブラスター+
			1: { priority: 61,effect: { buff: true,debuff: true } },//ディーププレッシャー+
			2: { //グラントボンバード
				priority: 80,
				effect: { cooldown: "reset",cooldownTarget: "party",cooldownColor: "red",cooldownElement: 1,firstResetOnly: true },
			},
			3: { priority: 71 },//エナジーエクスプロード
		},
		5425: { //[ぽかぽかデイズ]ソル
			0: { effect: { buff: true } },//ニココの応援+
			1: { effect: { debuff: true } },//エグゾーストストーム+
			2: { effect: { heal: "ally",healCanExpand: true } },//ソルウォームデイズ
		},
		5426: { //[輝炎の剣]オク,先以二技降防,一技取得因子後可再用二技
			1: { priority: 61,effect: { debuff: true } },//姉妹のつながり+
			2: { effect: { buff: true } },//エンハンスディレクト
			3: { priority: 70 },//守護者の使命
		},
		5427: { //[月華の舞巫女]アリサ
			0: { effect: { debuff: true } },//フルレンジデストロイ+
			1: { gauge: { scope: "party",amount: 20,element: 4 },effect: { buff: true } },//ラテントアンリーシュ+
			2: { effect: { cleanse: "party",element: 4,heal: "party",healElement: 4 } },//ヴァイタルセラピー
			3: { priority: 70,effect: { buff: true } },//エヴォークフォース
		},
		5428: { //[光醒の現神]ヤマトタケル
			0: { gauge: { scope: "self",amount: 100 },effect: { buff: true } },//現神の祈り+
			1: { effect: { cost: 40 },instantBurst: true },//天矢乱舞+,按再發動所需槽量預留
			2: { priority: 70,gauge: { scope: "party",amount: 10 },effect: { buff: true } },//大和の奮起
		},
		5429: { //[雷盟の刃]鈴鹿御前
			3: { priority: 70 },//剛毅静雷の陣
		},
		5430: { //[閃火の艶姫]ラミエル
			0: { effect: { buff: true } },//ファステスコール+
			1: { effect: { heal: "party" } },//ブレッシンライズ+
			2: { effect: { debuff: true } },//ユニバーサー
			3: { instantBurst: true },//フレームチェッカー
		},
		5431: { //[キミの一番]キュクロプス
			0: { gauge: { scope: "ally",amount: 30,includeSelf: true },effect: { buff: true } },//ミラブースト+
			1: { effect: { buff: true } },//モチベートクルー+
		},
		5432: { //受付嬢
			0: { effect: { buff: true,cost: 10 } },//ギルドからの支援+
			1: { effect: { debuff: true,cost: 10 } },//弱点分析+
			2: { effect: { heal: "party",cost: 10 } },//適切な休息
			3: { //測定完了♪
				priority: 80,
				gauge: { scope: "party",amount: 30,element: 1 },
				effect: { cooldown: 1,cooldownTarget: "party",cooldownElement: 1 },
				cleopatraReducer: true,
			},
		},
		5433: { //[新婚猫嫁]キャスパリーグ
			0: { effect: { buff: true } },//オールアウトラッシュ+
			1: { effect: { debuff: true } },//フリンチスラップ+
			2: { gauge: { scope: "party",amount: 5,element: 2,requiresGaugeUp: true } },//スラストブースト
		},
		5434: { //[愛情と友情]ヘカテー
			0: { effect: { buff: true } },//プヴワール・リュヌ+
			1: { effect: { debuff: true } },//エフォンド・ロンブル+
			2: { gauge: { scope: "party",amount: 15 } },//スリール・リュンヌ
		},
		5435: { //アルテミス[反心想],紅技之後、重置之前結算反想
			1: { gauge: { scope: "party",amount: 15 },effect: { heal: "party" } },//バイタルアブソール+
			2: { //ロスフォールエイド
				priority: 80,
				effect: { buff: true,cooldown: "reset",cooldownTarget: "party",cooldownColor: "red",cooldownElement: 3,firstResetOnly: true },
			},
			3: { priority: 66 },//antifall[アルテミス]
		},
		5436: { //ディアナ[反心想],先啟動熊,讓其他技能取得追加效果
			0: { instantBurst: true },//メラースバーサーク+
			1: { gauge: { scope: "party",amount: null },effect: { debuff: true } },//デイノスニュクス+
			3: { //antifall[ディアナ],熊已啟動才有水屬 +200,不能把首次啟動當作充能
				priority: 44,
				gauge: { scope: "party",amount: null,element: 1 },
				effect: { buff: true },
			},
		},
		5437: { //[学海の蕾花]アナヒット
			1: { effect: { debuff: true } },//ビリブレイク+
			2: { effect: { buff: true,cleanse: "party",heal: "party" } },//ラーシュライズ,條件式解除
			3: { abilityBuff: true },//グラティウェーブ
		},
		5438: { //[揺蕩う心]チェルノボーグ
			0: { effect: { buff: true } },//ツゥナ・プリリーフ+
		},
		5439: { //[義進の海姫]インウィー
			1: { gauge: { scope: "party",amount: 10 } },//エンヴィフラドゥ+
			3: { effect: { buff: true } },//オーラリンク[PB02]
		},
		5440: { //[粛清の炎姫]セディア
			0: { abilityBuff: true,effect: { buff: true } },//ビルドアップマイト+
			2: { effect: { debuff: true } },//リキンドルフレア
			3: { effect: { buff: true } },//オーラリンク[PB01]
		},
		5441: { //[深潜の麗女]アデーレ
			0: { priority: 61 },//スラストラッシュ+
			1: { priority: 61,effect: { debuff: true } },//スパイバックスタブ+
			2: { effect: { buff: true } },//シャドウバックアップ
		},
		5442: { //[光芒の滴り]エピメテウス
			0: { effect: { heal: "party" } },//ディフュールキス+
			1: { priority: 70,effect: { buff: true,cooldown: 1,cooldownTarget: "selfJob" },cleopatraReducer: true },//オーバーデバイス+
		},
		5443: { //[朱炎の思い出]ミネルヴァ
			0: { effect: { buff: true } },//パッションティアー+
			2: { effect: { debuff: true } },//ロゴス・ソフィアス
		},
		5444: { //[波戯の愛霹]シャイターン
			0: { priority: 70 },//ヤタマンナサイフン+
			2: { effect: { buff: true } },//ジャースウサハム
		},
		5445: { //[郷影ノ星]ティシュトリヤ
			0: { effect: { cost: 40 },instantBurst: true },//バッシュチェイン+,按再發動所需槽量預留
			1: { effect: { buff: true } },//シェアフェリシティ+
			2: { effect: { debuff: true } },//ティアインパクトフル
		},
		5446: { //[弾けるDJ]女媧
			0: { effect: { buff: true } },//濤激奏+
			1: { effect: { debuff: true } },//心津響+
			2: { effect: { cost: 40 },instantBurst: true },//波天響音,按再發動所需槽量預留
		},
		5447: { //[灼玉の祈り手]テオイコン
			2: { priority: 70 },//パンデモニウムループ
			3: { priority: 70 },//覚醒せし白翼の乙女
		},
		5448: { //[夏の祭典]ジークフリート
			0: { effect: { cleanse: "lowestHp",heal: "lowestHp" } },//夏を謳歌する銃+
			2: { effect: { buff: true } },//盛夏の祭典
		},
		5449: { //[夏の祭典]ツクヨミ
			0: { gauge: { scope: "party",amount: 10 } },//月夏の水弾+
			1: { effect: { debuff: true } },//涼月夢蝶光+
			2: { effect: { buff: true } },//蝶月霊子
		},
		5450: { //ディアボロス[心想昇華],召喚幻獸體並全隊充能
			0: { instantBurst: true },//レイグラントフィア+
			1: { effect: { buff: true } },//ルミナスビルド+
			2: { gauge: { scope: "party",amount: 30,element: 4 },effect: { debuff: true } },//セレスティアフォース
			3: { priority: 44,gauge: { scope: "party",amount: 200 } },//Unique[ディアボロス]
		},
		5451: { //サタナキア[心想昇華],先覺醒再用即時普攻
			2: { effect: { buff: true } },//ディバインズオリジン
			3: { priority: 44 },//Unique[サタナキア]
		},
		5452: { //[朧月の玉兎]イリス
			1: { gauge: { scope: "self",amount: 50 } },//ラビットルミナス+
			2: { effect: { cost: 100 } },//マニュアルバースト
		},
		5453: { //[月待の妖兎]ガイア
			0: { effect: { buff: true } },//サクリガード+
			1: { effect: { buff: true } },//ダイブハピネス+
			2: { effect: { debuff: true } },//エゴブレイム
		},
		5454: { //[神威明星]ルシファー
			0: { priority: 61 },//混沌創造+
			1: { gauge: { scope: "party",amount: 10 } },//堕落楽園+
			2: { abilityBuff: true,effect: { buff: true,cleanse: "party",heal: "party" } },//望まれた箱庭
			3: { //ゴッド・オブ・ルシファー
				priority: 80,
				effect: { cleanse: "party",element: 4,heal: "party",healElement: 4,cooldown: "reset",cooldownTarget: "party",cooldownColor: "red",cooldownElement: 4 },
			},
		},
		5455: { //[叛天轟魔]サタン,開門前先打一次一技
			1: { priority: 70 },//エレクトロゲート・アビス+
			2: { effect: { buff: true } },//ボルトウィークニング
		},
		5456: { //[滾水の天使]ウリエル
			0: { effect: { buff: true,cost: 5,partyCost: true } },//サクリファイスブレス+
			1: { gauge: { scope: "self",amount: 150 } },//ハイドロフィル+
			3: { priority: 70 },//ディヴァインウェイブ
		},
		5457: { //[起風の添翼]サリエル
			0: { instantBurst: true },//デモリッシュウィンド+
			1: { effect: { buff: true } },//ゲイルトリガー+
			2: { gauge: { scope: "party",amount: 25,element: 2 },effect: { buff: true } },//ファシリテートチェイン
		},
		5458: { //[蒼秘の輝姫]鬼童丸
			0: { priority: 70 },//鬼神御印+
			1: { gauge: { scope: "party",amount: 5 } },//輝秘降印+
			2: { priority: 61,effect: { debuff: true } },//蒼煌破印
			3: { //往生奉歌
				priority: 81,
				effect: { cleanse: "party",element: 5,cooldown: "reset",cooldownTarget: "party",cooldownColor: "red",cooldownElement: 5 },
			},
		},
		5459: { //[省察の先に]茨木童子
			2: { effect: { buff: true } },//天扇鼓舞
			3: { priority: 70,effect: { cleanse: "self",heal: "self" } },//鬼哭啾々[友情]
		},
		5460: { //[旻天の銀翼]シャット
			0: { effect: { debuff: true,cost: 10 } },//ストームロア+
			1: { effect: { cost: 10 } },//ワールウィンドウォール+
			2: { effect: { heal: "party",cost: 10 } },//オータムウィンド
			3: { //オーラリンク[MB03],強化時
				priority: 80,
				effect: { buff: true,cooldown: 1,cooldownTarget: "party",cooldownElement: 2,conditionalCooldown: true },
			},
		},
		5461: { //[閃獣の絢服]チェンシー
			0: { gauge: { scope: "party",amount: 20,excludeSelf: true },effect: { cost: 50 },instantBurst: true },//クリミナルボルト+,按再發動所需槽量預留
			1: { gauge: { scope: "self",amount: 20 },effect: { buff: true } },//ゲインスティール+
			2: { effect: { debuff: true,cost: 10 } },//ウィークンフール
			3: { priority: 70 },//オーラリンク[MB04]
		},
		5462: { //アトラース-χ
			1: { effect: { buff: true } },//カラミティシューター+
			2: { effect: { cost: 30 } },//オーラバースト
		},
		5463: { //出浦白津莉
			0: { effect: { buff: true } },//守護忍の戦技+
			2: { effect: { buff: true } },//ガチャタイム
		},
		5464: { //[怠惰なくノ一]ダグザ
			1: { effect: { buff: true } },//忍法頑張れ～の術+
		},
		5465: { //ヒュプノス[心想昇華],先展開夢境
			1: { effect: { buff: true } },//プロテクトマターナル+
			3: { priority: 44,effect: { buff: true,heal: "party",healElement: 0,conditionalHeal: true } },//Unique[ヒュプノス]
		},
		5466: { //ポセイドン[心想昇華],風屬充能並強化自身 Burst
			0: { instantBurst: true },//インヴォルヴシーベド+
			1: { gauge: { scope: "party",amount: 15 },effect: { buff: true } },//キープホライズン+
			2: { gauge: { scope: "party",amount: null },effect: { debuff: true } },//カレントワールプール,偶數次且成功吸收敵方 CT 才有 +15
			3: { priority: 44,gauge: { scope: "party",amount: 50,element: 2 },effect: { buff: true } },//Unique[ポセイドン]
		},
		5467: { //百地彩夢
			0: { gauge: { scope: "party",amount: 5 } },//忠義水撃+
			2: { effect: { cost: 40 },instantBurst: true },//解放するエクスタシー,按再發動所需槽量預留
		},
		5468: { //[希虐のくノ一]オーディン
			1: { effect: { buff: true } },//叛術“切返”+
			2: { gauge: { scope: "party",amount: 20 } },//爆術“悦解破”
		},
		5469: { //[金襴の風翅]風天獄カタス
			1: { effect: { buff: true } },//バタフライウィンド+
			2: { effect: { buff: true } },//チアフルモンスーン
		},
		5470: { //[清澄の初硯]氷天獄カタス
			3: { effect: { buff: true } },//エミネンスアンリーシュ
		},
		5471: { //[正月福娘]フィア
			0: { priority: 61 },//ネクストフレイムスペル+
			1: { effect: { buff: true } },//オディシアスアサルト+
		},
		5472: { //[砂漠の湯あみ]ジェフティ
			0: { priority: 61 },//チェインスプラッシュ+
			1: { effect: { buff: true } },//ブーストアキュムレート+
			2: { effect: { heal: "selfJob" } },//リファインタイン
		},
		5473: { //[雪宿の煌明]プロセルピナ
			1: { gauge: { scope: "party",amount: 15,element: 5 },effect: { buff: true } },//サーマルエイド+
			2: { effect: { cleanse: "party",element: 5,heal: "party",healElement: 5 } },//ヴォイドバスタイム,條件式解除
			3: { //カオスエンドインパクト,附帶自身破滅,勿為減冷卻提前使用
				priority: 80,
				effect: { cooldown: 1,cooldownTarget: "party",cooldownElement: 5,cooldownRisk: true },
				cleopatraReducer: true,
			},
		},
		5474: { //[贖いの大鎌]バイアティス
			0: { effect: { debuff: true } },//スプイルコラプト+
			1: { gauge: { scope: "party",amount: null } },//シェアデライト+
			3: { effect: { buff: true } },//アラインエグゾースト
		},
		5475: { //[神鳴の恋香]シャマシュ
			0: { effect: { cost: 40 },instantBurst: true },//ブリリアントパージ+,按再發動所需槽量預留
			1: { gauge: { scope: "party",amount: 10 } },//チャームホスピタル+
			2: { effect: { cleanse: "party",heal: "party" } },//スウィートバランス
			3: { effect: { cleanse: "party",element: 3,heal: "party",healElement: 3 } },//ラブエクイリビウム
		},
		5476: { //[春待ちの温もり]サマエル
			0: { effect: { buff: true,cost: 10 } },//キャットブレッシング+
			1: { effect: { cost: 10 } },//インフェルノブレス+
			2: { effect: { heal: "party",cost: 10 } },//ヒーリングフレイム
			3: { priority: 80,effect: { cooldown: 1,cooldownTarget: "party",cooldownElement: 0 },cleopatraReducer: true },//ドラゴンリキャスト
		},
		5477: { //[猫耳の献身]フリッグ
			1: { gauge: { scope: "party",amount: 20,element: 4 },effect: { buff: true,heal: "party",healElement: 4 } },//キャットリカバリー+
			2: { effect: { debuff: true } },//ダークディビラテイト
		},
		5478: { //[友求の偽悪]エリス
			2: { gauge: { scope: "party",amount: null } },//ビルドアブソーブ
			3: { gauge: { scope: "party",amount: 15,element: 5 },effect: { buff: true,heal: "party",healElement: 5 } },//クリエイションフォース
		},
		5479: { //[鮮血の愛]ディアンケヒト
			0: { effect: { heal: "party" } },//ビザールケア+
			1: { gauge: { scope: "party",amount: 20,element: 5 } },//ドゥビアスメディスン+
		},
		5480: { //西園寺世界
			2: { effect: { buff: true } },//追憶の一閃
		},
		5481: { //ラジエル[心想昇華],先取得隊伍增益與敵方弱化,再連發攻擊
			1: { gauge: { scope: "party",amount: 10,element: 1 } },//アビサルフォース+
			2: { effect: { cleanse: "party",heal: "party" } },//ヴァーサタイルグラム
			3: { priority: 64,effect: { heal: "party",healElement: 1 } },//Unique[ラジエル]
		},
		5482: { //オク[心想昇華],先取得守護者因子並充能
			0: { instantBurst: true },//ライトニングフォス+
			2: { effect: { debuff: true } },//グロウスパラリシス
			3: { priority: 44,gauge: { scope: "party",amount: 40,element: 3 } },//Unique[オク]
		},
		5483: { //[狂愛の太陽]アポロン
			2: { effect: { heal: "lowestHp" } },//マニア・アガペース
		},
		5484: { //桂言葉
			0: { effect: { buff: true } },//刃の舞+
			1: { effect: { debuff: true } },//達人の見切り+
			2: { effect: { heal: "selfJob" } },//深き献身
		},
		5485: { //[HELIX]アリサ
			0: { effect: { debuff: true } },//フルデストラクション+
			1: { effect: { buff: true } },//ポテンシャルアンロック+
			2: { effect: { cleanse: "party",element: 1,heal: "party",healElement: 1 } },//レストアヴァイタル
			3: { priority: 70,effect: { buff: true } },//[HELIX]アリサ
		},
		5486: { //[HELIX]テトラ
			0: { priority: 61 },//ジャッジメント・デイ+
			1: { gauge: { scope: "party",amount: 20,element: 5 },effect: { buff: true } },//アブソリュートソヴリン+
			2: { effect: { debuff: true } },//ディウィヌスイロージョン
		},
		5487: { //[HELIX]ニケ
			0: { effect: { debuff: true },instantBurst: true },//ヒュドールバースト+
			1: { gauge: { scope: "party",amount: 10 },effect: { buff: true } },//ディヴァインウィング+,沿用原表,HimeData 未列數值
			2: { effect: { cleanse: "party",heal: "party" } },//ベネディクションフェザー,條件式解除
			3: { //[HELIX]ニケ
				gauge: { scope: "party",amount: 200,element: 0,oncePerBattle: true },
				effect: { buff: true,cleanse: "party",element: 0,heal: "party",healElement: 0 },
			},
		},
		5488: { //[HELIX]アモン
			2: { effect: { debuff: true } },//冥界轟雷
			3: { effect: { buff: true,cleanse: "party",element: 3,heal: "party",healElement: 3 } },//[HELIX]アモン
		},
		5489: { //[HELIX]バアル
			0: { gauge: { scope: "party",amount: 15,element: 2 },instantBurst: true },//コンセクティブバースト+,只計技能直接 +15,另由 Burst 連鎖取得的 +10 不重算
			1: { effect: { buff: true,debuff: true,cost: 10 } },//ウィークニングゲイル+
			2: { priority: 70,effect: { cleanse: "self",heal: "self" } },//フルユニットチャージ
			3: { gauge: { scope: "party",amount: 200,element: 2,oncePerBattle: true },effect: { buff: true } },//[HELIX]バアル
		},
		5490: { //[HELIX]キュベレー
			0: { effect: { debuff: true } },//レオンダークネス+
			1: { effect: { cleanse: "self" } },//デスポイナ・テローン+
			2: { effect: { buff: true } },//ベースティアヴェナトル
			3: { effect: { buff: true } },//[HELIX]キュベレー
		},
		5491: { //[競走路の女王]オシリス
			1: { gauge: { scope: "party",amount: 20,element: 0 },effect: { buff: true } },//チェッカーサポート+
			2: { effect: { buff: true } },//ピットフォートレス
			3: { instantBurst: true },//グリッドショット
		},
		5492: { //[健美端麗]アリアンロッド
			0: { gauge: { scope: "party",amount: 10,element: 5 },effect: { buff: true } },//ホーリーターボ+
			1: { effect: { buff: true } },//ミティゲートペイン+
			2: { effect: { cost: 40 },instantBurst: true },//エレガントルミナス
		},
		5493: { //アリス
			1: { effect: { debuff: true } },//ミラージュトリック+
			2: { effect: { buff: true } },//アリス・ティーカーニバル
			3: { effect: { buff: true } },//デブリズメモリー
		},
		5494: { //[紅嫁]リアス・グレモリー
			1: { gauge: { scope: "party",amount: 20,excludeSelf: true },effect: { cost: 50 } },//グレモリーの怒り+,自身消耗 50,其他隊友各 +20
			2: { effect: { buff: true } },//悪魔の助力
		},
		5495: { //[風華の祝砲]龍王
			0: { effect: { heal: "party" } },//風龍傷刃+
			1: { effect: { debuff: true } },//愛愛覇環唖+
			2: { priority: 70 },//花嵐絶華
		},
		5496: { //エレイン[契晶]
			0: { instantBurst: true },//アロンブレイク+
			1: { gauge: { scope: "self",amount: 10,includeJob: true },effect: { buff: true } },//レジェンドトラベラー+
			2: { effect: { debuff: true } },//ナイツサプレス
			3: { //PactCore[エレイン],僅在施放前英靈已滿 100 時保證全隊 +100,減冷卻不要求英靈滿槽
				priority: 70,
				gauge: { scope: "party",amount: 100,requiresFullJob: true },
				effect: { buff: true,cleanse: "party",requiresFullJob: true,heal: "party",cooldown: 1,cooldownTarget: "job" },
				cleopatraReducer: true,
			},
		},
		5497: { //スプンタ・マンユ[至想善],提高本回合技能使用次數
			2: { effect: { debuff: true } },//パラライズラウンド
			3: { priority: 44 },//PactCore[スプンタ]
		},
		5498: { //[雷光の新婦]姫島朱乃
			0: { instantBurst: true },//黒翼の招雷+
			1: { effect: { buff: true } },//雷光の祝福+
		},
		5499: { //[宵の口づけ]ボレアス
			0: { gauge: { scope: "party",amount: 5 },effect: { debuff: true } },//アビサルブレイク+,一技 +5,被動觸發的 +15 另計
			1: { effect: { buff: true } },//ヴォイドオーバードライブ+
			2: { effect: { buff: true,cleanse: "party",heal: "party",conditionalHeal: true } },//エンタイアダークブルーム,條件式解除
		},
		5500: { //[真夏の恋心]TG-99
			0: { effect: { buff: true } },//ヒートアップレイ+
			1: { effect: { debuff: true } },//サマーメルト+
			2: { effect: { buff: true } },//リミットリベリオン
			3: { effect: { heal: "party",healElement: 0 } },//オーラリンク[MB06]
		},
		5501: { //[風誘う恋機]ペールビア
			1: { effect: { debuff: true } },//エアロドミナンス+
			2: { effect: { buff: true } },//スペルビアヴェール
		},
		5502: { //[天真の積善]闇天獄カタス
			0: { //ベイビー・ブックス+,首次全體化限闇屬,其後指定一名隊友並補自身
				gauge: { scope: "ally",amount: 100,includeSelf: true,partyWhenNotSelectable: true,partyElement: 4 },
			},
			1: { effect: { debuff: true } },//ペインダークネス+
			2: { effect: { cost: 40 },instantBurst: true },//ノクスカタストロフ,按再發動所需槽量預留
		},
		5503: { //[福音の雫]光天獄カタス
			1: { gauge: { scope: "party",amount: 10 },effect: { debuff: true } },//イノセントゴスペル+
		},
		5504: { //プロキオン,二技 → 切換 Act → 二技 → 三技縮短冷卻
			0: { priority: 70,effect: { buff: true } },//Astral Shift[プロキオン]+
			1: { effect: { debuff: true } },//ヒュダトス・レイ+
			2: { priority: 71 },//アステル・カタラクト
			3: { effect: { heal: "party",healElement: 1 } },//ガラネイア・ヴェール
		},
		5505: { //アルタイル,二技 → 切換 Act → 二技 → 三技縮短冷卻
			0: { priority: 70,effect: { buff: true } },//Astral Shift[アルタイル]+
			1: { effect: { debuff: true } },//ケラウノス・レプシス+
			2: { priority: 71 },//アエトス・アクセルシス
		},
		5506: { //[ザ・ベスト]アルテミス
			0: { effect: { debuff: true,cost: 25 },instantBurst: true },//可愛いは万病に効く+,按再發動所需槽量預留
			1: { gauge: { scope: "self",amount: 100 },effect: { buff: true } },//可愛いのおすそわけ+
			2: { effect: { buff: true } },//可愛いは伝染する
			3: { gauge: { scope: "party",amount: 200,element: 2,oncePerBattle: true },effect: { buff: true } },//可愛さ限界オーバードライブ
		},
		5507: { //[冥海の浄姫]アンシャル
			1: { effect: { buff: true } },//ベル・デヴォシオン+
			2: { effect: { buff: true } },//プロテクシオン・ピュール
		},
		5508: { //[孤島の入り日]アーシラト
			0: { instantBurst: true },//スイカ・サンブレイカー+
			1: { effect: { debuff: true } },//ヒッツェヴェレ+
			2: { effect: { buff: true } },//ゾンネンクラフト
		},
		5509: { //レヴィ
			0: { gauge: { scope: "self",amount: 30 } },//デッド・アイ+
			1: { effect: { debuff: true } },//ピン・ダウン+
			3: { priority: 70,effect: { buff: true,heal: "self" } },//スピードリロード
		},
		5510: { //[秘艶の狂識者]マリー
			1: { effect: { buff: true } },//ASスナイプ+
			2: { effect: { buff: true,debuff: true } },//ラジオジャミング
		},
		5511: { //アデーレ[契晶],先降火耐,四技依本回合火屬紅技次數結算
			1: { priority: 61,effect: { debuff: true } },//イグナイトアクセル+
			2: { effect: { cleanse: "party",element: 0,heal: "party",healElement: 0 } },//リアクターアーマメント,條件式解除
			3: { priority: 75 },//PactCore[アデーレ]
		},
		5512: { //エレミア[契晶],依上回合技能次數強化自身與英靈
			0: { abilityBuff: true },//烈風剣舞+
			1: { effect: { buff: true } },//ホライゾンライズアウト+
			2: { //ブリステンダネス
				priority: 81,
				effect: { heal: "party",healElement: 2,cooldown: "reset",cooldownTarget: "party",cooldownColor: "red",cooldownElement: 2,firstResetOnly: true },
			},
			3: { priority: 44 },//PactCore[エレミア]
		},
		5513: { //[淡想の機械乙女]ソフィア
			1: { effect: { debuff: true } },//キュートスナイプ+
			2: { effect: { debuff: true } },//アドラブルアームス
		},
		5514: { //ロベルタ
			1: { gauge: { scope: "self",amount: 30 },effect: { buff: true } },//ジャガーノート+
			2: { effect: { cleanse: "self",heal: "self" } },//ブラッドハウンド
		},
		5515: { //アルス
			0: { instantBurst: true },//ホーベツ・リュース+
			1: { effect: { cleanse: "party" } },//ファンタシガルド+
			2: { gauge: { scope: "party",amount: 20 },effect: { buff: true } },//ドロメフラムメ
			3: { priority: 70,effect: { buff: true } },//Phantasia[アルス]
		},
		5516: { //かぐや姫
			1: { effect: { debuff: true } },//舞+
			2: { gauge: { scope: "party",amount: 15 } },//龍の宝玉
			3: { //Phantasia[かぐや姫]
				priority: 80,
				effect: { buff: true,cooldown: 1,cooldownTarget: "party",cooldownElement: 2 },
				cleopatraReducer: true,
			},
		},
		5517: { //[秘めたる憧装]受付嬢
			0: { gauge: { scope: "party",amount: 8 } },//準備はできてますかー！？+
			1: { effect: { buff: true,cost: 10,heal: "self" } },//水分補給も忘れずに♪+
			2: { effect: { debuff: true,cost: 10 } },//マナー違反はダメですよ！
		},
		5518: { //[偶像の素顔]ディアボロス
			0: { effect: { buff: true } },//皆の応援が力になるのじゃ+
			1: { effect: { debuff: true,cost: 25 } },//たっぷりファンサじゃ+,按再發動所需槽量預留
			3: { priority: 70,effect: { buff: true } },//盛り上がっていくのじゃ
		},
		5519: { //シリウス,先用綠、藍技,切換 Act 重置兩技再打紅技
			0: { priority: 60,effect: { buff: true } },//Astral Shift[シリウス]+
			2: { gauge: { scope: "party",amount: 10,element: 4 },effect: { heal: "party",healElement: 4 } },//タルヴァ・ノクス
		},
		5520: { //ベガ,先用二技,切換 Act 後可再用
			0: { priority: 70,effect: { buff: true } },//Astral Shift[ベガ]+
			2: { effect: { buff: true,cleanse: "party",element: 2,heal: "party",healElement: 2 } },//アエリス・ラグナ
			3: { effect: { debuff: true } },//ゼフィラード・セレネ
		},
		5521: { //[浪漫衣]雷天獄カタス
			0: { effect: { cost: 40 },instantBurst: true },//紫電ノ銀座+,按再發動所需槽量預留
			1: { effect: { debuff: true,cost: 10 } },//逢魔ノ雷鳴+,按再發動所需槽量預留
			2: { effect: { buff: true } },//瓦斯灯ノ辻ニテ
		},
		5522: { //[頽ノ火蜥蜴]炎天獄カタス
			0: { effect: { buff: true } },//灰燼舞踏+
			1: { effect: { debuff: true } },//毒華爛漫+
			2: { effect: { buff: true } },//焦土喝采
		},
		5523: { //測定ちゃん,光耐性下降排在一般紅技前
			0: { priority: 61,effect: { debuff: true } },//言いたい事があるんだよ！+
			1: { gauge: { scope: "party",amount: 10 } },//やっぱり貴女は可愛いよ！+
			2: { effect: { heal: "party",healElement: 5 } },//好き好き大好きやっぱ好き！
		},
		5524: { //[聖夜の申し子]ロキ,先降普攻耐性,二技縮短風隊冷卻,再用一技回縮二技
			0: { priority: 81,effect: { debuff: true,cost: 25 } },//エリアルラッシュ+,按再發動所需槽量預留
			1: { //サンタロキ参上！+
				priority: 80,
				effect: { buff: true,cooldown: 1,cooldownTarget: "party",cooldownElement: 2 },
				cleopatraReducer: true,
			},
			2: { effect: { heal: "party",healElement: 2 } },//エターナルウィンド
		},
		5525: { //[わくわくクリスマス]ヘル,先降 Burst 耐性並打一次一技,再開門重置
			0: { instantBurst: true },//すたーふぉーる+
			1: { priority: 70,effect: { buff: true } },//へるへいむげーと+
			2: { gauge: { scope: "party",amount: 20,element: 4 },effect: { debuff: true } },//むーんぶれっしんぐ
		},
		5526: { //アフィー[ソル／契晶],先用三技提高最大 HP,再結算四技的強化效果
			0: { effect: { debuff: true } },//クラヴァヴェーロ+
			3: { //PactCore[アフィー]
				priority: 44,
				effect: { cleanse: "party",element: 1,includeSelf: true,heal: "party",healElement: 1,healIncludesSelf: true },
			},
		},
		5527: { //パンドラ[契晶],開場先用契晶建立支援關係
			1: { effect: { buff: true } },//デバイス支援システム+
			3: { priority: 44 },//PactCore[パンドラ]
		},
		6001: { //ベロボーグ
			1: { effect: { cleanse: "party" } },//ピュリフィケイション+
		},
		6002: { //ツクヨミ
			2: { effect: { buff: true } },//常世の月
		},
		6003: { //ヘルモーズ
			2: { effect: { buff: true } },//エナジーチャージ
		},
		6004: { //ヘイムダル
			2: { effect: { buff: true } },//ホルンエール
		},
		6005: { //アグニ
			1: { effect: { buff: true } },//火炎崇拝+
			2: { effect: { buff: true } },//激憤
		},
		6006: { //オベロン
			1: { effect: { debuff: true } },//テンペスト+
		},
		6007: { //ガブリエル
			0: { effect: { debuff: true } },//呪縛の水+
			1: { effect: { buff: true } },//神の啓示+
		},
		6008: { //オケアノス
			2: { effect: { buff: true } },//ディスペアーカレント
		},
		6009: { //ウラヌス
			1: { effect: { buff: true } },//ギャラクシーエナジー+
		},
		6010: { //ネメシス
			2: { effect: { buff: true } },//義憤爆発
		},
		6011: { //トリトン
			2: { effect: { buff: true,heal: "self" } },//特製タコ焼き
		},
		6013: { //メイヴ
			2: { effect: { heal: "self" } },//ドレインローズ
		},
		6014: { //モート
			1: { effect: { buff: true } },//スニークステップ+
		},
		6015: { //テスカトリポカ
			1: { gauge: { scope: "self",amount: 15 } },//ブーストカウンター +
			2: { effect: { buff: true } },//ワイルドスピリッツ
		},
		6016: { //[輝く陽光]ブリュンヒルデ
			1: { effect: { heal: "ally" } },//陽光の癒し+
		},
		6017: { //フレイヤ
			0: { effect: { heal: "ally" } },//ラブキッス+
			1: { effect: { buff: true } },//アサルトシールド+
		},
		6018: { //バルドル
			2: { effect: { heal: "self" } },//アウルムリヒト
		},
		6020: { //キクリヒメ
			2: { gauge: { scope: "party",amount: 15 } },//破邪結界
		},
		6021: { //ディアナ
			0: { effect: { debuff: true } },//ムーンアロー+
			1: { effect: { buff: true } },//ルナーロウズ+
			2: { effect: { buff: true,heal: "self" } },//ライトセラピー
		},
		6024: { //クリシュナ
			1: { effect: { buff: true } },//アキュミュレート+
		},
		6026: { //ニャルラトホテプ
			0: { effect: { buff: true } },//無貌の恐喝+
			1: { effect: { debuff: true } },//混沌からの顕現+
		},
		6027: { //ノーデンス
			2: { effect: { cleanse: "party" } },//レイズフォーメア
		},
		6028: { //イブリース
			1: { effect: { buff: true } },//フェアウィンド+
			2: { effect: { debuff: true } },//エンプレステライズ
		},
		6029: { //[カボチャ姫]アルテミス
			2: { effect: { buff: true } },//チアフルペイストリー
		},
		6030: { //ケリドウェン
			0: { effect: { buff: true } },//インジェスション+
			2: { effect: { heal: "ally" } },//ニュートリエント
		},
		6031: { //エンキドゥ
			0: { gauge: { scope: "self",amount: 20 } },//シャムハ・フラテス+
			1: { effect: { buff: true } },//魔性解放+
		},
		6032: { //バステト
			2: { effect: { buff: true } },//ダークねこフォース
		},
		6033: { //[瞬足の光]ヘルモーズ
			0: { effect: { buff: true } },//レインディアラッシュ+
		},
		6036: { //関羽[愛紗]
			0: { effect: { buff: true } },//全軍鼓舞+
		},
		6037: { //呂布[恋]
			1: { effect: { debuff: true } },//深紅の呂旗+
		},
		6038: { //デメテル
			0: { effect: { heal: "party" } },//ファーティリティ+
			2: { effect: { buff: true,debuff: true } },//ステートオブグレース
		},
		6039: { //ラグエル
			1: { effect: { buff: true } },//サイバーフォーカス+
		},
		6041: { //イタクァ
			1: { effect: { heal: "party" } },//ケアナレッジ+
		},
		6042: { //カグツチ
			0: { effect: { buff: true } },//紅蓮噴炎+
		},
		6043: { //ウズメ
			0: { effect: { buff: true } },//輝く援舞+
			2: { gauge: { scope: "party",amount: 10 } },//応援神楽
		},
		6044: { //エンリル
			1: { effect: { buff: true } },//モナークシルト+
			2: { effect: { buff: true } },//スプリームギブリ
		},
		6046: { //パールヴァティー
			1: { effect: { buff: true } },//アヴァーテッドエイム+
		},
		6047: { //アンテロス
			0: { effect: { buff: true } },//アクトラムジェット+
			2: { effect: { buff: true } },//ニューマチックレディ
		},
		6051: { //ヘパイストス
			0: { effect: { debuff: true } },//ブレイズブレイク+
			2: { effect: { buff: true } },//カロルブースト
		},
		6052: { //プシュケー
			1: { effect: { heal: "self" } },//アンフォールドフリット+
			2: { effect: { buff: true } },//ウイングストレージ
		},
		6053: { //ドゥルガー
			1: { effect: { buff: true } },//フェロックスドロー Ⅱ+
		},
		6054: { //[花風の歌姫]ラミエル
			0: { effect: { buff: true } },//ディザルフィーヴァー+
		},
		6056: { //ランダ
			1: { effect: { buff: true } },//リグレットインフォース+
		},
		6057: { //アナヒット
			2: { effect: { buff: true } },//マキシマムキャンディ
		},
		6058: { //キュクロプス
			2: { effect: { cleanse: "party" } },//グリッサンドリムーブ
		},
		6060: { //ジェフティ
			0: { effect: { buff: true } },//アクルアシェア+
			2: { priority: 70,effect: { cooldown: 1,cooldownTarget: "ally" },cleopatraReducer: true },//ワクツルール
		},
		6061: { //プロセルピナ
			0: { effect: { debuff: true } },//レストレインドマリス+
			1: { effect: { buff: true } },//ロードオヴィス+
		},
		6062: { //ノエル
			0: { effect: { debuff: true } },//シュナルシュナイデン+
		},
		6063: { //茜
			1: { effect: { cleanse: "self",heal: "self" } },//飛燕繚乱+
			2: { gauge: { scope: "self",amount: 20 },effect: { buff: true } },//赤火統一
		},
		6064: { //アタランテ
			0: { effect: { debuff: true } },//ラピッドヘイル+
			1: { effect: { buff: true } },//ブリザートサーガム+
		},
		6066: { //アズライール
			2: { gauge: { scope: "self",amount: 30 },effect: { buff: true } },//ケルサスパニッシャー
		},
		6067: { //[太陽と北風]ボレアス
			1: { effect: { buff: true } },//プログレスクヴェレ+
			2: { effect: { buff: true } },//ドルックフラッド
		},
		6070: { //ウェヌス
			0: { effect: { heal: "self" } },//グラキエースロブ+
			1: { effect: { buff: true } },//ウィースアブソーブ+
		},
		6071: { //[深海の光芒]ガブリエル
			0: { effect: { buff: true } },//ストラテジープリペア+
			1: { effect: { heal: "self" } },//ムーヴメントリサーチ+
		},
		6072: { //エレシュキガル
			1: { effect: { heal: "party" } },//トランスヒュースサック+
		},
		6073: { //アルゴス
			0: { effect: { heal: "self" } },//ファティーグメンド+
			2: { effect: { buff: true } },//インメンスサイト
		},
		6074: { //フォルトゥナ
			2: { effect: { buff: true } },//リベルティロト
		},
		6075: { //[甘美なる涼味]フレイヤ
			0: { effect: { buff: true } },//リベレイトスペル+
			1: { effect: { buff: true } },//インテンシフィアピール+
			2: { gauge: { scope: "ally",amount: 15,includeSelf: true } },//ルアーサルテーション
		},
		6076: { //[月影の射手]ディアナ
			1: { effect: { buff: true } },//プレシードインペリウム+
			2: { effect: { buff: true,heal: "party" } },//ロジスティックベルルム
		},
		6077: { //ポイベー
			1: { effect: { heal: "ally" } },//コンファームセラピーア+
		},
		6078: { //ヴォーロス
			2: { effect: { buff: true } },//ディーキーストラグル
		},
		6079: { //ネヴァン
			1: { effect: { heal: "self" } },//カーズヒステリア+
		},
		6080: { //ペルクナス
			0: { gauge: { scope: "self",amount: 100 } },//スターティングロール+
			1: { effect: { buff: true } },//マイティトレンブル+
		},
		6081: { //アッタル
			1: { effect: { cleanse: "party",heal: "party" } },//スクリーンイラージュ+
		},
		6082: { //モレク
			1: { effect: { heal: "self" } },//インゲストフレア+
			2: { effect: { buff: true } },//パンデラススマッシュ
		},
		6083: { //[枯骸炎王]キングー
			2: { effect: { cleanse: "self" } },//お前の負けだラッシュ,同時消去自身強化
		},
		6084: { //マネス
			0: { gauge: { scope: "self",amount: 20 } },//ロスエンティティ+
			1: { effect: { heal: "party" } },//スピリチュアルリポーズ+
		},
		6085: { //サティー
			0: { effect: { debuff: true } },//アクシシューラ+
			1: { effect: { buff: true } },//オールラパシ+
			2: { effect: { buff: true } },//アルッタディシ
		},
		6086: { //パイモン
			0: { effect: { buff: true } },//ラバルホーンズ+
			1: { effect: { buff: true } },//アバリムパーカス+
			2: { gauge: { scope: "party",amount: 10 } },//アジャストステップ
		},
		6087: { //趙雲[星]
			1: { effect: { buff: true } },//累々雷装+
		},
		6088: { //荀彧[桂花]
			0: { effect: { debuff: true } },//魚鱗之陣+
		},
		6090: { //テミス
			2: { effect: { buff: true } },//ファイアリーグロウ
		},
		6091: { //ケルヌンノス
			1: { effect: { cost: 20 } },//スターナムバックラー+
			2: { effect: { heal: "self" } },//ボウニーフォーメーション
		},
		6092: { //グリーラ
			0: { effect: { heal: "party" } },//レメディーギフト+
			1: { effect: { buff: true } },//オフェンスリーディング+
		},
		6093: { //[桜火爛漫]コノハナサクヤ
			0: { effect: { debuff: true } },//華炎の呪舞+
			1: { effect: { heal: "party" } },//開花命療+
		},
		6094: { //[純白姫]アマテラス
			2: { effect: { debuff: true } },//封魔鏡光
		},
		6095: { //[雷艶聖]ニャルラトホテプ
			1: { effect: { debuff: true } },//スタイフルフィーラー+
			2: { effect: { buff: true } },//カプリスアローザル
		},
		6096: { //ミスラ
			1: { effect: { buff: true } },//スペンドクレジット+
		},
		6097: { //ハトホル
			1: { effect: { debuff: true } },//アンドレスヘルプ+
		},
		6098: { //[熱励の愛好者]ウズメ
			2: { effect: { cleanse: "party",heal: "party" } },//療養の香菓
		},
		6099: { //ルナ
			0: { effect: { heal: "self",conditionalHeal: true } },//パラレルプロセッサー+
		},
		6100: { //シトリー
			0: { gauge: { scope: "party",amount: 10 } },//モラールフォイル+
			2: { priority: 70 },//ファイトロスプッシュ
		},
		6101: { //ハルワタート
			2: { effect: { buff: true } },//スプリンギーステア
		},
		6102: { //スクナヒコナ
			0: { effect: { buff: true } },//筋限錬+
		},
		6103: { //アンダカ
			0: { effect: { buff: true } },//インテントグリム+
			2: { priority: 70 },//ラストレフュージ
		},
		6104: { //ストリボーグ
			0: { effect: { cost: 30 } },//クイックアサルト+
			1: { effect: { buff: true } },//バラージコマンド+
		},
		6107: { //フォドラ
			0: { effect: { debuff: true } },//クロスイントゥルード+
			2: { effect: { buff: true } },//ヴァーサタイルロール
		},
		6110: { //[極楽風靡]閻魔
			2: { effect: { heal: "self" } },//悠命異境
		},
		6111: { //ブエル
			0: { effect: { cleanse: "party",heal: "party" } },//エンタイアリカバリー+
			2: { priority: 70 },//アップリフトラピドリー
		},
		6114: { //[熱情の探求者]アタランテ
			2: { effect: { buff: true } },//リヴェットウェルス
		},
		6115: { //ベレヌス
			1: { effect: { buff: true,heal: "self" } },//永劫たる理想郷+
		},
		6116: { //クリュンヌ
			0: { effect: { debuff: true } },//ブロードフレイム+
			1: { gauge: { scope: "self",amount: 15 } },//フィールドオーダー+
		},
		6117: { //[七彩の珊瑚樹]ジェフティ
			2: { effect: { cost: 15 } },//クロックバック
		},
		6118: { //パンディア
			2: { effect: { heal: "self" } },//フォーアンコール
		},
		6121: { //[雷瓶艦船]アーシラト
			0: { gauge: { scope: "self",amount: 20 } },//ブリッツクリーク+
			1: { effect: { buff: true } },//アウフラーデン+
		},
		6122: { //メティス
			0: { effect: { cleanse: "party",excludeSelf: true } },//ドライブアウェイ+
		},
		6124: { //[神輿烈風]スサノオ
			1: { effect: { heal: "self" } },//科戸の風+
		},
		6125: { //九天玄女
			1: { effect: { buff: true } },//金城鉄壁+
		},
		6126: { //ゲフィオン
			0: { effect: { debuff: true } },//クラッシュロール+
			2: { gauge: { scope: "self",amount: 100 } },//パイオニアスピリット
		},
		6127: { //[溶融の召喚士]ドゥルガー
			0: { effect: { buff: true } },//アサルトポジション+
		},
		6128: { //スキールニル
			2: { effect: { buff: true } },//オールワンズハート
		},
		6129: { //周防天音
			1: { effect: { buff: true } },//ライトトラップ+
		},
		6130: { //小嶺幸
			0: { effect: { buff: true } },//フラッシーシャーク+
			1: { priority: 70 },//オビディエントマインド+
		},
		6132: { //[灯火の小悪魔]イタクァ
			1: { gauge: { scope: "self",amount: 20 } },//アクティベーション+
			2: { effect: { buff: true } },//イグナイトヒート
		},
		6133: { //長門有希
			2: { effect: { buff: true } },//ユニゾナルエシージア
		},
		6134: { //モロス
			0: { effect: { buff: true } },//アンプレザントシャウト+
		},
		6135: { //[導きの曙光]ラートリー
			0: { effect: { debuff: true } },//エーカムチェーダ+
		},
		6136: { //[穏健なる熊羆]ヴォーロス
			2: { effect: { buff: true } },//グランデブラキウム
		},
		6137: { //ヤヌス
			1: { effect: { heal: "self" } },//ライプハイド+
		},
		6139: { //[水響の美声]ラミエル
			2: { gauge: { scope: "party",amount: 5 },effect: { buff: true } },//チアフルソング
		},
		6140: { //イルマリネン
			0: { effect: { buff: true } },//マイティリファイン+
		},
		6141: { //[至福の芳香]アナヒット
			1: { effect: { buff: true } },//ディボーチトリート+
			2: { gauge: { scope: "self",amount: 100 } },//プレディクトサージ
		},
		6142: { //[進撃の乙女子]テュール
			0: { effect: { buff: true } },//ロックオンザハート+
			2: { gauge: { scope: "self",amount: 100 } },//フルボアマチーズマ
		},
		6143: { //マリク
			2: { effect: { cost: 100 } },//アクセルスナイプ
		},
		6144: { //[烈風の毒蛇姫]メルセゲル
			2: { effect: { buff: true } },//リーサルスネイク
		},
		6145: { //セベク
			0: { effect: { buff: true } },//クルーエルエキサイト+
		},
		6146: { //[流金の電操師]ボレアス
			1: { effect: { buff: true } },//エレキコンダクション+
		},
		6147: { //[絢爛の彩風]サタン
			1: { gauge: { scope: "self",amount: 20 } },//パビュラムスクイーズ+
		},
		6148: { //イズン
			0: { effect: { debuff: true } },//転んじゃいました～+
		},
		6149: { //ニンニル
			0: { effect: { buff: true } },//ゲイルエンカレッジ+
		},
		6150: { //[自彊の水弓]アッタル
			1: { effect: { cleanse: "party" } },//メルシーモイスト+
		},
		6151: { //[闇夜疾駆]セクアナ
			1: { effect: { heal: "ally" } },//ヒーリング愛羅武勇+
		},
		6153: { //[祝典の花風]ポイベー
			1: { effect: { buff: true } },//ブリスアロット+
			2: { effect: { heal: "ally" } },//フローラルリポーズ
		},
		6154: { //[輝きの花嫁]ルナ
			0: { effect: { buff: true } },//ウエディングブレス+
			1: { effect: { buff: true,cost: 20 } },//ロンギングコサージュ+
		},
		6155: { //アガートラム
			0: { effect: { cost: 20 } },//エクエスアニムス+
			2: { effect: { heal: "self" } },//アクアグラティア
		},
		6157: { //[情熱の道標]サティー
			1: { effect: { debuff: true } },//ストーミーパッションズ+
		},
		6159: { //[白砂の淑女]アルゴス
			1: { effect: { heal: "self" } },//タイアレスグラマー+
		},
		6160: { //[狂瀾の海兵]プロセルピナ
			0: { effect: { debuff: true } },//ウェッティングマーク+
			1: { effect: { buff: true } },//ブレイシングスプレー+
		},
		6161: { //[水刃の鉄板屋]ミスラ
			1: { effect: { buff: true } },//稼時到来+
		},
		6162: { //[明媚なる艶姿]アンダカ
			0: { effect: { buff: true } },//ブライトトーチャー+
		},
		6163: { //[覇輝王]マルドゥーク
			2: { effect: { cleanse: "self" } },//ロードオーソリティー
		},
		6164: { //アダド
			1: { effect: { buff: true } },//ライトニングエイム+
		},
		6166: { //[真心夜刀]ヘパイストス
			2: { effect: { buff: true } },//武威解放
		},
		6167: { //[熱狂の薬師]ブエル
			0: { effect: { cleanse: "ally",heal: "ally",healCanExpand: true } },//インテンシブケア+
		},
		6168: { //[紅霆の令嬢]ベレヌス
			0: { effect: { buff: true,heal: "self",conditionalHeal: true } },//懲罰ノ雷霆+
			1: { effect: { heal: "self",conditionalHeal: true } },//紅薔薇庭園+
		},
		6170: { //呂蒙
			1: { effect: { debuff: true } },//覇気解放+
		},
		6171: { //孫策
			1: { effect: { buff: true } },//戦闘バカの闘志+
			2: { effect: { buff: true } },//闘争への渇望
		},
		6173: { //[聖炎譜]プリンシパリティ
			2: { effect: { buff: true } },//フォルティッシモ
		},
		6174: { //[共生の輝腕]ゲフィオン
			1: { effect: { debuff: true } },//ワイドアーム+
			2: { effect: { buff: true } },//シャイニングアーム
		},
		6175: { //[蒼拙の操者]アマナー
			2: { effect: { buff: true } },//リトルバイリトル
		},
		6177: { //[疾風打盾]ランダ
			1: { effect: { buff: true } },//アサルトストーム+
		},
		6180: { //[希望の空]ストリボーグ
			1: { gauge: { scope: "self",amount: 10 },effect: { buff: true } },//プレシジョンガイド+
		},
		6181: { //[奮迅の水槍]ミフル
			0: { effect: { buff: true } },//インターセプトスタンス+
		},
		6182: { //[雷明の人情家]トリトン
			2: { effect: { heal: "ally" } },//低周波マッサージ
		},
		6184: { //ディアボロス
			1: { gauge: { scope: "ally",amount: 15,includeSelf: true } },//アウェイクファクター+
			2: { effect: { buff: true } },//マルチプルリンク
		},
		6185: { //[営利の恵風]フォドラ
			0: { effect: { buff: true } },//プライアインベスメント+
			1: { effect: { buff: true } },//リスクマネジメント+
			2: { effect: { debuff: true } },//イニシアチブカーテイル
		},
		6188: { //[礼心の護衛]メティス
			0: { effect: { cost: 20 } },//ディクラインドライブ+
			1: { effect: { cost: 50 } },//ピアボルワーク+
			2: { gauge: { scope: "self",amount: 100 } },//フルプロトルード
		},
		6189: { //[祝福の聖剣]ゼルエル
			0: { gauge: { scope: "self",amount: 10 } },//龍飛鳳舞+
			2: { effect: { buff: true } },//ミーレスカストルム
		},
		6190: { //[魅了の色香]フレイヤ
			1: { effect: { buff: true } },//ハイアリンソーン+
		},
		6191: { //[雷結の絆]ザバーニヤ
			1: { effect: { debuff: true } },//トレジャーインフルエンス+
		},
		6192: { //[清新の浜球]キュクロプス
			1: { effect: { cleanse: "party" } },//タイドターンスパイク+
		},
		6196: { //武蔵坊弁慶
			2: { effect: { cleanse: "self",heal: "self" } },//川神水補給
		},
		6197: { //[黄桜御衣]コノハナサクヤ
			0: { effect: { debuff: true } },//雷桜の呪舞+
			1: { gauge: { scope: "ally",amount: 15,includeSelf: true } },//宇金活法+
		},
		6200: { //[雷鎖の管理官]オティス
			1: { effect: { debuff: true } },//ダンプキーチェーン+
			2: { gauge: { scope: "self",amount: 100 } },//コンダクトチェーン
		},
		6201: { //[雷珠の姫]アンシャル
			0: { effect: { debuff: true } },//プレシオン・ドネ+
		},
		6202: { //[炎杖嬢]パールヴァティー
			1: { effect: { debuff: true } },//ミスデスパイズ+
		},
		6203: { //楽進[凪]
			0: { effect: { buff: true } },//刺激一心+
			2: { gauge: { scope: "self",amount: 20 } },//香辛夢中
		},
		6205: { //[悪裁の双風]ベロボーグ
			1: { effect: { buff: true } },//ゲイルグレイス+
			2: { effect: { heal: "party" } },//リポーズフェアウィンド
		},
		6208: { //[団結の青帽子]ペルクナス
			2: { gauge: { scope: "self",amount: 20 } },//スパートストレイト
		},
		6210: { //[慈母の抱擁]金光聖母
			2: { effect: { heal: "self" } },//聖母の慈愛
		},
		6212: { //[宵闇の統率者]閻魔
			2: { priority: 70 },//執行奮起
		},
		6213: { //[精密なる調理]ガブリエル
			0: { effect: { buff: true } },//コモンジール+
			1: { effect: { debuff: true } },//ソリッドメルト+
			2: { gauge: { scope: "self",amount: 100 } },//ファストクックリー
		},
		6214: { //[宿願の宙王]クロノス
			1: { effect: { buff: true,cost: 50 } },//征服宣言+
			2: { effect: { buff: true } },//王の取引
		},
		6215: { //近衛素奈緒
			0: { effect: { buff: true } },//不屈の正義心+
			2: { effect: { buff: true } },//厳しい正論
		},
		6216: { //[癒師の志]ディアンケヒト
			0: { effect: { cleanse: "ally" } },//イミュナイゼーション+
			1: { effect: { buff: true,cleanse: "ally",heal: "ally" } },//バクシネーション+
			2: { gauge: { scope: "self",amount: 25 } },//セルフリインフォース
		},
		6217: { //テルース
			0: { effect: { buff: true } },//コンスームドウィズラブ+
		},
		6218: { //[嵐呼ぶ長姉]ゼピュロス
			0: { effect: { heal: "party" } },//ハーベストフェスタ+
			2: { gauge: { scope: "party",amount: 10 } },//ファーベントレリッシュ
		},
		6223: { //[春迎える明星]アッタル
			2: { effect: { buff: true } },//リスキーキリング
		},
		6224: { //フィア
			1: { gauge: { scope: "self",amount: 20 } },//オディシアスカタリスト+
			2: { effect: { buff: true } },//サルヴェイションガード
		},
		6226: { //[煌めく想い]バステト
			1: { effect: { buff: true } },//またたびシャワー+
			2: { effect: { buff: true } },//マリッジねこフォース
		},
		6227: { //[水辺の乙女心]ブラフマー
			2: { effect: { buff: true,heal: "self" } },//セラピーシャワー
		},
		7001: { //ディケー
			1: { effect: { debuff: true } },//ホーリーレクイエム
		},
		7002: { //クシナダ
			0: { effect: { heal: "ally" } },//御魂振+
		},
		7003: { //スクルド
			0: { effect: { heal: "self" } },//タックスショッカー+
		},
		7006: { //アプサラス
			1: { effect: { buff: true } },//天女の舞
		},
		7008: { //ウルスラグナ
			0: { gauge: { scope: "self",amount: 15 } },//ヒーローソード+
		},
		7010: { //スカアハ
			0: { effect: { debuff: true } },//タービランス+
		},
		7012: { //[ビーチの光]ネルガル
			0: { effect: { buff: true } },//スターフィッシュライト+
		},
		7016: { //アウローラ
			0: { effect: { buff: true } },//バトルオーダー+
		},
		7017: { //羅刹天
			1: { effect: { buff: true } },//無念無想
		},
		7020: { //ケルビム
			1: { effect: { buff: true } },//プラズマバインド
		},
		7022: { //太公望
			0: { effect: { buff: true } },//六韜指南+
			1: { gauge: { scope: "ally",amount: 35 } },//三略振起
		},
		7023: { //ガンガー
			1: { effect: { cleanse: "party" } },//ガートアビュルート
		},
		7025: { //アペシュ
			1: { effect: { buff: true,heal: "self" } },//ナイトカーテン
		},
		7027: { //ゼルエル
			1: { effect: { buff: true } },//ミーレスホプリゾン
		},
		7028: { //コノハナサクヤ
			0: { effect: { debuff: true } },//桜花の呪舞+
			1: { effect: { heal: "party" } },//一陽来復
		},
		7029: { //ヴルトゥーム
			1: { effect: { heal: "self" } },//レイラヴォルモス
		},
		7030: { //ダプネー
			0: { effect: { buff: true } },//リファインヒエリ+
		},
		7032: { //トラロック
			0: { effect: { buff: true } },//アングリープレッシャー+
		},
		7033: { //ウルカヌス
			1: { effect: { buff: true } },//シェルリロード
		},
		7034: { //カーマ
			0: { effect: { debuff: true } },//トリックルークス+
		},
		7036: { //カオス
			0: { effect: { buff: true } },//ホロウフォース+
		},
		7037: { //セクアナ
			0: { effect: { heal: "ally" } },//バリバリヒール+
			1: { effect: { cleanse: "ally" } },//仏恥義理根性
		},
		7039: { //アテン
			0: { effect: { buff: true } },//太陽光極充填+
			1: { effect: { buff: true } },//残照追連撃
		},
		7040: { //ケレス
			1: { effect: { buff: true } },//クリーチャートリープ
		},
		7041: { //[炎姫]メフィストフェレス
			1: { effect: { debuff: true } },//ミザリーエクスペリメント
		},
		7043: { //[砂浜の迅雷]イグニス
			1: { effect: { buff: true } },//スーパーエース
		},
		7044: { //ディース
			0: { effect: { heal: "self" } },//エウレンハック+
		},
		7045: { //[浜辺の宵闇]ゼルエル
			0: { effect: { debuff: true } },//硬殻乱打+
		},
		7046: { //[晩夏の風香]アペシュ
			1: { effect: { cleanse: "party" } },//エアリアルステディー
		},
		7047: { //[月の光明]カスピエル
			0: { effect: { debuff: true } },//ダズンリヒトクリング+
			1: { effect: { debuff: true } },//パウズプレザーヴァー
		},
		7049: { //ナンナル
			0: { effect: { buff: true } },//マグネットアトラクト+
		},
		7052: { //カリス
			1: { effect: { buff: true } },//タービュレンスアシスト
		},
		7053: { //[黒百合姫]クシナダ
			0: { effect: { debuff: true } },//弱化ノ書+
		},
		7054: { //[聖夜の幻風]カーマ
			0: { effect: { debuff: true } },//ショーイリュージョン+
		},
		7055: { //マアト
			1: { effect: { buff: true,cost: 20 } },//プレディクトサム
		},
		7056: { //[ショコラ姫]ディケー
			0: { effect: { debuff: true } },//マイクロウェーブ+
		},
		7057: { //リーベル
			0: { effect: { buff: true } },//ドリンクリカー+
			1: { gauge: { scope: "self",amount: 20 },effect: { cleanse: "self" } },//ソバーアノード
		},
		7061: { //エポナ
			1: { effect: { buff: true,heal: "self",conditionalHeal: true } },//ワイルドフォース
		},
		7062: { //[正義の炎陽]アテン
			0: { effect: { buff: true } },//炎陽熱極充填+
			1: { effect: { buff: true } },//烈火追連撃
		},
		7063: { //オグマ
			0: { gauge: { scope: "self",amount: 30 } },//エフェクトアブソーブ+
			1: { effect: { buff: true } },//メディテーションハック
		},
		7064: { //カーラネミ
			1: { effect: { heal: "self" } },//クーリングウォーター
		},
		7065: { //[魅惑の魔女]キルケー
			1: { priority: 70 },//スウィートタイム
		},
		7067: { //ロタ
			0: { effect: { heal: "ally" } },//ヒーリングプレア+
			1: { effect: { cleanse: "ally" } },//ディバインフェイバー
		},
		7068: { //フローラ
			1: { gauge: { scope: "ally",amount: 10 },effect: { heal: "ally" } },//あま～い香り
		},
		7069: { //[熱炎の徴収者]スクルド
			0: { effect: { heal: "party" } },//タックスブレイズ+
		},
		7070: { //ラクチェ
			0: { effect: { cleanse: "party" } },//ヒラリアスジョーク+
		},
		7071: { //[海浜の雷運]ダジボーグ
			1: { priority: 70 },//ラッキーだけじゃない！
		},
		7072: { //テイア
			0: { effect: { cleanse: "party" } },//カキア・ピュアリファイ+
		},
		7074: { //[氷魚ノ刃]ヘスティア
			0: { effect: { buff: true } },//シャープネスライジング+
		},
		7075: { //ハルモニアー
			0: { effect: { buff: true } },//ビクティムチャージ+
		},
		7079: { //[紅の薫香]クベーラ
			1: { gauge: { scope: "self",amount: 40 } },//バディングハート
		},
		7081: { //朝比奈みくる
			1: { gauge: { scope: "party",amount: 5 } },//チアーアップ+
			2: { effect: { buff: true } },//テイクカーレッジ
		},
		7082: { //ランパス
			0: { effect: { debuff: true } },//ログミーディアコピー+
			1: { effect: { debuff: true } },//ブリテトクラック
		},
		7083: { //[祝祭の幻灯]カリス
			1: { effect: { heal: "ally",healIncludesSelf: true } },//ヒポカタスタシー
		},
		7086: { //ミエリッキ
			1: { gauge: { scope: "ally",amount: null } },//インサイトスパーク,隨機充能並附加暴走,不預估固定值
		},
		7089: { //[揺蕩う風蛇]アスタロト
			1: { effect: { buff: true } },//丸投げ
		},
		7090: { //コンス
			1: { effect: { buff: true } },//ヴィランズランペイジ
		},
		7091: { //[稲妻の槌姫]ゼピュロス
			0: { effect: { heal: "party" } },//ヒールプロモーション+
			1: { gauge: { scope: "party",amount: 5 } },//センドエール
		},
		7092: { //アッハーズ
			1: { effect: { buff: true } },//タンティホンダワー
		},
		7093: { //[節制の槍手]アナト
			1: { effect: { buff: true } },//フェロシティリーブ
		},
		7094: { //アリスタイオス
			0: { effect: { buff: true } },//バレットチェンジ+
		},
		7095: { //[追想の陽画]カスピエル
			1: { effect: { debuff: true } },//アウェイトシャッター
		},
		7097: { //[浜辺の元気娘]アテン
			0: { effect: { buff: true } },//身纏雷光+
		},
		7098: { //[黒機槌の技師]ウルカヌス
			0: { gauge: { scope: "self",amount: 20 } },//ヴァリアントブロウ+
			1: { effect: { buff: true } },//チャージドライブ
		},
		7100: { //[闇夜の晩酌]リーベル
			0: { gauge: { scope: "ally",amount: 15,includeSelf: true },effect: { buff: true } },//リカーパーティ+
		},
		7102: { //エヌルタ
			0: { effect: { buff: true } },//シージングバウト+
		},
		7103: { //[黒鉄の工斧]ナンナル
			0: { effect: { buff: true } },//アームドメンテナンス+
		},
		7104: { //[温和なる飾花]フローラ
			1: { effect: { buff: true } },//元気が出る香り
		},
		7106: { //劉備
			0: { gauge: { scope: "self",amount: 30 },effect: { heal: "ally" } },//癒やしの想い+
		},
		7107: { //[礼賛の光鐘]テイア
			1: { effect: { heal: "party" } },//ピースオブトーン
		},
		7108: { //[誼結の聖拳]トラロック
			0: { effect: { buff: true } },//ネイチャーアブソーブ+
		},
		7112: { //[熱援の旗手]パイモン
			0: { effect: { heal: "party" } },//カムフォートダンス+
			1: { gauge: { scope: "self",amount: 100 } },//ボルテージレビュー
		},
		7113: { //[潮風の清香]ディケー
			0: { effect: { debuff: true } },//シートオブスプレー+
			1: { gauge: { scope: "self",amount: 100 } },//フロックオブガルズ
		},
		7115: { //[野分のミイラ娘]イグニス
			1: { effect: { buff: true } },//アーニストショー
		},
		7116: { //[雪空の笑福]ラクチェ
			1: { effect: { cleanse: "party" } },//パーティーフィールド
		},
		9001: { //ニケ[神想真化]
			0: { effect: { debuff: true } },//ミアショット
			2: { effect: { buff: true } },//アクアウィングス
			3: { effect: { buff: true } },//LinkSkill[ニケ]
		},
		9002: { //キュベレー[神想真化]
			0: { effect: { debuff: true } },//ヴェントフェリータ
			1: { priority: 70 },//ガオミストラル
			2: { gauge: { scope: "party",amount: 25 },effect: { buff: true } },//クティノスアギオ
			3: { effect: { buff: true } },//LinkSkill[キュベレー]
		},
		9003: { //アルテミス[神想真化]
			0: { effect: { cost: 100 } },//エンチャントアロー,按最大消耗量預留
			1: { effect: { buff: true } },//リファインメントエイド
			2: { gauge: { scope: "party",amount: 10 },effect: { buff: true } },//マナポライトオペレーション
			3: { gauge: { scope: "party",amount: 100,element: 5,oncePerBattle: true },effect: { buff: true } },//LinkSkill[アルテミス]
		},
		9004: { //バアル[神想真化]
			1: { effect: { debuff: true } },//ライトニングスタブ
			2: { priority: 70 },//ソリテュードサバイブ
			3: { priority: 71,effect: { buff: true } },//LinkSkill[バアル]
		},
		9005: { //アマテラス[神想真化]
			0: { gauge: { scope: "self",amount: 30 },effect: { debuff: true,heal: "self" } },//充実した趣味
			1: { effect: { buff: true } },//炎天ノ加護
			2: { effect: { buff: true,cost: 40 },instantBurst: true },//日輪ノ炎,按再發動所需槽量預留
			3: { effect: { buff: true } },//LinkSkill[アマテラス]
		},
		9006: { //アモン[神想真化]
			0: { abilityBuff: true,priority: 61 },//アサルトアグレッション
			1: { effect: { heal: "self" } },//アサルトディフェンシブ
			3: { //LinkSkill[アモン]
				priority: 80,
				effect: { buff: true,cooldown: "reset",cooldownTarget: "party",cooldownColor: "red",cooldownElement: 4 },
			},
		},
		9007: { //クー・フーリン[神想真化]
			0: { gauge: { scope: "self",amount: 20 },effect: { heal: "party",healElement: 2 } },//タイニー・ナイト
			2: { gauge: { scope: "self",amount: 20 },effect: { buff: true } },//テールウィンドランス
			3: { effect: { buff: true } },//LinkSkill[クー・フーリン]
		},
		9008: { //アーシラト[神想真化]
			2: { effect: { buff: true } },//ネイチャーソング
			3: { effect: { buff: true } },//LinkSkill[アーシラト]
		},
		9009: { //ユースティティア[神想真化]
			0: { instantBurst: true },//バランスデストロイ
			1: { gauge: { scope: "self",amount: 5 } },//ミスティックエナジー
			2: { effect: { buff: true } },//キングスフェイバー
			3: { effect: { buff: true } },//LinkSkill[ユースティティア]
		},
		9010: { //妲己[神想真化]
			0: { gauge: { scope: "party",amount: 20 },effect: { buff: true } },//魔導進攻
			1: { effect: { debuff: true,cost: 10 } },//失望附与
			2: { effect: { cleanse: "party",heal: "party" } },//魅惑の舞踊
			3: { gauge: { scope: "party",amount: 100,element: 0,oncePerBattle: true },effect: { buff: true } },//LinkSkill[妲己]
		},
		9011: { //ヴィシュヌ[神想真化]
			0: { effect: { buff: true } },//双輪剣技
			2: { effect: { debuff: true } },//ツインクロスフォール
			3: { effect: { buff: true } },//LinkSkill[ヴィシュヌ]
		},
		9012: { //タナトス[神想真化]
			0: { instantBurst: true },//ソウルバースト
			1: { effect: { debuff: true,cost: 10 } },//スペクターフィアー
			2: { gauge: { scope: "party",amount: 20 },effect: { buff: true } },//イミネントデス
			3: { effect: { buff: true } },//LinkSkill[タナトス]
		},
		9013: { //アテナ[神想真化]
			0: { effect: { buff: true } },//オブテインストレングス
			2: { gauge: { scope: "self",amount: 10,includeJob: true } },//ストラグルフルーツ
			3: { gauge: { scope: "party",amount: 100,element: 3,oncePerBattle: true },effect: { buff: true } },//LinkSkill[アテナ]
		},
		9014: { //ハデス[神想真化]
			0: { priority: 61 },//クリエイトスタチュー
			1: { effect: { debuff: true } },//デスディプラビティ
			3: { effect: { cleanse: "party",element: 4,heal: "party",healElement: 4 } },//LinkSkill[ハデス]
		},
		9015: { //メタトロン[神想真化]
			0: { instantBurst: true },//ロケットアサルト
			2: { gauge: { scope: "party",amount: 25 },effect: { debuff: true } },//ロイヤルサプレッション
			3: { effect: { buff: true } },//LinkSkill[メタトロン]
		},
		9016: { //フルーレティ[神想真化]
			1: { effect: { debuff: true } },//デュートリステス
			2: { effect: { buff: true } },//フィジックリベラシオン
			3: { //LinkSkill[フルーレティ]
				priority: 81,
				effect: { buff: true,cooldown: "reset",cooldownTarget: "party",cooldownColor: "blue",cooldownElement: 1 },
			},
		},
		9017: { //ポイベー[神想真化]
			3: { effect: { buff: true,cleanse: "party",element: 0,heal: "party",healElement: 0 } },//LinkSkill[ポイベー]
		},
	};
	/**
	 * @description 共用的神姬技能查詢,傳入技能物件時優先讀 getIndex(),舊物件退回 _index
	 * 排序、技能入列與戰術紀錄已經有欄位索引,可直接傳入 0～3,英靈與神姬的 ID 可能相同,須先排除英靈
	 * @param {object} character
	 * @param {object|number} skillOrIndex
	 * @returns {HimeSkill|undefined}
	 */
	function getHimeSkill(character,skillOrIndex) {
		if (!character || character.isJob || skillOrIndex == null) return undefined;
		const index = typeof skillOrIndex === "object" ? (skillOrIndex.getIndex?.() ?? skillOrIndex._index) : skillOrIndex;
		return HIME_SKILLS[character.id]?.[index];
	}
	/** @description 僅有順位或充能資料時仍回傳 undefined,讓各戰法沿用原本的選人與技能判斷 */
	function getHimeSkillEffect(character,skill) {
		return getHimeSkill(character,skill)?.effect;
	}
	/**
	 * @description 依神姬 ID 與技能索引取得已核對的神姬直接充能效果
	 * @param {object} character - 當前前排角色
	 * @param {object} skill - 遊戲引擎中的技能物件
	 * @param {object} [job] - 目前的英靈,供需要檢查英靈槽量的技能使用
	 * @param {object} [options] - readDescription 關閉時採已知最低量,firstUse 僅在追蹤本場首次使用時傳入
	 * @returns {object|null} 作用範圍、已確認的充能量與額外用途
	 */
	function getHimeBurstGaugeEffect(character,skill,job,{ readDescription = true,firstUse = false } = {}) {
		const gauge = getHimeSkill(character,skill)?.gauge;
		if (!gauge) return null;

		//amount 為 null 表示充能量待確認,minimumAmount 是不讀說明時可保證的充能量
		const { scope,amount,requiresInstantBurst,checkGaugeAmount,requiresGaugeUp,minimumAmount,requiresFullJob,
			partyWhenNotSelectable,partyElement,firstParty,firstElement,...traits } = gauge;
		if (firstUse && firstParty) return { scope: "party",amount: firstParty,element: firstElement ?? traits.element };
		//エレイン四技只有在英靈槽量達標時才保證全隊 +100,其他情況不預支這筆充能
		if (requiresFullJob && !((job?.burst ?? job?._avatarData?.burst) >= 100)) return null;
		if (partyWhenNotSelectable) {
			//技能明確切換為免選人時才採用全體效果,未回報選人狀態時不推定全體化
			const data = skill.getAbilityData?.() ?? skill._abilityData;
			if ((skill.isPartyMemberSelectable?.() ?? data?.party_member_selectable) === false) {
				return { scope: "party",amount,element: partyElement };
			}
		}
		if (requiresInstantBurst || checkGaugeAmount || requiresGaugeUp) {
			//無法確認強化或版本時,不把可能不存在的充能算進接力,施放後改讀實際槽量
			if (!readDescription) return { scope,amount: minimumAmount ?? null,...traits };
			const data = skill.getAbilityData?.() ?? skill._abilityData;
			const description = String(data?.description ?? "").normalize("NFKC");
			//覺醒提爾三技需強化後才會立即充能,數值有版本差異時,只讀取緊接槽量的加成
			if (requiresInstantBurst && !/即座にバースト発動可能|立即[發発发]動爆裂|burst immediately available/i.test(description)) return null;
			//5403、5406、5433 在中英文資料中缺少充能,當前說明須明列加槽,
			//バーストゲージ100消費或バーストゲージ上昇量UP都不能當作直接充能
			if (requiresGaugeUp) {
				const directGain = /バーストゲージ\s*(?:\d+\s*)?UP/i.test(description) ||
					/爆裂(?:攻擊)?能量槽(?:上升|提升|增加)(?!量|率)|(?:提升|增加)[^/※]{0,12}爆裂(?:攻擊)?能量槽(?!上升|獲得|增加)/.test(description) ||
					/burst\s+gauge\s*(?:UP\b|↑|\+|by\b)/i.test(description);
				if (!directGain) return { scope,amount: null,...traits };
			}
			if (checkGaugeAmount) {
				const shown = description.match(/(?:バーストゲージ|爆裂(?:攻擊)?能量槽|burst\s+gauge)\s*(?:上升|提升|UP|↑|by|\+)?\s*(20|30|100)(?!\d)/i);
				if (shown) return { scope,amount: Number(shown[1]),...traits };
				//5403 需明列數字,5176 沒有版本數字時,沿用原本的表內預設值
				if (requiresGaugeUp) return { scope,amount: null,...traits };
			}
		}
		return { scope,amount,...traits };
	}
	/** @description 回傳指定隊員實際需預留的槽量,各英靈分別判斷扣槽後是否仍符合戰術需求 */
	function getHimeBurstCost(member,caster,effect) {
		if (!effect?.cost) return 0;
		return effect.partyCost || member === caster ? effect.cost : 0;
	}
	/** @description 最低 HP 比例的自動效果先從存活前排選人,同血比時保留站位在前的隊員 */
	function getLowestHpMember(frontline) {
		const ratio = target => target.hp / (target.maxHp ?? target._avatarData?.hpmax ?? target.hpmax);
		return frontline.reduce((lowest,target) => ratio(target) < ratio(lowest) ? target : lowest);
	}
	/** @description 依支援順位選合法目標,附帶自身效果時,可指定其他隊員來觸發自身回復或解除 */
	function selectHimeSupportTarget(caster,eligible,targets,includeSelf) {
		const target = targets.find(member => eligible.includes(member));
		if (target) return target;
		return includeSelf && targets.includes(caster) ? eligible[0] ?? null : null;
	}
	/**
	 * @description 已能全員接力時,試算這招會不會讓任何受影響的隊員失去 Burst 資格
	 * 存活前排依出手順序接力,每位先出手的隊員提供後續角色 10 點,五人所需槽量依序為 100、90、80、70、60
	 * 例如第二位有 100 點,扣 10 點仍可接力,扣 20 點就要略過這招,這裡只試算,不修改遊戲槽量
	 * @param {object[]} frontline - 依出手順序排列的存活前排,陣亡及空位不提供接力加成
	 * @param {object} caster - 準備施放技能的神姬
	 * @param {HimeSkillEffect|undefined} effect - 這招在共用神姬技能表中的紀錄
	 */
	function canPayChainBurstCost(frontline,caster,effect) {
		if (!effect?.cost) return true;
		return frontline.every((member,position) => {
			//例如(5456:0)會讓每人各扣 5 點,只要有一人扣完不足,就保留整隊的槽量
			const cost = getHimeBurstCost(member,caster,effect);
			if (!cost) return true;
			const gauge = Number.isFinite(member.burst) ? member.burst : member._avatarData?.burst;
			return gauge - cost >= 100 - position * 10;
		});
	}
	/**
	 * @description 找出這招能解除異常的候選人,先確認技能形態與受益範圍,再檢查每人的異常
	 * @param {object[]} frontline - 依站位排列的存活前排
	 * @param {object} job - 目前的英靈,用於檢查附帶解除條件
	 * @param {object} caster - 施放解除技能的神姬
	 * @param {object} skill - 遊戲中的技能物件,用於確認是否已全體化
	 * @param {HimeSkillEffect} effect - 這招的解除範圍與限制
	 * @param {Function} needRecover - 共用戰術提供的檢查函式,傳入隊員後只檢查該人的負面狀態
	 * @returns {object[]} 禁爆者排在其他異常之前,空陣列表示不提高解除順位,複合技仍可按其他用途施放
	 */
	function getHimeCleanseTargets(frontline,job,caster,skill,effect,needRecover) {
		//(5496:3)用施放當下的英靈槽量判斷,不能先算進這招或稍後接力提供的充能
		if (effect.requiresFullJob && !((job.burst ?? job._avatarData?.burst) >= 100)) return [];
		if (effect.requiresParty) {
			//(5330:2)全體化後才附帶解除,只有明確回傳 false 才採用,欄位缺失時不預判全體化
			const selectable = skill.isPartyMemberSelectable?.() ?? skill._abilityData?.party_member_selectable;
			if (selectable !== false) return [];
		}
		//party 與 ally 都先從全部存活者找出有需要的隊員,只有 ally 會在送出技能前再指定一人
		let members = frontline;
		if (effect.cleanse === "self") members = [caster];
		if (effect.cleanse === "lowestHp") members = [getLowestHpMember(frontline)];
		const targets = members.filter(member => {
			//(5259:1)只能解除其他闇屬性隊員的異常,includeSelf 則允許施術者略過屬性檢查
			if (effect.excludeSelf && member === caster) return false;
			if (!(effect.includeSelf && member === caster) && !matchesGaugeElement(member,effect.element)) return false;
			//禁爆有獨立旗標,滿血或未列在一般異常清單內的禁爆者仍須列入
			return isCharacterBurstBanned(member) || needRecover(member);
		});
		//只排序新建的候選陣列,保留原本的前排接力站位,相同優先度依原站位選人
		return targets.sort((a,b) => Number(isCharacterBurstBanned(b)) - Number(isCharacterBurstBanned(a)));
	}
	/**
	 * @description 美狄亞,預設全隊同屬性,裝備專武特殊劍,依欄位直接使用 2-C、3-C 與 EX(時の支配者)
	 * 首回合五發的典型順序如下,神姬可在其中穿插技能
	 *   1 技 → 第一次 3-C → EX → 1 技 → 2-C(連發三次 1 技)→ 第二次 3-C → 攻擊
	 * 前兩發各累積一層(深淵の魔詠),讓三連發都能受益,三連發結束後再加三層,滿五層時全隊技能傷害上限提高 20%
	 * EX 可解除 2-C 的開場等待,也能重置已用過的 1 技與 3-C,2-C 本身仍限每戰一次
	 * 每輪只送一個動作,下一輪依實際結果重新排序,五發是連招目標,程式不以出招次數推算被動層數
	 * @param {object} turn - 本場監控、戰鬥物件、前排清單與英靈站位,供共用戰鬥流程執行選招及攻擊
	 */
	async function processMedeaBattleTurn(turn) {
		const { loop,battleWorld,characterList,jobIndex } = turn;
		const job = characterList[jobIndex];
		//敵人全滅後交給換場監控,若美狄亞退場而敵人仍存活,改用一般戰法讓其餘隊員繼續作戰
		if (!hasEnemy()) return;
		if (!(job?.hp > 0)) return processGeneralBattleTurn(turn);
		const frontline = characterList.filter(member => member?.hp > 0);
		const abilities = battleWorld.characterAbilityList;
		//技能索引從 0 起算,first、triple 是紅技,third、ex 是黃技,神姬的紅技重置只影響前兩格
		const [first,triple,third,ex] = abilities[jobIndex] ?? [];
		const number = battleWorld.turn?.turnNumber;
		const stage = battleWorld.stage?._currentStage;

		//plan 隨本場監控保留,tripleUsed 防止 2-C 被重置後誤用,usedResets 按施術者與技能記錄已消耗的全隊首發效果
		//round 僅在同一波、同一回合有效,換波時回合編號可能不變,因此也核對 stage,清除舊的待確認動作與攻擊記號
		const plan = loop.medea ??= { tripleUsed: false,usedResets: new Set() };
		if (!plan.round || plan.round.number !== number || plan.round.stage !== stage) {
			plan.round = { number,stage,waiting: new Map() };
		}
		const round = plan.round;
		if (round.attacked || waitForResult()) return;

		//重建可受減冷卻影響的技能清單,排除被封印的技能和已用過的 2-C
		//有剩餘 CD 就採用實際值,未回報 CD 時,只有尚未就緒且發動條件未明確失敗的技能才列入
		//Infinity 表示剩餘時間未知,可考慮重置,但不會誤判為減 1T 就能再用
		const cooling = [];
		for (const member of frontline) {
			for (const skill of abilities[member.index] ?? []) {
				const data = skill?._abilityData;
				if (!data || data.is_banned || (member === job && skill === triple && plan.tripleUsed)) continue;
				const cd = remaining(member,skill._index);
				if (cd > 0 || (cd == null && data.ready === false && data.is_condition_satisfy !== false)) {
					cooling.push({ member,skill,cd: cd ?? Infinity });
				}
			}
		}
		//soul 是 EX 與專武 Burst 的受益範圍,3-C 也能縮短 allies 中的隊友技能
		const soul = cooling.filter(entry => entry.member === job);
		const allies = cooling.filter(entry => entry.member !== job);
		const firstCd = soul.find(entry => entry.skill === first)?.cd ?? 0;
		const exCd = soul.find(entry => entry.skill === ex)?.cd ?? 0;
		const thirdReady = canUse(job,third);
		//reset 表示本輪值得把 EX 排入候選,能刷回 1 技或提前解鎖 2-C 就有收益
		//若只能重置 3-C,至少要有一招隊友技能正在冷卻,才值得用 EX 再換一次全隊減冷卻
		const reset = canUse(job,ex) && soul.some(({ skill }) => skill === first || skill === triple ||
			skill === third && allies.length > 0);
		//EX 已值得使用,或 EX 只差 1T 且 3-C 可用,都先安排隊友的短 CD 技能
		const beforeReset = reset || exCd === 1 && thirdReady;
		//3-C 讓全隊其他技能減 1T,不能縮短自己,若馬上要開 EX,英靈自身只有剩 1T 的技能能趕在重置前用上
		//沒有隊友需要縮短、英靈也無法立即多出一招時,省下會被 EX 覆蓋的第一次 3-C
		const canShorten = allies.length > 0 || soul.some(({ skill,cd }) => skill !== third && (!reset || cd === 1));
		const refreshFirst = firstCd === 1 && thirdReady;
		//順位數字愈小愈早,45 讓 3-C 趕在 EX(50)之前,或先刷回只差 1T 的 1 技
		//一般排 85,等神姬紅技重置(82)及追加攻擊結算後再縮短,此時也能把剛用過的 EX 從 8T 減到 7T
		//99 只略過本輪,下一次決策會重算,因此沒有硬性規定每回合要放幾次 3-C
		const thirdPriority = !canShorten ? 99 : beforeReset || refreshFirst ? 45 : 85;
		//1 技(25)優先於 2-C(27),若 3-C 或 EX 可先刷回 1 技,即使 2-C 已亮也暫緩三連發
		//重置後再讀 ready 與剩餘 CD,若刷不回 1 技,後續可單獨使用已就緒的 2-C,不會一直等待
		const waitForFirst = refreshFirst || firstCd > 0 && reset;
		const soulPriorities = [25,plan.tripleUsed || waitForFirst ? 99 : 27,thirdPriority,reset ? 50 : 99];

		//專武特殊劍 Burst 使英靈自己的技能減 1T,可加速下一次 1 技、3-C、EX 或尚未用過的 2-C
		//solo 允許美狄亞滿 100、未禁爆且有自身冷卻時單人 Burst,只有隊友在冷卻時不額外開啟
		const gauge = job.burst ?? job._avatarData?.burst;
		const solo = gauge >= 100 && !isCharacterBurstBanned(job) && soul.length > 0;
		//full 表示存活前排目前能全員接力,只用來檢查神姬扣槽後能否維持接力
		const full = getPartyBurstGaps(frontline)?.length === 0;
		//targets 保存單體解除異常的候選人,setup 保存減冷卻前要先用的準備技順位,兩者每輪重新建立
		const targets = new Map();
		const setup = new Map();
		const panel = !round.summoned && battleWorld.battleUI.SummonPanelGroup?.panelList?.find(item => item.isUsable());
		const attacked = await processGeneralBattleTurn(turn,{
			//solo 不成立時傳入 undefined,沿用一般戰法的三人接力門檻,前排不足五人時仍開 Burst
			burstOnAttack: solo ? true : undefined,
			//第一隻可召喚的幻獸排在 1 技之前,送出時記錄,避免面板更新前重複召喚
			plannedSummon: panel ? { panel,priority: 15,onAttempt: () => { round.summoned = true; } } : null,
			/**
			 * @description 等待敵方目標或切換 Burst 後,送出指令前再核對波次、回合、操作權和英靈身分
			 * 若這次因專武而開 Burst,也要重查英靈是否仍滿槽、未禁爆,任一條件改變就交給下一輪重算
			 */
			canCommit() {
				return number === battleWorld.turn?.turnNumber && stage === battleWorld.stage?._currentStage &&
					isAttackButtonReady(battleWorld) && !battleWorld.bufferedInputController.getLength() && hasEnemy() &&
					battleWorld.characterList[jobIndex] === job && job.hp > 0 &&
					(!solo || !isCharacterBurstBanned(job) && (job.burst ?? job._avatarData?.burst) >= 100);
			},
			/**
			 * @description 共用流程已從 eligible 排除陣亡與禁選者,單體解除優先用預選名單,附帶治療則交回共用選人
			 * 純減冷卻優先指定有技能待縮短的美狄亞,無法指定她時,先找能立即恢復技能的隊友,再取首位有冷卻者
			 * 回傳 undefined 沿用共用選人,回傳 null 則略過這招,避免隨機指定沒有收益的目標
			 */
			selectLivingTarget(caster,skill,eligible) {
				const cleanse = targets.get(skill);
				if (cleanse) return selectHimeSupportTarget(caster,eligible,cleanse,getHimeSkillEffect(caster,skill).includeSelf);
				const effect = getHimeSkillEffect(caster,skill);
				if (effect?.cooldownTarget !== "ally" || effect.heal) return;
				if (eligible.includes(job) && soul.length) return job;
				const candidates = allies.filter(entry => eligible.includes(entry.member));
				return (candidates.find(entry => entry.cd <= effect.cooldown) ?? candidates[0])?.member ?? null;
			},
			/** @description 取得共用的異常檢查與合法選人函式,再對每招套用英靈欄位順位或神姬插招規則 */
			prepareSkillPriority: (needRecover,findAbilityTarget) => (caster,skill,priority) => {
				if (!canUse(caster,skill)) return 99;
				if (caster === job) return soulPriorities[skill._index] ?? 99;
				return himePriority(caster,skill,priority,needRecover,findAbilityTarget);
			},
			/** @description 只有實際準備送出的技能才登記到 waiting,last 讓下一輪知道哪一招需要多等一次回報 */
			onSkillAttempt(caster,index) {
				const key = battleSkillKey(caster,index);
				const effect = getHimeSkill(caster,index)?.effect;
				//部分重置技冷卻為零,須比對受影響的紅技是否真的從冷卻轉為就緒
				const reds = effect?.firstResetOnly ? cooling.filter(entry => entry.skill._abilityData.color === "red") : [];
				round.waiting.set(key,{ caster,index,reds });
				round.last = key;
			}
		});
		if (attacked) {
			//Attack 送出後等波次或回合變更再出手,若遊戲沒有回合編號,就以這次攻擊作為回合分界
			round.attacked = true;
			if (number == null) plan.round = null;
		}

		/**
		 * @description 選招與送出前都檢查敵人,死亡演出會先留下零血物件,再清成空欄,不能只看 enemyList 長度
		 * 若 HP 暫時缺失,仍有其他資料的敵方物件先視為可能存活,避免提早中斷連招
		 */
		function hasEnemy() {
			if (battleWorld.stage?.isStageWon?.() || battleWorld.stage?.isStageLost?.()) return false;
			return battleWorld.enemyList?.some(enemy => {
				const hp = enemy?.hp ?? enemy?._avatarData?.hp;
				return hp == null ? enemy && Object.keys(enemy).length > 0 : hp > 0;
			});
		}
		/**
		 * @description 依前排站位與技能索引讀取當下剩餘 CD,_abilityData.turn 則是施放後的標準冷卻,供短戰排序用
		 * @returns {number|undefined} 0 表示冷卻已結束,未同步時保留 undefined,交給就緒旗標輔助判斷
		 */
		function remaining(member,index) {
			return battleWorld.battleStatus?._abilityTurns?.[member.index]?.[index];
		}
		/**
		 * @description 確認就緒、封印、發動條件與原生輸入限制,即使按鈕還亮著,CD 尚未歸零或仍待確認時也先跳過
		 * EX、3-C 與紅技重置都可能在同一回合重新開放技能,因此每次決策都要重讀遊戲狀態
		 */
		function canUse(member,skill) {
			return isSkillReady(skill) && !(remaining(member,skill._index) > 0) &&
				!round.waiting.has(battleSkillKey(member,skill._index)) &&
				skill.isUsable?.() !== false && skill.canInput?.() !== false;
		}
		/**
		 * @description 核對已送出的技能,原生 execute() 結束時,遊戲可能還沒更新按鈕與 CD
		 * spent 依未就緒、進入冷卻或發動條件失效確認消耗,移除等待記號後,同回合真的被重置就能再放
		 * reloaded 供零 CD 的首發重置技使用,看到先前冷卻中的紅技恢復即可記錄首發效果,仍保留防重送記號
		 * @returns {boolean} 上一招仍在等待時回傳 true,暫停一次決策,之後可繼續選別招,不會卡在同一招
		 */
		function waitForResult() {
			const last = round.last;
			//先清除 last,每招只額外等一輪,waiting 仍保留未確認的項目,後續每輪繼續核對
			round.last = null;
			for (const [key,{ caster,index,reds }] of round.waiting) {
				const current = abilities[caster.index]?.[index];
				//換人或技能欄消失時丟棄舊紀錄,避免把替補的技能狀態當作上一位隊員的施放結果
				if (!current || characterList[caster.index] !== caster) {
					round.waiting.delete(key);
					continue;
				}
				const reloaded = reds.some(({ member,skill }) => isSkillReady(abilities[member.index]?.[skill._index]) &&
					!(remaining(member,skill._index) > 0));
				const spent = current._abilityData.ready === false || remaining(caster,index) > 0 ||
					current._abilityData.is_condition_satisfy === false;
				if (!spent && !reloaded) continue;
				//只有確認生效才消耗每戰一次的 2-C 或神姬首次全隊重置資格,送出失敗時保留資格
				if (caster === job && index === 1) plan.tripleUsed = true;
				if (getHimeSkill(caster,index)?.effect?.firstResetOnly) plan.usedResets.add(key);
				if (spent) round.waiting.delete(key);
			}
			return round.waiting.has(last);
		}
		/**
		 * @description 在共用順位上安排神姬插招,先保護 Burst 槽量,再依解除異常、重置、減冷卻或一般增傷決定順序
		 * @param {object} caster - 本次考慮施放技能的神姬
		 * @param {object} skill - 這位神姬當前技能格的遊戲物件
		 * @param {number} priority - 共用流程依 HIME_SKILLS 與技能顏色算出的原始順位
		 * @param {Function} needRecover - 檢查指定隊員的負面狀態,供解除異常時選人
		 * @param {Function} findAbilityTarget - 套用遊戲禁選名單及本輪的單體選人規則
		 * @returns {number} 本次選招的順位,99 代表略過,下一輪會依新的冷卻、選人與槽量重新判斷
		 */
		function himePriority(caster,skill,priority,needRecover,findAbilityTarget) {
			const entry = getHimeSkill(caster,skill);
			const effect = entry?.effect;
			const data = skill._abilityData;
			//排除會讓全隊大幅扣血或讓施術者陷入破滅的高風險減冷卻技
			if (effect?.cooldownRisk) return 99;
			//已能全員接力就逐人試算扣槽後的門檻,若要靠專武縮短 CD,另保留美狄亞本人所需的 100 點
			//表內標記為立即 Burst 的技能首發免扣槽,這裡不預扣它的再發費用
			if (effect?.cost && !entry.instantBurst && (full && !canPayChainBurstCost(frontline,caster,effect) ||
				solo && gauge - getHimeBurstCost(job,caster,effect) < 100)) return 99;
			//只有存在可解除的異常時才提到順位 5,單體技保留候選名單,送出前再核對禁選限制
			if (effect?.cleanse) {
				const affected = getHimeCleanseTargets(frontline,job,caster,skill,effect,needRecover);
				if (affected.length) {
					if (effect.cleanse === "ally") targets.set(skill,affected);
					return 5;
				}
			}
			//若先前評估減冷卻時已指定這一格為準備技,沿用它相對於減冷卻技的順位
			if (setup.has(skill)) return setup.get(skill);
			if (effect?.cooldown === "reset") {
				//依 cooldownColor 找正在冷卻的同色技能,紅技重置可刷回 1 技,不能刷回黃色的 3-C 或 EX
				//已確認用過的 2-C 已從 cooling 排除,即使按鈕再亮,tripleUsed 也會阻止第二次三連發
				const personal = effect.firstResetOnly && plan.usedResets.has(battleSkillKey(caster,skill._index));
				//首次全隊紅技重置後,有些技能只剩增益或治療,水アモン等則改成只重置本人的紅技
				if (personal && (effect.buff || effect.heal)) return priority;
				const useful = cooling.some(entry => (!personal || entry.member === caster) &&
					entry.skill._abilityData.color === effect.cooldownColor);
				//82 讓一般紅技先進冷卻,再重置,若 1 技重新就緒,下一輪以 25 插在第二次 3-C(85)前追加一發
				return useful ? 82 : 99;
			}
			if (effect?.cooldown) {
				//附帶單體治療的條件式減冷卻仍由共用流程選傷員,不能為了減冷卻把治療丟給滿血英靈
				if (effect.cooldownTarget === "ally" && effect.heal) return priority;
				//單體技能先確認能指定誰,全隊減冷卻即使對英靈無效,只要有隊友在冷卻仍有收益
				const targeted = effect.cooldownTarget === "ally";
				const target = targeted ? findAbilityTarget(caster,skill) : job;
				if (!target) return 99;
				if (target === job && !soul.length && !(effect.cooldownTarget === "party" && allies.length)) {
					return effect.buff || effect.heal ? priority : 99;
				}
				//combine(43)剛好需要兩招,例如 1 技剩 2T,光アトゥム先減 1T,3-C(45)再減 1T,補打一發才開 EX
				//extra(47)讓 3-C 先處理它能獨力刷回的 1 技,再評估隊友減冷卻能否於 EX(50)前多換一次 1 技或 3-C
				//其餘排 88,通常在第二次 3-C(85)後使用,讓剛進入冷卻的 3-C 和 EX 一起受益
				const combine = target === job && reset && thirdReady && firstCd === effect.cooldown + 1;
				const extra = target === job && beforeReset && soul.some(entry =>
					(entry.skill === first || entry.skill === third) && entry.cd <= effect.cooldown);
				const rank = combine ? 43 : extra ? 47 : 88;
				if (effect.cooldownSetup !== undefined && target === job) {
					//風アトゥム的 2 技先補矢束,排在指定英靈的 1 技前一位,消耗矢束才會額外減 3T,
					//所以只調整順序,實際縮短量等下一輪重讀,不能直接把英靈的技能標成就緒
					const prepare = abilities[caster.index]?.[effect.cooldownSetup];
					if (canUse(caster,prepare)) setup.set(prepare,rank - 1);
				}
				return rank;
			}
			//技能增傷與破防優先於美狄亞 1 技,即使是紅技也能提前,其餘招式保留查表指定的延後或略過規則
			if (entry?.abilityBuff) return 12;
			if (effect?.debuff) return 18;
			if (priority === 99 || priority >= 70) return priority;
			if (data.color === "yellow") return 14;
			if (data.color === "blue") return 19;
			//以五回合為短戰估算,T1 施放 CD 6 的紅技,若兩次 3-C 都生效,T5 就能再用
			//因此把這類紅技排在首發 1 技(25)之後、第一次 3-C(45)之前,長 CD 純輸出沿用原順位,通常等五發後才打
			if (data.color === "red" && thirdReady && beforeReset && data.turn > 0 && data.turn <= 6) return 35;
			return priority;
		}
	}
	//EidolonsData 的限定屬性增傷,各系列的 ID 排序不同,對應火 0、水 1、風 2、雷 3、闇 4、光 5
	const HECTOR_SUMMON_ELEMENTS = {
		5028: 0,5029: 1,5030: 2,5031: 3,5032: 5,5033: 4,//天獄
		5043: 5,5048: 1,5049: 4,5050: 3,5051: 2,5052: 0,5053: 5,//光屬性攻擊、機獸
		5060: 0,5061: 1,5062: 3,5063: 4,5064: 2,5065: 5//鬼神
	};

	/**
	 * @description 赫克托爾砲,預設全隊同屬性,英靈裝備專武特殊劍、2-C、3-B、兇猛なる激励,直接按技能欄位決策
	 * 首回合優先湊齊五人 Full Burst,若開場已達標,保留 3-B、全隊即滿技與北斗星君,供第二回合再開砲
	 * 例如首回合已能接力,先放破防與增傷技,再接 1 技、2-C、增傷幻獸、EX、隊友立即 Burst,最後按 Attack
	 * 每次監控只送一個動作,每招結算後重算缺口,第二回合也要看實際槽量,不保證能連發
	 * @param {object} turn - 本場監控、戰鬥物件、前排角色清單及英靈站位索引
	 */
	async function processHectorBattleTurn(turn) {
		const { loop,battleWorld,characterList,jobIndex } = turn;
		const job = characterList[jobIndex];
		if (!(job?.hp > 0)) return processGeneralBattleTurn(turn);
		const frontline = characterList.filter(member => member?.hp > 0);
		const number = battleWorld.turn?.turnNumber;
		const stage = battleWorld.stage?._currentStage;
		//同一個戰鬥監控內,used 記錄已確認用過的技能,換回合或階段仍保留,供首次充能與一次性 EX 查詢
		//shots 計算接力就緒時送出的 Attack 次數,waited 計算連續普攻蓄力的回合數
		const plan = loop.hector ??= { used: new Set(),shots: 0,waited: 0 };
		//tried、repeated 分別記錄本回合已嘗試的首發與再發,summoned 限制本回合只嘗試一次召喚
		if (!plan.round || plan.round.number !== number || plan.round.stage !== stage) {
			plan.round = { number,stage,tried: new Set(),repeated: new Set(),summoned: false };
		}
		const round = plan.round;
		//simulateAttack 只觸發按鈕,畫面尚未切換回合時,不重複按 Attack 或累計第二砲
		if (round.attacked) return;
		const gauges = frontline.map(member => member.burst ?? member._avatarData?.burst);
		const banned = frontline.map(isCharacterBurstBanned);
		//每位先發動 Burst 的隊員會給後排 10 點,依存活站位逐人檢查,五人門檻為 100、90、80、70、60
		//missing 為空陣列才代表全員可接力,非空陣列列出各人差額,有人禁爆或槽量未知則回傳 null
		//例如 100、90、80、70、59 只差最後一人 1 點,仍要先補槽,不能按一般戰術的三人門檻開砲
		const missing = getPartyBurstGaps(frontline);
		const ready = missing?.length === 0;
		const exKey = battleSkillKey(job,3);
		confirmPreviousSkill();

		//不足五人時交給一般戰術持續開啟 Burst,已送出兩砲,或連續蓄力兩回合後仍未就緒,也回到一般判斷
		//若第三回合剛好全員就緒,仍可走下方開砲流程,即使改用一般戰術,EX 也只給能全員接力的存活前排
		if (frontline.length < 5 || plan.shots >= 2 || (plan.waited >= 2 && !ready)) {
			return processGeneralBattleTurn(turn,{
				prepareSkillPriority: () => (caster,skill,priority) => {
					if (caster === job && skill._index === 3 && (!ready || plan.used.has(exKey))) return 99;
					return priority;
				}
			});
		}

		const fast = _autonomousRobot === "public" || _autonomousRobot === "freeMan";
		//只有差額明確時才安排充能,禁爆時保留充能資源,讓 priorityFor 先找解除技,解除後再重算
		const charge = missing?.length ? chooseCharge() : null;
		const cleanseTargets = new Map();
		//afterEx 只看本回合是否送過 EX,防止後續插入低傷技能,跨回合是否還能施放則看 plan.used
		const afterEx = round.tried.has(exKey);
		const panel = charge?.panel ?? (ready && !afterEx && !round.summoned ? chooseDamageSummon() : null);
		const attacked = await processGeneralBattleTurn(turn,{
			//共用流程會先處理排入的技能與幻獸,沒有其他動作時才按 Attack,尚未湊齊五人就關閉 Burst 蓄力
			burstOnAttack: ready,
			//北斗以順位 15 充能,增傷幻獸以 85 插在 2-C 與 EX 之間,明確傳 null 可避免共用流程自動召第一隻
			plannedSummon: panel ? { panel,priority: charge?.panel ? 15 : 85,onAttempt: () => { round.summoned = true; } } : null,
			/** @description 等待敵方目標或切換 Burst 後,再核對回合、站位、禁爆及逐人槽量 */
			canCommit() {
				//即使仍能接力,槽量降低也可能使原本能支付的扣槽技能斷鏈,資料有變就放棄舊決策
				const current = battleWorld.characterList.filter(member => member?.hp > 0);
				return number === battleWorld.turn?.turnNumber && stage === battleWorld.stage?._currentStage &&
					isAttackButtonReady(battleWorld) && !battleWorld.bufferedInputController.getLength() &&
					current.length === frontline.length && current.every((member,i) => member === frontline[i] &&
						banned[i] === isCharacterBurstBanned(member) && Object.is(gauges[i],member.burst ?? member._avatarData?.burst));
			},
			/** @description 送出前先登記,避免重複入列,pending 保存施放前槽量,下一次監控再確認結果 */
			onSkillAttempt(caster,index) {
				const key = battleSkillKey(caster,index);
				const repeated = round.tried.has(key);
				round.tried.add(key);
				if (repeated) round.repeated.add(key);
				round.pending = { caster,index,key,gauges };
			},
			/** @description 共用流程已排除陣亡者和 getNotSelectableMembers() 禁選者,這裡只從合法隊員中挑人 */
			selectLivingTarget(caster,skill,eligible) {
				//單體解除優先給禁爆者,預定充能對象若已不能指定,回傳 null 略過這招,避免隨機補錯人
				const targets = cleanseTargets.get(skill);
				if (targets) return selectHimeSupportTarget(caster,eligible,targets,getHimeSkillEffect(caster,skill).includeSelf);
				if (charge?.skill === skill && charge.target) return eligible.includes(charge.target) ? charge.target : null;
				//單體增傷優先給有專武追加傷害的英靈,指定回復仍交給共用流程選擇傷員
				const type = skill.getPartyMemberSelectableType?.() ?? skill._abilityData?.party_member_selectable_type;
				if (type === "buff" && eligible.includes(job)) return job;
			},
			//共用流程提供 needRecover 檢查個別隊員的異常狀態,再由 priorityFor 逐招決定順位
			prepareSkillPriority: needRecover => (caster,skill) => priorityFor(caster,skill,needRecover)
		});
		if (attacked) {
			round.attacked = true;
			if (ready) {
				plan.shots++;
				plan.waited = 0;
			} else {
				plan.waited++;
			}
			//遊戲未提供回合編號時,只能以已提交 Attack 作為本回合的結束點
			if (number == null) plan.round = null;
		}

		/**
		 * @description 核對上一個技能是否已施放,原生 execute() 結束時仍可能沒有生效
		 * 按鈕轉為未就緒、技能進入冷卻或有人加槽,任一項成立就記入 used
		 * 若都沒發生,tried 仍會阻止本回合重送,但下一回合不會因此失去首次充能的預估
		 */
		function confirmPreviousSkill() {
			if (!round.pending) return;
			const { caster,index,key,gauges } = round.pending;
			round.pending = null;
			const skill = battleWorld.characterAbilityList[caster.index]?.[index];
			if (skill?._abilityData?.ready === false || battleWorld.battleStatus?._abilityTurns?.[caster.index]?.[index] > 0 ||
				frontline.some((member,i) => (member.burst ?? member._avatarData?.burst) > gauges[i])) {
				plan.used.add(key);
			}
		}

		/**
		 * @description 按神姬 ID 和技能索引查充能表,區分本場首次施放與後續施放,不解析技能說明
		 * 例如火オティス 3 技(5332:2)首次全隊 +200,之後 +20,即使留到第二回合才用,仍按首次計算
		 * 回傳的範圍與數值只供選招,是否能開砲一律由 getPartyBurstGaps 讀取實際槽量確認
		 */
		function readGauge(caster,skill) {
			const firstUse = !plan.used.has(battleSkillKey(caster,skill._index));
			return getHimeBurstGaugeEffect(caster,skill,job,{ readDescription: false,firstUse });
		}

		/**
		 * @description 找出本次要送出的充能動作,共用函式先依有效受益者、可補滿人數及實際缺口排好神姬技能
		 * 優先用單體、小額充能和 3-B 湊齊首砲,首砲已就緒時不進入這裡,下一回合重新評估保留下來的技能
		 * @returns {object|undefined} 神姬或英靈技能、北斗星君面板,或沒有可用的充能動作
		 */
		function chooseCharge() {
			const { candidates,expansion } = collectHimeGaugeSkills(turn,frontline,missing,round.tried,readGauge);
			const third = battleWorld.characterAbilityList[jobIndex]?.[2];
			//例如 5494:1 替別人充 20 卻要自付 50,不能為了填後排的缺口而讓自己掉出接力
			const small = candidates.filter(({ character,skill,scope,amount }) =>
				(scope !== "party" || amount < 100) && (getHimeSkill(character,skill._index)?.instantBurst ||
					canPayChainBurstCost(frontline,character,getHimeSkillEffect(character,skill))));
			//full 是能一次填滿所有缺口的全隊技,先記下備用,single 則能靠一招非全隊技或附增傷的小充補齊
			const full = candidates.find(action => action.scope === "party" && action.amount >= 100 &&
				action.completed === missing.length);
			const single = small.find(action => action.completed === missing.length &&
				(action.scope !== "party" || getHimeSkillEffect(action.character,action.skill)?.buff));
			if (single) return single;
			//3-B(フェイスダウン)立即全隊 +20,後續獲槽量提升要等普攻發生,不能先加進本回合的槽量
			if (canQueueBattleSkill(job,third,round.tried)) {
				small.unshift({ character: job,skill: third,amount: 20,affected: missing });
			}
			//先找一招就夠的方案,若小充能合力補完,也只送第一招,下一輪再依實際差額分配
			const enough = small.find(action => missing.every(entry => action.affected.includes(entry) && entry.gap <= action.amount));
			if (enough) return enough;
			//逐人試算小充組合後的差額,不能把一人的溢出拿去抵另一人的缺口
			//例如五人各缺 40,3-B 與神姬全隊 +20 合用即可,先放 3-B,結算後再確認是否仍需第二招
			const gaps = missing.map(entry => entry.gap - small.reduce((sum,action) =>
				sum + (action.affected.includes(entry) ? action.amount : 0),0));
			const remaining = Math.max(...gaps);
			if (remaining <= 0) return small[0];
			//小充後只差一次接力時,先找不扣槽的立即 Burst,發動者本人收不到自己的 10 點
			//實際回報仍不足時不會開 EX,下一輪重新挑選充能方式
			if (remaining <= 10) {
				for (const caster of frontline) {
					if (caster.isJob || missing.some((entry,i) => entry.character === caster && gaps[i] > 0)) continue;
					const skills = battleWorld.characterAbilityList[caster.index] ?? [];
					const skill = skills.find(candidate => candidate &&
						getHimeSkill(caster,candidate._index)?.instantBurst &&
						!small.some(action => action.skill === candidate) && canQueueBattleSkill(caster,candidate,round.tried));
					//若還有小充就先放,待真正只差 10 點以內時,才把這次立即 Burst 提到 EX 前
					if (skill) return small[0] ?? { character: caster,skill };
				}
			}
			//例如聖夜芙蕾雅先用 4 技讓 3 技全體化,下一輪確認選人條件已改變,才計入全隊充能
			if (expansion) return expansion;
			if (full) return full;
			if (!round.summoned) {
				const panels = battleWorld.battleUI.SummonPanelGroup?.panelList ?? [];
				const hokuto = panels.find(p => isHokutoSummon(battleWorld,p) && p.isUsable() &&
					getHokutoGauge(battleWorld.summonList[p.index]) >= remaining);
				if (hokuto) {
					//北斗可單獨補足原始缺口才直接召喚,若要搭配小充,先放小充,保留改用其他技能的機會
					const amount = getHokutoGauge(battleWorld.summonList[hokuto.index]);
					return missing.every(entry => entry.gap <= amount) ? { panel: hokuto } : small[0];
				}
			}
			//本回合無法全員接力時,只用可重複施放的技能縮小缺口,避免把每場一次的機會用在蓄力回合
			return small.find(action => !action.oncePerBattle);
		}

		/**
		 * @description 從可用面板選一隻支援本次 Full Burst 的幻獸,分數愈高愈優先,同分保留面板中較前者
		 * 此分數只用來比較幻獸,選出的幻獸仍以順位 85 召喚,避免白虎的一次增傷被前面的破防攻擊消耗
		 * @returns {object|undefined} 沒有符合條件的增傷幻獸時,保留本回合召喚
		 */
		function chooseDamageSummon() {
			let best;
			let bestScore = 0;
			for (const panel of battleWorld.battleUI.SummonPanelGroup?.panelList ?? []) {
				if (!panel.isUsable()) continue;
				const summon = battleWorld.summonList?.[panel.index];
				const id = Number(summon?.summon_id ?? summon?.id);
				//屬性限定的召喚效果只採用隊伍能吃到的那一種,避免誤用不同屬性的支援幻獸
				const element = HECTOR_SUMMON_ELEMENTS[id];
				if (element !== undefined && !matchesGaugeElement(job,element)) continue;
				let score = 0;
				if (id === 5023) score = 5;//白虎,給予傷害提升一次
				else if ([5024,5021,5015,5019,5002].includes(id)) score = 4;//朱雀等破防幻獸
				else if (id === 5018 || (id >= 5054 && id <= 5059)) score = 3;//特殊攻擊
				else if ([5012,5034,5043,5044].includes(id) || (id >= 5060 && id <= 5065)) score = 2;
				else if ((id >= 5028 && id <= 5033) || (id >= 5048 && id <= 5053)) score = 1;
				if (score > bestScore) {
					bestScore = score;
					best = panel;
				}
			}
			return best;
		}

		/**
		 * @description 決定共用佇列中的技能順位,數字愈小愈早,99 表示這次略過,每次只執行可用動作中的第一項
		 * 準備時依序考慮解除異常(5)、補槽(10)或北斗(15)、減益(20)、回復(30)、增益(50)
		 * 接力就緒後依序考慮 1 技(80)、2-C(81)、增傷幻獸(85)、EX(90)、隊友立即 Burst(95)
		 * 可用技能處理完才按 Attack,順位只決定先後,沒有合適的增益或幻獸時不會停下來等
		 */
		function priorityFor(caster,skill,needRecover) {
			const index = skill._index;
			const key = battleSkillKey(caster,index);
			const tried = round.tried.has(key);
			if (skill.isUsable?.() === false || skill.canInput?.() === false) return 99;
			if (caster === job) {
				if (tried || afterEx) return 99;
				if (index === 2) return charge?.skill === skill ? 10 : 99;//3-B 只在有實際缺口時充能
				if (!ready) {
					//1 技持續兩回合,沒有充能方案且英靈只差一次三連擊時,提前開 1 技蓄力,下一回合仍有特殊攻擊增益
					//通常估三連擊 +30,本回合試過 3-B 則估 +45,這個估值只決定是否提早開 1 技
					const gain = round.tried.has(battleSkillKey(job,2)) ? 45 : 30;
					return index === 0 && !charge && missing?.some(entry => entry.character === job && entry.gap <= gain) ? 80 : 99;
				}
				//4 技兇猛なる激励每場限一次,增傷有次數限制,先讓帶傷害的破防技結算,再把增傷留給立即 Burst 和主砲
				if (index === 3) return plan.used.has(exKey) ? 99 : 90;
				//1 技強化赫克托爾自身,2-C 給全隊確定急所,兩招都可用時先放 1 技,再放 2-C
				return index === 0 ? 80 : 81;
			}

			const effect = getHimeSkillEffect(caster,skill);
			const instant = getHimeSkill(caster,index)?.instantBurst;
			//表內立即 Burst 首發免扣槽,有再發費用且遊戲仍允許施放時,同回合最多再試一次
			//例如真化天照站第 5 位,再發要扣 40,持有 100 點能留下 60 點接力,只有 90 點就要保留
			if (tried && !(instant && effect?.cost && !round.repeated.has(key))) return 99;
			if ((!instant || tried) && !canPayChainBurstCost(frontline,caster,effect)) return 99;
			//先判斷是否被選來補槽,只有為了接力才把立即 Burst 提到 10,通常排在 EX 後的 95
			if (charge?.skill === skill) return 10;
			if (instant) return ready ? 95 : 99;
			//本回合已送過 EX 時,到此略過其餘神姬技能,避免在主砲前插入一般攻擊技
			if (afterEx) return 99;

			const gauge = readGauge(caster,skill);
			const fullCharge = gauge?.scope === "party" && gauge.amount >= 100;
			if (effect?.cleanse) {
				const targets = getHimeCleanseTargets(frontline,job,caster,skill,effect,needRecover);
				//兼具全隊即滿的解除技優先留給下一砲,若能解除禁爆,才允許為這個目標提前使用
				if (targets.length && (!fullCharge || targets.some(isCharacterBurstBanned))) {
					if (effect.cleanse === "ally") cleanseTargets.set(skill,targets);
					return 5;
				}
			}
			//全隊即滿技只交給上面的補槽或解除判斷,首砲就緒時,附增傷的全隊小充也留給第二砲
			//兼具減益的小充仍可用於破防,首砲送出後 shots > 0,第二砲可使用保留的小充取得增益
			if (!ready || fullCharge) return 99;
			if (!plan.shots && gauge?.scope === "party" && gauge.amount > 0 && !effect?.debuff) return 99;
			if (effect?.debuff) return 20;
			if (effect?.buff) return 50;
			//公開救援略過額外的旺盛補血準備,一般藥水仍由共用流程處理
			if (!fast && effect?.heal && frontline.some(member => member.hp < (member.maxHp ?? member._avatarData?.hpmax))) return 30;
			return 99;
		}
	}
	/**
	 * @description 賴光每次決策只提交一個動作,等遊戲更新槽量、亡靈與技能狀態後,再從前排重算
	 * 已能接力時,先處理必要解除、增傷與破防,再用破竹猛進收尾
	 * 仍有缺口時,依序考慮可補齊的神姬充能組合、3C、北斗星君、累積亡靈及局部充能
	 * 無法確認接力時,交由 finishYorimitsuTurn(false) 處理剩餘動作與攻擊開關
	 * @param {object} turn - 目前的戰鬥迴圈、戰鬥物件、角色清單與英靈索引
	 */
	async function processYorimitsuBattleTurn(turn) {
		const { loop,battleWorld,characterList,jobIndex } = turn;
		const job = characterList[jobIndex];
		//預設固定一技、2C、3C,第四格(索引 3)固定為破竹猛進
		const [firstSkill,ghostSkill,teamBurstSkill] = battleWorld.characterAbilityList?.[jobIndex] || [];

		const frontline = characterList.filter(/*取出仍存活的前排*/ character => character?.hp > 0);
		if (frontline.length === 0) return;
		const burstBanned = frontline.some(isCharacterBurstBanned);
		//missing 有三種結果,空陣列代表全員就緒,非空陣列記錄各人的缺口,null 代表有人禁爆或槽量未知
		//禁爆時保留亡靈與充能幻獸,先讓共用流程找解除技,若僅缺少槽量資料且無人禁爆,仍可用一技或 2C 累積亡靈
		const missing = getPartyBurstGaps(frontline);
		const turnNumber = battleWorld.turn?.turnNumber;
		const stage = battleWorld.stage?._currentStage;
		//同一回合可能多次進入此函式,記住已嘗試的技能與幻獸,避免遊戲尚未回報冷卻就重複送出
		//換階段時回合編號可能相同,所以階段或回合任一變動都要重建紀錄
		if (!loop.yorimitsuTurn || loop.yorimitsuTurn.number !== turnNumber || loop.yorimitsuTurn.stage !== stage) {
			loop.yorimitsuTurn = { number: turnNumber,stage,attemptedSkills: new Set(),attemptedSummons: new Set() };
		}
		const { attemptedSkills,attemptedSummons } = loop.yorimitsuTurn;
		//槽量足夠時,轉入 Burst 前的增益、弱化與出手順序
		if (missing?.length === 0) {
			return finishYorimitsuTurn(true);
		}
		//finishesChain 表示找到可補齊的方案,可能需要兩招,這次只排第一招,破竹猛進仍等實際缺口歸零
		const gaugeSkill = missing ? findYorimitsuGaugeSkill(turn,frontline,missing,attemptedSkills) : null;
		if (gaugeSkill?.finishesChain) return queueYorimitsuSkill(turn,gaugeSkill,attemptedSkills);

		if (job?.hp > 0 && !burstBanned) {
			const ghosts = readYorimitsuGhostCount(battleWorld,jobIndex);
			const teamBurstConditions = teamBurstSkill?.getAbilityData?.() ?? teamBurstSkill?._abilityData;
			//3C 需要五個亡靈,已知層數時直接判斷,讀不到時才接受遊戲明確回報的發動條件
			//即使亡靈足夠,仍須確認技能可輸入且本回合尚未嘗試
			const hasGhosts = ghosts === null ? teamBurstConditions?.is_condition_satisfy === true : ghosts >= 5;
			if (missing && hasGhosts &&
				canQueueBattleSkill(job,teamBurstSkill,attemptedSkills)) {
				return queueYorimitsuSkill(turn,{ character: job,skill: teamBurstSkill },attemptedSkills);
			}
			//3C 暫時無法施放時,再找能補齊最大缺口的北斗星君
			const summon = missing && findYorimitsuGaugeSummon(battleWorld,missing,attemptedSummons);
			if (summon) {
				assertBattleLoopActive(loop);
				if (!isAttackButtonReady(battleWorld) || battleWorld.bufferedInputController.getLength() > 0) return;
				//先記錄本次召喚,再提交原生指令,避免監控重複入列
				attemptedSummons.add(summon.index);
				await kh.createInstance("SummonBufferedInput",[summon.index]).execute();
				return;
			}
			//需要累積亡靈時,按一技、2C 的順序找目前可用的一招
			if (ghosts === null || ghosts < 5) {
				const producer = [firstSkill,ghostSkill].find(/*找出可入列的亡靈生成技能*/ skill =>
					canQueueBattleSkill(job,skill,attemptedSkills));
				if (producer) {
					return queueYorimitsuSkill(turn,{ character: job,skill: producer },attemptedSkills);
				}
			}
		}
		//較優先的手段都不可用時,才用一般充能技縮小缺口,沒有合適的技能就回到共用施放流程
		if (gaugeSkill) return queueYorimitsuSkill(turn,gaugeSkill,attemptedSkills);
		return finishYorimitsuTurn(false);
		/**
		 * @description 交由 processGeneralBattleTurn 處理一般幻獸、技能、藥水與攻擊,以下回呼只調整賴光的決策
		 * @param {boolean} chainReady - 目前所有存活前排皆可接力,且無人禁爆,這個值與攻擊時的 Burst 開關分開判斷
		 */
		async function finishYorimitsuTurn(chainReady) {
			//技能排序與實際指定目標分兩步,以技能物件保存該招的候選人,避免不同單體解除技共用錯誤的名單
			//每次決策重新建立,條件式解除施放後仍須從遊戲確認禁爆或異常是否消失
			const cleanseTargets = new Map();
			const attacked = await processGeneralBattleTurn(turn,{
				//滿五人時等全隊接力,剩 1～4 人時傳 undefined,交由一般戰術在攻擊前開啟 Burst
				//例如四人中只有三人能接力,攻擊仍開 Burst,破竹猛進則保留到四人都能接力時
				burstOnAttack: frontline.length < 5 ? undefined : chainReady,
				//北斗星君只由上方的充能規劃召喚,避免一般流程提前用掉
				canSummon: summon => !isHokutoSummon(battleWorld,summon),
				//共用流程在確認目標、準備送出技能時才登記,找不到合法對象的技能仍可在下次重算
				onSkillAttempt: (character,index) => attemptedSkills.add(battleSkillKey(character,index)),
				/**
				 * @description 從共用流程已排除陣亡及 getNotSelectableMembers() 禁選對象的名單中,決定單體技能的目標
				 * @returns {object|null|undefined} 隊員物件代表指定此人,undefined 沿用一般選人,null 則略過這招
				 */
				selectLivingTarget(caster,skill,eligible) {
					const targets = cleanseTargets.get(skill);
					if (!targets) {
						//沒有單體解除候選人時,處理兼具治療與增傷的技能,一般治療會略過滿血者,可能漏掉增益
						//接力就緒且可選者都滿血時,優先給英靈,英靈不可選時取第一位合法隊員
						const type = skill.getPartyMemberSelectableType?.() ?? skill._abilityData?.party_member_selectable_type;
						if (chainReady && type === "heal" && getHimeSkillEffect(caster,skill)?.buff &&
							eligible.every(member => member.hp >= (member.maxHp ?? member._avatarData?.hpmax ?? member.hpmax))) {
							return eligible.includes(job) ? job : eligible[0] ?? null;
						}
						return undefined;//有傷員時仍交給共用流程選擇最低血量比例的目標
					}
					//滿血也能解除禁爆,依本招候選順位與共用禁選名單,找不到合法目標就略過
					return selectHimeSupportTarget(caster,eligible,targets,getHimeSkillEffect(caster,skill).includeSelf);
				},
				/**
				 * @description 建立逐招調整順位的回呼,共用流程按數字由小到大施放,99 代表本次略過
				 * 每次技能送出後都會重算,避免按照施放前的槽量或異常狀態一次排完整套技能
				 */
				prepareSkillPriority(needRecover) {
					return (character,skill,priority) => {
						const index = skill.getIndex?.() ?? skill._index;
						if (attemptedSkills.has(battleSkillKey(character,index))) return 99;
						//賴光前三招由專用流程安排,第四格固定為破竹猛進,僅在 chainReady 時排 98,
						//讓較早的解除、增傷與破防先結算,若新一輪檢查發現有人缺槽或禁爆,改回 99 保留此招
						if (character === job) return index === 3 && chainReady ? 98 : 99;

						const effect = getHimeSkillEffect(character,skill);
						//先保護已成立的接力,若扣槽後有人接不上,即使這招也能解除異常或增傷,這次仍略過
						if (chainReady && !canPayChainBurstCost(frontline,character,effect)) return 99;
						if (effect?.cleanse) {
							const targets = getHimeCleanseTargets(frontline,job,character,skill,effect,needRecover);
							if (targets.length) {
								//只有指定單體才需保存候選名單,全體、自身與最低血比技能的受益者由遊戲決定
								if (effect.cleanse === "ally") cleanseTargets.set(skill,targets);
								//需要解除時將順位提前至 20,原本就比 20 更早的技能維持原順位
								return Math.min(priority,20);
							}
						}
						//接力就緒且沒有可解除的目標時,複合技仍可憑 buff 或 debuff 依原順位施放,純解除技與未列入表中的技能本次略過
						if (chainReady) return effect?.buff || effect?.debuff ? priority : 99;
						//尚未就緒時,已知充能量的技能留給缺口規劃,未確認數值的複合技仍依一般順位使用
						const gauge = getHimeBurstGaugeEffect(character,skill,job,{ readDescription: false });
						return gauge?.amount != null ? 99 : priority;
					};
				}
			});
			//無法讀取回合編號時,以本次 Attack 提交作為去重邊界
			if (attacked && turnNumber == null) loop.yorimitsuTurn = null;
		}
	}
	/** @description 同時檢查戰鬥角色與原始資料的禁爆旗標,禁爆時即使槽量達標,也無法提供接力加成 */
	function isCharacterBurstBanned(character) {
		return character.isBurstBanned === true || Boolean(character._avatarData?.is_burst_banned);
	}
	/**
	 * @description 依存活站位逐一計算差額,假設先補足前面所有缺口,後排才能收到每次 Burst 的 10 點加成
	 * @returns {Array<{character: object, gap: number}>|null} 只列出仍缺槽的成員,有人禁爆或槽量未知時回傳 null
	 */
	function getPartyBurstGaps(frontline) {
		const missing = [];
		for (const [position,character] of frontline.entries()) {
			const gauge = Number.isFinite(character.burst) ? character.burst : character._avatarData?.burst;
			if (isCharacterBurstBanned(character) || !Number.isFinite(gauge)) return null;
			const gap = 100 - position * 10 - gauge;
			if (gap > 0) missing.push({ character,gap });
		}
		return missing;
	}
	/** @description 核對充能或解除的屬性限制,未指定屬性才視為不限,火屬性的數字 0 仍須比對 */
	function matchesGaugeElement(character,element) {
		if (element === undefined) return true;
		const characterElement = character.elementType ?? character._avatarData?.element_type;
		return getRaidElement(characterElement) === element;
	}
	/**
	 * @description 英靈戰法共用的充能範圍判斷,先核對屬性,再依 scope 確認這位隊員是否能實際加槽
	 * self 可另含英靈,ally 可另含施術者,party 可排除施術者,這些欄位取自 HIME_SKILLS 的 gauge
	 */
	function receivesHimeGauge(member,caster,effect,target) {
		if (!matchesGaugeElement(member,effect.element)) return false;
		if (effect.scope === "self") return member === caster || Boolean(effect.includeJob && member.isJob);
		if (effect.scope === "ally") return member === target || Boolean(effect.includeSelf && member === caster);
		return effect.scope === "party" && (!effect.excludeSelf || member !== caster);
	}
	/**
	 * @description 讀取英靈身上 ID 1126 的亡靈層數,巢狀狀態取最後一筆,與遊戲的目前狀態一致
	 * @returns {number|null} 清單有效但找不到亡靈時回傳 0,清單尚未載入或層數無效時回傳 null,交給 3C 發動條件判斷
	 */
	function readYorimitsuGhostCount(battleWorld,jobIndex) {
		const effects = battleWorld.battleStatus?._partyMembers?.[jobIndex]?.status_effects;
		if (!Array.isArray(effects)) return null;
		for (const entry of effects) {
			const effect = Array.isArray(entry) ? entry[entry.length - 1] : entry;
			if (effect?.id !== 1126) continue;
			const level = effect.level;
			return Number.isInteger(level) && level >= 0 ? level : null;
		}
		return 0;
	}
	/**
	 * @description 送出前同時檢查技能是否可用、能否接受輸入、遊戲的額外條件,以及本回合是否已經嘗試
	 */
	function canQueueBattleSkill(character,skill,attemptedSkills) {
		const data = skill?.getAbilityData?.() ?? skill?._abilityData;
		return Boolean(skill?.isUsable?.() && skill.canInput?.() && data?.is_condition_satisfy !== false &&
			!attemptedSkills.has(battleSkillKey(character,skill.getIndex())));
	}
	/** @description 用站位、角色 ID 與技能索引識別本回合的嘗試,避免替補進入同一位置後沿用前一人的紀錄 */
	function battleSkillKey(character,index) {
		return character.index + ":" + character.id + ":" + index;
	}
	/** @description 整理可補到缺口的神姬技能與合法單體目標,賴光與赫克托爾各自決定如何保留大充能 */
	function collectHimeGaugeSkills(turn,frontline,missing,attemptedSkills,readGauge) {
		const job = frontline.find(member => member.isJob);
		const candidates = [];
		let expansion;
		for (const character of frontline) {
			if (character.isJob) continue;
			const skills = turn.battleWorld.characterAbilityList?.[character.index] ?? [];
			for (const skill of skills) {
				if (!canQueueBattleSkill(character,skill,attemptedSkills)) continue;
				//只使用充能表中可確認的數值,遇到版本差異採已知最低值,未知或非正數不計入預估
				const effect = readGauge ? readGauge(character,skill) :
					getHimeBurstGaugeEffect(character,skill,job,{ readDescription: false });
				if (!Number.isFinite(effect?.amount) || effect.amount <= 0) continue;
				const data = skill.getAbilityData?.() ?? skill._abilityData;
				const selectable = skill.isPartyMemberSelectable?.() ?? data?.party_member_selectable;
				//目前是否需要指定對象須與充能範圍一致,避免把未全體化的單體技算到每位隊員身上
				if (Boolean(selectable) !== (effect.scope === "ally")) continue;
				//聖夜芙蕾雅四技可讓三技全體化,先保留這組兩招,下一輪依遊戲更新後的選人狀態重算
				if (effect.expandWith !== undefined) {
					const setup = skills[effect.expandWith];
					if (canQueueBattleSkill(character,setup,attemptedSkills) && missing.every(member => member.gap <= effect.amount)) {
						expansion = { character,skill: setup,finishesChain: true };
						continue;
					}
				}
				let target;
				if (effect.scope === "ally") {
					const restricted = Object.values(skill.getNotSelectableMembers?.() ?? data?.not_selectable_members ?? {});
					//自身也會獲得充能時,將指定名額留給隊友,先排除遊戲禁止指定的角色
					const eligible = frontline.filter(member => {
						if (effect.includeSelf && member === character) return false;
						const avatar = member._avatarData;
						return avatar && !restricted.some(blocked =>
							blocked?.avatar_id === avatar.avatar_id && blocked?.is_job === avatar.is_job);
					});
					//單體充能優先選合法且缺口最小者,力求先補齊一人,這裡的選人規則與解除禁爆不同
					let recipient;
					for (const member of missing) {
						if (!eligible.includes(member.character)) continue;
						if (!recipient || member.gap < recipient.gap) recipient = member;
					}
					//只有施技者缺槽時仍須指定合法隊友,沒有對象便不送出
					target = recipient?.character ?? (effect.includeSelf ? eligible[0] : null);
					if (!target) continue;
				}
				//只對實際受益且仍缺槽的成員計分,超出缺口的充能不計入 usefulGain
				const affected = missing.filter(member => receivesHimeGauge(member.character,character,effect,target));
				if (affected.length === 0) continue;
				let completed = 0;
				let usefulGain = 0;
				const amount = effect.amount;
				for (const { gap } of affected) {
					if (amount >= gap) completed++;
					usefulGain += Math.min(gap,amount);
				}
				//優先比較能補滿的人數,再看有效加槽量與受益人數,只缺一人且能補齊時,全體技少 1 分以保留給後續回合
				const reservePartySkill = completed === missing.length && effect.scope === "party" && missing.length === 1;
				const score = completed * 10000 + usefulGain * 10 + affected.length - Number(reservePartySkill);
				candidates.push({ character,skill,target,scope: effect.scope,affected,amount,completed,score,oncePerBattle: effect.oncePerBattle });
			}
		}
		candidates.sort((a,b) => b.score - a.score);
		return { candidates,expansion };
	}
	/**
	 * @description 從可用的神姬充能技挑出下一招,先找單招補齊,再考慮全體化、兩招組合與局部充能
	 * @returns {object|null} 下一個候選動作,找不到則回傳 null,finishesChain 只代表預估方案可行
	 */
	function findYorimitsuGaugeSkill(turn,frontline,missing,attemptedSkills) {
		const { candidates,expansion } = collectHimeGaugeSkills(turn,frontline,missing,attemptedSkills);
		const best = candidates[0];
		if (best?.completed === missing.length) return { ...best,finishesChain: true };
		//能單招補齊時保留全體化,否則先提交四技,不把四技本身算作已充能
		if (expansion) return expansion;
		if (!best) return null;
		//兩招必須能合力補齊每一位缺槽者,只送出第一招,下一次重新讀取槽量與目標,不預約第二招
		//若只能補一部分,排除每場僅能使用一次的技能,避免把它消耗在無法接力的回合
		const pair = candidates.find(first => candidates.some(second => second !== first &&
			missing.every(member => member.gap <=
				(first.affected.includes(member) ? first.amount : 0) +
				(second.affected.includes(member) ? second.amount : 0))));
		return pair ? { ...pair,finishesChain: true } : candidates.find(candidate => !candidate.oncePerBattle) ?? null;
	}
	/** @description 北斗星君由英靈戰法依接力缺口決定是否召喚 */
	function isHokutoSummon(battleWorld,panel) {
		const summon = battleWorld.summonList?.[panel.index];
		return Number(summon?.summon_id ?? summon?.id) === 5027;
	}
	/** @description 優先按突破次數估算北斗星君,只有 ID 時取未突破的最低值,施放後仍以實際槽量判定 */
	function getHokutoGauge(summon) {
		const byBreakCount = [30,45,60,75,100,100][summon.limitBreakCount ?? summon.limit_break_count];
		const byAttackTurn = { 10: 30,9: 45,8: 60,7: 75,5: 100,0: 100 }[summon.attack?.turn];
		return byBreakCount ?? byAttackTurn ?? 30;
	}
	/** @description 北斗星君為全隊充能,只要加槽量能補足最大的單人缺口,就能讓所有缺槽者達標 */
	function findYorimitsuGaugeSummon(battleWorld,missing,attemptedSummons) {
		const panels = battleWorld.battleUI?.SummonPanelGroup?.panelList || [];
		const largestGap = Math.max(...missing.map(member => member.gap));
		return panels.find(panel => isHokutoSummon(battleWorld,panel) && !attemptedSummons.has(panel.index) &&
			panel.isUsable() && getHokutoGauge(battleWorld.summonList[panel.index]) >= largestGap);
	}
	/**
	 * @description 只提交本次決策選定的一招,取得敵方目標後重新檢查戰鬥、輸入佇列與技能,避免等待期間狀態已改變
	 * 先登記再送出原生動作,防止技能結果尚未回報時重複提交,target 僅用於需指定我方隊員的技能
	 */
	async function queueYorimitsuSkill(turn,{ character,skill,target },attemptedSkills) {
		const { loop,battleWorld } = turn;
		const attackTargetPos = await battleWorld.getTarget();
		assertBattleLoopActive(loop);
		if (!isAttackButtonReady(battleWorld) || battleWorld.bufferedInputController.getLength() > 0 ||
			!canQueueBattleSkill(character,skill,attemptedSkills)) return;
		const index = skill.getIndex();
		attemptedSkills.add(battleSkillKey(character,index));
		await kh.createInstance("AbilityBufferedInput",[character,index,attackTargetPos,target ?? null]).execute();
	}
	/**
	 * @description 設定 Burst 開關,確認原生狀態已更新且 Attack 可用後出手
	 */
	async function attackWithBurstState(loop,battleWorld,enabled,canCommit) {
		assertBattleLoopActive(loop);
		if (!isAttackButtonReady(battleWorld) || battleWorld.bufferedInputController.getLength() > 0) return;
		await setBattleBurstState(enabled,battleWorld);
		assertBattleLoopActive(loop);
		if (battleWorld.battleUI.isFlgUseSpecialAttack() === enabled && (!canCommit || canCommit()) &&
			battleWorld.bufferedInputController.getLength() === 0 && isAttackButtonReady(battleWorld)) {
			await battleWorld.battleUI.AttackButton.simulateAttack();
			assertBattleLoopActive(loop);
			return true;
		}
	}
	/**
	 * @description 確認目前場景仍是指定實例的任務結算頁
	 */
	function isCurrentQuestResult(scene,sceneInstanceId) {
		return cc.director.getRunningScene() === scene &&
			scene.sceneName === "q_result" && scene.__instanceId === sceneInstanceId;
	}
	/**
	 * @description 等這個結算場景完成原生初始化,再執行結算後的任務
	 */
	async function observeQuestResult(scene,entryResult) {
		if (!scene || _questResultScenes.has(scene)) return;
		_questResultScenes.set(scene,null);
		const sceneInstanceId = scene.__instanceId;
		let timeoutId;
		const deadline = new Promise(/*建立最長等待 31 秒的結算初始化期限*/ resolve => {
			timeoutId = setTimeout(/*在結算初始化逾時時回傳未就緒*/ () => resolve(false),31000);
		});
		try {
			const ready = await Promise.race([
				Promise.resolve(entryResult).then(/*原生結算初始化成功時標記場景就緒*/ () => true,/*記錄原生結算初始化錯誤並交由等待期限處理*/ error => {
					debugLog("q_result onSceneEnter: " + error);
					return deadline;
				}),
				deadline
			]);
			clearTimeout(timeoutId);
			if (!ready) {
				debugLog("q_result:timeout!");
				const fallbackScene = _questResultScenes.get(scene);
				if (fallbackScene && cc.director.getRunningScene() === fallbackScene) {
					await settleUnverifiedBattles();
					if (cc.director.getRunningScene() === fallbackScene) {
						await robotRun("onQuestResultTimeout");
					}
				}
				return;
			}
			if (!isCurrentQuestResult(scene,sceneInstanceId)) return;
			const questType = scene.quest_type || scene.routerParams?.quest_type;
			if (!questType) return;
			_questType = questType;
			if (_autoAPBPEnabled) await refillApBpIfNeeded();
			if (!isCurrentQuestResult(scene,sceneInstanceId)) return;
			if (await robotRun("onQuestResult") && isCurrentQuestResult(scene,sceneInstanceId)) {
				setTimeout(/*將已初始化的結算頁交給後續處理*/ () => onQuestResult(scene,sceneInstanceId),0);
			}
		} catch(error) {
			debugLog("observeQuestResult: " + error);
		} finally {
			clearTimeout(timeoutId);
		}
	}
	/**
	 * @description 處理仍在使用中的新場景,並啟動該場景的後續動作
	 * @param {Object} scene - 切換後的場景實例
	 */
	async function onRunningSceneChanged(scene) {
		try {
			if (cc.director.getRunningScene() !== scene) return;
			const sceneName = scene.sceneName;
			if (sceneName !== _currentSceneName) {
				_currentSceneName = sceneName;
				sendSceneText(sceneName);
			}
			if (sceneName === "q_002" || sceneName === "q_009") {
				await onQuestSummonSelection(scene);
			} else if (sceneName === "q_001") {
				await onQuestResultMainStory(scene);
			}
		} catch(error) {
			debugLog("onRunningSceneChanged: " + error);
		}
	}
	/**
	 * @description 戰鬥結算畫面的定時觸發的事件
	 */
	async function onQuestResult(scene,sceneInstanceId) {
		try {
			if (!isCurrentQuestResult(scene,sceneInstanceId)) return;
			//MVP彈窗已被攔截
			//好友申請自動取消
			const cancelButton = await getNodeByPath(scene,"Scene(C)/popupLayer/default/default/default/Layer/popup_base/btn_cancel");
			if (!isCurrentQuestResult(scene,sceneInstanceId)) return;
			await simulateTouch(cancelButton);
			if (!isCurrentQuestResult(scene,sceneInstanceId)) return;
			//自動連續挑戰有開啟
			if (_autoRetryEnabled) {
				const currentScene = scene;
				switch (_questType) {
					case "raid"://合作副本
						//Touch [返回]
						await simulateTouch(currentScene.seekWidgetByName("btn_back_top"));
						break;
					case "event_raid"://活動副本
						{
							let btnRetry = currentScene.seekWidgetByName("btn_retry");
							if (btnRetry && btnRetry.isVisible()) {
								if (await launchRaidBattleAgain()) {return;}
								//Touch[再挑戰]
								await simulateTouch(btnRetry);
							} else {
								//Touch[返回]
								await simulateTouch(currentScene.seekWidgetByName("btn_back_top"));
							}
							//Touch[道具]
							await simulateTouch(currentScene.seekWidgetByName("btn_challenge"));
						}
						break;
					case "daily":
						if (await launchRaidBattleAgain()) {return;}
						//Touch [再挑戰]
						await simulateTouch(currentScene.seekWidgetByName("btn_retry"));
						await simulateTouch(currentScene.seekWidgetByName("btn_ok"));
						break;
					case "event"://降臨活動
						if (await launchRaidBattleAgain()) {return;}
						break;
					case "main"://主線劇情
						if (await launchRaidBattleAgain()) {return;}
						await simulateTouchByPath("Scene(C)/popupLayer/default/default/default/Layer/popup_base/btn_ok");
						await simulateTouchByPath("Scene(C)/popupLayer/default/default/default/Layer/popup_base/btn_cancel");
						//Touch [再挑戰]
						await simulateTouchByPath("Scene(C)/contentLayer/Scene/window_gray/btn_retry");
						await simulateTouch(currentScene.seekWidgetByName("blue_btn"));
						break;
					case "scenario_only_main"://主線劇情撥放
						await simulateTouch(currentScene.seekWidgetByName("btn_retry"));
						break;
					case "free":
						break;
					case "primal_conquest":
						break;
					case "quest_story_event":
						break;
					case "event_union_throne_raid"://煉獄十字架
						if (await launchRaidBattleAgain()) {return;}
						break;
					case "accessory"://飾品
						if (await launchRaidBattleAgain()) {return;}
						await simulateTouch(currentScene.seekWidgetByName("btn_retry"));
						//Touch [道具]
						await simulateTouch(currentScene.seekWidgetByName("btn_challenge"));
						break;
					case "score_attack_event":
						break;
					case "rush_event":
						break;
					case "solo"://神想真化
						await simulateTouch(currentScene.seekWidgetByName("btn_retry"));
						break;
					case "weapon_break"://兵仗
						await simulateTouch(currentScene.seekWidgetByName("btn_back_top"));
						break;
					case "epic"://史詩關卡
						if (await launchRaidBattleAgain()) {return;}
						await simulateTouchByPath("Scene(C)/contentLayer/Scene/window_gray/btn_retry");
						break;
					case "orc_quest"://獸人
						if (await launchRaidBattleAgain()) {return;}
						break;
					default:
						break;
				}
			}
			if (isCurrentQuestResult(scene,sceneInstanceId)) {
				setTimeout(/*延後再次檢查仍在使用中的結算場景*/ () => onQuestResult(scene,sceneInstanceId),500);
			}
		} catch(error) {
			debugLog("onQuestResult: " + error);
		}
	}
	/**
	 * @description 在同一個主線場景內定期檢查並點擊對話框按鈕
	 */
	async function onQuestResultMainStory(scene) {
		try {
			if (cc.director.getRunningScene() !== scene) return;
			const button = await getNodeByPath(scene,"Scene(C)/popupLayer/default/default/default/Layer/popup_base/btn_node/blue_btn");
			if (cc.director.getRunningScene() !== scene) return;
			await simulateTouch(button);
			if (cc.director.getRunningScene() === scene) setTimeout(onQuestResultMainStory,2000,scene);
		} catch(error) {
			debugLog("onQuestResultMainStory: " + error);
		}	
	}
	/** @description 取消自動部署尚未執行的元件檢查 */
	function cancelQuestSummonSelectionCheck() {
		if (_questSummonSelection?.timerId == null) return;
		clearTimeout(_questSummonSelection.timerId);
		_questSummonSelection.timerId = null;
	}
	/** @description 確認按鈕及其父元件已顯示,且原生觸控回呼已綁定 */
	function isQuestSummonButtonReady(button) {
		if (!button?.isEnabled?.() || !button.isTouchEnabled?.()) return false;
		if (typeof button._touchEventCallback !== "function" &&
			typeof button._touchEventSelector !== "function") return false;
		for (let node = button; node; node = node.getParent?.()) {
			if (node.isVisible?.() === false) return false;
		}
		return true;
	}
	/** @description 自動點選目前屬性分頁中順位最高的支援幻獸,再確認隊伍 */
	async function onQuestSummonSelection(scene) {
		if (!_isAutoDeployEnabled || !scene || cc.director.getRunningScene() !== scene ||
			(scene.sceneName !== "q_002" && scene.sceneName !== "q_009")) return;
		if (_questSummonSelection?.scene !== scene || _questSummonSelection.sceneInstanceId !== scene.__instanceId) {
			cancelQuestSummonSelectionCheck();
			_questSummonSelection = {
				scene,sceneInstanceId: scene.__instanceId,timerId: null,
				running: false,supportClicked: false,confirmClicked: false
			};
		}
		const selection = _questSummonSelection;
		if (selection.running || selection.confirmClicked) return;
		cancelQuestSummonSelectionCheck();
		selection.running = true;

		try {
			const partyPopup = scene.seekWidgetByName("party_change");
			if (partyPopup?.getUserData?.()) {
				//隊伍視窗已開啟時,沿用遊戲先前選定的支援幻獸
				//原生流程載入隊伍後才會把觸控回呼綁到確認按鈕
				const confirmButton = partyPopup.seekWidgetByName("btn_blue");
				if (!isQuestSummonButtonReady(confirmButton)) return;
				//觸控回呼可能立即進入非同步出擊流程,先鎖住本場的確認步驟
				selection.confirmClicked = true;
				await simulateTouch(confirmButton);
			} else if (!selection.supportClicked) {
				//等目前屬性頁的資料載入,切換頁籤時避免選到上一頁還在顯示的幻獸
				const list = scene._delegate?._getSupporterListController?.();
				const renderedElement = list?._lastRenderedElementType;
				if (renderedElement == null) return;
				const tabIndex = list.getSeletedTabIndex();
				const elementType = tabIndex === 6 ? 8 : tabIndex;//遊戲把幻屬分頁 6 對應至屬性 8
				if (elementType !== renderedElement) return;

				//每列的原生資料帶有 summon_info,用相同索引讀取資料及點擊對應列的按鈕
				const rows = list._scrollContentNode?.getChildren() ?? [];
				const summonData = rows.map(row => row.getUserData?.());
				const index = getPreferredSupportSummonIndex(summonData,elementType);
				const supportButton = rows[index]?.bfsWidgetByName("supportlist_base");
				if (!isQuestSummonButtonReady(supportButton)) return;
				selection.supportClicked = true;
				await simulateTouch(supportButton);
			}
		} catch(error) {
			debugLog("onQuestSummonSelection: " + error);
		} finally {
			selection.running = false;
			if (_questSummonSelection === selection && !selection.confirmClicked && _isAutoDeployEnabled &&
				cc.director.getRunningScene() === scene && scene.__instanceId === selection.sceneInstanceId) {
				//只在等待元件就緒時安排下一次檢查,點過的步驟不會重送
				selection.timerId = setTimeout(() => {
					selection.timerId = null;
					if (_questSummonSelection === selection) void onQuestSummonSelection(scene);
				},100);
			}
		}
	}
	/**
	 * @description 過場劇情開始的事件
	 */
	async function onScenario() {
		try {
			sendSceneText("Scenario");
		} catch(error) {
			debugLog("onScenario: " + error);
		}
	}
	/**
	 * @description 過場劇情腳本按下Skip傳送的訊號
	 */
	async function onScenarioSkip() {
		try {
			const targetPath = "Scene(C)/popupLayer/default/default/default/Layer/popup_base/btn_node/yellow_btn";
			const maxWaitTime = 2000;
			const retryInterval = 100;
			let elapsedTime = 0;
			while (elapsedTime < maxWaitTime) {
				if (await simulateTouchByPath(targetPath)) {
					break;
				}
				await sleep(retryInterval);
				elapsedTime += retryInterval;
			}
		} catch(error) {
			debugLog("onScenarioSkip: " + error);
		}
	}
	/**
	 * @description 寢室開始的事件
	 */
	async function onLoveScenes() {
		try {
			sendSceneText("Love Scenes");
		} catch(error) {
			debugLog("onLoveScenes: " + error);
		}
	}
	/**
	 * @description 寢室腳本按下Skip傳送的訊號
	 */
	async function onLoveScenesSkip() {
		try {
			const targetPath = "Scene(C)/popupLayer/default/default/default/Layer/popup_base/btn_node/yellow_btn";
			const maxWaitTime = 2000;
			const retryInterval = 100;
			let elapsedTime = 0;
			while (elapsedTime < maxWaitTime) {
				if (await simulateTouchByPath(targetPath)) {
					break;
				}
				await sleep(retryInterval);
				elapsedTime += retryInterval;
			}
		} catch(error) {
			debugLog("onLoveScenesSkip: " + error);
		}
	}
}
/**
 * @description Handles game scenario initialization and automated actions for TyranoScript engine.
 */
function onGameScenario() {
	init();//程式進入點
	/**
	 * @description Entry point for initializing the story scenario page.
	 */
	async function init() {
		const isReady = await initializationTyrano();
		if (!isReady) return;
		await onScenarioLoaded();
		gameStorage.setValue("scenarioStart",Date.now());//通知劇情啟動
		if (gameStorage.getValue("isSkipScenario",false)) {
			setTimeout(searchSkipButtons,500);//點擊Skip
		}
	}
	/**
	 * @description Waits until the TyranoScript engine is fully initialized.
	 * @returns {Promise<boolean>} Resolves true when Tyrano is ready,or false if timed out.
	 */
	function initializationTyrano() {
		return new Promise(/** @description 啟動 TyranoScript 載入輪詢並回報就緒結果 */ (resolve) => {
			const startTime = Date.now();
			//檢查 TyranoScript 是否就緒,在 60 秒內繼續等候或回報逾時
			function check() {
				//Check for 60-second timeout limit
				if (Date.now() - startTime > 60000) {
					console.log("[Error] initializationTyrano: TyranoScript engine load timed out after 60 seconds.");
					resolve(false);
					return;
				}
				//Ensure TYRANO and all required nested properties exist
				if (typeof TYRANO !== "undefined" && TYRANO?.kag?.stat && TYRANO?.kag?.ftag) {
					resolve(true);
				} else {
					setTimeout(check,100);
				}
			}
			check();
		});
	}
	/**
	 * @description Executes speed configurations and auto-skip commands once TyranoScript is ready.
	 */
	async function onScenarioLoaded() {
		try {
			const kag = TYRANO?.kag;
			if (!kag || !kag.stat) {
				console.log("[Warning] TYRANO.kag or kag.stat is currently null. Retrying in 200ms...");
				setTimeout(onScenarioLoaded,200);
				return;
			}
			//Configure text speed and skip speed
			if (kag.config) {
				kag.config.chSpeed = "0";//Instant text display
				kag.config.skipSpeed = "1";//Maximum skip speed
			}
			if (kag.stat) {
				kag.stat.is_skip = true;
				if ('is_express_skip' in kag.stat) kag.stat.is_express_skip = true;
				if ('is_strong_skip' in kag.stat) kag.stat.is_strong_skip = true;
			}
			if (kag.tmp) {
				kag.tmp.is_skip = true;
			}
			const hasSkipStartTag = kag.ftag?.master_tag && kag.ftag.master_tag.skipstart;
			const isStartTagFunc = typeof kag.ftag?.startTag === "function";
			if (hasSkipStartTag && isStartTagFunc) {
				kag.ftag.startTag("skipstart",{});
			} else if (typeof kag.ftag?.nextOrder === "function") {
				kag.ftag.nextOrder();
			}
		} catch(error) {
			console.log("onScenarioLoaded: " + error);
		}
	}
	/**
	 * @description Searches for the 'Skip' button in the DOM and clicks it automatically.
	 */
	function searchSkipButtons() {
		try {
			const allButtons = document.querySelectorAll('button');
			const skipBtn = Array.from(allButtons).find(/*從按鈕的背景圖辨識劇情的略過按鈕*/ btn => {
				return btn.style.background && btn.style.background.includes('btn_skip.png');
			});
			if (skipBtn) {
				skipBtn.click();
				gameStorage.setValue("scenarioSkip",Date.now());
			} else {
				console.log("Searching for skip button...");
				setTimeout(searchSkipButtons,500);
			}
		} catch(error) {
			console.log("searchButtons: " + error);
		}
	}
}
/**
 * @description 寢室撥放器頁面
 */
function onLoveScenes() {
	init();//程式進入點
	/**
	 * @description 初始化寢室撥放器頁面
	 */
	async function init() {
		//if (!kh) {
		//	setTimeout(init,500);
		//	return;
		//}
		//const haremSceneInstance = kh.createInstance("apiHaremScenes");
		//const httpSuperAgentConnection = kh.createInstance("HttpSuperAgentConnection");
		gameStorage.setValue("loveSceneStart",Date.now());//通知寢室啟動
		hijackAutoPlayTimer();//加速撥放
		forceEnableAutoMode();//開啟自動
		logDownloadedJpgs();
		if (gameStorage.getValue("isSkipScenario",false)) {
			startUniversalSkip();//點擊Skip
		}
	}
	/**
	 * @description 從動畫播放器的資源紀錄印出已載入的 JPG,包含預載的圖集
	 */
	function logDownloadedJpgs() {
		const loggedUrls = new Set();
		const { performance, PerformanceObserver } = window;
		logEntries(performance?.getEntriesByType?.("resource") ?? []);
		if (PerformanceObserver?.supportedEntryTypes?.includes("resource")) {
			//接收後續載入,也補上初次讀取到開始監聽之間的資源
			const observer = new PerformanceObserver(list => logEntries(list.getEntries()));
			observer.observe({ type: "resource", buffered: true });
		}

		function logEntries(entries) {
			for (const entry of entries) {
				if (entry.responseStatus >= 400) continue;
				let url;
				try {
					url = new URL(entry.name, document.baseURI);
				} catch {
					continue;
				}
				if (!/\.jpg$/i.test(url.pathname) || loggedUrls.has(url.href)) continue;
				loggedUrls.add(url.href);
				//原生播放器關閉了 console.log 等方法,console.dir 仍可輸出
				console.dir(`[anim-player JPG] ${url.href}`);
			}
		}
	}
	/**
	 * @description 點擊Skip略過寢室
	 */
	function startUniversalSkip() {
		const skipTimer = setInterval(/*等待寢室略過按鈕,模擬滑鼠和觸控操作後回報已略過*/ () => {
			const skipBtn = document.getElementById('skip-btn');
			if (skipBtn) {
				//PC的滑鼠放開
				const mouseUpEvent = new MouseEvent('mouseup',{bubbles: true,cancelable: true,view: document.defaultView});
				skipBtn.dispatchEvent(mouseUpEvent);
				//觸控的離開
				const touchEndEvent = new Event('touchend',{bubbles: true,cancelable: true});
				skipBtn.dispatchEvent(touchEndEvent);
				gameStorage.setValue("LoveScenesSkip",Date.now());
				clearInterval(skipTimer);
			}
		},500);
	}
	/**
	 * @description 縮短 AUTO 對話等待時間,讓原生防連點鎖先解除
	 */
	function hijackAutoPlayTimer() {
		//原生在每次推進後鎖 300 毫秒,額外留 50 毫秒給動畫幀排程
		const fastAutoDelayMs = 350;
		//播放器會改寫 interval 的排程,改用單次檢查,安裝好就停止等待
		setTimeout(function installAutoPlayTimer() {
			const playerPrototype = window.AnimPlayer?.prototype;
			const originalSetAutoTransitionTimer = playerPrototype?.setAutoTransitionTimer;
			if (typeof originalSetAutoTransitionTimer !== "function") {
				setTimeout(installAutoPlayTimer,100);
				return;
			}

			//由原生方法取消舊計時器、確認 AUTO 狀態,並回傳計時器供語音播放器取消
			playerPrototype.setAutoTransitionTimer = function () {
				return originalSetAutoTransitionTimer.call(this,fastAutoDelayMs);
			};
			const shield = document.getElementById("shield");
			if (shield) shield.style.display = "none";
		},100);
	}
	/**
	 * @description 等播放器及 AUTO 回呼就緒,再透過原生事件啟用 AUTO
	 */
	function forceEnableAutoMode() {
		const gameWindow = window.parent;
		if (gameWindow === window) return;

		setTimeout(function enableAutoWhenReady() {
			let player;
			try {
				//父頁會持有目前場景的 AnimPlayer,在 start() 後才接通 AUTO 事件
				player = gameWindow.cc?.director?.getRunningScene?.()?.ap;
			} catch (error) {
				if (error?.name === "SecurityError") return;
				throw error;
			}

			const sequencer = player?.talkSequencer;
			const hasAutoListener = sequencer && player.eventListeners?.autoModeChanged?.some(listener =>
				listener.ctx === sequencer && typeof listener.callback === "function");
			const autoControl = hasAutoListener ? player.$("#toggle-auto") : null;
			const autoCheckbox = autoControl?.[0];
			const playerJQuery = autoControl?.constructor;
			//播放器與網頁入口使用不同的 jQuery,由播放器自己的實例確認 change 已綁定
			const hasChangeListener = autoCheckbox && (typeof playerJQuery?._data !== "function" ||
				playerJQuery._data(autoCheckbox,"events")?.change?.length > 0);
			if (!hasChangeListener || autoCheckbox.disabled || autoCheckbox !== document.getElementById("toggle-auto")) {
				setTimeout(enableAutoWhenReady,100);
				return;
			}

			//直接設定勾選並送出原生 change,畫面先被勾選時也能更新播放器狀態
			autoCheckbox.checked = true;
			if (player.isAuto !== true) autoCheckbox.dispatchEvent(new Event("change",{ bubbles: true }));
			if (player.isAuto !== true) {
				autoCheckbox.checked = false;
				setTimeout(enableAutoWhenReady,100);
			}
		},100);
	}
}
//})();
