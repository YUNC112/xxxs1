(() => {
  const body = document.body;
  const site = document.getElementById("site");
  const scenes = [...document.querySelectorAll(".scene")];
  const navButtons = [...document.querySelectorAll(".chapter-nav button")];
  const toast = document.getElementById("toast");
  const status = document.getElementById("status");
  const experience = document.querySelector(".experience");
  const intro = experience.querySelector(".experience__intro");
  const workbench = experience.querySelector("[data-workbench]");
  const stepIndex = experience.querySelector("[data-step-index]");
  const moduleSwitch = experience.querySelector("[data-module-switch]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const toolImages = {
    ruler: "assets/site/tool-ruler.png",
    brush: "assets/site/tool-brush.png",
    frame: "assets/site/tool-frame.png",
    sponge: "assets/site/tool-sponge.png",
  };

  const modules = [
    {
      number: "01",
      title: "状况勘察",
      en: "Condition Survey",
      description:
        "从尺度、纤维、表面状态到损伤记录建立完整档案。先看清问题，再决定修复方法。",
      steps: [
        {
          title: "尺寸测绘",
          en: "Dimensional Survey",
          tool: "ruler",
          toolName: "尺子 / Ruler",
          headline: "先量清纸页的尺度",
          instruction: "拖动纸面上的黑色标尺，测量展开尺寸与破损范围。",
          tip: "测量时避免施压，以纸页自然展开的状态为准。",
          metrics: [["纸页长", "268.4 mm"], ["纸页宽", "114.2 mm"]],
        },
        {
          title: "透光检查",
          en: "Transmitted-light Exam",
          tool: "frame",
          toolName: "透视屏 / Light Table",
          headline: "让纤维与孔洞显影",
          instruction: "点击透视框开启透光，观察内部裂纹、孔洞与薄弱区域。",
          tip: "脆弱古籍需缩短透光时间，并避免持续强光照射。",
          metrics: [["检测层", "第 07 页"], ["观察点", "04 处"]],
        },
        {
          title: "柔刷除尘",
          en: "Surface Cleaning",
          tool: "brush",
          toolName: "软刷 / Soft Brush",
          headline: "用柔刷带走表面尘土",
          instruction: "按住并移动鼠标或手指，沿纸面轻扫沉积颗粒。",
          tip: "从纸页中心向外单向轻扫，避免颗粒再次嵌入纸纤维。",
          metrics: [["软刷宽度", "22 mm"], ["建议力度", "轻"]],
        },
        {
          title: "勘察建档",
          en: "Condition Record",
          tool: "frame",
          toolName: "标注卡 / Survey Tag",
          headline: "把损伤位置留在档案中",
          instruction: "依次标记孔洞、裂纹、污渍和纤维薄弱区，完成状态记录。",
          tip: "文字、图像与位置编号需一一对应，方便后续修复复核。",
          metrics: [["对象编号", "AB-017"], ["记录层级", "纸页"]],
        },
      ],
    },
    {
      number: "02",
      title: "清洁除尘",
      en: "Cleaning & Dusting",
      description:
        "依据污渍类型与纸张耐受度，分区完成表面颗粒、霉斑与局部污点的柔性清洁。",
      steps: [
        {
          title: "诊断污渍",
          en: "Stain Diagnosis",
          tool: "frame",
          toolName: "观察镜 / Loupe",
          headline: "先分辨污渍，再选择方法",
          instruction: "点击纸面上的三处污渍，记录颗粒、霉斑与可溶污点。",
          tip: "颜色、边缘与气味是判断污渍来源的重要线索。",
          metrics: [["观察温度", "20 ℃"], ["环境湿度", "52%"]],
        },
        {
          title: "干式清洁",
          en: "Dry Cleaning",
          tool: "brush",
          toolName: "软刷 / Soft Brush",
          headline: "让颗粒离开纸纤维",
          instruction: "按住并轻扫纸面，将松散的尘土与颗粒移向纸张边缘。",
          tip: "刷毛始终保持低角度，不要来回摩擦脆弱纸面。",
          metrics: [["刷毛材质", "山羊毛"], ["移动方向", "单向"]],
        },
        {
          title: "局部点洁",
          en: "Spot Cleaning",
          tool: "sponge",
          toolName: "海绵 / Sponge",
          headline: "控制水分，处理局部霉斑",
          instruction: "先选择清洁液，再点击全部霉斑；只清洁已确认耐受的区域。",
          tip: "先在不显眼处试洁，严禁让纸页达到饱和含水状态。",
          metrics: [["清洁面积", "< 8%"], ["操作间隔", "30 s"]],
        },
        {
          title: "阴干静置",
          en: "Controlled Drying",
          tool: "frame",
          toolName: "晾纸架 / Drying Rack",
          headline: "给湿纸足够而稳定的时间",
          instruction: "点击翻页通风，让湿气缓慢离开纸页并在恒湿环境中静置。",
          tip: "避免阳光直射和热风直吹，防止纸页再次卷曲。",
          metrics: [["干燥方式", "自然阴干"], ["目标含水", "< 6%"]],
        },
      ],
    },
    {
      number: "03",
      title: "纸张修补",
      en: "Paper Repair",
      description:
        "以接近原纸的纤维、颜色与厚度补足缺损，让修补痕迹在结构与视觉上自然衔接。",
      steps: [
        {
          title: "纤维选配",
          en: "Fiber Matching",
          tool: "sponge",
          toolName: "补纸样本 / Repair Fibers",
          headline: "寻找最接近原纸的纤维",
          instruction: "选择一种纤维样本，确认它与原纸的厚度、颜色和纹理相近。",
          tip: "补纸应略薄于原纸，避免干燥后在接缝处形成硬边。",
          metrics: [["纤维种类", "楮皮"], ["纸页厚度", "0.08 mm"]],
        },
        {
          title: "补纸调色",
          en: "Tone Matching",
          tool: "brush",
          toolName: "染色笔 / Tinting Brush",
          headline: "让补纸退回背景",
          instruction: "移动染色滑杆观察补纸颜色，选择与原纸最接近的浅暖色。",
          tip: "从浅到深逐层调整，宁可略浅，也不要一次染得过深。",
          metrics: [["色相", "暖灰"], ["透明度", "28%"]],
        },
        {
          title: "边缘搭接",
          en: "Edge Joining",
          tool: "brush",
          toolName: "浆糊笔 / Paste Brush",
          headline: "让新旧纤维自然衔接",
          instruction: "先点选补纸，再点击裂口区域，将补纸边缘与纤维搭接。",
          tip: "搭接边缘应呈纤维状，避免形成一条明显的直线接缝。",
          metrics: [["搭接宽度", "2–3 mm"], ["粘合层", "小麦淀粉"]],
        },
        {
          title: "柔和压平",
          en: "Low-pressure Pressing",
          tool: "frame",
          toolName: "压板 / Press Board",
          headline: "用均匀压力恢复平整",
          instruction: "选择适压并施加压力，观察纸页在保护层之间缓慢平整。",
          tip: "压力需均匀、渐进；接缝完全干燥前不要反复移动纸页。",
          metrics: [["保护层", "吸水纸"], ["压平时间", "24 h"]],
        },
      ],
    },
    {
      number: "04",
      title: "整平装帧",
      en: "Flattening & Binding",
      description:
        "恢复散页秩序，通过微量加湿、均匀压平与传统线装重建书本结构。",
      steps: [
        {
          title: "核对散页",
          en: "Collation",
          tool: "ruler",
          toolName: "页码尺 / Collation Guide",
          headline: "先让每一页回到正确位置",
          instruction: "点击收齐散页，按页码与版心重新建立书帖顺序。",
          tip: "装订前必须完成内容、缺页与页序复核。",
          metrics: [["现存页数", "86 / 92"], ["缺失页", "06"]],
        },
        {
          title: "微量加湿",
          en: "Controlled Humidification",
          tool: "brush",
          toolName: "喷雾器 / Mist Sprayer",
          headline: "用极细水雾放松纤维",
          instruction: "点击纸面进行三次细雾处理，让卷曲的纸纤维逐渐舒展。",
          tip: "水雾应细而远，纸张表面只出现轻微润感。",
          metrics: [["湿度上限", "62%"], ["喷雾次数", "03"]],
        },
        {
          title: "均匀压平",
          en: "Even Pressing",
          tool: "frame",
          toolName: "压书板 / Press Board",
          headline: "让压力均匀落在每一页",
          instruction: "选择适压并施加压力，观察书帖在保护层之间逐渐平整。",
          tip: "重压并不等于好修复，压力应服从纸张当前状态。",
          metrics: [["压板材质", "桦木"], ["建议时长", "48 h"]],
        },
        {
          title: "线装复原",
          en: "Thread Binding",
          tool: "frame",
          toolName: "装帧针 / Binding Needle",
          headline: "按顺序让线重新穿过书页",
          instruction: "依次点击 01–04 四个装订孔，完成传统四眼线装路径。",
          tip: "走线保持适度张力，既要稳固，也要允许书页自然开合。",
          metrics: [["装订方式", "四眼线装"], ["线材", "丝线"]],
        },
      ],
    },
  ];

  const state = {
    currentScene: 0,
    module: 0,
    step: 0,
    transition: false,
    unlockAt: 0,
    completed: new Set(),
    toastTimer: 0,
    touchStartX: null,
    touchStartY: null,
    drag: null,
    solvent: null,
    selectedFiber: null,
    selectedPressure: null,
    bindingStep: 0,
  };

  const dustPoints = [
    [16, 19], [27, 33], [41, 17], [56, 25], [71, 18], [82, 34],
    [23, 52], [37, 61], [49, 44], [62, 56], [78, 49], [87, 64],
    [19, 73], [34, 80], [47, 76], [62, 82], [74, 72], [89, 84],
    [13, 41], [53, 35], [68, 40], [42, 88], [58, 68], [84, 23],
  ];

  const stepKinds = [
    ["measure", "light", "cleaning", "record"],
    ["diagnosis", "cleaning", "solvent", "drying"],
    ["fiber", "tint", "join", "press"],
    ["collate", "humidify", "press", "bind"],
  ];

  const paperImage = (className = "paper-field") =>
    `<img class="${className}" src="assets/site/paper-field.png" alt="多层边缘破损的蓝色纸页">`;

  const miniMetrics = (metrics) => `
    <div class="mini-metrics">
      ${metrics
        .map(([label, value]) => `<span><small>${label}</small><b>${value}</b></span>`)
        .join("")}
    </div>
  `;

  const callout = (className, text) =>
    `<span class="callout ${className}">${text}</span>`;

  const side = (step, actionMarkup = "", extra = "") => `
    <aside class="bench-side">
      <span class="step-kicker">Interactive operation</span>
      <h3>${step.headline}</h3>
      <p>${step.instruction}</p>
      ${actionMarkup}
      ${extra}
      ${miniMetrics(step.metrics)}
      <div class="lab-note">${step.tip}</div>
    </aside>
  `;

  const dustMarkup = (count = 24) =>
    dustPoints
      .slice(0, count)
      .map(
        ([left, top], index) =>
          `<i class="dust" data-dust="${index}" style="left:${left}%;top:${top}%"></i>`
      )
      .join("");

  const templates = {
    measure: (step) => `
      <div class="lab-workbench" data-interaction="measure">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          <div class="measure-readout">
            <span>测量长度<b data-measure-length>268.4 mm</b></span>
            <span>测量宽度<b data-measure-width>114.2 mm</b></span>
          </div>
          <div class="measure-ruler" data-measure-ruler tabindex="0" aria-label="可拖动的测量标尺">
            <span>0 — 240 mm</span>
          </div>
          ${callout("callout--a", "沿纸页自然边缘定位")}
          ${callout("callout--b", "记录破损区域的最大长度")}
          <span class="canvas-caption">Drag the ruler / 拖动标尺</span>
        </div>
        ${side(
          step,
          `<button class="lab-action primary" type="button" data-action="snap-ruler">吸附纸页边缘</button>`,
          `<div class="lab-note">拖动标尺时，数据会随位置轻微变化。</div>`
        )}
      </div>
    `,
    light: (step) => `
      <div class="lab-workbench" data-interaction="light">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          <button class="light-frame" type="button" data-action="toggle-light" aria-label="开启或关闭透光屏"></button>
          <i class="defect-dot" style="left:31%;top:31%"></i>
          <i class="defect-dot" style="left:58%;top:42%"></i>
          <i class="defect-dot" style="left:72%;top:64%"></i>
          <i class="defect-dot" style="left:43%;top:71%"></i>
          ${callout("callout--a", "内部纤维分布与薄弱区")}
          <span class="canvas-caption">Transmitted light / 透光观察</span>
        </div>
        ${side(
          step,
          `<button class="lab-action primary" type="button" data-action="toggle-light">开启透光屏</button>`,
          `<div class="lab-note">光点出现后，说明纸页内部的孔洞与纤维走向已显现。</div>`
        )}
      </div>
    `,
    cleaning: (step) => `
      <div class="lab-workbench" data-interaction="cleaning">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          ${dustMarkup()}
          <span class="brush-cursor" data-brush-cursor></span>
          ${callout("callout--a", "从内向外单向轻扫")}
          <span class="canvas-caption">Hold and sweep / 按住轻扫</span>
        </div>
        ${side(
          step,
          `<div class="dry-meter"><span>清洁度</span><i class="dry-meter__bar"><b data-clean-meter style="display:block;width:0;height:100%;background:var(--cyan);transition:width .4s ease"></b></i><b data-clean-count>0%</b></div>`,
          `<div class="lab-note">按住纸面缓慢移动，尘土颗粒会随刷子离开。</div>`
        )}
      </div>
    `,
    record: (step) => {
      const tags = [
        ["hole", "孔洞", "22%", "30%"],
        ["crack", "裂纹", "63%", "24%"],
        ["stain", "污渍", "72%", "66%"],
        ["fiber", "薄纤维", "39%", "76%"],
      ];
      return `
        <div class="lab-workbench" data-interaction="record">
          <div class="bench-canvas paper-canvas" data-canvas>
            ${paperImage()}
            ${tags
              .map(
                ([id, name, left, top], index) => `
                  <span class="marker" data-marker="${id}" style="left:${left};top:${top}">
                    ${String(index + 1).padStart(2, "0")}
                  </span>
                `
              )
              .join("")}
            ${callout("callout--a", "损伤编号与纸页位置一一对应")}
            <span class="canvas-caption">Condition atlas / 状态图谱</span>
          </div>
          ${side(
            step,
            `<div class="record-tags">
              ${tags
                .map(([id, name]) => `<button type="button" data-record="${id}">${name}</button>`)
                .join("")}
            </div>`,
            `<div class="lab-note">每标记一类损伤，右侧状态点会同步更新。</div>`
          )}
        </div>
      `;
    },
    diagnosis: (step) => `
      <div class="lab-workbench" data-interaction="diagnosis">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          <button class="stain" type="button" data-stain="dust" style="left:24%;top:27%"></button>
          <button class="stain" type="button" data-stain="mold" style="left:58%;top:44%;width:75px"></button>
          <button class="stain" type="button" data-stain="ink" style="left:66%;top:70%;width:64px"></button>
          ${callout("callout--a", "颗粒 / 霉斑 / 可溶污点")}
          <span class="canvas-caption">Identify the stain / 识别污渍</span>
        </div>
        ${side(
          step,
          `<button class="lab-action" type="button" data-action="scan-stains">弱光辅助观察</button>`,
          `<div class="lab-note">依次点击三处污渍，建立清洁处理清单。</div>`
        )}
      </div>
    `,
    solvent: (step) => `
      <div class="lab-workbench" data-interaction="solvent">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          <button class="stain" type="button" data-wet-stain="1" style="left:23%;top:33%;width:68px"></button>
          <button class="stain" type="button" data-wet-stain="2" style="left:57%;top:31%;width:80px"></button>
          <button class="stain" type="button" data-wet-stain="3" style="left:64%;top:68%;width:58px"></button>
          ${callout("callout--a", "先在边缘小面积试洁")}
          <span class="canvas-caption">Spot cleaning / 局部点洁</span>
        </div>
        ${side(
          step,
          `<div class="solvent-swatches">
            <button type="button" data-solvent="water"><i style="--swatch:#e1eff3"></i>去离子水</button>
            <button type="button" data-solvent="ethanol"><i style="--swatch:#e6e2d8"></i>低醇液</button>
            <button type="button" data-solvent="gel"><i style="--swatch:#d4e7df"></i>清洁凝胶</button>
          </div>`,
          `<div class="lab-note">先选择清洁液，再点击霉斑；三处处理完成即进入阴干。</div>`
        )}
      </div>
    `,
    drying: (step) => `
      <div class="lab-workbench" data-interaction="drying">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          <i class="mist-spot" style="left:26%;top:34%"></i>
          <i class="mist-spot" style="left:48%;top:42%"></i>
          <i class="mist-spot" style="left:68%;top:61%"></i>
          ${callout("callout--a", "低速通风 · 恒湿静置")}
          <span class="canvas-caption">Controlled drying / 控制干燥</span>
        </div>
        ${side(
          step,
          `<button class="lab-action primary" type="button" data-action="dry-wipe">翻页通风</button>
           <div class="dry-meter"><span>干燥进度</span><i class="dry-meter__bar"><b data-dry-meter style="display:block;width:0;height:100%;background:var(--cyan);transition:width .5s ease"></b></i><b data-dry-count>0%</b></div>`,
          `<div class="lab-note">连续完成三次通风，让纸页含水率缓慢下降。</div>`
        )}
      </div>
    `,
    fiber: (step) => `
      <div class="lab-workbench" data-interaction="fiber">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          <span class="fiber-preview" data-fiber-preview><i></i></span>
          ${callout("callout--a", "补纸纹理应与原纸同向")}
          <span class="canvas-caption">Fiber matching / 纤维选配</span>
        </div>
        ${side(
          step,
          `<div class="fiber-swatches">
            <button type="button" data-fiber="0" data-color="#e2ecec"><i style="--swatch:#e2ecec"></i>薄楮皮</button>
            <button type="button" data-fiber="1" data-color="#eadfc4"><i style="--swatch:#eadfc4"></i>宣纸</button>
            <button type="button" data-fiber="2" data-color="#d8e4e6"><i style="--swatch:#d8e4e6"></i>棉纤维</button>
          </div>
          <button class="lab-action primary" type="button" data-action="confirm-fiber">确认纤维样本</button>`,
          `<div class="lab-note">点击样本可在纸面上预览补纸色与纤维面积。</div>`
        )}
      </div>
    `,
    tint: (step) => `
      <div class="lab-workbench" data-interaction="tint">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          <span class="tint-patch"></span>
          ${callout("callout--a", "浅色逐层调整，避免色差扩大")}
          <span class="canvas-caption">Tone matching / 补纸调色</span>
        </div>
        ${side(
          step,
          `<input class="pressure-range" type="range" min="0" max="70" value="24" data-tint-range aria-label="补纸染色深浅">
           <button class="lab-action primary" type="button" data-action="confirm-tint">锁定染色</button>`,
          `<div class="lab-note">右侧补纸随滑杆变化，局部试色比整张浸染更安全。</div>`
        )}
      </div>
    `,
    join: (step) => `
      <div class="lab-workbench" data-interaction="join">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          <button class="patch-piece" type="button" data-patch-piece aria-label="选择补纸"></button>
          <button class="tear-zone" type="button" data-tear-zone aria-label="将补纸放入裂口"></button>
          ${callout("callout--a", "补纸边缘需细薄、纤维自然散开")}
          <span class="canvas-caption">Edge joining / 边缘搭接</span>
        </div>
        ${side(
          step,
          `<button class="lab-action" type="button" data-action="select-patch">选择补纸</button>`,
          `<div class="lab-note">先选择补纸，再点击裂口区域完成搭接。</div>`
        )}
      </div>
    `,
    press: (step) => `
      <div class="lab-workbench" data-interaction="press">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          <span class="press-plate"></span>
          ${callout("callout--a", "压力均匀 · 保护层隔离")}
          <span class="canvas-caption">Low-pressure pressing / 柔和压平</span>
        </div>
        ${side(
          step,
          `<div class="pressure-choice-row">
            <button class="pressure-choice" type="button" data-pressure="light">轻压</button>
            <button class="pressure-choice is-active" type="button" data-pressure="medium">适压</button>
            <button class="pressure-choice" type="button" data-pressure="heavy">重压</button>
          </div>
          <button class="lab-action primary" type="button" data-action="apply-press">施加压力</button>`,
          `<div class="lab-note">对有补纸与脆弱纤维的纸页，应优先选择均匀的适中压力。</div>`
        )}
      </div>
    `,
    collate: (step) => `
      <div class="lab-workbench" data-interaction="collate">
        <div class="bench-canvas paper-canvas" data-canvas>
          <div class="folio-stack" data-folio-stack>
            <i class="folio"></i><i class="folio"></i><i class="folio"></i>
          </div>
          ${callout("callout--a", "版心、页码、残存边缘共同确认顺序")}
          <span class="canvas-caption">Collation / 散页核对</span>
        </div>
        ${side(
          step,
          `<button class="lab-action primary" type="button" data-action="collate">收齐散页</button>`,
          `<div class="lab-note">点击后将散开的书页按版心顺序收拢，重建书帖关系。</div>`
        )}
      </div>
    `,
    humidify: (step) => `
      <div class="lab-workbench" data-interaction="humidify">
        <div class="bench-canvas paper-canvas" data-canvas>
          ${paperImage()}
          <i class="mist-spot" style="left:27%;top:29%"></i>
          <i class="mist-spot" style="left:51%;top:40%"></i>
          <i class="mist-spot" style="left:69%;top:61%"></i>
          ${callout("callout--a", "细雾 · 远距离 · 少量多次")}
          <span class="canvas-caption">Humidification / 微量加湿</span>
        </div>
        ${side(
          step,
          `<button class="lab-action primary" type="button" data-action="mist">释放细雾</button>
           <div class="dry-meter"><span>加湿进度</span><i class="dry-meter__bar"><b data-mist-meter style="display:block;width:0;height:100%;background:var(--cyan);transition:width .5s ease"></b></i><b data-mist-count>0 / 3</b></div>`,
          `<div class="lab-note">点击三次完成细雾处理，让卷曲纤维逐渐放松。</div>`
        )}
      </div>
    `,
    bind: (step) => `
      <div class="lab-workbench" data-interaction="bind">
        <div class="bench-canvas paper-canvas" data-canvas>
          <div class="binding-canvas"></div>
          <svg class="binding-thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline data-thread-points points="" fill="none" stroke="#272a86" stroke-width="1.2" vector-effect="non-scaling-stroke"></polyline>
          </svg>
          <button class="hole-node" type="button" data-hole="1" style="left:25%;top:24%">01</button>
          <button class="hole-node" type="button" data-hole="2" style="left:73%;top:28%">02</button>
          <button class="hole-node" type="button" data-hole="3" style="left:70%;top:72%">03</button>
          <button class="hole-node" type="button" data-hole="4" style="left:28%;top:68%">04</button>
          ${callout("callout--a", "线迹保持适度张力")}
          <span class="canvas-caption">Thread binding / 四眼线装</span>
        </div>
        ${side(
          step,
          `<button class="lab-action" type="button" data-action="reset-binding">重新穿线</button>`,
          `<div class="lab-note">按 01 → 02 → 03 → 04 的顺序点击装订孔。</div>`
        )}
      </div>
    `,
  };

  const interpolatePoints = (points) => {
    if (points.length < 2) return "";
    const result = [];
    for (let index = 0; index < points.length - 1; index += 1) {
      const current = points[index];
      const next = points[index + 1];
      result.push(`${current[0]},${current[1]}`);
      result.push(`${(current[0] + next[0]) / 2},${current[1]}`);
      result.push(`${(current[0] + next[0]) / 2},${next[1]}`);
    }
    result.push(`${points.at(-1)[0]},${points.at(-1)[1]}`);
    return result.join(" ");
  };

  const currentStep = () => modules[state.module].steps[state.step];
  const stepKey = () => `${state.module}:${state.step}`;
  const isComplete = () => state.completed.has(stepKey());

  const showToast = (message) => {
    window.clearTimeout(state.toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    state.toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  };

  const updateStepList = () => {
    stepIndex.innerHTML = modules[state.module].steps
      .map(
        (step, index) => `
          <li>
            <button
              class="${index === state.step ? "is-active" : ""} ${state.completed.has(`${state.module}:${index}`) ? "is-complete" : ""}"
              type="button"
              data-open-step="${index}"
              aria-current="${index === state.step ? "step" : "false"}"
            >
              <span class="step-no">0${index + 1}</span>
              <span class="step-name">
                <b>${step.title}</b>
                <small>${step.en}</small>
              </span>
              <i class="step-state" aria-hidden="true"></i>
            </button>
          </li>
        `
      )
      .join("");

    moduleSwitch.innerHTML = modules
      .map(
        (module, index) => `
          <button
            class="${index === state.module ? "is-active" : ""}"
            type="button"
            data-open-module="${index}"
            aria-label="打开模块 ${module.number} ${module.title}"
            aria-current="${index === state.module ? "step" : "false"}"
          >${module.number}</button>
        `
      )
      .join("");
  };

  const updateCompletionUI = () => {
    const complete = isComplete();
    const completionLabel = experience.querySelector("[data-completion-label]");
    const labStatus = experience.querySelector("[data-lab-status]");
    completionLabel.textContent = complete ? "步骤完成 ✓" : "等待完成";
    completionLabel.classList.toggle("is-complete", complete);
    labStatus.textContent = complete ? "记录已保存" : "等待操作";
  };

  const renderExperience = (moduleIndex = state.module, stepIndexValue = state.step, animate = true) => {
    window.clearTimeout(state.toastTimer);
    toast.classList.remove("is-visible");
    state.module = Math.max(0, Math.min(modules.length - 1, moduleIndex));
    const module = modules[state.module];
    state.step = Math.max(0, Math.min(module.steps.length - 1, stepIndexValue));
    const step = currentStep();
    const kind = stepKinds[state.module][state.step];

    experience.dataset.module = module.number;
    experience.setAttribute("aria-label", `${module.title}互动工作台`);
    intro.dataset.moduleNumber = module.number;
    experience.querySelector("[data-module-counter]").textContent = module.number;
    experience.querySelector("[data-module-title]").textContent = module.title;
    experience.querySelector("[data-module-en]").textContent = module.en;
    experience.querySelector("[data-module-desc]").textContent = module.description;
    experience.querySelector("[data-tool-name]").textContent = step.toolName;
    experience.querySelector("[data-tool-icon]").src = toolImages[step.tool];
    experience.querySelector("[data-progress-label]").textContent =
      `0${state.step + 1} / 0${module.steps.length}`;
    experience.style.setProperty("--step-index", state.step);
    workbench.innerHTML = templates[kind](step);
    state.solvent = null;
    state.selectedFiber = null;
    state.selectedPressure = kind === "press" ? "medium" : null;
    state.bindingStep = 0;
    updateStepList();
    updateCompletionUI();

    if (animate && !reduceMotion) {
      const panel = workbench.firstElementChild;
      panel.classList.remove("is-switching");
      requestAnimationFrame(() => panel.classList.add("is-switching"));
    }
    status.textContent = `${module.title}，第 ${state.step + 1} 步：${step.title}`;
  };

  const markComplete = (message = "本步骤已完成") => {
    const wasComplete = isComplete();
    state.completed.add(stepKey());
    updateStepList();
    updateCompletionUI();
    if (!wasComplete) {
      showToast(message);
    }
  };

  const setCurrentNav = (index) => {
    navButtons.forEach((button, buttonIndex) => {
      if (buttonIndex === index) {
        button.setAttribute("aria-current", "step");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  };

  const finishTransition = () => {
    state.transition = false;
    state.unlockAt = performance.now() + 380;
  };

  const goToScene = (nextIndex) => {
    if (
      nextIndex === state.currentScene ||
      nextIndex < 0 ||
      nextIndex > 2 ||
      state.transition ||
      performance.now() < state.unlockAt
    ) {
      return;
    }

    const outgoing = scenes[state.currentScene];
    const incoming = scenes[nextIndex];
    state.transition = true;
    outgoing.classList.remove("is-active");
    outgoing.classList.add("is-leaving");
    outgoing.setAttribute("aria-hidden", "true");
    state.currentScene = nextIndex;
    body.dataset.scene = String(nextIndex);
    setCurrentNav(nextIndex);

    requestAnimationFrame(() => {
      incoming.classList.add("is-active", "is-entering");
      incoming.setAttribute("aria-hidden", "false");
    });

    window.setTimeout(() => {
      outgoing.classList.remove("is-leaving");
      incoming.classList.remove("is-entering");
      finishTransition();
    }, reduceMotion ? 40 : 1050);

    if (nextIndex === 1) {
      scenes[1].classList.add("is-entering");
      window.setTimeout(() => scenes[1].classList.remove("is-entering"), 2300);
    }
  };

  const flyIntoWorkbench = (card, moduleIndex) => {
    const target = experience.querySelector("[data-fragment-target]");
    const source = card.querySelector("[data-fragment-source]") || card;
    const sourceRect = source.getBoundingClientRect();
    const flight = document.createElement("div");
    const image = document.createElement("img");

    state.transition = true;
    card.classList.add("is-selected");
    flight.className = `flying-fragment ${moduleIndex === 0 ? "" : "flying-card"}`;
    if (moduleIndex === 0) {
      image.src = "assets/site/card-01-blob.png";
    } else {
      image.src = `assets/site/card-0${moduleIndex + 1}.webp`;
      image.style.objectFit = "cover";
      image.style.border = "1px solid rgba(39,42,134,.2)";
    }
    image.alt = "";
    flight.append(image);
    Object.assign(flight.style, {
      left: `${sourceRect.left}px`,
      top: `${sourceRect.top}px`,
      width: `${sourceRect.width}px`,
      height: `${sourceRect.height}px`,
    });
    document.body.append(flight);

    scenes[1].classList.remove("is-active", "is-entering");
    scenes[1].classList.add("is-leaving");
    scenes[1].setAttribute("aria-hidden", "true");
    state.currentScene = 2;
    body.dataset.scene = "2";
    setCurrentNav(2);

    requestAnimationFrame(() => {
      experience.classList.add("is-active", "tools-enter");
      experience.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        const targetRect = target.getBoundingClientRect();
        Object.assign(flight.style, {
          left: `${targetRect.left}px`,
          top: `${targetRect.top}px`,
          width: `${targetRect.width}px`,
          height: `${targetRect.height}px`,
          transform: `rotate(${moduleIndex === 0 ? 326 : 6}deg) scale(.98)`,
        });
      });
    });

    window.setTimeout(() => {
      scenes[1].classList.remove("is-leaving");
      card.classList.remove("is-selected");
    }, 1100);

    window.setTimeout(() => {
      flight.remove();
      finishTransition();
    }, reduceMotion ? 40 : 1320);
  };

  const openModule = (moduleIndex, card = null) => {
    state.module = moduleIndex;
    state.step = 0;
    renderExperience(moduleIndex, 0, false);
    if (state.currentScene === 1 && card) {
      flyIntoWorkbench(card, moduleIndex);
      return;
    }
    if (state.currentScene === 2) {
      showToast(`已切换至 0${moduleIndex + 1} ${modules[moduleIndex].title}`);
      return;
    }
    goToScene(2);
  };

  const goToStep = (nextStep) => {
    if (nextStep < 0 || nextStep >= modules[state.module].steps.length) {
      if (nextStep >= modules[state.module].steps.length) {
        showToast(`${modules[state.module].title}模块已完成，可切换下一模块继续探索`);
      }
      return;
    }
    renderExperience(state.module, nextStep);
  };

  const markStainFound = (element) => {
    if (!element || element.classList.contains("is-found")) return;
    element.classList.add("is-found");
    const found = workbench.querySelectorAll(".stain.is-found").length;
    if (found >= workbench.querySelectorAll(".stain").length) {
      markComplete("污渍识别完成，已生成处理建议");
    }
  };

  const wipeDust = (canvas, clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    let cleaned = 0;
    canvas.querySelectorAll(".dust:not(.is-cleaned)").forEach((dust) => {
      const dustRect = dust.getBoundingClientRect();
      const centerX = dustRect.left + dustRect.width / 2;
      const centerY = dustRect.top + dustRect.height / 2;
      if (Math.hypot(centerX - clientX, centerY - clientY) < 44) {
        dust.classList.add("is-cleaned");
      }
    });
    cleaned = canvas.querySelectorAll(".dust.is-cleaned").length;
    const total = canvas.querySelectorAll(".dust").length;
    const percent = Math.round((cleaned / total) * 100);
    const meter = workbench.querySelector("[data-clean-meter]");
    const count = workbench.querySelector("[data-clean-count]");
    if (meter) meter.style.width = `${percent}%`;
    if (count) count.textContent = `${percent}%`;
    if (percent >= 76) markComplete("纸面尘土已清洁到安全范围");
  };

  workbench.addEventListener("pointerdown", (event) => {
    const canvas = event.target.closest("[data-canvas]");
    if (!canvas) return;

    if (workbench.querySelector('[data-interaction="measure"]') && event.target.closest("[data-measure-ruler]")) {
      const ruler = event.target.closest("[data-measure-ruler]");
      const rect = canvas.getBoundingClientRect();
      state.drag = {
        type: "measure",
        pointerId: event.pointerId,
        offsetX: event.clientX - rect.left - ruler.offsetLeft,
        offsetY: event.clientY - rect.top - ruler.offsetTop,
      };
      ruler.classList.add("is-dragging");
      ruler.setPointerCapture?.(event.pointerId);
      event.preventDefault();
      return;
    }

    if (workbench.querySelector('[data-interaction="cleaning"]')) {
      state.drag = { type: "clean", pointerId: event.pointerId };
      canvas.classList.add("is-brushing");
      const cursor = canvas.querySelector("[data-brush-cursor]");
      if (cursor) {
        cursor.style.left = `${event.clientX - canvas.getBoundingClientRect().left}px`;
        cursor.style.top = `${event.clientY - canvas.getBoundingClientRect().top}px`;
      }
      wipeDust(canvas, event.clientX, event.clientY);
      canvas.setPointerCapture?.(event.pointerId);
    }
  });

  workbench.addEventListener("pointermove", (event) => {
    const canvas = event.target.closest("[data-canvas]");
    if (!canvas || !state.drag) return;
    const rect = canvas.getBoundingClientRect();

    if (state.drag.type === "measure") {
      const ruler = canvas.querySelector("[data-measure-ruler]");
      const x = Math.max(0, Math.min(rect.width - ruler.offsetWidth, event.clientX - rect.left - state.drag.offsetX));
      const y = Math.max(0, Math.min(rect.height - ruler.offsetHeight, event.clientY - rect.top - state.drag.offsetY));
      ruler.style.left = `${x}px`;
      ruler.style.top = `${y}px`;
      ruler.style.transform = `rotate(${Math.round(-7 + (x / rect.width - 0.2) * 12)}deg)`;
      const length = 185 + Math.round((x / rect.width) * 84);
      const width = 89 + Math.round((y / rect.height) * 35);
      workbench.querySelector("[data-measure-length]").textContent = `${length}.4 mm`;
      workbench.querySelector("[data-measure-width]").textContent = `${width}.2 mm`;
    }

    if (state.drag.type === "clean") {
      const cursor = canvas.querySelector("[data-brush-cursor]");
      if (cursor) {
        cursor.style.left = `${event.clientX - rect.left}px`;
        cursor.style.top = `${event.clientY - rect.top}px`;
      }
      wipeDust(canvas, event.clientX, event.clientY);
    }
  });

  const stopPointer = () => {
    workbench.querySelectorAll(".measure-ruler").forEach((ruler) => ruler.classList.remove("is-dragging"));
    workbench.querySelectorAll(".paper-canvas").forEach((canvas) => canvas.classList.remove("is-brushing"));
    if (state.drag?.type === "measure") {
      markComplete("尺寸测量完成，已记录最大破损范围");
    }
    state.drag = null;
  };

  workbench.addEventListener("pointerup", stopPointer);
  workbench.addEventListener("pointercancel", stopPointer);

  workbench.addEventListener("input", (event) => {
    if (event.target.matches("[data-tint-range]")) {
      const patch = workbench.querySelector(".tint-patch");
      if (patch) patch.style.setProperty("--tint", String(Number(event.target.value) / 100));
    }
  });

  workbench.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    const canvas = event.target.closest("[data-canvas]");

    if (action === "snap-ruler") {
      const ruler = workbench.querySelector("[data-measure-ruler]");
      if (ruler) {
        ruler.style.left = "13%";
        ruler.style.top = "39%";
        ruler.style.transform = "rotate(-7deg)";
      }
      markComplete("标尺已吸附纸页边缘");
    }

    if (action === "toggle-light") {
      const paperCanvas = workbench.querySelector(".paper-canvas");
      const lit = paperCanvas.classList.toggle("is-lit");
      workbench.querySelectorAll('.lab-action[data-action="toggle-light"]').forEach((button) => {
        button.textContent = lit ? "关闭透光屏" : "开启透光屏";
      });
      if (lit) markComplete("透光检查完成，内部损伤点已显影");
    }

    if (action === "scan-stains") {
      workbench.querySelectorAll(".stain").forEach((stain) => stain.classList.add("is-found"));
      markComplete("辅助识别完成，三处污渍已登记");
    }

    if (action === "confirm-fiber") {
      if (state.selectedFiber === null) {
        showToast("请先选择一种补纸纤维样本");
        return;
      }
      markComplete("纤维样本已确认，可用于局部修补");
    }

    if (action === "confirm-tint") {
      markComplete("补纸色调已锁定，可进入边缘搭接");
    }

    if (action === "select-patch") {
      workbench.querySelector("[data-patch-piece]")?.classList.add("is-selected");
      showToast("补纸已拿起，现在点击裂口区域");
    }

    if (action === "apply-press") {
      workbench.querySelector(".paper-canvas")?.classList.add("is-pressed");
      const pressure = state.selectedPressure || "medium";
      if (pressure === "heavy") {
        showToast("重压可能造成补纸边缘压痕，已改用均匀适压");
      }
      markComplete("压平完成，纸页结构已稳定");
    }

    if (action === "collate") {
      workbench.querySelector("[data-folio-stack]")?.classList.add("is-collated");
      markComplete("散页已按版心顺序收齐");
    }

    if (action === "reset-binding") {
      state.bindingStep = 0;
      workbench.querySelectorAll(".hole-node").forEach((hole) => hole.classList.remove("is-done"));
      workbench.querySelector("[data-thread-points]")?.setAttribute("points", "");
      showToast("穿线已重置，请从 01 开始");
    }

    if (event.target.closest("[data-open-step]")) {
      goToStep(Number(event.target.closest("[data-open-step]").dataset.openStep));
      return;
    }

    if (event.target.closest("[data-open-module]")) {
      const nextModule = Number(event.target.closest("[data-open-module]").dataset.openModule);
      state.module = nextModule;
      renderExperience(nextModule, 0);
      return;
    }

    if (event.target.closest("[data-prev-step]")) {
      if (state.step > 0) goToStep(state.step - 1);
      return;
    }

    if (event.target.closest("[data-next-step]")) {
      goToStep(state.step + 1);
      return;
    }

    const recordButton = event.target.closest("[data-record]");
    if (recordButton) {
      const id = recordButton.dataset.record;
      recordButton.classList.add("is-done");
      workbench.querySelector(`[data-marker="${id}"]`)?.classList.add("is-visible");
      const found = workbench.querySelectorAll(".record-tags .is-done").length;
      if (found === 4) markComplete("勘察档案已完成，四类损伤均有记录");
    }

    const stain = event.target.closest("[data-stain]");
    if (stain) markStainFound(stain);

    const solvent = event.target.closest("[data-solvent]");
    if (solvent) {
      state.solvent = solvent.dataset.solvent;
      workbench.querySelectorAll("[data-solvent]").forEach((button) => {
        button.classList.toggle("is-active", button === solvent);
      });
    }

    const wetStain = event.target.closest("[data-wet-stain]");
    if (wetStain) {
      if (!state.solvent) {
        showToast("请先选择一种局部清洁液");
        return;
      }
      wetStain.classList.add("is-found");
      wetStain.style.background = "rgba(105,192,231,.3)";
      const found = workbench.querySelectorAll("[data-wet-stain].is-found").length;
      if (found === 3) markComplete("局部点洁完成，进入受控干燥");
    }

    const fiber = event.target.closest("[data-fiber]");
    if (fiber) {
      state.selectedFiber = fiber.dataset.fiber;
      workbench.querySelectorAll("[data-fiber]").forEach((button) => {
        button.classList.toggle("is-active", button === fiber);
      });
      const preview = workbench.querySelector("[data-fiber-preview]");
      if (preview) {
        preview.classList.add("is-visible");
        preview.style.setProperty("--fiber-color", fiber.dataset.color);
        preview.querySelector("i").style.background = fiber.dataset.color;
      }
    }

    if (event.target.closest("[data-patch-piece]")) {
      event.target.closest("[data-patch-piece]").classList.add("is-selected");
      showToast("补纸已选中，请点击裂口完成搭接");
    }

    const tearZone = event.target.closest("[data-tear-zone]");
    if (tearZone) {
      const patch = workbench.querySelector("[data-patch-piece]");
      if (!patch?.classList.contains("is-selected")) {
        showToast("请先拿起左侧的补纸");
        return;
      }
      tearZone.classList.add("is-repaired");
      patch.style.opacity = "0";
      markComplete("补纸边缘已搭接，等待干燥定形");
    }

    const pressureChoice = event.target.closest("[data-pressure]");
    if (pressureChoice) {
      state.selectedPressure = pressureChoice.dataset.pressure;
      workbench.querySelectorAll("[data-pressure]").forEach((button) => {
        button.classList.toggle("is-active", button === pressureChoice);
      });
    }

    if (action === "dry-wipe") {
      const current = Number(workbench.dataset.dry || 0) + 1;
      workbench.dataset.dry = String(current);
      const percent = Math.min(100, current * 34);
      const meter = workbench.querySelector("[data-dry-meter]");
      const count = workbench.querySelector("[data-dry-count]");
      if (meter) meter.style.width = `${percent}%`;
      if (count) count.textContent = `${percent}%`;
      const spots = workbench.querySelectorAll(".mist-spot");
      spots.forEach((spot, index) => spot.classList.toggle("is-visible", index < current));
      const paper = workbench.querySelector(".paper-field");
      paper.style.transform = `rotate(${current % 2 === 0 ? -0.6 : 0.6}deg)`;
      if (current >= 3) {
        paper.style.transform = "none";
        markComplete("受控干燥完成，纸页含水率已进入安全范围");
      }
    }

    if (action === "mist") {
      const current = Number(workbench.dataset.mist || 0) + 1;
      workbench.dataset.mist = String(current);
      const spots = workbench.querySelectorAll(".mist-spot");
      spots.forEach((spot, index) => spot.classList.toggle("is-visible", index < current));
      const meter = workbench.querySelector("[data-mist-meter]");
      const count = workbench.querySelector("[data-mist-count]");
      if (meter) meter.style.width = `${Math.min(100, current * 34)}%`;
      if (count) count.textContent = `${Math.min(3, current)} / 3`;
      if (current >= 3) markComplete("微量加湿完成，纸纤维已逐渐舒展");
    }

    const hole = event.target.closest("[data-hole]");
    if (hole) {
      const expected = state.bindingStep + 1;
      if (Number(hole.dataset.hole) !== expected) {
        showToast(`请按顺序点击：下一个是 0${expected}`);
        return;
      }
      hole.classList.add("is-done");
      state.bindingStep += 1;
      const points = [
        [25, 24], [73, 28], [70, 72], [28, 68],
      ].slice(0, state.bindingStep);
      workbench.querySelector("[data-thread-points]")?.setAttribute("points", interpolatePoints(points));
      if (state.bindingStep === 4) markComplete("四眼线装复原完成，书帖结构已稳定");
    }

    if (canvas && !event.target.closest("button")) {
      return;
    }
  });

  experience.addEventListener("click", (event) => {
    const stepButton = event.target.closest("[data-open-step]");
    if (stepButton) {
      goToStep(Number(stepButton.dataset.openStep));
      return;
    }

    const moduleButton = event.target.closest("[data-open-module]");
    if (moduleButton) {
      renderExperience(Number(moduleButton.dataset.openModule), 0);
      return;
    }

    if (event.target.closest("[data-prev-step]")) {
      if (state.step > 0) goToStep(state.step - 1);
      return;
    }

    if (event.target.closest("[data-next-step]")) {
      goToStep(state.step + 1);
    }
  });

  document.addEventListener("click", (event) => {
    const navigation = event.target.closest("[data-go]");
    if (navigation) {
      goToScene(Number(navigation.dataset.go));
      return;
    }

    const card = event.target.closest(".process-card");
    if (card && state.currentScene === 1) {
      const moduleIndex = Number(card.dataset.step);
      openModule(moduleIndex, card);
    }
  });

  const canNavigateWheel = () =>
    !state.transition && performance.now() >= state.unlockAt;

  site.addEventListener(
    "wheel",
    (event) => {
      if (!canNavigateWheel()) return;
      if (state.currentScene === 0 && event.deltaY > 20) {
        goToScene(1);
      } else if (state.currentScene === 1 && event.deltaY > 24) {
        showToast("点击任一模块进入互动工作台");
      } else if (state.currentScene === 2) {
        if (event.deltaY > 38) goToStep(state.step + 1);
        if (event.deltaY < -38) {
          if (state.step > 0) goToStep(state.step - 1);
          else goToScene(1);
        }
      }
    },
    { passive: true }
  );

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.currentScene > 0) {
      goToScene(state.currentScene === 2 ? 1 : 0);
      return;
    }

    if (state.currentScene === 2) {
      if (event.key === "ArrowRight") goToStep(state.step + 1);
      if (event.key === "ArrowLeft") goToStep(state.step - 1);
      return;
    }

    if ((event.key === "ArrowDown" || event.key === "PageDown") && state.currentScene === 0) {
      event.preventDefault();
      goToScene(1);
    }
  });

  site.addEventListener(
    "touchstart",
    (event) => {
      state.touchStartX = event.changedTouches[0].clientX;
      state.touchStartY = event.changedTouches[0].clientY;
    },
    { passive: true }
  );

  site.addEventListener(
    "touchend",
    (event) => {
      if (state.touchStartX === null || state.touchStartY === null) return;
      const deltaX = state.touchStartX - event.changedTouches[0].clientX;
      const deltaY = state.touchStartY - event.changedTouches[0].clientY;
      state.touchStartX = null;
      state.touchStartY = null;
      if (Math.abs(deltaX) < 56 && Math.abs(deltaY) < 56) return;

      if (state.currentScene === 0 && deltaY > 0) {
        goToScene(1);
      } else if (state.currentScene === 1 && deltaY > 0) {
        showToast("点击任一模块进入互动工作台");
      } else if (state.currentScene === 2) {
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
          goToStep(state.step + (deltaX > 0 ? 1 : -1));
        } else if (deltaY < 0) {
          if (state.step > 0) goToStep(state.step - 1);
          else goToScene(1);
        }
      }
    },
    { passive: true }
  );

  renderExperience(0, 0, false);
  setCurrentNav(0);
  experience.setAttribute("aria-hidden", "true");
})();
