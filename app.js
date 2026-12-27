(function () {
  "use strict";

  var serviceDetails = {
    chatbi: {
      title: "企业私有化智能问数（ChatBI）",
      desc: "基于开源底座 DataPilot 定制，直连企业 PostgreSQL / MySQL / DuckDB，解决传统查数依赖写 SQL 与敏感数据不敢上公网的痛点。",
      items: [
        "自然语言问数 + Schema/业务口径混合召回 + 失败自动反思修正（≤2 次）",
        "sqlglot 语法树拦截危险语句、屏蔽敏感列、自动注入租户行级过滤",
        "支持内网 vLLM 部署（Prefix Caching 降延迟）与 Docker Compose 一键交付"
      ]
    },
    rag: {
      title: "知识库 RAG 调优与本地合同审查",
      desc: "专治企业知识库查不准、幻觉重以及涉密文档不敢上传云端的问题，附带可量化的离线评测报告。",
      items: [
        "PDF / DOCX 复杂文档解析 + BGE-M3 + BM25 混合召回 + RRF / Reranker 精排",
        "证据不足强转人工与越界引用自动剥离，输出带原文编号的可溯源答案",
        "可选本地离线合同初筛与 Word 底层 XML 精准批注，不破坏原合同排版"
      ]
    },
    agent: {
      title: "业务流 Multi-Agent / MCP / ComfyUI 定制",
      desc: "将重复性运营、客服、选品补货或内容生产流程改造为可控多智能体，核心写操作均支持人工审批挂起与恢复。",
      items: [
        "基于 LangGraph / Dify / 官方 MCP SDK 2.x 对接企业现有 ERP、数据库与 API",
        "高风险写动作触发 HITL interrupt() 落盘挂起，支持提交人 ≠ 审批人复核",
        "可串联 ComfyUI 文生图/短视频工作流、状态持久化与完整审计日志"
      ]
    },
    mvp: {
      title: "全栈 MVP / POC 原型与多模态小单",
      desc: "面向需要快速验证商业想法、高校科研原型或工业视觉验证的团队，3–7 天交付可真实演示与部署的完整闭环。",
      items: [
        "FastAPI + Vue 3 / Next.js / Streamlit 全栈开发与流式交互（SSE / NDJSON）",
        "支持 OpenCV、YOLO11n、异常检测热力图、OCR / VLM 或 Qwen3-ASR 集成",
        "交付清晰源码、环境变量说明、Docker 部署脚本与核心自动化冒烟测试"
      ]
    }
  };

  var compareViews = {
    security: {
      dpHead: "DataPilot 生产方案：AST 语法树强拦截 + 内网闭环",
      dpStat: "留出集 25/25 (100%)",
      dpDesc: "不靠 Prompt 祈祷模型听话，用确定性代码解析每一条生成的 SQL，强制注入租户隔离条件并剥离敏感字段。",
      dpCode: "# sqlglot AST 语法层强校验思路\n1. 仅放行 SELECT，直接拒绝 DROP / UPDATE / DELETE / UNION 越权\n2. 自动扫描敏感列清单，命中即屏蔽或脱敏\n3. 向查询 AST 自动注入 WHERE tenant_id = :current_tenant\n4. /health/llm 代码层强校验内网地址，明细不发往公网模型",
      baseHead: "常规套壳 ChatBI 的常见翻车点",
      baseStat: "仅靠 Prompt 约束",
      baseList: [
        "通过提示词要求“只能查当前部门数据”，极易被诱导绕过导致越权查全表。",
        "直接把查询结果明细回传公网商用 API 做总结，法务与信息安全评审直接打回。",
        "缺少 Golden SQL 飞轮与自动化回归测试，一改表结构全线报错。"
      ]
    },
    accuracy: {
      dpHead: "DataPilot 生产方案：口径混合召回 + 失败反思修正",
      dpStat: "后端 307 项测试全绿",
      dpDesc: "通过 LangGraph 编排意图分流、外键自动补全、高基数口语值链接，执行报错自动反思修正（≤2 次）并沉淀 Golden SQL。",
      dpCode: "# LangGraph 问数闭环节点\n意图分流 -> Schema / 业务口径混合召回 + 外键自动补全\n         -> 高基数口语值链接（如简称映射真实枚举值）\n         -> SQL 生成 -> AST 校验 -> 执行失败反思修正 (<= 2次)\n         -> 同快照严格对平归因分析",
      baseHead: "常规套壳 ChatBI 的常见翻车点",
      baseStat: "高频 SQL 幻觉",
      baseList: [
        "把上百张表一次性塞进上下文，模型乱拼不存在的字段名与错误 JOIN。",
        "业务口语词（如“华东大区”“爆款”）和数据库真实枚举值对不上，查出空结果。",
        "各部门指标口径未统一，同一问题问两次给出两个对不平的数字。"
      ]
    },
    latency: {
      dpHead: "DataPilot 生产方案：动静分离 Prefix Caching + 缓存路由",
      dpStat: "显著降低 TTFT 与成本",
      dpDesc: "固化静态 Schema 前缀，充分复用内网 vLLM KV Cache；配合大小模型分层路由与 Redis 缓存，兼顾响应速度与显存成本。",
      dpCode: "# 内网 GPU 推理与成本管控\n[固定 System + 固化 Schema 前缀] -> 命中 vLLM Prefix Caching\n[动态用户问题 + 检索片段]      -> 仅增量计算\n[高频标准查询]                 -> Redis 缓存直出，零 Token 消耗",
      baseHead: "常规套壳 ChatBI 的常见翻车点",
      baseStat: "首字延迟高、账单失控",
      baseList: [
        "每次提问都重算冗长表结构提示词，首字响应等待 10 秒以上，业务人员弃用。",
        "简单查数和复杂归因全走最贵旗舰模型，月度 Token 费用超出预期。",
        "缺乏流式输出与超时重试策略，并发一高直接阻塞前端工作台。"
      ]
    }
  };

  function formatMoney(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // Service row switcher
  var rows = document.querySelectorAll("#service-rows tr[data-service]");
  var previewTitle = document.getElementById("preview-title");
  var previewDesc = document.getElementById("preview-desc");
  var previewItems = document.getElementById("preview-items");

  function selectService(key) {
    var data = serviceDetails[key];
    if (!data) return;
    rows.forEach(function (row) {
      row.classList.toggle("is-active", row.getAttribute("data-service") === key);
    });
    previewTitle.textContent = data.title;
    previewDesc.textContent = data.desc;
    previewItems.innerHTML = "";
    data.items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      previewItems.appendChild(li);
    });
  }

  rows.forEach(function (row) {
    row.addEventListener("click", function () {
      selectService(row.getAttribute("data-service"));
    });
    row.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectService(row.getAttribute("data-service"));
      }
    });
  });

  // DataPilot compare switcher
  var compareBtns = document.querySelectorAll(".switch-btn[data-compare]");
  var dpHead = document.getElementById("dp-head");
  var dpStat = document.getElementById("dp-stat");
  var dpDesc = document.getElementById("dp-desc");
  var dpCode = document.getElementById("dp-code");
  var baseHead = document.getElementById("base-head");
  var baseStat = document.getElementById("base-stat");
  var baseList = document.getElementById("base-list");

  function selectCompare(key) {
    var data = compareViews[key];
    if (!data) return;
    compareBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-compare") === key));
    });
    dpHead.textContent = data.dpHead;
    dpStat.textContent = data.dpStat;
    dpDesc.textContent = data.dpDesc;
    dpCode.textContent = data.dpCode;
    baseHead.textContent = data.baseHead;
    baseStat.textContent = data.baseStat;
    baseList.innerHTML = "";
    data.baseList.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      baseList.appendChild(li);
    });
  }

  compareBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectCompare(btn.getAttribute("data-compare"));
    });
  });

  // Interactive Scope Estimator
  var checkboxes = document.querySelectorAll("#estimator-options input[type='checkbox']");
  var estPrice = document.getElementById("est-price");
  var estDays = document.getElementById("est-days");
  var copyBriefBtn = document.getElementById("copy-brief-btn");
  var mailtoBriefLink = document.getElementById("mailto-brief-link");
  var directEmailBtn = document.getElementById("direct-email-btn");
  var briefFeedback = document.getElementById("brief-feedback");
  var currentBriefText = "";

  function updateEstimate() {
    var minPrice = 0;
    var maxPrice = 0;
    var minDays = 0;
    var maxDays = 0;
    var selected = [];

    checkboxes.forEach(function (box) {
      if (box.checked) {
        minPrice += Number(box.getAttribute("data-min")) || 0;
        maxPrice += Number(box.getAttribute("data-max")) || 0;
        minDays += Number(box.getAttribute("data-days-min")) || 0;
        maxDays += Number(box.getAttribute("data-days-max")) || 0;
        selected.push(box.getAttribute("data-label"));
      }
    });

    if (selected.length === 0) {
      estPrice.textContent = "请至少勾选 1 项模块";
      estDays.textContent = "预估交付周期：按需评估（支持 3–7 天最小原型验证）";
      currentBriefText = "你好郑梓豪，我有一个 AI / 全栈定制开发需求想预约 15 分钟技术可行性评估。\n业务场景：\n期望上线时间：";
    } else {
      // Multi-module efficiency adjustment when combining >=3 modules
      if (selected.length >= 3) {
        minDays = Math.max(5, Math.round(minDays * 0.85));
        maxDays = Math.max(10, Math.round(maxDays * 0.85));
      }
      estPrice.textContent = formatMoney(minPrice) + " – " + formatMoney(maxPrice) + " 元";
      estDays.textContent = "预估交付周期：" + minDays + " – " + maxDays + " 个工作日（可先交付首周可运行 Demo）";
      currentBriefText =
        "你好郑梓豪，通过你的接单主页生成了一份初步需求评估单，想预约 15 分钟沟通：\n" +
        "【意向模块】\n- " + selected.join("\n- ") + "\n" +
        "【页面参考估算】" + formatMoney(minPrice) + " – " + formatMoney(maxPrice) + " 元（约 " + minDays + "–" + maxDays + " 个工作日）\n" +
        "【补充业务场景与期望上线时间】\n";
    }

    var mailHref =
      "mailto:3585428314z@gmail.com?subject=" +
      encodeURIComponent("AI / 全栈项目合作评估") +
      "&body=" +
      encodeURIComponent(currentBriefText);
    mailtoBriefLink.setAttribute("href", mailHref);
    if (directEmailBtn) {
      directEmailBtn.setAttribute("href", mailHref);
    }
  }

  checkboxes.forEach(function (box) {
    box.addEventListener("change", updateEstimate);
  });
  updateEstimate();

  function copyText(text, feedbackEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        feedbackEl.textContent = okMsg;
      }).catch(function () {
        fallbackCopy(text, feedbackEl, okMsg);
      });
    } else {
      fallbackCopy(text, feedbackEl, okMsg);
    }
  }

  function fallbackCopy(text, feedbackEl, okMsg) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      feedbackEl.textContent = okMsg;
    } catch (err) {
      feedbackEl.textContent = "浏览器未允许剪贴板写入，请手动复制联系方式。";
    }
    document.body.removeChild(area);
  }

  copyBriefBtn.addEventListener("click", function () {
    copyText(currentBriefText, briefFeedback, "已复制需求评估单，可直接粘贴到微信或邮件发送。");
  });

  var contactFeedback = document.getElementById("contact-feedback");
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-copy");
      copyText(val, contactFeedback, "已复制：" + val);
    });
  });
})();
