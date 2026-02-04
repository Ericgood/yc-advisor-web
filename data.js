// YC Advisor 知识库数据
const YCKnowledgeBase = {
    // 创业想法
    idea: {
        keywords: ['想法', 'idea', '创意', '点子', '创业方向', '做什么'],
        response: `找到创业想法的最好方法是：**解决你自己遇到的问题**。

YC 的建议：
1. **从问题出发，不是从想法出发** - 先找到人们真正困扰的问题
2. **生活在未来** - 找出缺失的东西，然后建造它
3. **有机想法** - 最好的想法往往来自于你已经在做的事情

**常见错误：**
- 一上来就想做大平台
- 想法太复杂，需要太多资源
- 解决的问题不够痛

Paul Graham 说："做出人们想要的东西。" 这是创业的第一原则。`,
        citations: [
            { code: 'DZ', title: 'How to Get Startup Ideas', author: 'Paul Graham', type: 'essay', url: 'https://www.ycombinator.com/library/DZ-how-to-get-startup-ideas' },
            { code: '3X', title: 'Organic Startup Ideas', author: 'Paul Graham', type: 'essay', url: 'https://www.ycombinator.com/library/3X-organic-startup-ideas' }
        ]
    },
    
    // 联合创始人
    cofounder: {
        keywords: ['合伙人', '联合创始人', 'cofounder', '技术合伙人', '合伙人', '团队'],
        response: `**关于联合创始人，YC 的核心建议：**

**你需要联合创始人吗？**
- 如果是技术背景，找到商业/产品合伙人
- 如果是商业背景，找到技术合伙人
- 单打独斗很难，YC 很少投资 solo founder

**如何找到好的联合创始人？**
1. **从你认识的人中找** - 同学、同事、朋友
2. **要有共同经历** - 一起做过项目，了解彼此
3. **互补技能** - 技术 + 产品/商业
4. **相似的工作伦理** - 对"努力工作"的定义一致

**股权分配：**
- 基本平等分配（50/50 或接近）
- 设置 vesting（4年，1年 cliff）
- 不要等到"需要"时才分配

**最重要的事：**
联合创始人关系就像婚姻 - 选择时要极其谨慎。`,
        citations: [
            { code: '47', title: 'How to Find the Right Cofounder', author: 'YC Team', type: 'video', url: 'https://www.ycombinator.com/library/47-how-to-find-the-right-cofounder' },
            { code: '5X', title: 'The Cofounder Equity Split', author: 'YC Team', type: 'essay', url: 'https://www.ycombinator.com/library/5X-the-cofounder-equity-split' }
        ]
    },
    
    // 融资
    funding: {
        keywords: ['融资', 'funding', '投资', 'investor', 'VC', '天使投资', 'seed', '筹款'],
        response: `**融资的时机和策略：**

**什么时候该融资？**
- 当你有产品、有用户、有增长时
- 不要为了钱而融资，要为了加速增长而融资
- 如果你不需要钱也能快速增长，先不要融资

**如何向投资人展示？**
1. **展示增长** - 数字说话
2. **清晰的愿景** - 这是个大市场
3. **团队能力** - 为什么是你们
4. **具体的产品** - demo 比 PPT 强100倍

**常见错误：**
- 太早融资（只有想法）
- 花太多时间在融资上，而不是产品上
- 接受不好的条款（估值太低、控制条款太多）

**YC 的建议：**
"不要筹集太多钱，保持精简。" - 太多的钱会让人放松警惕，失去紧迫感。`,
        citations: [
            { code: '4X', title: 'How to Raise Money', author: 'Paul Graham', type: 'essay', url: 'https://www.ycombinator.com/library/4X-how-to-raise-money' },
            { code: '60', title: 'How to Convince Investors', author: 'Paul Graham', type: 'essay', url: 'https://www.ycombinator.com/library/60-how-to-convince-investors' }
        ]
    },
    
    // 产品
    product: {
        keywords: ['产品', 'product', 'MVP', '开发', 'build', '功能', '用户体验'],
        response: `**产品开发的 YC 方法论：**

**MVP（最小可行产品）：**
- 只做核心功能，快速上线
- 手动实现一些功能也没关系
- 目标是验证假设，不是做完美产品

**产品市场匹配（PMF）：**
- 用户对你的产品有"刚需"
-  retention 曲线变平（用户留下来）
- 口碑传播开始发生

**如何找到 PMF？**
1. **和用户深度对话** - 了解他们真正想要什么
2. **快速迭代** - 每周都发布新功能
3. **关注数据** - 但不要被数据麻痹
4. **解决真问题** - 用户愿意为之付费/花时间的问题

**YC 的建议：**
"做出人们想要的东西。" 这句话 YC 重复了无数次。

**常见错误：**
- 花太多时间做功能，而不是和用户对话
- 害怕发布不完美产品
- 做太多功能，而不是深挖一个`,
        citations: [
            { code: '5Y', title: 'How to Build a Product', author: 'YC Team', type: 'video', url: 'https://www.ycombinator.com/library/5Y-how-to-build-a-product' },
            { code: '8Z', title: 'Do Things That Don\'t Scale', author: 'Paul Graham', type: 'essay', url: 'https://www.ycombinator.com/library/8Z-do-things-that-don-t-scale' }
        ]
    },
    
    // 增长
    growth: {
        keywords: ['增长', 'growth', '用户', '获客', 'acquisition', 'retention', '病毒传播'],
        response: `**增长策略的 YC 建议：**

**早期增长（0-1000用户）：**
- **手动获取** - 一个一个地找用户
- **身边资源** - 朋友、同事、社区
- **线下推广** - 参加活动、演讲
- **内容营销** - 写博客、做视频

**增长的核心指标：**
1. **留存率** - 用户是否持续使用
2. **病毒系数** - 每个用户带来多少新用户
3. **CAC vs LTV** - 获客成本 vs 用户终身价值

**如何实现病毒式增长？**
- 产品本身要有分享价值
- 设计分享机制（邀请奖励等）
- 但首先要产品好，否则传播也是负面的

**YC 的建议：**
"Before you try to get 1000 users, get 100 users that love you." - Adora Cheung

**Paul Graham 说：**
"最开始的用户，你要一个一个地去获取。不要等着用户自己上门。"`,
        citations: [
            { code: '8Z', title: 'Do Things That Don\'t Scale', author: 'Paul Graham', type: 'essay', url: 'https://www.ycombinator.com/library/8Z-do-things-that-don-t-scale' },
            { code: '6Z', title: 'Startup Growth', author: 'Paul Graham', type: 'essay', url: 'https://www.ycombinator.com/library/6Z-startup-growth' }
        ]
    },
    
    // 招聘
    hiring: {
        keywords: ['招聘', 'hiring', '团队', '员工', '面试', '人才', '工程师'],
        response: `**早期招聘的建议：**

**什么时候招第一个人？**
- 当你和联合创始人忙不过来时
- 不要为了"扩充团队"而招聘
- 早期每一个人都很关键

**招什么样的人？**
1. **聪明且能完成事情** - "Smart and gets things done"
2. **愿意承担多种角色** - 早期没有明确的职位界限
3. **认同使命** - 真正相信你在做的事情
4. **文化契合** - 能很好地融入团队

**如何面试？**
- 让他们做一个小项目
- 看他们的作品和 GitHub
- 聊他们最骄傲的项目
- 了解他们的学习能力

**避免的错误：**
- 招了不够好的人（招错比不招更糟）
- 给太多股权给早期员工
- 招经验太丰富、不适合创业公司的人

**YC 的建议：**
"前 10 个员工决定了公司的文化。选择时要极其谨慎。"`,
        citations: [
            { code: '7X', title: 'How to Hire', author: 'Sam Altman', type: 'essay', url: 'https://www.ycombinator.com/library/7X-how-to-hire' },
            { code: '8X', title: 'The First 10 Employees', author: 'Sam Altman', type: 'essay', url: 'https://www.ycombinator.com/library/8X-the-first-10-employees' }
        ]
    },
    
    // 心态
    mindset: {
        keywords: ['心态', 'mindset', '坚持', '失败', '压力', '动机', '动力'],
        response: `**创业心态的调整：**

**创业有多难？**
- YC 创始人常说："这比我想象的难 10 倍"
- 99% 的创业公司会失败
- 但成功的回报也是巨大的

**如何保持动力？**
1. **关注用户** - 当你看到用户喜欢你的产品时，你会充满动力
2. **小胜利** - 庆祝每一个小里程碑
3. **和创始人社区保持联系** - 不要孤军奋战
4. **照顾好自己** - 睡眠、运动、社交

**如何处理失败？**
- 失败是常态，不要 personal
- 快速学习，快速 pivot
- "Fail fast" - 早点失败比晚点失败好

**Paul Graham 的建议：**
"创业就是一段充满不确定性的旅程。你必须学会在不确定性中前进。"

**重要提醒：**
创业不是唯一的成功路径。如果压力太大，也可以加入一个正在成长的创业公司。`,
        citations: [
            { code: '9Z', title: 'How to Be a Founder', author: 'YC Team', type: 'video', url: 'https://www.ycombinator.com/library/9Z-how-to-be-a-founder' },
            { code: '7Z', title: 'What Startups Are Really Like', author: 'Paul Graham', type: 'essay', url: 'https://www.ycombinator.com/library/7Z-what-startups-are-really-like' }
        ]
    }
};

// 默认回复
const DefaultResponse = {
    response: `感谢你的问题！这是一个很好的创业话题。

基于 Y Combinator 的资源，我建议你：

1. **明确问题** - 确保你在解决一个真实存在的问题
2. **快速验证** - 用 MVP 测试你的想法
3. **倾听用户** - 和用户深度对话，了解他们的需求
4. **保持迭代** - 根据反馈不断改进

你可以点击左侧的话题分类，查看更具体的建议。或者问我更具体的问题，比如：
- "如何找到创业想法？"
- "我需要技术合伙人吗？"
- "什么时候该融资？"

我会基于 YC 的 443+ 资源为你提供建议。`,
    citations: [
        { code: 'DZ', title: 'YC Library', author: 'Y Combinator', type: 'essay', url: 'https://www.ycombinator.com/library' }
    ]
};

// 导出数据（如果支持模块导出）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { YCKnowledgeBase, DefaultResponse };
}
