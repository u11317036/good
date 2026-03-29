(function () {
  const exercises = [
    {
      stage: 1,
      stageLabel: "第一階段：基礎環境與權限",
      title: "練習 01-01｜權限",
      filename: "physical-01-01-permission.html",
      tasks: [
        "實作「開啟設備」按鈕，點擊後以 getUserMedia 請求麥克風。",
        "成功時於 Console 印出 Stream，並在 UI 顯示綠色勾勾。",
        "若使用者拒絕（NotAllowedError），顯示自訂紅色警告視窗。",
      ],
    },
    {
      stage: 1,
      stageLabel: "第一階段：基礎環境與權限",
      title: "練習 01-02｜環境檢查",
      filename: "physical-01-02-secure-check.html",
      tasks: [
        "自動偵測網頁是否處於安全環境（window.isSecureContext）。",
        "若為 false，於頁面中央顯示大型警告：僅支援 HTTPS 或 Localhost。",
      ],
    },
    {
      stage: 2,
      stageLabel: "第二階段：麥克風音訊感測",
      title: "練習 02-01｜音量計",
      filename: "physical-02-01-volume-meter.html",
      tasks: [
        "使用 AnalyserNode 與 getByteTimeDomainData 計算 RMS。",
        "將 RMS 對應至以 CSS transition 平滑變化的音量條。",
      ],
    },
    {
      stage: 2,
      stageLabel: "第二階段：麥克風音訊感測",
      title: "練習 02-02｜拍手偵測",
      filename: "physical-02-02-clap-detection.html",
      tasks: [
        "當 RMS 於單一影格內暴增並超過閾值時切換背景色。",
        "加入 500ms 冷卻，避免重複觸發。",
      ],
    },
    {
      stage: 2,
      stageLabel: "第二階段：麥克風音訊感測",
      title: "練習 02-03｜音量閥值顏色",
      filename: "physical-02-03-volume-threshold-color.html",
      tasks: [
        "以 Range Slider 調整音量門檻。",
        "音量高於門檻時背景變紅（警示），低於則維持綠色。",
      ],
    },
    {
      stage: 2,
      stageLabel: "第二階段：麥克風音訊感測",
      title: "練習 02-04｜持續音量顏色",
      filename: "physical-02-04-sustained-volume-color.html",
      tasks: [
        "使用 performance.now() 記錄時間。",
        "音量持續大於閾值 3000ms 進入狀態 A；持續低於 3000ms 回到狀態 B。",
      ],
    },
    {
      stage: 3,
      stageLabel: "第三階段：攝影機與視覺感測",
      title: "練習 03-01｜數位吸管",
      filename: "physical-03-01-color-picker.html",
      tasks: [
        "將 Video 畫至 Canvas，點擊時以 getImageData 讀取像素。",
        "使用索引 (y * width + x) * 4 取得 RGB 並顯示。",
      ],
    },
    {
      stage: 3,
      stageLabel: "第三階段：攝影機與視覺感測",
      title: "練習 03-02｜顏色追蹤按鈕",
      filename: "physical-03-02-color-tracking.html",
      tasks: [
        "於固定矩形 ROI 內計算平均 RGB。",
        "與目標亮藍色之歐幾里得距離小於 50 時給予 UI 提示。",
      ],
    },
    {
      stage: 3,
      stageLabel: "第三階段：攝影機與視覺感測",
      title: "練習 03-03｜動態警報器",
      filename: "physical-03-03-motion-detection.html",
      tasks: [
        "以影格差異法比較目前與前一影格之像素亮度。",
        "差異超過 30 之像素占比超過 10% 時觸發視覺警報。",
      ],
    },
    {
      stage: 3,
      stageLabel: "第三階段：攝影機與視覺感測",
      title: "練習 03-04｜AI 舉手感應",
      filename: "physical-03-04-pose-estimation.html",
      tasks: [
        "導入 MediaPipe Pose，讀取 RIGHT_WRIST 與 RIGHT_SHOULDER。",
        "當手腕 Y 小於肩膀 Y 時顯示粒子特效。",
      ],
    },
    {
      stage: 4,
      stageLabel: "第四階段：QR Code 應用",
      title: "練習 04-01｜條碼產生器",
      filename: "physical-04-01-qrcode-gen.html",
      tasks: [
        "整合 qrcode.js，輸入文字產生 QR Code。",
        "提供下載 PNG 以利實體列印。",
      ],
    },
    {
      stage: 4,
      stageLabel: "第四階段：QR Code 應用",
      title: "練習 04-02｜基礎掃描器",
      filename: "physical-04-02-basic-scanner.html",
      tasks: [
        "整合 jsQR，於 Canvas 循環解碼影像。",
        "成功時以 beginPath 繪製四邊邊框並顯示內容。",
      ],
    },
    {
      stage: 4,
      stageLabel: "第四階段：QR Code 應用",
      title: "練習 04-03｜動物圖鑑互動",
      filename: "physical-04-03-animal-mapping.html",
      tasks: [
        "建立資料映射：1=獅子、2=大象。",
        "掃描後顯示介紹與聲音播放按鈕。",
      ],
    },
    {
      stage: 4,
      stageLabel: "第四階段：QR Code 應用",
      title: "練習 04-04｜防誤觸掃描邏輯",
      filename: "physical-04-04-scanning-logic.html",
      tasks: [
        "掃描成功後進入鎖定狀態。",
        "須連續 2 秒未偵測到任何條碼才解鎖下一次掃描。",
      ],
    },
    {
      stage: 5,
      stageLabel: "第五階段：標記追蹤 (ArUco)",
      title: "練習 05-01｜標記辨識器",
      filename: "physical-05-01-marker-detect.html",
      tasks: [
        "使用 aruco.js 偵測標記，顯示 ID 與中心座標 (x, y)。",
        "於角落顯示目前偵測到的標記總數。",
      ],
    },
    {
      stage: 5,
      stageLabel: "第五階段：標記追蹤 (ArUco)",
      title: "練習 05-02｜實體物件追蹤",
      filename: "physical-05-02-marker-tracking.html",
      tasks: [
        "讓浮動 UI 跟隨標記中心移動。",
        "處理攝影機畫面鏡像（左右反轉）。",
      ],
    },
    {
      stage: 5,
      stageLabel: "第五階段：標記追蹤 (ArUco)",
      title: "練習 05-03｜數位旋鈕控制",
      filename: "physical-05-03-marker-knob.html",
      tasks: [
        "由四角點計算標記傾斜角 0–360°。",
        "映射至指針的 transform: rotate()。",
      ],
    },
    {
      stage: 5,
      stageLabel: "第五階段：標記追蹤 (ArUco)",
      title: "練習 05-04｜多點互動平滑化",
      filename: "physical-05-04-smooth-interaction.html",
      tasks: [
        "儲存最近 10 次中心座標並取移動平均。",
        "減輕標記抖動，連線與節點保持平順。",
      ],
    },
    {
      stage: 6,
      stageLabel: "第六階段：綜合專案",
      title: "專案 06-01｜實體混音台",
      filename: "physical-06-01-dj-studio.html",
      tasks: [
        "整合掃碼選曲、標記旋鈕控制音量、拍手切換特效。",
      ],
    },
    {
      stage: 6,
      stageLabel: "第六階段：綜合專案",
      title: "專案 06-02｜智慧展示牆原型",
      filename: "physical-06-02-smart-wall.html",
      tasks: [
        "整合動態偵測喚醒、AI 姿態手勢翻頁、語音音量提示。",
      ],
    },
  ];

  const videos = [
    {
      title: "Animate Voice & Music with JavaScript",
      description:
        "以麥克風串流搭配 Web Audio AnalyserNode，將聲音轉成視覺化，呼應本課程音量計與 RMS 主題。",
      youtubeId: "qNEb9of714U",
    },
    {
      title: "Pose landmark detection — ML on Web with MediaPipe (Ep.8)",
      description:
        "MediaPipe 於瀏覽器的姿態關鍵點示範，與攝影機即時感測、舉手偵測等練習呼應。",
      youtubeId: "oaK74yozU9g",
    },
    {
      title: "QR Code Reader / Scanner with JavaScript (Html5-QRCode.js)",
      description:
        "以網頁相機讀取 QR 的實作概念，與本課程 jsQR 掃描流程相近。",
      youtubeId: "19eo39lqpLM",
    },
    {
      title: "Reactable — basic demo #1",
      description:
        "經典實體桌面音樂介面，展示標記與即時互動的靈感來源。",
      youtubeId: "0h-RhyopUmc",
    },
    {
      title: "Web Audio API Tutorial — Synthesizer & Frequency Analyser",
      description:
        "從基礎合成器到頻譜分析，加深對 Web Audio 圖與 AnalyserNode 的理解。",
      youtubeId: "p0Fv9CX1FGc",
    },
    {
      title: "MediaPipe Web — cross-platform AI in the browser",
      description:
        "Google 講者介紹 MediaPipe 在瀏覽器端的架構與應用場景。",
      youtubeId: "tVvKlx-oVqc",
    },
  ];

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderPracticeCards() {
    const grid = document.getElementById("practice-grid");
    if (!grid) return;
    grid.innerHTML = exercises
      .map(
        (ex) => `
      <article class="group flex flex-col rounded-2xl border border-cyan-500/20 bg-slate-900/80 p-6 shadow-lg shadow-cyan-500/5 backdrop-blur transition hover:border-lime-400/40 hover:shadow-cyan-500/20">
        <span class="mb-3 inline-flex w-fit rounded-full border border-cyan-400/50 bg-cyan-500/10 px-2.5 py-0.5 text-xs font-medium text-cyan-300">
          ${escapeHtml(ex.stageLabel)}
        </span>
        <h3 class="mb-3 text-lg font-semibold text-white">${escapeHtml(ex.title)}</h3>
        <ul class="mb-6 flex-1 list-inside list-disc space-y-1.5 text-sm text-slate-400 marker:text-lime-400">
          ${ex.tasks.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
        <a
          href="${escapeHtml(ex.filename)}"
          class="inline-flex items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-4 py-2.5 text-center text-sm font-semibold text-cyan-200 transition hover:border-lime-400/60 hover:bg-lime-400/10 hover:text-lime-100 hover:shadow-lg hover:shadow-cyan-500/30"
        >
          進入練習
        </a>
      </article>
    `
      )
      .join("");
  }

  function renderVideos() {
    const grid = document.getElementById("video-grid");
    if (!grid) return;
    grid.innerHTML = videos
      .map(
        (v) => `
      <article class="overflow-hidden rounded-2xl border border-cyan-500/20 bg-slate-900/80 shadow-lg backdrop-blur">
        <div class="aspect-video w-full overflow-hidden bg-black">
          <iframe
            class="h-full w-full"
            src="https://www.youtube-nocookie.com/embed/${escapeHtml(v.youtubeId)}"
            title="${escapeHtml(v.title)}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        </div>
        <div class="p-5">
          <h3 class="mb-2 font-semibold text-white">${escapeHtml(v.title)}</h3>
          <p class="text-sm leading-relaxed text-slate-400">${escapeHtml(v.description)}</p>
        </div>
      </article>
    `
      )
      .join("");
  }

  renderPracticeCards();
  renderVideos();
})();
