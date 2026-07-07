export const profile = {
  name: "苑文韬",
  tagline: "通过技术、纪律与全球视野，重新建设自己。",
  intro:
    "一名拥有计算机科学背景的早期职业阶段技术从业者，正在借助 AI 学习、个人系统和长期纪律，搭建更稳、更开阔的未来。",
  heroImage: "/images/hero-growth.png",
  email: "hello@example.com",
  github: "https://github.com/your-username",
  telegram: "",
  x: "",
  siteUrl: "https://example.com",
  seo: {
    title: "苑文韬 Growth OS | 个人成长系统",
    description:
      "苑文韬的个人成长系统，聚焦每日打卡、任务管理、AI 工具、软件工程、英语学习、健身和长期海外发展。"
  },
  navigation: [
    { label: "关于", href: "#about" },
    { label: "时间线", href: "#timeline" },
    { label: "能力", href: "#skills" },
    { label: "项目", href: "#projects" },
    { label: "笔记", href: "#notes" },
    { label: "路线图", href: "#roadmap" }
  ],
  about: [
    "我是一名处在职业早期的技术学习者，正在通过真实的技术练习、更清晰的个人系统和长期思维，重新整理自己的方向。",
    "我关注 AI、软件工程、英语、健身、个人财务意识与海外发展之间的交叉地带，并尝试把它们变成可持续的日常行动。",
    "目标不是快速包装自己，而是建立一种成熟、克制、可重复的成长方式：深入学习，持续实践，把生活的可能性慢慢打开。"
  ],
  timeline: [
    {
      period: "2025",
      title: "计算机科学毕业",
      description:
        "建立软件基础、系统思维和长期技术成长所需要的学科底座。"
    },
    {
      period: "2026",
      title: "开始工作",
      description:
        "以早期职业阶段技术从业者的身份进入工作状态，并开始更有纪律地重建职业方向。"
    },
    {
      period: "当前重点",
      title: "日常系统",
      description:
        "持续推进英语、编程、AI 工具、财务纪律、健身和更有意识的生活节奏。"
    },
    {
      period: "长期目标",
      title: "全球技术路径",
      description:
        "为海外硕士学习和具有国际视野的技术职业做长期准备。"
    }
  ],
  skills: [
    {
      title: "编程基础",
      description: "计算机科学思维、软件基础能力，以及稳定的代码练习。"
    },
    {
      title: "AI 工具使用",
      description: "用 AI 系统加速学习、规划、写作和技术实践。"
    },
    {
      title: "沟通表达",
      description: "训练更清晰的思考、更准确的表达和更结构化的协作。"
    },
    {
      title: "英语学习",
      description: "为了学习、工作和全球流动性，进行长期语言训练。"
    },
    {
      title: "健身纪律",
      description: "把稳定训练作为精力、自信和专注力的底层支撑。"
    },
    {
      title: "个人财务意识",
      description: "更谨慎地理解金钱、储蓄和压力下的选择。"
    }
  ],
  projects: [
    {
      title: "个人成长网站",
      status: "基础版本",
      description:
        "用于公开记录重建过程、技术方向和长期路线图的个人主页。"
    },
    {
      title: "AI 学习笔记",
      status: "进行中",
      description:
        "整理关于提示词、工作流、编程辅助和个人效率的结构化笔记。"
    },
    {
      title: "英语练习日志",
      status: "计划中",
      description:
        "记录词汇、写作练习、口语训练和有价值的纠错反馈。"
    },
    {
      title: "健身系统",
      status: "计划中",
      description:
        "一个以持续性为核心，而不是只追求强度的训练与恢复系统。"
    },
    {
      title: "海外学习路线图",
      status: "研究中",
      description:
        "围绕申请、作品集、英语和资金安排建立的长期规划框架。"
    }
  ],
  posts: [
    {
      title: "为什么我开始重建自己",
      description:
        "关于方向、责任和选择更强路径的一次安静反思。",
      meta: "草稿"
    },
    {
      title: "把 AI 变成个人杠杆",
      description:
        "记录 AI 工具如何成为学习和执行中的现实优势。",
      meta: "草稿"
    },
    {
      title: "从局部限制到全球视野",
      description:
        "把眼前限制转化为学习、工作和流动性的长期计划。",
      meta: "草稿"
    }
  ],
  roadmap: [
    {
      horizon: "短期",
      title: "稳定工作与现金流",
      description:
        "建立可靠性，减少混乱，记录支出，为后续成长创造更平静的底座。"
    },
    {
      horizon: "中期",
      title: "提升英语与编程作品集",
      description:
        "持续练习英语，发布小型项目，并系统记录技术学习过程。"
    },
    {
      horizon: "长期",
      title: "海外硕士与全球技术行业",
      description:
        "准备海外学习申请，并向符合国际标准的技术职业路径靠近。"
    }
  ]
} as const;

export type Profile = typeof profile;
