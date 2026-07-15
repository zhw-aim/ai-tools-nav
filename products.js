// ============================================
// AI产品导航站 — 产品数据库
// 修改这个文件即可更新全站内容
// ============================================

const PRODUCTS = [
  // ── 💬 AI对话/助手 ──
  {
    id: 1,
    name: "ChatGPT",
    category: "ai-chat",
    url: "https://chatgpt.com",
    pricing: "免费 + $20/月 Plus",
    rating: 5,
    tags: ["对话", "写作", "编程", "分析"],
    summary: "OpenAI出品，综合能力最强的AI助手。GPT-5.6推理性能强劲但定价偏高，多模态支持图像、语音、文件。免费版处理长文本能力偏弱，语言风格相对严谨，不会过度讨好用户。",
    bestFor: "学术辅助、代码编写、需要严谨回答的场景",
    review: "GPT-5.6性能很强但贵。免费版在日常使用中完全够用，但长文本处理确实是短板。学术和代码场景表现最佳。"
  },
  {
    id: 2,
    name: "Claude",
    category: "ai-chat",
    url: "https://claude.ai",
    pricing: "免费 + $20/月 Pro",
    rating: 5,
    tags: ["对话", "写作", "编程", "长文本"],
    summary: "Anthropic出品，长文本处理能力最强。200K上下文窗口可一次处理整本书，写作质量细腻有深度。Fable 5模型的深度推理能力是目前处理复杂任务的天花板，Claude Code搭配Fable 5是最高效的AI编程组合。",
    bestFor: "长文档分析、深度写作、复杂任务推理、AI辅助编程",
    review: "Fable 5的深度推理能力是Claude Code的灵魂。长文本理解能力业界第一，处理复杂项目时理解整个代码仓库的能力远超IDE插件。"
  },
  {
    id: 3,
    name: "Kimi",
    category: "ai-chat",
    url: "https://kimi.moonshot.cn",
    pricing: "免费",
    tags: ["对话", "长文本", "搜索"],
    summary: "月之暗面出品，国产长文本之王。支持200万字超长上下文，联网搜索能力强，中文理解和写作质量在国产模型中领先。",
    bestFor: "长文档阅读、论文分析、中文写作",
    review: "国产AI中长文本处理最流畅的。免费且好用，适合学生和知识工作者日常使用。"
  },
  {
    id: 4,
    name: "豆包",
    category: "ai-chat",
    url: "https://www.doubao.com",
    pricing: "免费",
    tags: ["对话", "语音", "多模态"],
    summary: "字节跳动出品，多模态能力突出。支持文本、图片、语音、视频输入，与抖音生态深度整合，拍照答题和语音对话体验好。",
    bestFor: "多模态日常使用、语音交互",
    review: "拍照识别和语音对话体验很好。与字节生态打通，抖音用户零门槛上手。"
  },
  {
    id: 5,
    name: "DeepSeek",
    category: "ai-chat",
    url: "https://chat.deepseek.com",
    pricing: "免费",
    tags: ["对话", "推理", "开源", "高性价比"],
    summary: "深度求索出品，推理能力突出。DeepSeek V4 Pro在处理中低级任务上性价比最高，推理链展示让用户能看到AI思考过程。开源策略推动行业进步。",
    bestFor: "中低级任务批量处理、逻辑推理、数学问题",
    review: "V4 Pro是目前处理中低级任务的最高性价比模型。推理链展示是亮点，能看到AI怎么思考的。开源模型让更多开发者用得起顶级AI。"
  },
  {
    id: 6,
    name: "文心一言",
    category: "ai-chat",
    url: "https://yiyan.baidu.com",
    pricing: "免费 + 会员",
    tags: ["对话", "搜索", "中文"],
    summary: "百度出品，中文理解深。文心大模型4.0在中文知识问答和文化理解上有独特优势，与百度搜索生态深度整合。",
    bestFor: "中文知识问答、百度生态用户",
    review: "对中文成语、典故、历史的理解比海外模型好。搜索整合是天然优势。"
  },
  {
    id: 7,
    name: "通义千问",
    category: "ai-chat",
    url: "https://tongyi.aliyun.com",
    pricing: "免费",
    tags: ["对话", "文档", "阿里生态"],
    summary: "阿里出品，文档处理能力强。支持多种文档格式上传分析，与钉钉、阿里云生态打通，企业场景应用丰富。",
    bestFor: "办公文档处理、阿里生态用户",
    review: "文档解析能力在国产AI中第一梯队。跟飞书/钉钉的整合让办公场景体验流畅。"
  },

  // ── 💻 AI编程 ──
  {
    id: 10,
    name: "Cursor",
    category: "ai-code",
    url: "https://cursor.sh",
    pricing: "免费 + $20/月 Pro",
    rating: 5,
    tags: ["编程", "IDE", "代码生成"],
    summary: "基于VS Code的AI编程IDE。支持代码补全、自然语言生成代码、多文件编辑、终端AI辅助。是目前最成熟的AI编程工具。",
    bestFor: "专业开发者日常编程",
    review: "Tab补全和Ctrl+K内联编辑是最常用的功能。非技术背景也能用它从零搭建项目。项目二就是用Cursor写的。"
  },
  {
    id: 11,
    name: "Claude Code",
    category: "ai-code",
    url: "https://claude.ai",
    pricing: "需Claude Pro订阅",
    tags: ["编程", "CLI", "Agent"],
    summary: "Anthropic出品的命令行AI编程助手。直接在终端中协作，能理解整个代码仓库、执行命令、修复Bug。",
    bestFor: "命令行开发者、全栈项目",
    review: "终端原生的AI编程体验很特别。理解整个项目上下文的能力比IDE插件更强。项目一的Agent提示词就是用它辅助写的。"
  },
  {
    id: 12,
    name: "GitHub Copilot",
    category: "ai-code",
    url: "https://github.com/features/copilot",
    pricing: "$10/月 个人版",
    tags: ["编程", "补全", "IDE插件"],
    summary: "GitHub出品，最普及的AI编程助手。深度集成VS Code/JetBrains等主流IDE，代码补全速度快、上下文理解准。",
    bestFor: "所有开发者日常编程",
    review: "装机量最大的AI编程工具。代码补全丝滑，Chat功能可以直接在IDE里对话修改代码。"
  },
  {
    id: 14,
    name: "v0",
    category: "ai-code",
    url: "https://v0.dev",
    pricing: "免费额度 + 付费",
    tags: ["前端", "UI生成", "React"],
    summary: "Vercel出品，自然语言生成前端UI。描述你想要什么界面，直接生成React组件代码。适合快速原型和UI设计。",
    bestFor: "前端原型快速搭建、UI探索",
    review: "从文字到可运行的React组件只需要几秒。PM用它做产品原型效率极高。"
  },

  // ── 🤖 AI Agent/搭建平台 ──
  {
    id: 20,
    name: "Coze（扣子）",
    category: "ai-agent",
    url: "https://www.coze.cn",
    pricing: "免费",
    rating: 5,
    tags: ["Agent", "零代码", "Bot搭建"],
    summary: "字节跳动出品的AI Bot搭建平台。拖拽式配置知识库、插件、工作流，零代码搭建AI Agent。支持发布到豆包、飞书、微信等渠道。",
    bestFor: "零基础快速搭建AI Agent",
    review: "项目一就是用它做的。零代码门槛极低，但功能深度足够做复杂Agent。插件生态和发布渠道是核心竞争力。"
  },
  {
    id: 21,
    name: "Dify",
    category: "ai-agent",
    url: "https://dify.ai",
    pricing: "开源免费 + 云服务付费",
    tags: ["Agent", "开源", "工作流"],
    summary: "开源LLM应用开发平台。支持可视化工作流编排、RAG管道、Agent策略配置。可私有化部署，适合企业对数据安全有要求的场景。",
    bestFor: "需要私有部署的企业用户",
    review: "开源是最大优势。工作流编排比Coze更灵活，但上手门槛也更高。适合有技术背景的团队。"
  },
  {
    id: 22,
    name: "FinSight 财报分析助手",
    category: "ai-agent",
    url: "https://www.coze.cn/store/agent/7657582775029399593?bot_id=true",  // TODO: 替换为你的Bot链接
    pricing: "免费",
    rating: 4,
    tags: ["Agent", "金融", "财报分析", "个人作品"],
    summary: "【个人作品】基于Coze搭建的AI财报分析Agent。三层用户模型（小白/进阶/专业），上传年报PDF自动生成结构化分析报告。支持财务异常扫描和行业对比。",
    bestFor: "个人投资者快速读懂上市公司财报",
    review: "这是我的第一个AI产品项目。从竞品调研、用户分层设计、Prompt工程到测试迭代，完整走了一遍AI PM的工作流程。"
  },

  // ── 🎨 AI绘画/设计 ──
  {
    id: 30,
    name: "Midjourney",
    category: "ai-image",
    url: "https://www.midjourney.com",
    pricing: "$10/月起",
    rating: 5,
    tags: ["绘画", "艺术", "创意"],
    summary: "AI绘画标杆。图像质量和艺术性业界最高，V6版本在真实感和细节上达到新高度。通过Discord使用，学习曲线略高但效果最好。",
    bestFor: "追求最高画质的创作者和设计师",
    review: "画面质感和艺术性仍然是天花板级。Prompt的写法本身就是一门学问，社区有大量风格参考。"
  },
  {
    id: 31,
    name: "可灵（Kling）",
    category: "ai-image",
    url: "https://kling.kuaishou.com",
    pricing: "免费额度 + 付费",
    tags: ["视频生成", "AI视频", "国产"],
    summary: "快手出品，AI视频生成。文生视频和图生视频质量在国产中领先，支持最长2分钟视频生成，运镜和物理效果自然。",
    bestFor: "短视频创作者、营销素材制作",
    review: "国产AI视频第一梯队。图生视频的运镜效果比想象中自然很多。快手的视频数据积累是核心壁垒。"
  },

  // ── 🔍 AI搜索 ──
  {
    id: 41,
    name: "秘塔AI搜索",
    category: "ai-search",
    url: "https://metaso.cn",
    pricing: "免费",
    tags: ["搜索", "学术", "中文"],
    summary: "国产AI搜索引擎。学术搜索能力强，可以搜索论文、专利等学术资源。中文搜索结果的准确性和全面性优秀。",
    bestFor: "学术研究、中文深度搜索",
    review: "中文搜索结果质量很高。学术搜索是独特优势，适合研究生和研究人员日常使用。"
  },

  // ── 📝 AI写作/办公 ──
  {
    id: 50,
    name: "Notion AI",
    category: "ai-office",
    url: "https://www.notion.so/product/ai",
    pricing: "$10/月 附加",
    tags: ["写作", "笔记", "协作"],
    summary: "Notion内置AI。在笔记、文档、数据库等任何场景中直接调用AI辅助写作、总结、翻译、头脑风暴。与工作流无缝融合。",
    bestFor: "Notion用户、团队协作场景",
    review: "与笔记工作流无缝衔接是最佳体验。不用切换工具，选中文字就能让AI续写/总结/改进。"
  }
];

// ============================================
// 分类定义
// ============================================
const CATEGORIES = [
  { id: "all", name: "全部", icon: "🎯" },
  { id: "ai-chat", name: "AI对话/助手", icon: "💬" },
  { id: "ai-code", name: "AI编程", icon: "💻" },
  { id: "ai-agent", name: "AI Agent/搭建", icon: "🤖" },
  { id: "ai-image", name: "AI绘画/视频", icon: "🎨" },
  { id: "ai-search", name: "AI搜索", icon: "🔍" },
  { id: "ai-office", name: "AI写作/办公", icon: "📝" }
];
