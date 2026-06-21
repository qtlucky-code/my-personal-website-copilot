export type TimelineItem = {
  school?: string
  company?: string
  degree?: string
  role: string
  period: string
  location?: string
  highlights: string[]
  showcase?: string[]
}

export type ProjectItem = {
  id: string
  title: string
  role: string
  period: string
  category: string
  cover: string
  link?: string
  sourceDownload?: string
  download?: string
  video?: string
  summary: string
  achievements: string[]
  responsibilities: string[]
  gallery: string[]
  tags: string[]
}

export type StrengthItem = {
  title: string
  description: string
}

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

export const portfolio = {
  profile: {
    name: '刘运杰',
    title: 'AI产品实习生',
    subtitle: '院校：北京科技大学（211）  |  专业：通信工程',
    intro:
      '我目前就读于北京科技大学通信工程专业，具备扎实的分析能力、产品表达能力与 AI 应用理解，正在把对大模型、RAG 与智能体的兴趣，转化为能被真实用户使用的产品体验。',
    city: '北京',
    phone: '19135862411',
    email: 'lyjqingtian@163.com',
    github: 'https://github.com/qtlucky-code',
    qq: 'https://wpa.qq.com/msgrd?v=3&uin=2389391651&site=qq&menu=yes',
    douyin: 'https://www.douyin.com/user/self',
    xiaohongshu: 'https://www.xiaohongshu.com/user/profile/60c212bb000000000100637d',
    bilibili: 'https://space.bilibili.com/1321896263?spm_id_from=333.1007.0.0',
  },
  heroStats: [
    { label: 'GPA', value: '4.1 / 5' },
    { label: '专业排名', value: '前 3%' },
  ],
  education: [
    {
      school: '北京科技大学',
      degree: '通信工程（研一）',
      role: '硕士在读',
      period: '2025.09 - 2028.06',
      location: '北京',
      highlights: [
        '211、双一流院校，继续深耕通信与智能系统相关方向。',
        '持续关注 AI 产品、智能体应用与人机协作式工作流设计。',
      ],
    },
    {
      school: '天津科技大学',
      degree: '通信工程（本科）',
      role: '本科',
      period: '2021.09 - 2025.06',
      location: '天津',
      highlights: [
        'GPA 4.1/5，专业前 3%。',
        '获天津市人民政府奖学金、国家励志奖学金、校一等奖学金等多项荣誉。',
        '获得电子设计竞赛、节能减排竞赛、大学生数学竞赛省级奖项。',
      ],
    },
  ] as TimelineItem[],
  internships: [
    {
      company: '芝思教育集团 & 保研岛',
      role: '运营助理',
      period: '2025.03 - 2025.05',
      location: '北京',
      showcase: [
        asset('/internships/baoyandao/baoyan-3.jpg'),
        asset('/internships/baoyandao/baoyan-1.jpg'),
        asset('/internships/baoyandao/baoyan-4.jpg'),
        asset('/internships/baoyandao/baoyan-2.jpg'),
      ],
      highlights: [
        '负责 5 个 200 人以上学习社群运营，每周策划 2-3 期内容，用户续费率达 88%。',
        '协助优化保研业务 SOP，用结构化分析方式匹配学生背景与目标专业。',
        '独立撰写 20 余篇推文，累计阅读量超过 5 万。',
      ],
    },
  ] as TimelineItem[],
  projects: [
    {
      id: 'mathmodelagent',
      title: 'MathModelAgent',
      role: '产品经理',
      period: '2025.11',
      category: 'AI 工具 / 智能体应用',
      cover: asset('/projects/mathmodelagent/index.png'),
      link: 'https://mathmodel.top/',
      sourceDownload: asset('/projects/mathmodelagent/MathModelAgent-main-source.zip'),
      download: asset('/projects/mathmodelagent/MathModelAgent 智能数学建模自动化系统 需求分析文档.docx'),
      video: asset('/projects/mathmodelagent/439582641-954cb607-8e7e-45c6-8b15-f85e204a0c5d-web.mp4'),
      summary:
        '面向数学建模竞赛用户的开源 AI 工具，覆盖问题分析、建模、代码执行与论文生成全流程。',
      achievements: [
        '将传统 3 天建模周期压缩到约 1 小时。',
        '支持多操作系统一键部署，提升普通用户的可用性。',
        '开源后获得社区用户关注，形成交流反馈闭环。',
      ],
      responsibilities: [
        '参与用户调研、需求拆解、功能规划与流程设计。',
        '设计可视化操作界面、论文模板与内容校验能力。',
        '协同研发推进开发、测试与文档建设，完善上手体验。',
        '维护开源社群，持续收集用户问题并推动迭代。',
      ],
      gallery: [
        asset('/projects/mathmodelagent/index.png'),
        asset('/projects/mathmodelagent/chat.png'),
        asset('/projects/mathmodelagent/coder.png'),
      ],
      tags: ['产品规划', 'AI 工作流', '开源运营', '用户调研'],
    },
    {
      id: 'zhilv-yuntu',
      title: '智旅云图',
      role: '产品经理',
      period: '2026.03 - 2026.04',
      category: 'AI 旅行规划 / RAG 产品',
      cover: asset('/projects/zhilv/plan.jpeg'),
      sourceDownload: asset('/projects/zhilv/zhilv-yuntu-main-source.zip'),
      download: asset('/projects/zhilv/产品需求文档（PRD）.docx'),
      summary:
        '基于大模型与 RAG 的 AI 旅行规划系统，集成攻略检索、地图可视化、天气与导出闭环。',
      achievements: [
        '实现“目的地规划 -> 智能行程 -> 地图路线 -> 导出分享”的完整链路。',
        'RAG 攻略检索 Top1 准确率达到 93.3%。',
        '完成保存、编辑、PDF/Markdown 导出与历史管理等能力闭环。',
      ],
      responsibilities: [
        '参与定义行程生成、攻略推荐、地图可视化、导出等核心功能。',
        '设计大模型交互流程与结构化输出规则，提升结果准确性与可落地性。',
        '推动体验优化，包括检索效果、天气提示与地图信息整合。',
        '配合研发完成接口联调、测试与版本迭代。',
      ],
      gallery: [
        asset('/projects/zhilv/result.jpeg'),
        asset('/projects/zhilv/plan.jpeg'),
        asset('/projects/zhilv/export.png'),
      ],
      tags: ['RAG', 'AI 产品设计', '体验优化', '功能规划'],
    },
  ] as ProjectItem[],
  strengths: [
    {
      title: '产品分析与落地',
      description:
        '能从用户场景、需求拆解、信息结构到版本推进形成完整闭环，不只停留在概念设计。',
    },
    {
      title: 'AI 应用理解',
      description:
        '熟悉大模型、RAG、智能体等应用模式，关注提示词设计、生成体验与结果评估。',
    },
    {
      title: '跨团队协作',
      description:
        '具备基础技术认知与结构化表达能力，能够与研发、测试高效协作推进产品落地。',
    },
    {
      title: '内容与表达能力',
      description:
        '擅长撰写 PRD、教程与结构化内容，能把复杂问题转化成用户可理解的产品表达。',
    },
  ] as StrengthItem[],
  awards: [
    '天津市人民政府奖学金（0.3%）',
    '国家励志奖学金',
    '校一等奖学金',
    '校三好学生（2 次）',
    '全国大学生数学竞赛省级二等奖',
  ],
}
