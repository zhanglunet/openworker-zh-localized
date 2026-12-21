export const repoReport = {
  "generatedAt": "2026-12-21T01:14:27Z",
  "branch": "main",
  "head": "e6b2afe8950fec5c0500efadc8178c7db46a42a1",
  "shortHead": "e6b2afe8",
  "totalFiles": 3008,
  "byExt": [
    {
      "name": "py",
      "count": 769
    },
    {
      "name": "rs",
      "count": 436
    },
    {
      "name": "json",
      "count": 313
    },
    {
      "name": "md",
      "count": 308
    },
    {
      "name": "mjs",
      "count": 273
    },
    {
      "name": "ts",
      "count": 254
    },
    {
      "name": "tsx",
      "count": 196
    },
    {
      "name": "png",
      "count": 52
    },
    {
      "name": "svg",
      "count": 51
    },
    {
      "name": "[none]",
      "count": 40
    },
    {
      "name": "js",
      "count": 38
    },
    {
      "name": "jsonl",
      "count": 37
    },
    {
      "name": "yaml",
      "count": 33
    },
    {
      "name": "css",
      "count": 27
    },
    {
      "name": "toml",
      "count": 25
    },
    {
      "name": "html",
      "count": 24
    },
    {
      "name": "yml",
      "count": 20
    },
    {
      "name": "sh",
      "count": 16
    }
  ],
  "byTopDir": [
    {
      "name": "harness",
      "count": 920
    },
    {
      "name": "tests",
      "count": 654
    },
    {
      "name": "surfaces",
      "count": 466
    },
    {
      "name": "coworker",
      "count": 309
    },
    {
      "name": "docs",
      "count": 252
    },
    {
      "name": "deploy",
      "count": 160
    },
    {
      "name": "scripts",
      "count": 61
    },
    {
      "name": "docs-site",
      "count": 42
    },
    {
      "name": "website",
      "count": 36
    },
    {
      "name": "skills",
      "count": 31
    },
    {
      "name": "packaging",
      "count": 17
    },
    {
      "name": ".github",
      "count": 16
    },
    {
      "name": "role-packs",
      "count": 11
    },
    {
      "name": "ui-mocks",
      "count": 6
    },
    {
      "name": "skill-eval",
      "count": 4
    },
    {
      "name": "stt",
      "count": 4
    },
    {
      "name": "releases",
      "count": 3
    },
    {
      "name": ".claude",
      "count": 1
    },
    {
      "name": ".dockerignore",
      "count": 1
    },
    {
      "name": ".gitattributes",
      "count": 1
    },
    {
      "name": ".gitignore",
      "count": 1
    },
    {
      "name": "BUILD_LOG.md",
      "count": 1
    },
    {
      "name": "CONTRIBUTING.md",
      "count": 1
    },
    {
      "name": "LICENSE",
      "count": 1
    },
    {
      "name": "openworker-zh-test-report.md",
      "count": 1
    },
    {
      "name": "openworker-zh.default.json",
      "count": 1
    },
    {
      "name": "pyproject.toml",
      "count": 1
    },
    {
      "name": "README.en.md",
      "count": 1
    },
    {
      "name": "README.md",
      "count": 1
    },
    {
      "name": "SECURITY.md",
      "count": 1
    },
    {
      "name": "start-openworker-gui.sh",
      "count": 1
    },
    {
      "name": "start-openworker-server.sh",
      "count": 1
    },
    {
      "name": "uv.lock",
      "count": 1
    }
  ],
  "highlights": [
    {
      "title": "桌面壳",
      "files": [
        "surfaces/gui/src-tauri/src/lib.rs",
        "surfaces/gui/src-tauri/tauri.conf.json"
      ],
      "summary": "Tauri 负责启动窗口、托盘、原生权限、语音输入、更新检查和 Python sidecar 生命周期。"
    },
    {
      "title": "前端工作台",
      "files": [
        "surfaces/gui/src/App.tsx",
        "surfaces/gui/src/api.ts",
        "surfaces/gui/src/components"
      ],
      "summary": "React 工作台承载会话、审批、收件箱、连接器、模型配置、产物和实时事件流。"
    },
    {
      "title": "本地服务",
      "files": [
        "coworker/server/app.py",
        "coworker/server/manager.py"
      ],
      "summary": "FastAPI sidecar 暴露 REST 与 WebSocket，集中协调会话、任务、审计、自动化和持久化。"
    },
    {
      "title": "Agent 运行核心",
      "files": [
        "coworker/engine.py",
        "coworker/permissions.py",
        "coworker/tools",
        "coworker/providers"
      ],
      "summary": "TurnEngine、PermissionEngine、工具注册表和 ProviderRouter 组成 model-tool 循环。"
    },
    {
      "title": "连接器与 MCP",
      "files": [
        "coworker/connectors",
        "coworker/mcp",
        "surfaces/gui/src/connectors"
      ],
      "summary": "内置连接器、MCP server 管理和 OAuth/账户视图把外部系统接入本地运行时。"
    },
    {
      "title": "中文站与发布物",
      "files": [
        "website",
        "docs",
        "releases"
      ],
      "summary": "中文站、架构信息图、源码分析、日志周报和 macOS DMG 下载入口随仓库维护。"
    }
  ],
  "architectureFlow": [
    "用户目标",
    "React/Tauri 工作台",
    "FastAPI sidecar",
    "SessionManager",
    "TurnEngine",
    "ProviderRouter",
    "模型",
    "工具/MCP/连接器",
    "权限与审计",
    "交付物"
  ],
  "runtimeFlow": [
    "下载 DMG 或源码启动",
    "Tauri/浏览器加载 GUI",
    "sidecar 选择端口并生成 token",
    "GUI 通过 REST/WebSocket 连接本地服务",
    "用户发起目标与上下文",
    "模型提出计划与工具调用",
    "权限系统判断风险与批准策略",
    "工具结果写入会话、审计、Inbox 或文件",
    "最终结果返回用户"
  ],
  "apiGroups": [
    {
      "name": "健康与启动",
      "examples": [
        "/v1/health",
        "WebSocket /ws/events"
      ]
    },
    {
      "name": "会话",
      "examples": [
        "/v1/sessions",
        "/ws/session/{sessionId}"
      ]
    },
    {
      "name": "模型提供商",
      "examples": [
        "/v1/providers",
        "/v1/providers/models"
      ]
    },
    {
      "name": "连接器",
      "examples": [
        "/v1/connectors/*",
        "OAuth 状态轮询"
      ]
    },
    {
      "name": "MCP",
      "examples": [
        "/v1/mcp/*",
        "stdio / streamable-http server"
      ]
    },
    {
      "name": "自动化与 Inbox",
      "examples": [
        "/v1/automations/*",
        "/v1/inbox/*"
      ]
    },
    {
      "name": "本地文件与产物",
      "examples": [
        "文件工具",
        "目录授权",
        "产物预览"
      ]
    }
  ],
  "enterpriseLayers": [
    {
      "layer": "模型层 · 私有模型",
      "grade": "配置级",
      "summary": "Provider 注册表内置 Custom（OpenAI 兼容 base_url）与 Ollama 构建器，企业 vLLM/网关的端点、端口与模型版本直接配置接入；模型能力在能力矩阵登记。",
      "files": [
        "coworker/providers/registry.py",
        "coworker/providers/matrix.py",
        "docs/config.example.toml"
      ]
    },
    {
      "layer": "技能层 · 企业技能包",
      "grade": "资产级",
      "summary": "SKILL.md 规范（YAML frontmatter + 渐进式加载），全局 state_dir()/skills 与工作区 .coworker/skills 双目录；企业 SOP 技能与大表哥 excel-ai-analyst 预置即用。",
      "files": [
        "coworker/skills/base.py",
        "coworker/skills/store.py"
      ]
    },
    {
      "layer": "知识层 · 企业知识库",
      "grade": "资产级起步",
      "summary": "无内置向量 RAG；现实路径是文件根挂载 + 技能内置知识起步，中期把企业知识库封装成 MCP 检索服务，权限留在知识库侧。",
      "files": [
        "coworker/roots.py",
        "coworker/project.py",
        "coworker/memory"
      ]
    },
    {
      "layer": "工具层 · 企业 CLI 与内部系统",
      "grade": "配置级 + 代码级",
      "summary": "企业 CLI 首选封装为 MCP server 注册；内部系统按连接器 descriptor 模式扩展；allowed_commands 白名单与审批模式管控执行边界。",
      "files": [
        "coworker/mcp",
        "coworker/connectors/descriptors.py",
        "coworker/cli.py"
      ]
    },
    {
      "layer": "专属功能 · 大表哥表格助手",
      "grade": "三层渐进",
      "summary": "L1 预置 excel-ai-analyst 技能（表格当代码逆向：探测/公式链/全量验证）→ L2 前端表格助手入口 → L3 excel_ai 注册为内置工具。",
      "files": [
        "coworker/tools",
        "surfaces/gui/src/App.tsx"
      ]
    },
    {
      "layer": "品牌层 · 换肤与命名",
      "grade": "资产级",
      "summary": "颜色单一事实源是 styles.css 的 CSS 变量（Tailwind 仅映射 token），换肤=覆盖一个变量块；应用名/Bundle ID/图标/更新源集中在 tauri.conf.json。",
      "files": [
        "surfaces/gui/src/styles.css",
        "surfaces/gui/tailwind.config.js",
        "surfaces/gui/src-tauri/tauri.conf.json"
      ]
    },
    {
      "layer": "同步层 · 三仓不覆盖同步",
      "grade": "流水线",
      "summary": "上游→汉化版每日自动合并开 PR、冲突自动开 Issue；企业私有仓复制同款流水线单向对接汉化仓，配合 enterprise/ 目录隔离与挂载点纪律实现定制零覆盖。",
      "files": [
        ".github/workflows/sync-upstream.yml"
      ]
    },
    {
      "layer": "发布层 · 多平台打包与更新",
      "grade": "流水线",
      "summary": "发布矩阵覆盖 macOS Apple Silicon/Intel 双 DMG 与 Windows MSI/NSIS，latest-zh.json 驱动 Tauri 自动更新；企业版换名称、签名密钥与更新源即用。",
      "files": [
        ".github/workflows/release.yml",
        "packaging/build_dmg.sh",
        "packaging/make_update_manifest.py"
      ]
    }
  ],
  "recentCommits": [
    {
      "hash": "e6b2afe8",
      "date": "2026-12-21",
      "subject": "chore: 更新上游哨兵水位（PRD-068）"
    },
    {
      "hash": "71da33d9",
      "date": "2026-12-14",
      "subject": "docs: refresh generated site reports"
    },
    {
      "hash": "a90eda49",
      "date": "2026-12-14",
      "subject": "chore: 更新上游哨兵水位（PRD-068）"
    },
    {
      "hash": "de7747ae",
      "date": "2026-12-07",
      "subject": "docs: refresh generated site reports"
    },
    {
      "hash": "97e4c452",
      "date": "2026-12-07",
      "subject": "chore: 更新上游哨兵水位（PRD-068）"
    },
    {
      "hash": "d138818a",
      "date": "2026-11-30",
      "subject": "docs: refresh generated site reports"
    },
    {
      "hash": "f8fbda70",
      "date": "2026-11-30",
      "subject": "chore: 更新上游哨兵水位（PRD-068）"
    },
    {
      "hash": "0139d43c",
      "date": "2026-11-23",
      "subject": "docs: refresh generated site reports"
    },
    {
      "hash": "a5d988e6",
      "date": "2026-11-23",
      "subject": "chore: 更新上游哨兵水位（PRD-068）"
    },
    {
      "hash": "37e69548",
      "date": "2026-11-21",
      "subject": "docs: refresh generated site reports"
    },
    {
      "hash": "ec653e9c",
      "date": "2026-11-21",
      "subject": "[PRD-581/T5] 巡检验收试运行（trend #2919） (#193)"
    },
    {
      "hash": "aac46fb1",
      "date": "2026-11-21",
      "subject": "docs: refresh generated site reports"
    }
  ],
  "weeklyCommits": [
    {
      "hash": "e6b2afe8",
      "date": "2026-12-21",
      "subject": "chore: 更新上游哨兵水位（PRD-068）"
    },
    {
      "hash": "71da33d9",
      "date": "2026-12-14",
      "subject": "docs: refresh generated site reports"
    },
    {
      "hash": "a90eda49",
      "date": "2026-12-14",
      "subject": "chore: 更新上游哨兵水位（PRD-068）"
    }
  ]
} as const;
