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

// @require      https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.js
// @grant        GM_xmlhttpRequest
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
// /a_quests 的屬性代碼對應 /a_battles 的敵方屬性名稱
const RAID_ELEMENTS = new Map([
	["flame",0],["water",1],["wind",2],["thunder",3],["darkness",4],["light",5],["nonelemental",6],["phantom",8]
]);
const GAME_TOP_PATH = "/front/cocos2d-proj/components-pc/top/app.html";
const GAME_APP_PATH = "/front/cocos2d-proj/components-pc/game/app.html";
const DMM_GAME_FRAME_ORIGINS = ["https://osapi.dmm.com","https://osapi.games.dmm.com"];
const GAME_FRAME_URLS = new Set([
	"https://gnkh-api-r.prod.nkh.dmmgames.com/front/nutaku_main_pc.html",
	"https://d2bqgmeis0s2xb.cloudfront.net/",
	"https://du5e2cube3h3c.cloudfront.net/",
	...DMM_GAME_FRAME_ORIGINS.map(origin => `${origin}/gadgets/ifr`),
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
	...DMM_GAME_FRAME_ORIGINS.map(origin => [origin,"dmm"]),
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

//都跑在Tampermonkey上了,應該不需要再次IIFE吧
//(function() {
onDocumentEnd();
/**
 * @description 同平台的遊戲頁與外框共用設定及指令,Tampermonkey 的鍵以平台為前綴
 */
function createGameStorage() {
	const ancestors = Array.from(window.location.ancestorOrigins ?? []).reverse();
	if (!ancestors.length && window.parent !== window) {
		// 無 ancestorOrigins 時,從可讀取的最外層同源頁取得父框架來源
		let frame = window;
		try {
			while (frame.parent !== frame && frame.parent.location.origin === window.location.origin) {
				frame = frame.parent;
			}
		} catch {
			// 遇到跨來源父框架,使用目前頁面的 referrer
		}
		if (frame.document.referrer) ancestors.push(new URL(frame.document.referrer).origin);
	}
	const origins = [...ancestors,window.location.origin];
	const platform = origins.map(origin => GAME_PLATFORM_BY_ORIGIN.get(origin)).find(Boolean) ?? window.location.origin;
	const prefix = `platform:${platform}:`;
	// 舊機器人、連線狀態與 Firebase 救援端點無法辨識原屬平台,直接從各平台的預設值開始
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
/** @description 勾選框與搜尋用相同的組合鍵,儲存時保留獨立的屬性與等級欄位 */
function raidElementLevelKey({element,level}) {
	return `${element}:${level}`;
}
/** @description 補齊雷、光 Lv.200，遊戲清單有相同屬性與等級時採用遊戲提供的名稱 */
function buildRaidOptions(quests) {
	if (!quests?.length) return null;
	const extraQuests = [
		{element: 3,level: 200,title: "雷 Lv.200"},
		{element: 5,level: 200,title: "光 Lv.200"}
	];
	const options = new Map();
	for (const {element,level,title} of [...extraQuests,...quests]) {
		const option = {element,level,title};
		options.set(raidElementLevelKey(option),option);
	}
	return [...options.values()].sort((a,b) => a.element - b.element || a.level - b.level);
}
/** @description 只在首次取得有效清單時，將舊的嚴格等級上下限轉成勾選項目 */
function initialRaidSelection(catalog,minLevel,maxLevel) {
	return catalog.filter(quest => quest.level > minLevel && quest.level < maxLevel)
		.map(({element,level}) => ({element,level}));
}
/** @description 自開 Raid 沿用 MY RAID 自己的舊範圍，已清空的勾選也視為有效設定 */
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
/** @description 先以舊快取還原勾選,缺少對應時等候遊戲清單補齊。空陣列表示玩家已清空 */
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
		if (GAME_PORTAL_PLATFORMS.has(window.location.origin)) {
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
				// 找不到父框架來源時,不傳送控制台訊息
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

	init();// 程式進入點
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
			//取消動畫延遲勾選框,會導致技能卡住,待測試參數
			const animationDelayCheckbox = document.createElement("input");
			animationDelayCheckbox.type = "checkbox";
			animationDelayCheckbox.checked = gameStorage.getValue("skipAnimationDelay",false);
			const animaDelayLabel = createToggleSwitch(animationDelayCheckbox,"取消進場延遲",function() {
				gameStorage.setValue("skipAnimationDelay",this.checked);
			});
			speedArea.appendChild(animaDelayLabel);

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
			// 切換進階面板顯示狀態

			//切換進階設定與自動化面板的顯示狀態,並更新按鈕顏色
			advToggleBtn.onclick = function() {
				if (advPanel.style.display === "none") {
					advPanel.style.display = "flex";
					robotPanel.style.display = "flex";
					this.style.color = "#FFC800"; // 開啟時保持高亮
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
			//顯示 Raid 戰況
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
			//戰鬥開場自動調整自動戰鬥模式(紅自動,綠自動)
			const autoBattleModeCheckbox = document.createElement("input");
			autoBattleModeCheckbox.type = "checkbox";
			autoBattleModeCheckbox.checked = gameStorage.getValue("isAutoBattleModeEnabled",false);
			const autoBattleModeLabel = createToggleSwitch(autoBattleModeCheckbox,"自訂紅綠自動",function() {
				gameStorage.setValue("isAutoBattleModeEnabled",this.checked);
			});
			advContentArea.appendChild(autoBattleModeLabel);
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
			//下載持有的神姬,武器,幻獸,英靈報表
			const myInfoButton=document.createElement("button");
			myInfoButton.innerHTML='我的資訊';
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
			// 每日飾品、公開與自開 Raid 使用同一種面板入口
			function addQuestPickerButton(area) {
				const button = document.createElement("button");
				button.type = "button";
				button.setAttribute("style",baseBtnStyle + "width:100%;margin-top:4px;");
				applyButtonHoverEffect(button);
				area.appendChild(button);
				return button;
			}
			buildDailyAccessoryPicker(addQuestPickerButton(robotDailyArea));
			robotPanel.appendChild(robotDailyArea);

			const robotPublicArea = document.createElement("div");
			robotPublicArea.appendChild(createSectionHeader("ROBOT PUBLIC"));
			// 血量門檻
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
			// 人數門檻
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
			buildPublicRaidPicker(addQuestPickerButton(robotPublicArea));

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
			buildMyRaidPicker(addQuestPickerButton(robotMyRaidArea));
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
	/** @description 建立每日飾品與 Raid 共用的屬性分組視窗 */
	function createQuestPicker(id,title,inputType) {
		const dialog = document.createElement("dialog");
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

		// 以拖曳後的控制面板為中心。靠近左右邊緣時先縮窄視窗，再限制位置避免超出畫面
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
		// Raid 清單非同步載入後高度會改變，開啟期間持續依實際尺寸校正
		const resizeObserver = new ResizeObserver(centerOnPanel);
		function show() {
			// showModal 會立即聚焦第一個可操作的項目，可能連帶捲動外層遊戲頁面。
			// 暫停自動聚焦，等視窗置中後再讓視窗本身取得焦點。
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
		dialog.onclose = () => {
			if (dialog.open) return;
			resizeObserver.disconnect();
			window.removeEventListener("resize",centerOnPanel);
		};

		// 屬性標題和第一排選項並排，換行時讓選項維持對齊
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
	/** @description 每日飾品在所有屬性中單選一關，按「完成」後儲存原有的關卡 ID */
	function buildDailyAccessoryPicker(openButton) {
		const { dialog,list,done,addGroup,addOption,show } = createQuestPicker("pk-daily-accessory","選擇飾品關卡","radio");
		// 每列從第 1 層排到第 10 層，關卡 ID 依遊戲資料對應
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
	/** @description 依屬性分組顯示等級，按「完成」後才將本次勾選寫回對應的設定 */
	function setupRaidPicker(openButton,picker,prefix,readSelection) {
		const elementNames = { 0: "火",1: "水",2: "風",3: "雷",4: "闇",5: "光",8: "幻" };
		const { dialog,list,status,done,addGroup,addOption,show } = picker;
		const selectionKey = prefix + "ElementLevels";
		const catalogKey = prefix + "Catalog";
		let quests = buildRaidOptions(gameStorage.getValue(catalogKey)?.quests);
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
					const name = elementNames[quest.element] ?? `屬性 ${quest.element}`;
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
				setLoadMessage("讀取逾時，請在遊戲載入後重新開啟。");
			},12000);
			gameStorage.setValue(catalogKey + "Request",requestId);
		}
		gameStorage.addValueChangeListener(catalogKey,(_key,_previous,snapshot) => {
			if (requestId && requestId !== snapshot?.requestId) return;
			clearTimeout(requestTimer);
			requestId = null;
			quests = buildRaidOptions(snapshot?.quests) ?? quests;
			catalogLoaded = Boolean(snapshot?.quests && !snapshot.failed);
			setLoadMessage(snapshot?.failed ? "無法讀取 Raid 清單，請稍後重新開啟。" : "");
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
			// 只有當 html 標籤擁有 .shield-killer-on 類別時,才會強制壓制 #shield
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
	let _animationDelay = gameStorage.getValue("skipAnimationDelay",false);//取消動畫延遲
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
	const _autoReloadWaiting = 16000;//閒置時間(毫秒)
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
	let _apItemId = null;//AP道具ID(小聖靈藥)
	let _ap2ItemId = null;//AP道具ID(大聖靈藥)
	let _bpItemId = null;//BP道具ID(能量種子)
	let _bp2ItemId = null;//BP道具ID(能量樹葉)
	let _battleId = 0;//現在關卡ID
	let _enemyLevel = 0;//進場時關卡Boss等級
	let _enemyElement = '';//進場時關卡屬性
	let _enemyCount = 0;//進場時關卡敵人數量
	let _playerActionTime = 0;//暫存動作時間,防技能卡住
	let _raidOverviewData = null;//同一場 Raid 換階段時保留收到的戰況
	let _raidPointsDelayOk = false;//是否已關閉功績顯示
	let _attackButtonHookOk = false;//是否已加入點擊攻擊更新時間戳記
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
				runTaskSafely(downloadMyInformation);//下載我的資訊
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
			gameStorage.addValueChangeListener("skipAnimationDelay",function(key,oldValue,newValue,remote) {
				_animationDelay = newValue;//取消動畫延遲
			});
			gameStorage.addValueChangeListener("isAutoAttackEnabled",function(key,oldValue,newValue,remote) {
				_autoAttackEnabled = newValue;//戰鬥開始自動攻擊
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
				_isRaidOverviewEnabled = newValue;
			});
			gameStorage.addValueChangeListener("isAutoBattleModeEnabled",function(key,oldValue,newValue,remote) {
				_autoBattleModeEnabled = newValue;//自訂紅綠自動
			});
			gameStorage.addValueChangeListener("isAutoApBpRefillEnabled",function(key,oldValue,newValue,remote) {
				_autoAPBPEnabled = newValue;//結算自動補給
			});
			gameStorage.addValueChangeListener("isAutoReloadEnabled",function(key,oldValue,newValue,remote) {
				_autoReloadEnabled = newValue;//自動戰鬥時閒置重整(防卡)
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
				// 已因空清單暫停時,重新勾選可從非戰鬥場景繼續搜尋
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
			//關閉傳輸日誌時,只保留用來更新「再次挑戰」紀錄的請求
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
			//結束流程可提早停監控,實際離場時再清理場景狀態
			const endedBattleScenes = new WeakSet();
			kh.BattleWorld.prototype.endBattleRaw = kh.BattleWorld.prototype.endBattle;
			const originalMethodEndBattle = kh.BattleWorld.prototype.endBattle;
			//停止該場戰鬥的監控並通知機器人
			kh.BattleWorld.prototype.endBattle = function() {
				const battle = stopBattleForScene(cc.director.getRunningScene(),this);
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
			//攔截自己發送的戰鬥指令,檢測自動戰鬥中卡住的情況
			const originalMethodUseAbility = kh.BattleWorld.prototype.useAbility;
			kh.BattleWorld.prototype.useAbilityRaw = kh.BattleWorld.prototype.useAbility;
			//施放技能前記錄玩家操作時間
			kh.BattleWorld.prototype.useAbility = function(character,abilityPos,abilityTarget) {_playerActionTime=new Date();return originalMethodUseAbility.call(this,character,abilityPos,abilityTarget);}
			const originalMethodSummonAttack = kh.BattleWorld.prototype.summonAttack;
			kh.BattleWorld.prototype.summonAttackRaw = kh.BattleWorld.prototype.summonAttack;
			//召喚幻獸前記錄玩家操作時間
			kh.BattleWorld.prototype.summonAttack = function(index) {_playerActionTime=new Date();return originalMethodSummonAttack.call(this,index);}
			const originalMethodAttack = kh.BattleWorld.prototype.attack;
			kh.BattleWorld.prototype.attackRaw = kh.BattleWorld.prototype.attack;
			//執行攻擊前記錄玩家操作時間
			kh.BattleWorld.prototype.attack = function() {_playerActionTime=new Date();return originalMethodAttack.call(this);}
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
				const cooldown = Number(attack?.turn) > 0 ? `（${attack.turn} 回合）` : "";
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
	 * @description 初始化步驟,取得遊戲數據快取與降低演出延遲
	*/
	async function initCacheAndDelay() {
		try {
			//降低幻獸出場動畫的淡入/淡出時間
			const summonFadeSpeed = 0.1;//default 0.3 sec
			debugLog(`Summon.FADE_SPEED: ${kh.Summon.prototype.FADE_SPEED} -> ${summonFadeSpeed}`);
			kh.Summon.prototype.FADE_SPEED = summonFadeSpeed
			//降低角色面板狀態條的動畫播放速度
			const characterPanelBarAnimationDuration = 0.1;//default 0.1 sec
			debugLog(`CHARACTER_PANEL_BAR_ANIMATION_DURATION: ${kh.CHARACTER_PANEL_BAR_ANIMATION_DURATION} -> ${characterPanelBarAnimationDuration}`);
			kh.CHARACTER_PANEL_BAR_ANIMATION_DURATION = characterPanelBarAnimationDuration;
			//降低敵人血條/狀態條的動畫播放速度
			const enemyStatusBarAnimationDuration = 0.08;//default 0.08 sec
			debugLog(`ENEMY_STATUS_BAR_ANIMATION_DURATION: ${kh.ENEMY_STATUS_BAR_ANIMATION_DURATION} -> ${enemyStatusBarAnimationDuration}`);
			kh.ENEMY_STATUS_BAR_ANIMATION_DURATION = enemyStatusBarAnimationDuration
			//降低角色死亡時,淡出時間
			const avatarDieFadeoutDelayTime = 0.1;//default 0.5 sec
			debugLog(`AVATAR_DIE_FADEOUT_DELAY_TIME: ${kh.AVATAR_DIE_FADEOUT_DELAY_TIME} -> ${avatarDieFadeoutDelayTime}`);
			kh.AVATAR_DIE_FADEOUT_DELAY_TIME = avatarDieFadeoutDelayTime;
			//降低關卡進度條動畫開始前的延遲
			const StageProgressAnimationStartDelay = 0.1;//default 0.2 sec
			debugLog(`StageProgress.ANIMATION_START_DELAY: ${kh.StageProgress.prototype.ANIMATION_START_DELAY} -> ${StageProgressAnimationStartDelay}`);
			kh.StageProgress.prototype.ANIMATION_START_DELAY = StageProgressAnimationStartDelay;
			//降低關卡進度條的淡入延遲
			const StageProgressFadeInSpeed = 0.1;//default 0.5 sec
			debugLog(`StageProgress.FADE_IN_SPEED: ${kh.StageProgress.prototype.FADE_IN_SPEED} -> ${StageProgressFadeInSpeed}`);
			kh.StageProgress.prototype.FADE_IN_SPEED = StageProgressFadeInSpeed;
			//降低關卡進度條的淡出延遲
			const StageProgressFadeOutSpeed = 0.1;//default 0.5 sec
			debugLog(`StageProgress.FADE_OUT_SPEED: ${kh.StageProgress.prototype.FADE_OUT_SPEED} -> ${StageProgressFadeOutSpeed}`);
			kh.StageProgress.prototype.FADE_OUT_SPEED = StageProgressFadeOutSpeed;
			await initAnimationAccelerator();
			//降低我方角色進入戰鬥場景時的延遲
			const characterEnterBattleAnimationSpeed = 0.1;//default 0.3 sec
			debugLog(`Character.ENTER_BATTLE_ANIMATION_SPEED: ${kh.Character.prototype.ENTER_BATTLE_ANIMATION_SPEED} -> ${characterEnterBattleAnimationSpeed}`);
			kh.Character.prototype.ENTER_BATTLE_ANIMATION_SPEED = characterEnterBattleAnimationSpeed;
			//降低敵方角色進入戰鬥場景時的延遲
			const enemyEnterBattleAnimationSpeed = 0.1;//default 0.3 sec
			debugLog(`Enemy.ENTER_BATTLE_ANIMATION_SPEED: ${kh.Enemy.prototype.ENTER_BATTLE_ANIMATION_SPEED} -> ${enemyEnterBattleAnimationSpeed}`);
			kh.Enemy.prototype.ENTER_BATTLE_ANIMATION_SPEED = enemyEnterBattleAnimationSpeed;
			//取消各種動畫延遲
			khutil.getPromiseToDelayAnimationRaw = khutil.getPromiseToDelayAnimation;
			//依動畫延遲設定立即回傳或安排延後完成
			khutil.getPromiseToDelayAnimation = function(delayMs,resolveValue) {
				if (typeof delayMs === 'undefined') delayMs = 1000;
				if (delayMs <= 0 || _animationDelay) return Promise.resolve(resolveValue);
				return new Promise(function(resolve) {
					const delaySeconds = delayMs / 1000;
					cc.director.getRunningScene().scheduleOnce(function() {
						resolve(resolveValue);
					},delaySeconds);
				});
			};
			//進場動畫延遲時間
			const bwEnterBattleAnimationDelay = 100;//預設600毫秒
			debugLog(`BattleWorld.ENTER_BATTLE_ANIMATION_DELAY: ${kh.BattleWorld.prototype.ENTER_BATTLE_ANIMATION_DELAY} -> ${bwEnterBattleAnimationDelay}`);
			kh.BattleWorld.prototype.ENTER_BATTLE_ANIMATION_DELAY = bwEnterBattleAnimationDelay;
			//Turn回合演出
			//const turnPrototype = kh.Turn?.prototype;
			//turnPrototype?.PLAYER_ANIMATION_TIMER = 0;//玩家
			//turnPrototype?.TURN_ANIMATION_TIMER = 300;//我方回合,預設300毫秒
			//turnPrototype?.ENEMY_ANIMATION_TIMER = 300;//敵方回合,預設300毫秒
			//自動戰鬥在 NEXT 按鈕演出結束後等待再點擊
			//const autoNextPrototype = kh.AutoScenario?.Next?.prototype;
			//autoNextPrototype?.MOVE_TO_NEXT_STAGE_DELAY_MS = 500;//預設500毫秒
			//換位依序淡出及淡入,復活會淡入角色,掩護則等跳位動作結束
			//const battleCommand = kh.BattleCommand;
			//const revivePrototype = battleCommand?.Revive?.prototype;
			//battleCommand?.MoveAvatar?.prototype?.FADE_SPEED = 0.2;//換位淡入淡出,預設0.2秒
			//revivePrototype?.FADE_SPEED = 0.2;//復活淡入,預設0.2秒
			//kh.BattleUnit?.prototype?.COVER_ANIMATION_SPEED = 0.1;//掩護跳位,預設0.1秒
			//訊息停留與選取圈屬於畫面顯示時間,選取圈長度來自 Cocos 動作序列
			//kh.ResultWindow?.prototype?.MAX_SHOW_MESSAGE_TIME = 2000;//預設2000毫秒
			//以下固定等待經過 getPromiseToDelayAnimation(),會受取消進場延遲開關控制
			//kh.StartAnimation?.prototype?.ANIMATION_START_DELAY = 0.1;//START播放前
			//kh.BossAnimation?.prototype?.ANIMATION_START_DELAY = 0.1;//Boss登場前
			//battleCommand?.Win?.prototype?.WIN_COMMAND_DELAY = 500;//勝利演出
			//battleCommand?.Heal?.prototype?.VISUAL_EFFECT_SEQUENCE_SPEED = 200;//補血
			//revivePrototype?.VISUAL_EFFECT_SEQUENCE_SPEED = 200;//復活
			//battleCommand?.ApplyStatus?.prototype?.APPLY_SPEED = 300;//套用狀態
			//battleCommand?.RemoveStatus?.prototype?.REMOVE_SPEED = 300;//移除狀態
			//battleCommand?.SetEnemyChargeTurn?.prototype?.CHARGE_TURN_COMMAND_DELAY = 500;//充能珠更新
			//Raid 功績的指令等待與提示停留各自計時,由 battleRaidPointsDelay() 在戰鬥開場另外調整
			//const raidPointsPrototype = battleCommand?.ReceiveRaidPoints?.prototype;
			//raidPointsPrototype?.COMMAND_DURATION = 1000;//Raid 功績,預設1000毫秒
			//raidPointsPrototype?.FADE_IN_SPEED = 0.1;//功績淡入,預設0.1秒
			//raidPointsPrototype?.VISIBLE_DURATION = 1000;//功績停留,預設1000毫秒
			//raidPointsPrototype?.FADE_OUT_SPEED = 1;//功績淡出,預設1秒
			//劇情結尾自動轉場
			//kh.scenario?.Scene?.prototype?.AUTO_TRANSITION_WAIT_TIME = 1000;//預設1000毫秒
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
			//日文版的聲音選單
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
	 * @description 取消遊戲強化與突破的延遲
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
	 * @description 抽離出的輔助函式：負責攔截目標原型並修改延遲參數
	 * @param {Object} targetPrototype - 目標模組的 SceneDelegate 原型物件
	 * @param {String} moduleName - 模組名稱
	 */
	async function overrideAnimationDelays(targetPrototype,moduleName) {
		try {
			const delayMs = 50;//50ms
			//攔截計算動畫播放時間
			if (targetPrototype._calcSpendMillisec) {
				const originalCalcSpend = targetPrototype._calcSpendMillisec;
				//回傳調整後的動畫耗時
				targetPrototype._calcSpendMillisec = function (...args) {
					return delayMs;
				};
			}
			//攔截突破動畫播放
			if (targetPrototype._playEvoAnimations) {
				const originalPlayEvo = targetPrototype._playEvoAnimations;
				//以調整過的延遲播放突破動畫
				targetPrototype._playEvoAnimations = function (...args) {
					args[6] = delayMs;return originalPlayEvo.apply(this,args);
				};
			}
			//攔截強化動畫播放
			if (targetPrototype._playEnhAnimations) {
				const originalPlayEnh = targetPrototype._playEnhAnimations;
				//以調整過的延遲播放強化動畫
				targetPrototype._playEnhAnimations = function (...args) {
					args[6] = delayMs;return originalPlayEnh.apply(this,args);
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
	 * @description 按鍵任務的安全包裹器（防連點與保護執行）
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
						// 將 "function(" 替換為 "function 名稱("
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
			// Determine the class/file name
			const targetName = obj.className || obj.constructor?.name || objName;
			const propertyMap = new Map();//const allKeys = new Set();
			let currentObj = obj;
			// Traverse the prototype chain
			while (currentObj && currentObj !== Object.prototype) {
				const keys = Reflect.ownKeys(currentObj);
				for (const key of keys) {
					if (key === 'constructor') continue;// Use 'continue' instead of 'return' in a loop
					if (!propertyMap.has(key)) {
						propertyMap.set(key,Object.getOwnPropertyDescriptor(currentObj,key));
					}
				}
				currentObj = Object.getPrototypeOf(currentObj);
			}
			const methods = [];
			const variables = [];
			// Categorize and parse types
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
					indentLevel = Math.max(0,indentLevel - 1);// Ensure the indentation level doesn't go below zero.
					formatted += '\n' + '\t'.repeat(indentLevel) + '}';
				} else if (char === ';') {
					formatted += ';\n' + '\t'.repeat(indentLevel);
				} else if (char === ',') {
					formatted += ',';// Add a space after commas for better readability.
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
						traverse(children[i],currentPath);// 遞迴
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
						break;// 找到這層的目標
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
			} else if (DMM_GAME_FRAME_ORIGINS.some(origin => outerUrl.startsWith(`${origin}/`))) {
				debugLog("lauguage: jp");
				_language = 0;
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
						//戰鬥紀錄完成後,依介面的「傳輸」開關決定是否顯示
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
					break;// 全部找齊了,提早結束迴圈,省下後續的 API 請求時間！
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
			// 共用 ROBOT PUBLIC 的關卡勾選與公開 Raid 篩選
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
		_dailyQuests.length = 0;// 清空目前的任務佇列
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
			// 建立這批任務時固定關卡，確保查詢的隊伍與實際進場關卡一致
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
				.sort(/**掃蕩模式依敵人等級排序,其他模式優先選參戰人數較少的場次*/ (a,b) => {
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
	 * @description 依 MY RAID 的勾選，優先自開仍有挑戰次數的低等級關卡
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
			// 查詢期間若有修改，以最新勾選為準。首次啟動才需要建立預選清單
			const selection = readMyRaidSelection() ?? readMyRaidSelection(buildRaidOptions(quests));
			const selected = new Set(selection?.map(raidElementLevelKey));
			// 選單補列的雷、光 Lv.200 也必須由遊戲回傳實際可自開的關卡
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
			// 查詢支援幻獸或更換隊伍時可能改選。原關卡被取消時，重新依新清單挑選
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
			if (!await launchRaidBattle(currentQuest,canStartMyRaid) && !retrySelection) debugLog("botMyRaid fail");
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
	/** @description 讀取即時 Raid 資料。選單顯示所有關卡，自開時才檢查剩餘次數與開放狀態 */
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
					// Lv.0 是清單內的非戰鬥條目,不提供勾選
					if (!Number.isSafeInteger(level) || level <= 0) continue;
					// ID 僅供自開與轉換舊勾選，選單快取只存屬性、等級及提示文字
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
	/** @description 兩種模式共用可選的屬性與等級，各自初始化自己的勾選 */
	async function loadRaidCatalog(prefix) {
		const quests = await fetchRaidQuests();
		const catalog = buildRaidOptions(quests);
		if (!catalog) throw new Error("沒有可勾選的 Raid 關卡");
		if (prefix === "myRaid") {
			readMyRaidSelection(catalog);
		} else if (readPublicRaidSelection(quests) === null) {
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
			gameStorage.setValue(catalogKey,{ requestId,quests });
		} catch (error) {
			debugLog(`refreshRaidCatalog(${prefix}): ${error}`);
			const quests = buildRaidOptions(gameStorage.getValue(catalogKey)?.quests);
			gameStorage.setValue(catalogKey,{ requestId,quests,failed: true });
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
		return raidElementLevelKey({element: getRaidElement(raid.element_type),level: Number(raid.enemy_level)});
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
			// 房間清單回應後採用最新的勾選,查詢途中清空或換模式就結束搜尋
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
			// 以實際房間的 quest_id 查詢前次隊伍與支援幻獸屬性
			const item = filteredAndSortedRaids[0];
			const elementPrevInfo = await getQuestPrevious(item.quest_id,item.quest_type);
			const previousPartyId = elementPrevInfo.prevPartyId;
			const previousSummonElement = elementPrevInfo.prevSummonElement;
			//取得支援幻獸
			const supportSummonId = await getSupportSummonId(previousSummonElement);
			if (!supportSummonId) {return false;}
			// 查詢隊伍與幻獸期間可能取消勾選,送出加入前重新確認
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
	 * @returns {boolean} 進入關卡成功回傳true,否則回傳false
	 */
	async function launchRaidBattle(missionQuest,canStart) {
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
				url: kh.env.urlRoot + _battleStartInfo.url,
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
			link.click();// Trigger the download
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
	 * @description 將持有的神姬,幻獸,英靈,武器...等資料轉為檔案下載到本地
	 */
	async function downloadMyInformation() {
		try {
			const exportData = {
				player: { id: 0,name: "unknown",from: "unknown"},
				characters: [],
				weapons: [],
				summons: [],
				jobs: []
			};
			//我的資訊,id,名稱
			const apiPlayers = kh.createInstance("apiAPlayers");
			if (apiPlayers) {
				const playerRes = await apiPlayers.getMeNumeric();
				exportData.player.id = playerRes?.body?.a_player_id || 0;
				if (exportData.player.id) {
					exportData.player.name = playerRes?.body?.name || "unknown";
				}
			}
			const outerUrl = document.referrer;
			if (outerUrl.includes("skh.johren.games")) {
				exportData.player.from = "johren";
			} else if (outerUrl.includes("d2bqgmeis0s2xb")) {
				exportData.player.from = "ero-labs";
			} else if (outerUrl.includes("du5e2cube3h3c")) {
				exportData.player.from = "ero-labs";
			} else if (outerUrl.includes("nkh.dmmgames.com")) {
				exportData.player.from = "nutaku";
			} else if (DMM_GAME_FRAME_ORIGINS.some(origin => outerUrl.startsWith(`${origin}/`))) {
				exportData.player.from = "dmm";
			} else if (outerUrl.includes("kamihimeproject.net")) {
				exportData.player.from = "dmm";
			}
			//持有的神姬資料,id,名稱
			debugLog("load characters...");
			//清除過濾條件
			const responseFilter1 = await _httpClient.post({
				url: kh.env.urlRoot + "/a_players/me/display_filter/book_chara",
				json: {rarity:[],element_type:[],character_type:[],proper_weapon_type:[]}
			},"unblock");
			if (responseFilter1?.body?.result !== true) debugLog("fail,set filter");

			await _httpClient.post({
				url: `${kh.env.urlRoot}/a_players/me/display_filter/book_chara`,
				json: {rarity: [],element_type: [],character_type: [],proper_weapon_type: []}
			},"unblock");
			const charactersRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_characters`,
				json: {display_filter_name: "book_chara",page: 1,per_page: 100000,from_tower: false}
			},"unblock");
			//const charas = [];
			if (charactersRes && charactersRes.body && charactersRes.body.data) {
				charactersRes.body.data.forEach(/*將每位神姬的 ID 加入玩家資料的匯出清單*/ function (item) {
					exportData.characters.push(item.character_id);
				});
			}
			// for (let i = 0; i < charas.length; i++) {
			// 	debugLog(`load characters ${i+1} | ${charas.length}`);
			// 	const chara = charas[i];
			// 	const detailRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_characters/${chara}`},"unblock");
			// 	if (detailRes && detailRes.body) {
			// 		//名稱,id
			// 		const himeData = detailRes.body;
			// 		exportData.characters.push({character_id:himeData.character_id,name:himeData.name});
			// 	}
			// }
			//持有的幻獸資料,id,名稱
			debugLog("load summons...");
			//清除過濾條件
			const responseFilter2 = await _httpClient.post({
				url: kh.env.urlRoot + "/a_players/me/display_filter/book_summon",
				json: { grade: [],rarity: [],element_type: [] }
			},"unblock");
			if (responseFilter2?.body?.result !== true) debugLog("fail,set filter");
			//查詢
			await _httpClient.post({
				url: `${kh.env.urlRoot}/a_players/me/display_filter/book_summon`,
				json: {rarity:[],element_type:[],grade:[]}
			},"unblock");
			const summonsRes = await _httpClient.get({
				url: `${kh.env.urlRoot}/a_summons`,
				json: {display_filter_name:"book_summon",page:1,per_page:100000}
			},"unblock");
			if (summonsRes && summonsRes.body && summonsRes.body.data) {
				summonsRes.body.data.forEach(/*將每隻幻獸的 ID 加入玩家資料的匯出清單*/ function (item) {
					exportData.summons.push(item.summon_id);
				});
			}
			//持有的英靈資料,id,名稱
			debugLog("load jobs...");
			const jobsRes = await _httpClient.get({url: `${kh.env.urlRoot}/a_jobs`},"unblock");
			if (jobsRes && jobsRes.body && jobsRes.body.data) {
				jobsRes.body.data.forEach(/*將已取得的英靈 ID 加入玩家資料的匯出清單*/ function (item) {
					if (item.is_acquired) exportData.jobs.push(item.job_id);
				});
			}
			//持有的武器資料,id,名稱
			// debugLog("load weapons...");
			// await _httpClient.post({
			// 	url: `${kh.env.urlRoot}/a_players/me/display_filter/book_weapon`,
			// 	json: {grade:[],special_weapon_type:[],weapon_type:[],weapon_skill:[],skill_effect_size:[],rarity:[],element_type:[]}
			// },"unblock");
			// const weaponsRes = await _httpClient.get({
			// 	url: `${kh.env.urlRoot}/a_weapons`,
			// 	json: {display_filter_name:"book_weapon",page:1,per_page:100000}
			// },"unblock");
			// if (weaponsRes && weaponsRes.body && weaponsRes.body.data) {
			// 	weaponsRes.body.data.forEach(function (item) {
			// 		exportData.weapons.push({weapon_id:item.weapon_id});
			// 	});
			// }
			debugLog("output...");
			exportToJsonFile("Watashi",JSON.stringify(exportData));
		} catch (error) {
			debugLog("downloadMyInformation: " + error);
		}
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
	 * @description 降低多人戰鬥中的功績顯示時間
	 */
	async function battleRaidPointsDelay() {
		try {
			if (_raidPointsDelayOk) return;
			if (_questType === "raid" || _questType === "raid_event") {
				const bcrrp = kh.createInstance("BattleCommandReceiveRaidPoints");
				if (bcrrp) {
					const bcrrpProto = Object.getPrototypeOf(bcrrp);
					bcrrpProto.COMMAND_DURATION = 0;
					bcrrpProto.FADE_IN_SPEED = 0.1;
					bcrrpProto.FADE_OUT_SPEED = 0.1;
					bcrrpProto.VISIBLE_DURATION = 100;
					_raidPointsDelayOk = true;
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
	 * @description 偵測按下攻擊按鍵
	 */
	async function attackButtonHook() {
		try {
			if (_attackButtonHookOk) return;

			const battleWorld = kh.createInstance("battleWorld");
			const btnAttack = battleWorld?.battleUI?.AttackButton;
			if (btnAttack) {
				const btnAttackProto = Object.getPrototypeOf(btnAttack);
				const originalSimulateAttack = btnAttackProto.simulateAttack;
				btnAttackProto.simulateAttackRaw = btnAttackProto.simulateAttack;
				//執行原本的攻擊動作並記錄最近操作時間
				btnAttackProto.simulateAttack = function () {
					const result = originalSimulateAttack.call(this);
					_playerActionTime = new Date();//更新閒置檢查時間
					return result;
				}
				_attackButtonHookOk = true;
				debugLog("hook AttackButton ok");
			} else {
				debugLog("no AttackButton");
			}
		} catch (error) {
			debugLog("attackButtonHook: " + error);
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
	/**
	 * @description 戰鬥中點擊Reload
	 */
	async function battleReload(battleWorld = _battleWorld) {
		try {
			battleWorld?.battleUI?.ReloadButton?._onReload();
		} catch (error) {
			debugLog("battleReload: " + error);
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
			//取得當前狀態(0:手動,1:綠,2:紅)
			const currentState = kh.createInstance("AutoScenarioStateHandler")?.getViewState()?.STATE;
			if (currentState === undefined) return;
			//計算點擊次數
			const clicksNeeded = (targetState - currentState + 3) % 3;
			for (let i = 0; i < clicksNeeded; i++) {
				autoButton._onTouchEvent(autoButton._widget,ccui.Widget.TOUCH_ENDED);
			}
		} catch (error) {
			debugLog("setBattleAutoState: " + error);
		}
	}
	/**
	 * @description 依關卡選擇自動戰鬥類型,邏輯依人而定
	 */
	async function battleAdjustAutoState() {
		try {
			switch (_questType) {
				case "raid"://合作副本
					if (_autonomousRobot === "freeMan") {
						if (_enemyLevel < 90) {
							await setBattleAutoState(1);//綠自動
						} else if (_enemyLevel < 150) {
							await setBattleAutoState(2);//紅自動
						} else {
							if (_autoAttackEnabled) {
								await setBattleAutoState(0);//自定義自動
							} else {
								await setBattleAutoState(2);//紅自動
							}
						}
					} else {
						if (_enemyLevel < 90) {
							await setBattleAutoState(1);//綠自動
						} else if (_enemyLevel < 160) {
							await setBattleAutoState(2);//紅自動
						} else {
							if (_autoAttackEnabled) {
								await setBattleAutoState(0);//自定義自動
							} else {
								await setBattleAutoState(2);//紅自動
							}
						}
					}
					break;
				case "event_raid": //活動副本
					if (_enemyLevel < 110) {
						await setBattleAutoState(1);//綠自動
					} else {
						await setBattleAutoState(2);//紅自動
					}
					break;
				case "daily":
					await setBattleAutoState(1);//綠自動
					break;
				case "accessory"://飾品
					await setBattleAutoState(2);//紅自動
					break;
				case "main":
					await setBattleAutoState(1);//綠自動
					break;
				case "event_union_seraph_raid"://煉獄主關卡
					//臨時的蘿蔔條件
					if (_unionLevel > 0) {
						if (_unionLevel < 250) {
							await setBattleAutoState(1);//綠自動
						} else if (_autoAttackEnabled) {
							await setBattleAutoState(0);//自定義自動
						} else {
							await setBattleAutoState(2);//紅自動
						}
					}
					break;
				case "event_union_throne_raid"://煉獄十字架
					await setBattleAutoState(1);//綠自動
					break;
				case "solo":
					if (_autoAttackEnabled) await setBattleAutoState(0);//自定義自動
					break;
			}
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
			// 只要符合其中一個關鍵字就回傳該屬性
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
			let questElementStr = "";
			if (questInfo) {
				questElementStr = questInfo.getQuestSubCategory();
			}
			//回傳的屬性名稱
			const VALID_ELEMENTS = new Set(["flame","water","wind","thunder","darkness","light","phantom"]);
			_enemyElement = VALID_ELEMENTS.has(questElementStr) ? questElementStr : "";
			//查詢所有敵人
			if (Array.isArray(battleWorld.enemyList)) {
				_enemyLevel = 0;
				_enemyCount = battleWorld.enemyList.length;
				for (const enemy of battleWorld.enemyList) {
					if (enemy && enemy.id && enemy._avatarData) {
						const avatar = enemy._avatarData;
						//找出等級最高的敵人
						if (avatar.level > _enemyLevel) {
							_enemyLevel = avatar.level;
						}
						//依據敵人名稱關鍵字判定屬性
						if (_enemyElement === "" && avatar.name) {
							_enemyElement = getElementByEnemyName(avatar.name);
						}
					}
				}
			}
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
	 * @description 檢查Next按s鈕啟用
	 * @returns {boolean} Attack可點擊回傳true,否則回傳false
	 */
	async function isNextButtonReady(battleWorld = _battleWorld) {
		try {
			const battleUI = battleWorld.battleUI;
			const centerPanel = battleUI.CenterPanel;
			const btnNext = battleUI.NextButton._widget;
			return (centerPanel._visibleButton === centerPanel.BUTTONS.NEXT && btnNext.isEnabled());
		} catch (error) {
			return false;
		}
	}
	/**
	 * @description 登記目標戰鬥後發起導航,等待新場景進場或逾時
	 * @param {Object} router - 遊戲路由物件
	 * @param {Object} params - 戰鬥路由參數,包含目標 a_battle_id
	 * @param {number} [timeoutMs=29800] - 等待進場的期限（毫秒）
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
			const isNewBattle = _battleId !== battleId;
			_battleId = battleId;
			_questType = scene.getQuestType();
			_battleWorld = battleWorld;
			_currentSceneName = "battle";
			_currentStage = battleWorld.stage._currentStage;
			_maxStage = battleWorld.stage._maxStage;
			_playerActionTime = new Date();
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
			await attackButtonHook();
			assertBattleLoopActive(loop);
		} catch(error) {
			if (!loop?.controller.signal.aborted) debugLog("onBattleStart: " + error);
		}
	}
	/**
	 * @description 由監控迴圈在可操作時啟動一次開場動作
	 */
	async function runBattleOpening(loop,battleWorld) {
		try {
			assertBattleLoopActive(loop);
			if (_autoBattleModeEnabled) {
				await battleAdjustAutoState();
				assertBattleLoopActive(loop);
			}
			if (_autoSummonEnabled) {
				const autoState = battleWorld.autoScenarioHandler?._stateHandler?.getViewState?.()?.STATE ?? 0;
				const job = battleWorld.characterList?.find(character => character?.isJob);
				const useYorimitsuPlan = _autoAttackEnabled && autoState === 0 && job?.id === 40;
				await battleAutoSummon(useYorimitsuPlan ?
					summon => !isYorimitsuGaugeSummon(battleWorld,summon) : undefined);
				assertBattleLoopActive(loop);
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
			loop.openingState = "done";
		}
	}
	/**
	 * @description 只取消指定場景的啟動回呼與監控迴圈
	 */
	function stopBattleForScene(scene,battleWorld) {
		if (!scene) return;
		const sceneInstanceId = scene.__instanceId;
		if (_pendingBattleStart?.scene === scene && _pendingBattleStart.sceneInstanceId === sceneInstanceId &&
			(!battleWorld || _pendingBattleStart.battleWorld === battleWorld)) {
			_pendingBattleStart = null;
		}
		const loop = _battleLoop;
		if (loop?.scene === scene && loop.sceneInstanceId === sceneInstanceId &&
			(!battleWorld || loop.battleWorld === battleWorld)) {
			stopBattleLoop(loop);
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
		return _battleLoop === loop && isRunningBattleScene(loop.scene,loop.sceneInstanceId);
	}
	/**
	 * @description 建立新場景的戰鬥監控並安排首次執行
	 */
	function startBattleLoop(scene,sceneInstanceId,battleWorld,shouldRunOpening) {
		if (!isRunningBattleScene(scene,sceneInstanceId)) return;
		// 同一場景只啟動一次,重複的開始事件也不能重啟已停止的迴圈
		if (_battleLoop?.scene === scene && _battleLoop.sceneInstanceId === sceneInstanceId) return;
		stopBattleLoop();
		const openingState = shouldRunOpening ? "pending" : "done";
		const raidData = getRaidOverviewData(scene);
		const raidOverview = raidData ? { data: raidData,panel: null,labels: [],rows: [] } : null;
		const loop = { scene,sceneInstanceId,battleWorld,openingState,raidOverview,controller: new AbortController(),timerId: null };
		_battleLoop = loop;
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
	}
	/**
	 * @description 確認戰鬥監控仍有效,必要時中止過期工作
	 */
	function assertBattleLoopActive(loop) {
		if (!isCurrentBattleLoop(loop)) stopBattleLoop(loop);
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
			//注意,換階段時battleWorld是空的
			battleWorld = kh.createInstance("battleWorld");
			_battleWorld = battleWorld;
			if (battleWorld?.battleUI) {
				updateRaidOverview(loop,battleWorld);
				//執行受逾時與場景中止控制的戰鬥決策
				const loopResult = await withTimeout(
					/*執行受逾時與場景中止控制的戰鬥決策*/ () => processCoreBattleLogic(loop,battleWorld),
					loop.controller,
					_autoReloadWaiting
				);
				if (loopResult === "STOP_LOOP") {
					stopBattleLoop(loop);
					return;
				}
			}
		} catch(error) {
			if (error === BATTLE_LOOP_TIMEOUT) {
				if (isCurrentBattleLoop(loop)) {
					debugLog("processCoreBattleLogic timeout,reload");
					await battleReload(battleWorld);
					if (isCurrentBattleLoop(loop)) _playerActionTime = Date.now();
				}
			} else if (!loop.controller.signal.aborted) {
				debugLog(`onBattling error: ${error}`);
			}
		}
		if (!loop.controller.signal.aborted && isCurrentBattleLoop(loop)) {
			loop.timerId = setTimeout(/*在目前場景安排下一輪戰鬥監控*/ () => onBattling(loop),300);
		} else {
			stopBattleLoop(loop);
		}
	}
	/**
	 * @description 戰鬥邏輯,負責處理攻擊、閒置檢查與更新
	 * @returns {Promise<string|void>} 回傳 "STOP_LOOP" 表示要求停止腳本
	 */
	async function processCoreBattleLogic(loop,battleWorld) {
		assertBattleLoopActive(loop);
		const battleUI = battleWorld.battleUI;
		const attackReady = isAttackButtonReady(battleWorld);
		if (attackReady) {
			if (loop.openingState === "pending" && battleWorld.bufferedInputController?.getLength?.() === 0) {
				loop.openingState = "running";
				// 開場可能要等求援回覆,監控仍可處理 Next 與離場
				void runBattleOpening(loop,battleWorld);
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
						//技能出錯卡住,reload
						debugLog("ability error,reload");
						await battleReload(battleWorld);
						assertBattleLoopActive(loop);
						_playerActionTime = Date.now();
						return;
					} else {
						await processAutoBattleTurn(loop,battleWorld);//使用自訂技能施放順序
					}
				}
			}
		} else {
			const nextReady = await isNextButtonReady(battleWorld);
			assertBattleLoopActive(loop);
			if (nextReady) {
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
			//檢查閒置時間
			if (_autoReloadEnabled && (currentTime - _playerActionTime > _autoReloadWaiting)) {
				debugLog("normal idle timeout,reload");
				await battleReload(battleWorld);
				assertBattleLoopActive(loop);
				_playerActionTime = currentTime;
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
	 * @description 逾時或離開場景時結束這一輪,仍在等待遊戲回覆的步驟會在回來時檢查取消狀態
	 */
	async function withTimeout(task,controller,ms) {
		const { signal } = controller;
		signal.throwIfAborted();
		let onAbort;
		const aborted = new Promise((_,reject) => {
			//以戰鬥監控的中止原因結束等待
			onAbort = () => reject(signal.reason);
			signal.addEventListener("abort",onAbort,{ once: true });
		});
		const timerId = setTimeout(/*逾時時中止仍在執行的戰鬥工作*/ () => controller.abort(BATTLE_LOOP_TIMEOUT),ms);
		try {
			return await Promise.race([aborted,Promise.resolve().then(task)]);
		} finally {
			clearTimeout(timerId);
			signal.removeEventListener("abort",onAbort);
		}
	}
	const SKILL_COLOR_PRIORITIES = {"green": 35,"yellow": 45,"blue": 55,"red": 65};
	//{神姬ID: {技能索引: 優先級} }
	const CHARACTER_SKILL_PRIORITIES = {
		5052: { 0: 70 },//アトゥム
		5072: { 2: 70 },//バアル[魔力解放]
		5106: { 2: 70 },//ルー
		5134: { 0: 70 },//[翠蛇の弓導者]アトゥム
		5149: { 2: 70 },//[輝兵軍団王]キングー
		5167: { 0: 64 },//[戦友想う刃]ルー
		5195: { 2: 70 },//[報恩の神医]ブエル
		5230: { 2: 70 },//[決意の護衛者]ラー
		5236: { 2: 70 },//[薔薇の輪舞曲]ヴィシュヌ
		5243: { 3: 44 },//[聖夜の約束]フレイヤ
		5248: { 2: 70 },//[百花繚乱の領袖]バアル
		5249: { 3: 70 },//[夢見る怠惰]アマナー
		5271: { 2: 70 },//ルー[神化覚醒]
		5277: { 1: 61,2: 66 },//[極光の聖戦士]アテン
		5281: { 2: 70 },//[未来に備えて]ジェフティ
		5300: { 2: 80 },//[贈愛の爛漫]シャイターン
		5311: { 2: 70 },//[仔猫奮迅]キャスパリーグ
		5314: { 3: 70 },//マリー＆ソフィア
		5327: { 2: 70 },//呂布
		5344: { 0: 70 },//[中秋の名兎]オシリス
		5351: { 0: 70 },//[愛怨の魔女]ヘーラー
		5355: { 0: 61,1: 62 },//[夢贈る堕天使]ベレヌス
		5370: { 2: 70 },//エピメテウス
		5371: { 3: 70 },//[覚醒の魔導士]アリサ
		5372: { 0: 70 },//[和風慶雲]ディアボロス
		5373: { 0: 61,1: 62 },//[神代の始祖]イヴ
		5379: { 2: 80 },//有瀬かぐや
		5380: { 2: 70 },//本郷虹夢
		5389: { 2: 80 },//[或る夏の一幕]ファレグ
		5392: { 0: 70 },//玉泉日和子
		5394: { 2: 70 },//羽田小鳩
		5396: { 1: 70 },//[ずっといっしょ]ヘル
		5397: { 3: 70 },//[蒼雷の庇護者]ステュクス
		5398: { 2: 70 },//[紅蓮継火]ヱレミア
		5401: { 3: 70 },//[喫茶浪漫]アマナー
		5406: { 1: 70 },//[青春の恋憧]フルーレティ
		5410: { 1: 70 },//アンラ・マンユ[純想悪]
		5415: { 0: 70 },//[燃える情念]ヘーラー
		5417: { 3: 70 },//[惑溺のふわもふ]モイラ
		5423: { 2: 80 },//サーニャ
		5424: { 0: 61,1: 61,2: 80,3: 71},//[麗衣の代理人]アモン
		5426: { 3: 70 },//[輝炎の剣]オク
		5427: { 3: 70 },//[月華の舞巫女]アリサ
		5428: { 2: 70 },//[光醒の現神]ヤマトタケル
		5429: { 3: 70 },//[雷盟の刃]鈴鹿御前
		5432: { 3: 80 },//受付嬢
		5435: { 2: 80 },//アルテミス[反心想]
		5441: { 0: 61,1: 61 },//[深潜の麗女]アデーレ
		5442: { 1: 70 },//[光芒の滴り]エピメテウス
		5444: { 0: 70 },//[波戯の愛霹]シャイターン
		5447: { 2: 70,3: 70 },//[灼玉の祈り手]テオイコン
		5454: { 0: 61,3: 80 },//[神威明星]ルシファー
		5456: { 3: 70 },//[滾水の天使]ウリエル
		5458: { 0: 70,2: 61,3: 81 },//[蒼秘の輝姫]鬼童丸
		5459: { 3: 70 },//[省察の先に]茨木童子
		5460: { 3: 80 },//[旻天の銀翼]シャット
		5461: { 3: 70 },//[閃獣の絢服]チェンシー
		5471: { 0: 61 },//[正月福娘]フィア
		5472: { 0: 61 },//[砂漠の湯あみ]ジェフティ
		5473: { 3: 80 },//[雪宿の煌明]プロセルピナ
		5476: { 3: 80 },//[春待ちの温もり]サマエル
		5485: { 3: 70 },//[HELIX]アリサ
		5486: { 0: 61 },//[HELIX]テトラ
		5489: { 2: 70 },//[HELIX]バアル
		5495: { 2: 70 },//[風華の祝砲]龍王
		5496: { 3: 70 },//エレイン[契晶]
		5504: { 2: 70 },//プロキオン
		5505: { 2: 70 },//アルタイル
		5509: { 3: 70 },//レヴィ
		5512: { 2: 81 },//エレミア[契晶]
		5515: { 3: 70 },//アルス
		5516: { 3: 80 },//かぐや姫
		5518: { 3: 70 },//[偶像の素顔]ディアボロス
		9002: { 1: 70 },//キュベレー[神想真化]
		9004: { 2: 70,3: 71 },//バアル[神想真化]
		9006: { 0: 61,3: 80 },//アモン[神想真化]
		9014: { 0: 61 },//ハデス[神想真化]
		9016: { 3: 81}//フルーレティ[神想真化]
	};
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
				case 43://愛迪生
					return await processEdisonBattleTurn(turn);
				case 46://項羽
					return await processXiangYuBattleTurn(turn);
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
		//戰法固定使用項羽專武槍與第 4 格的專用 EX「神槍乱撃」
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
		let attemptedAlly;
		let spirits;

		return processGeneralBattleTurn(turn,{
			burstOnAttack,
			/** @description 每次施放後重新讀取士魂、冷卻與血線,再決定這輪技能順位 */
			prepareSkillPriority(needRecover,findAbilityTarget) {
				spirits = readSpirits();
				confirmPreviousSkill();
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
				const spendIsSafe = frontline.every(character => canPaySpiritCost(character,hpFloor));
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
				const shouldHealBeforeFirst = wantsSpirit && !spendIsSafe;
				const support = pickSupport(shouldHealBeforeFirst,needRecover(),canShare,findAbilityTarget);
				attemptedAlly = support;

				//項羽技能依順位值由小到大執行,符合血線的 1 技先蓄魂,2 技先破防給後續傷害受益
				//已就緒的 EX 排在 3 技前,3 技重置後,等下一輪確認 EX 可用再施放
				//共用佇列仍會檢查原生發動條件,隊友急救、減冷卻與充槽可依各自順位插入
				const priorities = [wantsSpirit && spendIsSafe ? 8 : 99,12,canShare ? 26 : 99,22];
				return (character,skill,priority) => {
					if (plan.deferred.has(skill)) return 99;
					if (character === job) return priorities[skill._index] ?? priority;
					return skill === support?.skill ? Math.min(priority,support.priority) : priority;
				};
			},
			/** @description 只為項羽和本輪選中的支援技保留發動前快照,供下一輪比對 */
			onSkillAttempt(character,index) {
				if (character !== job && (attemptedAlly?.character !== character || attemptedAlly.skill._index !== index)) return;
				const skill = battleWorld.characterAbilityList?.[character.index]?.[index];
				if (!skill) return;
				//原生呼叫可能吞掉失敗,先保留施放前快照,下一輪才依回傳確認
				plan.pending = { character,index,skill,spirits,
					cooldown: remainingCooldown(index,character.index),thirdCooldown: remainingCooldown(2),
					exCooldown: remainingCooldown(3),allies: frontline.map(member => ({ member,hp: member.hp,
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

		/** @description 用個別角色的最大 HP 和護盾估算 1 技支付後的血線 */
		function canPaySpiritCost(character,hpFloor) {
			const maxHp = character.maxHp ?? character._avatarData?.hpmax ?? character.hpmax;
			if (!(maxHp > 0)) return false;
			//每人的成本是最大 HP 四分之一向下取整,先扣現有護盾,再看剩下的自傷會使 HP 降到多少
			const shield = Number(character.shield ?? character._avatarData?.shield ?? 0);
			const cost = Math.max(0,Math.floor(maxHp / 4) - (Number.isFinite(shield) ? Math.max(0,shield) : 0));
			return character.hp - cost >= maxHp * hpFloor;
		}

		/** @description 依站位估算已知槽量的接力,另記錄項羽本人能否發動 */
		function countBurst(addGauge = () => 0) {
			let count = 0;
			let jobReady = false;
			for (const character of frontline) {
				if (isCharacterBurstBanned(character)) continue;
				const gauge = character.burst ?? character._avatarData?.burst;
				//每位已能發動的前序隊友提供 10 點接力,addGauge 只用來試算本招加槽的效果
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

		/** @description 按角色位置及從零起算的技能索引讀取原生剩餘冷卻 */
		function remainingCooldown(index,position = jobIndex) {
			return battleWorld.battleStatus?._abilityTurns?.[position]?.[index];
		}

		/** @description 用實際士魂、冷卻或槽量變化確認上一招,成功的 3 技才紀錄共享 */
		function confirmPreviousSkill() {
			const previous = plan.pending;
			if (!previous) return;
			plan.pending = null;

			const { character,index,skill } = previous;
			const currentSkill = battleWorld.characterAbilityList?.[character.index]?.[index];
			const cooldown = remainingCooldown(index,character.index);
			const enteredCooldown = currentSkill?._abilityData?.ready === false ||
				(cooldown > 0 && cooldown !== previous.cooldown);
			let confirmed = enteredCooldown;
			//0 冷卻的 1 技靠士魂增加確認,隊友支援技也可用縮短冷卻、回血或充槽確認
			if (character === job && index === 0) confirmed = spirits !== null && spirits > previous.spirits;
			if (character !== job) {
				confirmed ||= previous.thirdCooldown > remainingCooldown(2) || previous.exCooldown > remainingCooldown(3) ||
					previous.allies.some(({ member,hp,gauge }) => member.hp > hp || (member.burst ?? member._avatarData?.burst) > gauge);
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

		/** @description 提前安排能救血、補起 Burst 接力或刷回 EX 的隊友技能 */
		function pickSupport(shouldHeal,needsCleanse,canShare,findAbilityTarget) {
			let best;
			for (const character of frontline) {
				if (character.isJob) continue;
				for (const skill of battleWorld.characterAbilityList?.[character.index] ?? []) {
					if (!isSkillReady(skill) || plan.deferred.has(skill)) continue;
					const data = skill._abilityData;
					if (data.party_member_selectable && findAbilityTarget(character.index,data.party_member_selectable_type) < 0) continue;
					//エレイン［契晶］4 技會減少英靈冷卻一回合,項羽原槽達 50 時,加槽後能觸發全隊充槽及回復
					const elaine = character.id === 5496 && skill._index === 3;
					const description = String(data.description ?? "").normalize("NFKC");
					const teamHeal = data.color === "green" && /味方全体|我方全[體体]|全體隊友|all allies|entire party/i.test(description) &&
						/(?:HP.{0,8}(?:回復|恢復|恢复)|(?:回復|恢復|恢复|restore|recover).{0,14}HP)/i.test(description);
					const elaineCanHeal = elaine && (job.burst ?? job._avatarData?.burst) >= 50;
					const effect = getHimeBurstGaugeEffect(character,skill);
					let priority = 99;
					//先處理 1 技前的急救,再看解異常、把 EX 最後一回合刷掉,或用已知充槽效果接起 Burst
					if (shouldHeal && (teamHeal || data.party_member_selectable_type === "heal" || elaineCanHeal)) priority = 6;
					else if (elaineCanHeal && needsCleanse) priority = 14;
					else if (elaine && canShare && remainingCooldown(3) === 1) priority = 14;
					else if (elaineCanHeal && improvesBurst(countBurst(() => 100))) priority = 18;
					else if (!data.party_member_selectable && effect?.amount > 0 &&
						(effect.scope === "party" || effect.scope === "self") &&
						improvesBurst(countBurst(member => effect.scope === "party" || member === character ? effect.amount : 0))) {
						priority = 18;
					}
					if (priority < (best?.priority ?? 99)) best = { character,skill,priority };
				}
			}
			return best;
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
					if (priority === 99 || data.party_member_selectable &&
						findAbilityTarget(index,data.party_member_selectable_type) < 0) continue;
					const color = data.color;
					if (isSkillReady(skill)) {
						//個人減冷卻技能等自己順位較前的技能先用完
						if ((priority === 70 || priority === 71) && hasLowerPriorityReadySkills(character,skill,skills)) continue;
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
	 * @description 依裝備、技能、道具及戰況選擇本輪動作,並套用英靈專屬的優先級
	 */
	async function processGeneralBattleTurn(turn,{
		soulSkillPriorities,prepareSkillPriority,burstOnAttack,canSummon,onSkillAttempt
	} = {}) {
		const { loop,battleWorld,characterList,jobIndex } = turn;
		const queuedAbilities = [];
		const isParacelsus = characterList[jobIndex]?.id === 39;
		//英靈存在時檢查可用幻獸
		if (jobIndex > -1) {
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
				summon.isUsable() && (!canSummon || canSummon(summon)));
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
						await battleReload(battleWorld);
						assertBattleLoopActive(loop);
						_playerActionTime = Date.now();
					}
				} catch (error) {
					assertBattleLoopActive(loop);
					if (error && error.bufferedInputLength >= 2) {
						debugLog("Summon attack execution failed.");
					}
					await battleReload(battleWorld);//資料不同步,強制 reload
					assertBattleLoopActive(loop);
					_playerActionTime = Date.now();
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
				} else {
					const customPriority = CHARACTER_SKILL_PRIORITIES[character.id]?.[skillIdx];
					if ((customPriority === 70 || customPriority === 71) &&
						!hasLowerPriorityReadySkills(character,skill,skills)) {
						priority = SKILL_COLOR_PRIORITIES[skillColor] || 70;
					}
				}
				if (adjustSkillPriority) priority = adjustSkillPriority(character,skill,priority);
				if (priority === 99) continue;
				queuedAbilities.push({
					type: "skill",
					characterIndex: i,
					abilityIndex: skillIdx,
					isSelectable: abilityData.party_member_selectable ?? false,
					selectableType: abilityData.party_member_selectable_type ?? null,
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
			if (abilityUsed) {
				_playerActionTime = new Date();//更新閒置檢查時間
				return;
			}
		}
		//英靈指定值優先,煉金預設普攻,一般戰法前排不足五人時開 Burst,滿五人時評估三人接力
		const useBurst = burstOnAttack ?? (!isParacelsus && (characterCount < 5 || countPossibleBurstMembers() >= 3));
		return attackWithBurstState(loop,battleWorld,useBurst);
		/**
		 * @description 依優先級施放技能或使用道具
		 * @returns {Promise<boolean>} 是否成功施放了技能
		 */
		async function executePrioritizedAbilities() {
			try {
				const characterList = battleWorld.characterList;
				const attackTargetPos = await battleWorld.getTarget();
				assertBattleLoopActive(loop);

				for (const abilityItem of queuedAbilities) {
					_playerActionTime = Date.now();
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
					const character = characterList[abilityItem.characterIndex];
					const abilityPos = abilityItem.abilityIndex;
					let targetChara = null;
					if (abilityItem.isSelectable) {
						//取得技能指定目標
						let targetIndex = findAbilityTarget(abilityItem.characterIndex,abilityItem.selectableType);
						//孔明1技不可指定自己
						if (character.isJob && character.id === 41 && abilityPos === 0) {
							if (targetIndex === abilityItem.characterIndex) {
								targetIndex = -1;
							}
						}
						//克麗奧佩脫拉1技不可指定自己
						if (character.isJob && character.id === 48 && abilityPos === 0) {
							if (targetIndex === abilityItem.characterIndex) {
								targetIndex = -1;
							}
						}
						//其他特殊指定的技能寫在這
						if (targetIndex === -1) continue;
						targetChara = characterList[targetIndex];//取得目標角色
					}
					try {
						//排入駐列施放技能
						onSkillAttempt?.(character,abilityPos);
						const bufferedInput = kh.createInstance("AbilityBufferedInput",[character,abilityPos,attackTargetPos,targetChara]);
						await bufferedInput.execute();
						//不排入駐列直接施放技能
						//await battleWorld._useAbility(bufferedInput._character,bufferedInput._abilityPos,bufferedInput._attackTargetPos,bufferedInput._abilityTarget);
					} catch(error2) {
						assertBattleLoopActive(loop);
						const errorMsg = (error2 && error2.message) ? error2.message : String(error2);
						const isDesyncError = errorMsg.includes("characterAbilityList") || errorMsg.includes("undefined") || errorMsg === "{}";
						if (isDesyncError) {
							debugLog(`ability fail,forcing reload`);
							await battleReload(battleWorld);// 技能資料不同步,強制 reload
							assertBattleLoopActive(loop);
							_playerActionTime = Date.now();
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
				return false;
			}
		}
		/**
		 * @description 根據技能類型尋找合適的對象
		 * @param {Number} characterIndex - 使用技能的角色索引
		 * @param {String} abilityType - 技能類型 (例如："revive","heal","buff")
		 * @returns {Number} 若成功回傳技能指定對象索引,否則回傳 -1
		 */
		function findAbilityTarget(characterIndex,abilityType) {
			try {
				const characterList = battleWorld.characterList;
				//復活,隨機選取死亡的角色
				if (abilityType === "revive") {
					const fallenList = battleWorld?.fallenList;
					if (fallenList && fallenList.length > 0) {
						const randomIndex = Math.floor(Math.random() * fallenList.length);
						return fallenList[randomIndex]?.index ?? -1;
					}
					return -1;
				}
				//增益,優先尋找非自己存活的隊友(隨機),沒有才是自己
				if (abilityType === "buff") {
					//所有存活且非自己的隊友索引
					const validTeammateIndices = [];
					characterList.forEach(/*收集施技者以外仍存活的隊友索引*/ (character,index) => {
						if (character?.hp > 0 && index !== characterIndex) {
							validTeammateIndices.push(index);
						}
					});
					//隨機選取
					if (validTeammateIndices.length > 0) {
						const randomIndex = Math.floor(Math.random() * validTeammateIndices.length);
						return validTeammateIndices[randomIndex];
					}
					return characterIndex;
				}
				//治癒,找血量百分比最低
				if (abilityType === "heal") {
					let targetIndex = -1;
					let lowestHpRatio = 1;
					characterList.forEach(/*比較存活角色的血量比例以選擇治療目標*/ (character,index) => {
						const maxHp = character?.maxHp ?? character?._avatarData?.hpmax ?? character?.hpmax;
						if (character?.hp > 0 && maxHp > 0) {
							const currentHpRatio = character.hp / maxHp;
							if (currentHpRatio < lowestHpRatio) {
								lowestHpRatio = currentHpRatio;
								targetIndex = index;
							}
						}
					});
					return targetIndex;
				}
				debugLog("unknown ability type: " + abilityType);
				return -1;
			} catch(error) {
				debugLog("findAbilityTarget: " + error);
				return -1;
			}
		}
		/**
		 * @description 判斷是否解除負面狀態
		 * @returns {Boolean} 是否達到解除條件
		 */
		function needRecover(){
			const BAD_STATUS_IDS = new Set([
				10,11,12,16,17,18,22,25,26,
				54,55,56,57,58,59,60,61,62,63,64,65,69,89,134
			]);
			const characterPanelList = battleWorld.characterPanelList;
			if (!characterPanelList || characterPanelList.length === 0) return false;
			const statusEffectList = battleWorld.statusEffectList;
			if (!statusEffectList) return false;
			//檢查是否有角色帶有負面狀態
			return characterPanelList.some(/*檢查該角色是否帶有要解除的負面狀態*/ (_,characterIndex) => {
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
		const skillIdx = skill._index;
		if (character.isJob) {
			const soulPriority = soulSkillPriorities?.[skillIdx];
			if (soulPriority !== undefined) return soulPriority;
		} else {
			const charPriority = CHARACTER_SKILL_PRIORITIES[character.id]?.[skillIdx];
			if (charPriority !== undefined) return charPriority;
		}
		const color = skill?._abilityData?.color || "unknown";
		return SKILL_COLOR_PRIORITIES[color] || 99;
	}
	/**
	 * @description 檢查同角色的其他技能中,是否有優先級小於目前技能且 Ready 的技能
	 */
	function hasLowerPriorityReadySkills(character,currentSkill,skills) {
		const currentPriority = getSkillPriority(character,currentSkill);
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
	//依神姬 ID 與從零開始的技能索引查找已核對的直接充能技
	//依序記錄作用範圍、可確認的充能量與可選的附加條件
	//立即可發動 Burst 以補足 100 門檻計算,未提供數值時使用 null
	const HIME_BURST_GAUGE_EFFECTS = {
		"5001:1": ["party",null],
		"5006:1": ["ally",null],
		"5011:0": ["self",null],
		"5015:0": ["self",null],
		"5018:2": ["self",100],
		"5024:1": ["self",null],
		"5025:2": ["party",null],
		"5027:1": ["self",null],
		"5038:2": ["self",100,{ requiresInstantBurst: true }],
		"5043:2": ["self",100],
		"5048:0": ["self",null],
		"5049:0": ["party",null],
		"5054:1": ["ally",null],
		"5061:0": ["self",null],
		"5062:1": ["ally",null],
		"5063:2": ["self",100],
		"5070:0": ["self",null],
		"5076:0": ["self",null],
		"5078:1": ["party",null],
		"5079:0": ["party",null],
		"5082:0": ["self",null],
		"5085:2": ["self",null],
		"5092:1": ["party",20],
		"5102:2": ["self",null],
		"5104:2": ["self",100],
		"5105:0": ["self",null],
		"5106:1": ["self",null],
		"5111:0": ["self",null],
		"5115:2": ["self",null],
		"5126:1": ["party",null],
		"5131:0": ["self",100],
		"5135:0": ["self",null],
		"5136:2": ["self",null],
		"5137:0": ["self",null],
		"5142:0": ["party",null],
		"5145:0": ["self",null],
		"5148:0": ["self",null],
		"5155:2": ["self",100],
		"5156:1": ["self",100],
		"5159:0": ["self",null],
		"5164:2": ["self",100],
		"5178:0": ["party",null],
		"5188:2": ["self",100],
		"5192:0": ["self",100],
		"5192:1": ["self",100],
		"5196:0": ["self",null],
		"5198:1": ["party",null],
		"5216:0": ["party",null],
		"5223:2": ["self",100],
		"5225:1": ["self",null],
		"5242:0": ["self",100],
		"5271:1": ["self",null],
		"5276:0": ["party",null],
		"5278:2": ["self",100],
		"5280:1": ["ally",null],
		"5288:0": ["self",100],
		"5309:1": ["party",null],
		"5311:2": ["self",100],
		"5315:0": ["party",null],
		"5325:2": ["self",null],
		"5326:0": ["self",null],
		"5487:1": ["party",10,{ preBurst: true }],
		"5487:3": ["party",200,{ element: 0,cleanse: true,oncePerBattle: true }],
		"5489:3": ["party",200,{ element: 2,oncePerBattle: true }],
		"5517:0": ["party",null],
		"9002:2": ["party",null],
	};
	/**
	 * @description 依神姬 ID 與技能索引取得已核對的 SSR 直接充能效果
	 * @param {object} character - 當前前排角色
	 * @param {object} skill - 遊戲引擎中的技能物件
	 * @returns {object|null} 作用範圍、已確認的充能量與額外用途
	 */
	function getHimeBurstGaugeEffect(character,skill) {
		if (!character || character.isJob || !skill) return null;
		//遊戲技能索引從 0 開始,優先使用技能物件提供的 getIndex()
		const index = skill.getIndex?.() ?? skill._index;
		//角色 ID 與技能索引組成查表鍵,同一組鍵在各語系共用
		const effect = HIME_BURST_GAUGE_EFFECTS[character.id + ":" + index];
		if (!effect) return null;

		//amount 為 null 表示充能量待確認,traits 保留屬性、解異常等額外效果
		const [scope,amount,{ requiresInstantBurst,...traits } = {}] = effect;
		//覺醒提爾的三技在強化後才會讓自身立即發動 Burst
		if (requiresInstantBurst) {
			const data = skill.getAbilityData?.() ?? skill._abilityData;
			//先統一全形字元,再比對日文、中文或英文的立即 Burst 說明
			const description = String(data?.description ?? "").normalize("NFKC");
			if (!/即座にバースト発動可能|立即[發発发]動爆裂|burst immediately available/i.test(description)) return null;
		}
		return { scope,amount,...traits };
	}
	/**
	 * @description 依前排能量與亡靈狀態執行賴光 2C、3C 的全隊 Burst 戰法
	 * @param {object} turn - 目前的戰鬥迴圈、戰鬥物件、角色清單與英靈索引
	 */
	async function processYorimitsuBattleTurn(turn) {
		const { loop,battleWorld,characterList,jobIndex } = turn;
		const job = characterList[jobIndex];
		//按預設配置讀取固定一技、2C 與 3C 的欄位
		const [firstSkill,ghostSkill,teamBurstSkill] = battleWorld.characterAbilityList?.[jobIndex] || [];

		const frontline = characterList.filter(/*取出仍存活的前排*/ character => character?.hp > 0);
		if (frontline.length === 0) return;
		const burstBanned = frontline.some(isCharacterBurstBanned);
		//缺口已計入 Burst 接力,空陣列表示可以全隊 Burst,null 表示目前無法計算
		const missing = getYorimitsuBurstGaps(frontline);
		const turnNumber = battleWorld.turn?.turnNumber;
		const stage = battleWorld.stage?._currentStage;
		//每個階段與回合各自記錄提交,等待遊戲更新技能與召喚的可用狀態
		if (!loop.yorimitsuTurn || loop.yorimitsuTurn.number !== turnNumber || loop.yorimitsuTurn.stage !== stage) {
			loop.yorimitsuTurn = { number: turnNumber,stage,attemptedSkills: new Set(),attemptedSummons: new Set() };
		}
		const { attemptedSkills,attemptedSummons } = loop.yorimitsuTurn;
		//槽量足夠時,轉入 Burst 前的增益、弱化與出手順序
		if (missing?.length === 0) {
			return finishYorimitsuTurn(true);
		}
		//能湊足本輪 Burst 的神姬充能組合優先,保留亡靈和充能幻獸
		const gaugeSkill = missing ? findYorimitsuGaugeSkill(turn,frontline,missing,attemptedSkills) : null;
		if (gaugeSkill?.finishesChain) return queueYorimitsuSkill(turn,gaugeSkill,attemptedSkills);

		if (job?.hp > 0 && !burstBanned) {
			const ghosts = readYorimitsuGhostCount(battleWorld,jobIndex);
			const teamBurstConditions = teamBurstSkill?.getAbilityData?.() ?? teamBurstSkill?._abilityData;
			//3C 需要五個亡靈,讀不到層數時依遊戲回傳的 3C 發動條件判斷
			const hasGhosts = ghosts === null ? teamBurstConditions?.is_condition_satisfy === true : ghosts >= 5;
			if (missing && hasGhosts &&
				canQueueYorimitsuSkill(job,teamBurstSkill,attemptedSkills)) {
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
				_playerActionTime = Date.now();
				return;
			}
			//需要累積亡靈時,按一技、2C 的順序找目前可用的一招
			if (ghosts === null || ghosts < 5) {
				const producer = [firstSkill,ghostSkill].find(/*找出可入列的亡靈生成技能*/ skill =>
					canQueueYorimitsuSkill(job,skill,attemptedSkills));
				if (producer) {
					return queueYorimitsuSkill(turn,{ character: job,skill: producer },attemptedSkills);
				}
			}
		}
		//能用的充能技若只補得了部分缺口,仍先提交,再依最新槽量重算
		if (gaugeSkill) return queueYorimitsuSkill(turn,gaugeSkill,attemptedSkills);
		return finishYorimitsuTurn(false);
		/** 
		 * @description 交由共用流程安排剩餘技能與出手,套用賴光的技能順位和 Burst 開關
		 */
		async function finishYorimitsuTurn(burstOnAttack) {
			const attacked = await processGeneralBattleTurn(turn,{
				burstOnAttack,
				canSummon: summon => !isYorimitsuGaugeSummon(battleWorld,summon),
				onSkillAttempt: (character,index) => attemptedSkills.add(yorimitsuSkillKey(character,index)),
				prepareSkillPriority(needRecover) {
					return (character,skill,priority) => {
						//優先級 99 表示略過,賴光的一技、2C、3C 由上方專用流程安排
						if (attemptedSkills.has(yorimitsuSkillKey(character,skill._index))) return 99;
						if (character === job && [firstSkill,ghostSkill,teamBurstSkill].includes(skill)) return 99;
						const data = skill.getAbilityData?.() ?? skill._abilityData;
						const description = String(data?.description ?? "").normalize("NFKC");
						//破竹猛進留給全隊 Burst,排在其他可用的增傷技能之後
						if (character === job && isYorimitsuBurstDamagePlus(skill,description)) {
							return burstOnAttack ? 98 : 99;
						}
						const gaugeEffect = getHimeBurstGaugeEffect(character,skill);
						const cleanse = gaugeEffect?.cleanse || /状態異常.{0,8}(回復|解除)|異常狀態.{0,8}(恢復|解除)|解除.{0,12}異常|(?:remove|cure|cleanse).{0,18}(?:ailment|debuff)/i.test(description);
						//判斷解除異常的技能能否作用於禁爆隊友,或隊伍是否有其他異常需要解除
						const canLiftBurstBan = burstBanned && frontline.some(member =>
							isCharacterBurstBanned(member) && isYorimitsuGaugeRecipient(member,gaugeEffect?.element));
						if (cleanse && (canLiftBurstBan || needRecover())) return Math.min(priority,20);
						if (burstOnAttack) {
							return gaugeEffect?.preBurst || isYorimitsuPreBurstBuff(description) ? priority : 99;
						}
						//未知或複合技能仍由一般流程判斷,僅保留專用流程已能估算的充能技能
						if (gaugeEffect?.amount != null) return 99;
						return priority;
					};
				}
			});
			//無法讀取回合編號時,以本次 Attack 提交作為去重邊界
			if (attacked && turnNumber == null) loop.yorimitsuTurn = null;
		}
	}
	function isCharacterBurstBanned(character) {
		return character.isBurstBanned === true || Boolean(character._avatarData?.is_burst_banned);
	}
	/** 
	 * @description 計算站位接力後仍缺的槽,null 表示無法規劃全隊 Burst
	 */
	function getYorimitsuBurstGaps(frontline) {
		const missing = [];
		for (const [position,character] of frontline.entries()) {
			const gauge = Number.isFinite(character.burst) ? character.burst : character._avatarData?.burst;
			if (isCharacterBurstBanned(character) || !Number.isFinite(gauge)) return null;
			const gap = 100 - position * 10 - gauge;
			if (gap > 0) missing.push({ character,gap });
		}
		return missing;
	}
	function isYorimitsuBurstDamagePlus(skill,description) {
		const name = readYorimitsuSkillName(skill);
		return /^(?:破竹猛進|破竹猛进|Vigorous Rush)$/i.test(name) ||
			/(?:バーストダメージプラス|Burst\s+(?:DMG|Damage)\s+Plus|爆裂(?:攻擊)?(?:傷害)?(?:固定加傷|追加固定傷害))/i.test(description) &&
			/(?:1回のみ|每場.{0,8}(?:一次|1次)|once per battle)/i.test(description);
	}
	function isYorimitsuPreBurstBuff(description) {
		const attackUp = /(?:攻撃|攻擊).{0,7}(?:UP|上升|提高|提升)|(?:ATK|Attack)\s*(?:↑|Up)/i;
		const defenseDown = /(?:防御|防禦|耐性).{0,8}(?:DOWN|下降|降低)|降低.{0,15}(?:防禦|耐性)|(?:DEF|resistance)\s*(?:↓|Down)/i;
		const damageUp = /(?:被ダメージ|被傷|受到傷害).{0,6}(?:UP|增加|提高)|恐傷|与ダメージUP|最終ダメージUP/i;
		const burstUp = /(?:バースト|爆裂攻擊).{0,10}(?:性能|ダメージ(?:上限|UP)|傷害|加強版)|Burst\s+(?:Power|(?:DMG|Damage)(?:\s+(?:Cap|Up|Plus)|\s*↑))/i;
		return attackUp.test(description) || defenseDown.test(description) || damageUp.test(description) || burstUp.test(description);
	}
	function isYorimitsuGaugeRecipient(character,element) {
		if (element === undefined) return true;
		const characterElement = character.elementType ?? character._avatarData?.element_type;
		return characterElement != null && Number(characterElement) === element;
	}
	/**
	 * @description 讀取目前裝備的技能名稱,統一全形字元與強化後綴
	 */
	function readYorimitsuSkillName(skill) {
		const name = skill?.getAbilityData?.()?.name ?? skill?._abilityData?.name;
		return typeof name === "string" ? name.normalize("NFKC").replace(/\s*\++$/,"").trim() : "";
	}
	/**
	 * @description 從賴光目前帶有的狀態讀取可辨識的亡靈層數
	 */
	function readYorimitsuGhostCount(battleWorld,jobIndex) {
		const effects = battleWorld.battleStatus?._partyMembers?.[jobIndex]?.status_effects;
		if (!Array.isArray(effects)) return null;
		for (const entry of effects) {
			//遊戲會取陣列中的最後一筆作為目前狀態
			const effect = Array.isArray(entry) ? entry[entry.length - 1] : entry;
			if (effect?.id !== 1126) continue;
			const level = effect.level;
			return Number.isInteger(level) && level >= 0 ? level : null;
		}
		return 0;
	}
	/**
	 * @description 檢查技能是否能入列且本回合尚未提交
	 */
	function canQueueYorimitsuSkill(character,skill,attemptedSkills) {
		const data = skill?.getAbilityData?.() ?? skill?._abilityData;
		return Boolean(skill?.isUsable?.() && skill.canInput?.() && data?.is_condition_satisfy !== false &&
			!attemptedSkills.has(yorimitsuSkillKey(character,skill.getIndex())));
	}
	function yorimitsuSkillKey(character,index) {
		return character.index + ":" + character.id + ":" + index;
	}
	/**
	 * @description 從已確認的 SSR 充能技能挑選可補足最多前排缺口的一招
	 */
	function findYorimitsuGaugeSkill(turn,frontline,missing,attemptedSkills) {
		const candidates = [];
		for (const character of frontline) {
			if (character.isJob) continue;
			for (const skill of turn.battleWorld.characterAbilityList?.[character.index] || []) {
				if (!canQueueYorimitsuSkill(character,skill,attemptedSkills)) continue;
				const effect = getHimeBurstGaugeEffect(character,skill);
				if (!Number.isFinite(effect?.amount) || effect.amount <= 0) continue;
				const selectable = skill.isPartyMemberSelectable?.() ??
					skill.getAbilityData?.()?.party_member_selectable;
				if (Boolean(selectable) !== (effect.scope === "ally")) continue;
				let target;
				let affected = missing.filter(({ character }) => isYorimitsuGaugeRecipient(character,effect.element));
				if (affected.length === 0) continue;
				if (effect.scope === "self") {
					const recipient = missing.find(/*取得施技者還缺多少能量才能接上連鎖*/ member =>
						member.character === character);
					if (!recipient) continue;
					affected = [recipient];
				} else if (effect.scope === "ally") {
					const restricted = Object.values(skill.getNotSelectableMembers?.() || {});
					let recipient;
					for (const member of missing) {
						const avatar = member.character._avatarData;
						if (!avatar || restricted.some(/*排除原生技能禁止指定的角色*/ member =>
							member?.avatar_id === avatar.avatar_id && member?.is_job === avatar.is_job)) continue;
						if (!recipient || member.gap < recipient.gap) recipient = member;
					}
					if (!recipient) continue;
					target = recipient.character;
					affected = [recipient];
				}
				let completed = 0;
				let usefulGain = 0;
				const amount = effect.amount;
				for (const { gap } of affected) {
					if (amount >= gap) completed++;
					usefulGain += Math.min(gap,amount);
				}
				//同樣能補齊時,優先保留全隊充能給多名隊友缺槽的回合
				const reservePartySkill = completed === missing.length && effect.scope === "party" && missing.length === 1;
				const score = completed * 10000 + usefulGain * 10 + affected.length - Number(reservePartySkill);
				candidates.push({ character,skill,target,affected,amount,completed,score,oncePerBattle: effect.oncePerBattle });
			}
		}
		candidates.sort((a,b) => b.score - a.score);
		const best = candidates[0];
		if (!best) return null;
		if (best.completed === missing.length) return { ...best,finishesChain: true };
		//只預估本輪可用的兩招,第一招後由原生槽量重新判斷
		const pair = candidates.find(first => candidates.some(second => second !== first &&
			missing.every(member => member.gap <=
				(first.affected.includes(member) ? first.amount : 0) +
				(second.affected.includes(member) ? second.amount : 0))));
		return pair ? { ...pair,finishesChain: true } : candidates.find(candidate => !candidate.oncePerBattle) ?? null;
	}
	/** @description 北斗星君由賴光流程依充能缺口決定是否召喚 */
	function isYorimitsuGaugeSummon(battleWorld,panel) {
		const summon = battleWorld.summonList?.[panel.index];
		return Number(summon?.summon_id ?? summon?.id) === 5027;
	}
	function findYorimitsuGaugeSummon(battleWorld,missing,attemptedSummons) {
		const panels = battleWorld.battleUI?.SummonPanelGroup?.panelList || [];
		const largestGap = Math.max(...missing.map(member => member.gap));
		return panels.find(panel => {
			if (!isYorimitsuGaugeSummon(battleWorld,panel) || attemptedSummons.has(panel.index) || !panel.isUsable()) return false;
			const summon = battleWorld.summonList[panel.index];
			const description = String(summon.attack?.description ?? summon.attack_description ?? "").normalize("NFKC");
			const amount = description.match(/(?:バーストゲージ|burst\s+gauge|爆裂(?:攻擊)?能量槽)[^0-9]{0,18}(30|45|60|75|100)(?![0-9])/i)?.[1];
			const byBreakCount = [30,45,60,75,100,100][summon.limitBreakCount ?? summon.limit_break_count];
			const byAttackTurn = { 10: 30,9: 45,8: 60,7: 75,5: 100,0: 100 }[summon.attack?.turn];
			//只有幻獸 ID 時,以未突破的 +30 當作可保證的充能量
			return (amount ? Number(amount) : byBreakCount ?? byAttackTurn ?? 30) >= largestGap;
		});
	}
	/**
	 * @description 提交一個原生技能動作,同回合避免重送尚未反映結果的技能
	 */
	async function queueYorimitsuSkill(turn,{ character,skill,target },attemptedSkills) {
		const { loop,battleWorld } = turn;
		const attackTargetPos = await battleWorld.getTarget();
		assertBattleLoopActive(loop);
		if (!isAttackButtonReady(battleWorld) || battleWorld.bufferedInputController.getLength() > 0 ||
			!canQueueYorimitsuSkill(character,skill,attemptedSkills)) return;
		const index = skill.getIndex();
		attemptedSkills.add(yorimitsuSkillKey(character,index));
		await kh.createInstance("AbilityBufferedInput",[character,index,attackTargetPos,target ?? null]).execute();
		_playerActionTime = Date.now();
	}
	/**
	 * @description 設定 Burst 開關,確認原生狀態已更新且 Attack 可用後出手
	 */
	async function attackWithBurstState(loop,battleWorld,enabled) {
		assertBattleLoopActive(loop);
		if (!isAttackButtonReady(battleWorld) || battleWorld.bufferedInputController.getLength() > 0) return;
		await setBattleBurstState(enabled,battleWorld);
		assertBattleLoopActive(loop);
		if (battleWorld.battleUI.isFlgUseSpecialAttack() === enabled &&
			battleWorld.bufferedInputController.getLength() === 0 && isAttackButtonReady(battleWorld)) {
			await battleWorld.battleUI.AttackButton.simulateAttack();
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
				// Check for 60-second timeout limit
				if (Date.now() - startTime > 60000) {
					console.log("[Error] initializationTyrano: TyranoScript engine load timed out after 60 seconds.");
					resolve(false);
					return;
				}
				// Ensure TYRANO and all required nested properties exist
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
		// if (!kh) {
		// 	setTimeout(init,500);
		// 	return;
		// }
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
	 * @description 從動畫播放器的資源紀錄印出已載入的 JPG，包含預載的圖集。
	 */
	function logDownloadedJpgs() {
		const loggedUrls = new Set();
		const { performance, PerformanceObserver } = window;
		logEntries(performance?.getEntriesByType?.("resource") ?? []);
		if (PerformanceObserver?.supportedEntryTypes?.includes("resource")) {
			//接收後續載入，也補上初次讀取到開始監聽之間的資源。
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
				//原生播放器關閉了 console.log 等方法，console.dir 仍可輸出。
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
				// PC的滑鼠放開
				const mouseUpEvent = new MouseEvent('mouseup',{bubbles: true,cancelable: true,view: document.defaultView});
				skipBtn.dispatchEvent(mouseUpEvent);
				// 觸控的離開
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
