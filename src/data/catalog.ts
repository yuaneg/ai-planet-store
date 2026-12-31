export type BrandId =
  | 'openai'
  | 'gemini'
  | 'grok'
  | 'claude'
  | 'account'
  | 'email'
  | 'sms'

export type StockStatus = 'high' | 'normal' | 'low' | 'out'

export interface ProductSpec {
  label: string
  value: string
}

export interface ProductItem {
  /** 独立商城自有标识（更换供应商时保持 URL 与页面不变） */
  slug: string
  /** 绑定的 16688 平台商品编号 —— 换货源只需修改此字段 */
  goodsNo: string
  /** 对应 16688 原始商品名称（仅用于后台映射对照，不在前台展示） */
  sourceOriginalName: string
  brand: BrandId
  /** 重塑后的独立品牌展示名称 */
  name: string
  /** 英文/档位副标，用于定制封面视觉 */
  tierCode: string
  /** 封面角落强调标签 */
  coverMetric: string
  /** 一句话核心定位 */
  subtitle: string
  /** 营销角标 */
  badge?: string
  /** 是否首页主推 */
  featured?: boolean
  /** 16688 原标价快照 */
  listPrice: number
  /** 1件9.5折预估实付参考价 */
  promoPrice: number
  /** 官网参考原价（可选说明） */
  officialRef?: string
  /** 核对快照库存数量 */
  stockQty: number
  /** 库存状态 */
  stockStatus: StockStatus
  /** 充值/兑换地区 */
  region: string
  /** 充值方式 */
  channel: string
  /** 订阅周期 */
  duration: string
  /** 质保承诺 */
  warranty: string
  /** 卡片精简标签 */
  tags: string[]
  /** 结算弹窗底部一句话强提醒 */
  checkoutWarning: string
  /** 核心权益 */
  highlights: string[]
  /** 详细规格参数 */
  specs: ProductSpec[]
  /** 购买须知与适用账号条件（忠实还原真实规则，避免消费误导） */
  requirements: string[]
  /** 质保与售后边界 */
  warrantyRules: string[]
  /** 兑换激活步骤 */
  steps: string[]
  /** 套餐对比表专用摘要 */
  comparison: {
    tierLabel: string
    usageQuota: string
    extras: string
    eligibility: string
  }
}

export const STORE_CONFIG = {
  brandName: 'AI 星球',
  brandEn: 'AI PLANET',
  tagline: '旗舰 AI 会员官方直充与订阅补给站',
  shopNo: 'S741393',
  shopUrl: 'https://www.16688.com.cn/shop/S741393',
  orderQueryUrl: 'https://www.16688.com.cn/order',
  apiDocsUrl: 'https://www.16688.com.cn/api/purchase/docs/',
  contactWechat: '1534915553',
  regionLabel: '中国北京',
  snapshotDate: '2026-12-21',
  promo: {
    title: '年末限时惠 · 全场 1 件即享 9.5 折',
    subtitle: '无需领券，在 16688 结算页自动抵扣 5% 活动优惠',
    discountRate: 0.95,
    deadlineIso: '2026-12-27T23:59:59+08:00',
    deadlineDisplay: '12 月 27 日 23:59 截止',
  },
}

export const BRAND_META: Record<
  BrandId,
  {
    id: BrandId
    name: string
    shortName: string
    provider: string
    tagline: string
    accentText: string
    accentBg: string
    accentBorder: string
    pillActive: string
  }
> = {
  openai: {
    id: 'openai',
    name: 'ChatGPT',
    shortName: 'ChatGPT',
    provider: 'OpenAI',
    tagline: '个人账号官方直充 · 一号一卡一付 · 覆盖 Plus 到 Pro 500 全档位',
    accentText: 'text-emerald-700',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    pillActive: 'bg-emerald-600 text-white border-emerald-600',
  },
  gemini: {
    id: 'gemini',
    name: 'Gemini',
    shortName: 'Gemini',
    provider: 'Google AI',
    tagline: 'Google AI Pro / Ultra 个人独享直充 · 附赠 5TB 至 30TB 云空间',
    accentText: 'text-blue-700',
    accentBg: 'bg-blue-50',
    accentBorder: 'border-blue-200',
    pillActive: 'bg-blue-600 text-white border-blue-600',
  },
  grok: {
    id: 'grok',
    name: 'Grok',
    shortName: 'Grok',
    provider: 'xAI',
    tagline: '官方正价月卡与美区 CDK · 支持自助兑换与官方账单下载',
    accentText: 'text-slate-800',
    accentBg: 'bg-slate-100',
    accentBorder: 'border-slate-300',
    pillActive: 'bg-slate-900 text-white border-slate-900',
  },
  claude: {
    id: 'claude',
    name: 'Claude',
    shortName: 'Claude',
    provider: 'Anthropic',
    tagline: 'iOS 正规直充与美区数字兑换码 · Pro / Max 5X / Max 20X',
    accentText: 'text-amber-800',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-200',
    pillActive: 'bg-amber-700 text-white border-amber-700',
  },
  account: {
    id: 'account',
    name: '成品号',
    shortName: '成品号',
    provider: 'Ready Accounts',
    tagline: 'ChatGPT / Claude / Antigravity / X 成品账号 · 自动秒发',
    accentText: 'text-violet-700',
    accentBg: 'bg-violet-50',
    accentBorder: 'border-violet-200',
    pillActive: 'bg-violet-700 text-white border-violet-700',
  },
  email: {
    id: 'email',
    name: '邮箱',
    shortName: '邮箱',
    provider: 'Mailboxes',
    tagline: 'Outlook / iCloud / Mail / Google / 美区 .edu 教育邮箱',
    accentText: 'text-cyan-700',
    accentBg: 'bg-cyan-50',
    accentBorder: 'border-cyan-200',
    pillActive: 'bg-cyan-700 text-white border-cyan-700',
  },
  sms: {
    id: 'sms',
    name: '验证码',
    shortName: '验证码',
    provider: 'OTP & SMS',
    tagline: 'OpenAI 注册专用短效收码邮箱与 Codex 美区一次性短信',
    accentText: 'text-rose-700',
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-200',
    pillActive: 'bg-rose-700 text-white border-rose-700',
  },
}

/** 根据 16688 goods_no 生成单品直达结算地址 */
export function getCheckoutUrl(goodsNo: string): string {
  return `https://www.16688.com.cn/goods/${goodsNo}`
}

export const promoActive = Date.now() < Date.parse(STORE_CONFIG.promo.deadlineIso)
const catalog: ProductItem[] = [
  // ==================== OpenAI / ChatGPT (4) ====================
  {
    slug: 'chatgpt-plus-monthly',
    goodsNo: 'G55798496',
    sourceOriginalName: '🔥 🔥 Gt.P— Plus 🔥【菲区正价直充】24小时自助充值🔥',
    brand: 'openai',
    name: 'ChatGPT Plus 月度订阅',
    tierCode: 'PLUS',
    coverMetric: '个人账号 · 月充',
    subtitle: '充入本人个人账号，24 小时全自动处理，官网可查账单与收据',
    badge: '日常推荐',
    featured: true,
    listPrice: 129.00,
    promoPrice: 122.55,
    officialRef: '官网 $20/月',
    stockQty: 88,
    stockStatus: 'high',
    region: '菲律宾区',
    channel: '官方订阅渠道（1号1卡1付）',
    duration: '1 个月（30 天）',
    warranty: '同步官方售后',
    tags: ['充自己号', '免密码', '自动发货', '单月订阅'],
    checkoutWarning: '仅限当前为 Free 免费版的个人账号（未加入 Team），不可叠加已有订阅。',
    highlights: [
      '官方正规渠道 1 号 1 卡 1 付，个人独享，拒绝共享号与拼车风险',
      '24 小时全自动发卡与自助充值，无需向任何人提供账号密码',
      '官方自动发送订阅确认邮件，可在官网后台查看完整账单及收据',
      '如遇订阅提前失效，请先联系官方客服申请退款',
    ],
    specs: [
      { label: '套餐档位', value: 'ChatGPT Plus 个人月卡' },
      { label: '充值地区', value: '菲律宾区官方订阅渠道' },
      { label: '订阅周期', value: '1 个月（到期不自动续费）' },
      { label: '发货方式', value: '24 小时自动发货 · 自助提交' },
      { label: '质保服务', value: '充值成功后 同步官方售后' },
      { label: '发票说明', value: '支持开票（开票额外收费，下单后联系客服）' },
    ],
    requirements: [
      '仅适用于当前为 Free 免费版的普通个人账号，且无 Plus / Pro / Go 等有效订阅',
      '账号未加入 Team、企业或组织空间（已加入 Team 请先退出后再尝试）',
      '无法覆盖或叠加现有会员，已有有效订阅请勿重复下单',
      '历史使用过异常低价、0 元购、共享号或近期通过 iOS / Google Play 订阅的账号可能无法充值',
      '安全提醒：请勿向任何人发送账号密码、短信验证码或长期有效登录凭证',
    ],
    warrantyRules: [
      '若订阅提前失效，请联系官方客服申请退款。款项退回商家卡后，商家再处理退款。',
      '账号被官方封禁、触发风控、频繁切换地区/IP、违规调用或反代等情况不在质保范围',
      '虚拟订阅充值成功后不支持无理由退款或换货',
    ],
    steps: [
      '点击「立即购买」直达 16688 单品结算页，填写有效联系邮箱并完成微信/支付宝付款',
      '付款后自动获取卡密与自助充值入口（也可在「订单查询」随时查看）',
      '在已登录个人 ChatGPT 账号的浏览器中按引导提交，期间勿退出登录或切换 IP',
      '系统自动完成官方订阅，刷新页面并查收官方订阅确认邮件即可使用',
    ],
    comparison: {
      tierLabel: 'Plus 月卡',
      usageQuota: '标准高阶模型与日常对话额度',
      extras: '1号1卡1付 · 官方账单邮件',
      eligibility: '仅限无订阅 Free 个人号',
    },
  },
  {
    slug: 'chatgpt-pro-5x-monthly',
    goodsNo: 'G54062248',
    sourceOriginalName: '💥💥💥【官网直充】GT-P 5x 1个月会员充自己号（1号1卡1付）同步官方售后 24小时全自动充值',
    brand: 'openai',
    name: 'ChatGPT Pro 5X 月度订阅',
    tierCode: 'PRO 5X',
    coverMetric: '网页卡付 · 5倍用量',
    subtitle: '面向高频编程、长文推理与科研用户，网页官方卡付直充个人号',
    badge: '高频开发推荐',
    featured: true,
    listPrice: 724.12,
    promoPrice: 687.91,
    stockQty: 5,
    stockStatus: 'low',
    region: '网页卡付区',
    channel: '官方订阅渠道（1号1卡1付）',
    duration: '1 个月（30 天）',
    warranty: '30 天订阅保障',
    tags: ['充自己号', '网页卡付', '高阶额度', '30天质保'],
    checkoutWarning: '请核对档位为 Pro 5X；仅限当前无有效订阅的 Free 个人账号使用。',
    highlights: [
      '网页官方卡付直充，1 号 1 卡 1 付，订阅记录与官方收据清晰可查',
      '适合重度编码、复杂推理与持续高频对话，告别 Plus 额度焦虑',
      '下单即自动发卡，24 小时自助完成直充，无需交出账号密码',
      '提供 30 天订阅周期保障，同步官方售后核实机制',
    ],
    specs: [
      { label: '套餐档位', value: 'ChatGPT Pro 5X 个人月卡' },
      { label: '充值地区', value: '网页卡付官方订阅渠道' },
      { label: '订阅周期', value: '1 个月（30 天）' },
      { label: '发货方式', value: '24 小时自动处理 · 下单即提交' },
      { label: '质保服务', value: '充值成功后 30 天订阅保障' },
      { label: '发票说明', value: '开票额外收费，下单后联系客服处理' },
    ],
    requirements: [
      '仅适用于当前无有效订阅的 Free 免费个人账号，不支持在有效会员上叠加覆盖',
      '已加入 Team 团队空间的账号需先退出 Team 后再充值',
      '请勿使用有历史风控、0 元账单或移动端未过期订阅的账号下单',
      '充值期间保持账号登录状态，请勿频繁更换网络节点或设备',
    ],
    warrantyRules: [
      '提供 30 天订阅周期质保，异常掉订阅请联系客服提供订单号核实',
      '官方风控封号、违规内容、多人共享、反代及批量操作不在质保范围内',
      '充值完成后不支持无理由退换',
    ],
    steps: [
      '点击「立即购买」，填写常用收件邮箱并完成支付',
      '系统秒发卡密与兑换指引，按说明打开自助直充页',
      '在同一浏览器保持账号登录并提交授权信息，等待系统自动完成',
      '收到官方订阅确认邮件后即可畅享 Pro 5X 权益',
    ],
    comparison: {
      tierLabel: 'Pro 5X',
      usageQuota: '约 5 倍高阶额度 · 重度办公与编程',
      extras: '网页卡付 · 官网可查账单',
      eligibility: '仅限无订阅 Free 个人号',
    },
  },
  {
    slug: 'chatgpt-pro-200-monthly',
    goodsNo: 'G39888629',
    sourceOriginalName: '💥💥💥【官网直充】G-TP Pro200 1个月会员充自己号（1号1卡1付）同步官方售后 24小时全自动充值',
    brand: 'openai',
    name: 'ChatGPT Pro 200 月度订阅',
    tierCode: 'PRO 200',
    coverMetric: '菲律宾区 · 专业档',
    subtitle: '对应官方 $200/月 Pro 档位，深度研究与全天候专业级算力支持',
    listPrice: 1180.49,
    promoPrice: 1121.47,
    officialRef: '官网 $200/月',
    stockQty: 3,
    stockStatus: 'low',
    region: '菲律宾区',
    channel: '官方订阅渠道（1号1卡1付）',
    duration: '1 个月（30 天）',
    warranty: '30 天订阅保障',
    tags: ['官方 $200 档', '充自己号', '菲律宾区', '30天质保'],
    checkoutWarning: '库存仅剩 1 件（以 16688 实时页为准）；仅限 Free 免费个人账号，不可叠加。',
    highlights: [
      '对应官网 $200/月 Pro 专业版订阅，充入您自己的个人账号独享',
      '菲律宾区正规官方渠道 1 卡 1 付，官方邮件与账单收据齐全',
      '满足深度科研、长上下文工程与全天候高频 AI 工作流需求',
      '24 小时自动发货处理，享 30 天订阅质保服务',
    ],
    specs: [
      { label: '套餐档位', value: 'ChatGPT Pro 200 个人月卡' },
      { label: '充值地区', value: '菲律宾区官方订阅渠道' },
      { label: '订阅周期', value: '1 个月（30 天）' },
      { label: '发货方式', value: '24 小时全自动发货' },
      { label: '质保服务', value: '充值成功后 30 天订阅保障' },
    ],
    requirements: [
      '仅限当前为 Free 免费版且无任何活跃订阅的个人账号',
      '不可叠加或覆盖现有 Plus / Pro 订阅；已加入 Team 请先退出',
      '禁止存在历史低价黑卡、0 元购或 iOS / Google Play 活跃订阅的账号',
      '充值过程中请勿退出登录或切换代理地区',
    ],
    warrantyRules: [
      '30 天订阅质保，质保期内如发生非封号类异常掉订阅可联系客服核实处理',
      '账号本身违规、触发官方风控封禁或反代调用不在售后范围',
      '虚拟商品充值成功后不退不换',
    ],
    steps: [
      '核对账号处于 Free 无订阅状态后点击「立即购买」',
      '在 16688 结算页填写收件邮箱并完成支付，自动获取卡密与指引',
      '按页面指引提交充值，系统全自动完成官充并发送确认邮件',
    ],
    comparison: {
      tierLabel: 'Pro 200',
      usageQuota: '对应官网 $200 Pro 旗舰级高配额度',
      extras: '1号1卡1付 · 菲律宾区直充',
      eligibility: '仅限无订阅 Free 个人号',
    },
  },
  {
    slug: 'chatgpt-pro-500-monthly',
    goodsNo: 'G14382335',
    sourceOriginalName: '【官方直充 】 智利区G|PT pro500（原pro 25x） 月卡|直冲|质保订阅一个月| 无地区限制 一卡一付 极速秒到',
    brand: 'openai',
    name: 'ChatGPT Pro 500 旗舰月卡',
    tierCode: 'PRO 500',
    coverMetric: '原 Pro 25X · 智利区',
    subtitle: '旗舰天花板档位（原 Pro 25X），智利区官方卡直充，内置一步步新手引导',
    badge: '旗舰天花板',
    listPrice: 3565.81,
    promoPrice: 3387.52,
    stockQty: 10,
    stockStatus: 'normal',
    region: '智利区官方卡',
    channel: '官方卡直充（一卡一付 · 极速秒到）',
    duration: '1 个月（30 天）',
    warranty: '30 天周期按天折算质保',
    tags: ['原 Pro 25X', '智利区官充', '无注册地区限制', '引导式兑换'],
    checkoutWarning: '请确认需购买 Pro 500（原 Pro 25X）档位；严禁 iOS 渠道号、Team 号及 Google 欠费号。',
    highlights: [
      '智利区正规官方卡一卡一付，对应原 Pro 25X 顶配旗舰月卡',
      '不限账号注册地区与邮箱类型，过期号 / 无订阅 Free 号均可直充',
      '兑换页内置「一步步引导式助手」与图文教程，1-2 分钟极速到账',
      '明确 30 天质保折算公式，非封号类异常掉订阅按未使用天数折算退款',
    ],
    specs: [
      { label: '套餐档位', value: 'ChatGPT Pro 500（原 Pro 25X）月卡' },
      { label: '充值地区', value: '智利区官方卡直充（无注册地区限制）' },
      { label: '订阅周期', value: '1 个月（30 天）' },
      { label: '处理时效', value: '自动发卡 · 自助兑换约 1-2 分钟到账' },
      { label: '质保规则', value: '30 天质保（掉订阅按未使用天数比例退款）' },
    ],
    requirements: [
      '仅限 Free 免费版状态账号；处于订阅期或宽限期需先取消续费并等彻底刷新为 Free',
      '禁止当前为苹果 iOS 渠道订阅的账号下单；账号内有 Team 空间须先退出',
      '禁止存在 Google 欠费记录、低价黑号、0 元账单或历史风控隐患的账号',
      '建议使用 Chrome 浏览器在已登录 ChatGPT 的同一窗口获取 Session 完成兑换',
    ],
    warrantyRules: [
      '质保期 30 天：若账号未封禁且可正常登录却提前掉订阅，待银行退款后按「实付金额（不含手续费）÷ 30 × 未使用天数」折算退款',
      '用户违规操作、多人共享、官方封号或平台政策调整不在质保范围内',
      '卡密兑换成功后不支持无理由退换',
    ],
    steps: [
      '付款成功后查看订单发货说明，获取卡密与自助兑换地址',
      '使用 Chrome 浏览器打开兑换地址并输入卡密（同一浏览器保持 ChatGPT 登录）',
      '按页面「一步步引导式助手」复制完整大括号 Session 并粘贴提交',
      '等待约 1-2 分钟，刷新账号即可生效使用旗舰权益',
    ],
    comparison: {
      tierLabel: 'Pro 500 (原 25X)',
      usageQuota: '顶配旗舰档位 · 极限重度研究与开发',
      extras: '不限注册地 · 内置引导助手 · 明确折算质保',
      eligibility: 'Free 个人号（禁 iOS / Team / 欠费号）',
    },
  },

  // ==================== Google / Gemini (3) ====================
  {
    slug: 'gemini-pro-monthly',
    goodsNo: 'G59794182',
    sourceOriginalName: '🔥【已售41000+，开发票快】【正规实付】【质保订阅30天】独享Gemini Pro月卡代充 质保订阅30天  antigravity pro',
    brand: 'gemini',
    name: 'Gemini Pro 独享月卡',
    tierCode: 'PRO · 5TB',
    coverMetric: '含 5TB 云盘 · 个人独享',
    subtitle: 'Google AI Pro 正规渠道个人独享，解锁高阶模型、NotebookLM Plus 与 5TB 空间',
    featured: true,
    listPrice: 105.88,
    promoPrice: 100.59,
    officialRef: '官网 $19.99/月',
    stockQty: 0,
    stockStatus: 'out',
    region: '正规 iOS 渠道',
    channel: '卡密自助直充（充自己谷歌号）',
    duration: '1 个月（30 天）',
    warranty: '30 天掉订阅包赔',
    tags: ['充自己号', '含 5TB 空间', 'Antigravity 标准额度', '现货充足'],
    checkoutWarning: '须为无会员状态的谷歌账号，不可覆盖；请提前确认本地网络可正常登录谷歌服务。',
    highlights: [
      '充入您自己的谷歌账号，个人独享（非家庭组、非拼车、非薅羊毛）',
      '解锁高阶 Gemini 旗舰模型（含最新 Gemini 4 系列）、Veo / Flow 生图与视频额度',
      '打通 Gmail / Docs / Sheets 与 NotebookLM Plus，附赠 5TB Google One 云空间',
      '包含编程代码辅助与 Antigravity 标准会员额度，卡密发货免账号密码',
    ],
    specs: [
      { label: '套餐档位', value: 'Google AI Pro（Gemini Pro）独享月卡' },
      { label: '附赠空间', value: '5TB Google One 云盘/相册/邮箱通用' },
      { label: '充值渠道', value: '正规 iOS 渠道自助卡密直充' },
      { label: '订阅周期', value: '1 个月（30 天）' },
      { label: '质保承诺', value: '30 天掉订阅按剩余天数退差价' },
    ],
    requirements: [
      '账号须为「无会员状态」，不可覆盖充值；已有订阅或试用会员请先取消彻底到期',
      '曾参与过薅羊毛或免费试用的账号，部分模型或附加权限可能受官方限制',
      'Antigravity 登录受地区与纯净网络环境（如 TUN 全局）影响，个人环境问题不支持售后，请拍前自测确认',
      '官方风控封号（批量号、暴力调用、频繁切 IP 等）不在质保与退款范围内',
    ],
    warrantyRules: [
      '质保 30 天订阅周期：期间非封号原因掉订阅，按剩余天数退差价',
      '因个人网络环境、地区限制或扫码验证导致的登录障碍不属于渠道售后范围',
      '封号无售后，建议保持干净稳定的网络环境使用',
    ],
    steps: [
      '确认谷歌账号当前无有效订阅，点击「立即购买」完成支付',
      '系统自动发送卡密及保姆级图文自助充值教程',
      '按照指引自助完成兑换（全程无需向客服提供谷歌密码）',
      '刷新 Google One 与 Gemini 页面即可看到 Pro 权益及 5TB 空间生效',
    ],
    comparison: {
      tierLabel: 'Gemini Pro',
      usageQuota: '旗舰模型 + 对话/生图/Veo 提升',
      extras: '5TB Google One + NotebookLM Plus',
      eligibility: '无会员状态谷歌个人号',
    },
  },
  {
    slug: 'gemini-ultra-5x-20tb',
    goodsNo: 'G43800816',
    sourceOriginalName: 'Gemini Ultra 5X 20TB 官方充值--正规卡充非IOS---全自动充值【质保一个月订阅】',
    brand: 'gemini',
    name: 'Gemini Ultra 5X 尊享月卡',
    tierCode: 'ULTRA 5X · 20TB',
    coverMetric: '20TB 空间 · 非 iOS 官充',
    subtitle: '对应官网 $99.99/月档位，正规官方卡充非 iOS，享 5 倍高阶额度与 20TB 云空间',
    featured: true,
    listPrice: 776.57,
    promoPrice: 737.74,
    officialRef: '官网 $99.99/月',
    stockQty: 1,
    stockStatus: 'low',
    region: '非 iOS 正规卡充',
    channel: '全自动官方卡自助充值',
    duration: '1 个月（30 天）',
    warranty: '30 天订阅质保',
    tags: ['含 20TB 云盘', '非 iOS 官充', '个人独享', '需关支付资料'],
    checkoutWarning: '下单前必须先在 payments.google.com 关闭所有付款资料，且账号须无活跃订阅！',
    highlights: [
      '对应谷歌官网 $99.99/月 Ultra 5X 套餐，采用非 iOS 正规官方卡自助充值',
      '包含最新 Gemini 4 系列高阶模型与 5 倍重度使用配额',
      '个人谷歌账号独享（非家庭组、非共享），附赠 20TB 超大云端存储空间',
      '全自动发卡充值，30 天订阅周期掉订阅按剩余天数退差价',
    ],
    specs: [
      { label: '套餐档位', value: 'Gemini Ultra 5X（官网 $99.99 档）' },
      { label: '附赠空间', value: '20TB Google One 云空间' },
      { label: '充值渠道', value: '正规官方卡充（非 iOS 渠道）' },
      { label: '前置操作', value: '须先关闭 payments.google.com 付款资料' },
      { label: '质保承诺', value: '30 天掉订阅按剩余天数退差价' },
    ],
    requirements: [
      '【重要前置】下单前必须打开 payments.google.com -> 设置 -> 拉至底部「关闭付款资料」',
      '关闭资料前需先取消所有 Play / Google One 活跃订阅、结清待付款、花完 Play 余额并退出家庭组付款',
      '账号须为「无会员状态」，不可覆盖充值；曾薅过羊毛的账号部分附加权限可能受限',
      '请先确认网络环境支持 Gemini / Antigravity 正常访问，环境与封号问题不在售后范围内',
    ],
    warrantyRules: [
      '提供 30 天订阅质保，期间渠道原因掉订阅按剩余未使用天数退差价',
      '官方风控封号、违规批量调用、个人网络/地区限制不在质保范围内',
    ],
    steps: [
      '先登录 payments.google.com，在设置最底部完成「关闭付款资料」',
      '点击「立即购买」完成付款，获取自助充值卡密与教程',
      '按指引提交并自动完成官方卡直充，无需提供密码',
      '刷新账号确认 Gemini Ultra 5X 与 20TB 空间到账',
    ],
    comparison: {
      tierLabel: 'Ultra 5X',
      usageQuota: '5 倍高阶额度 · 含最新 Gemini 4 模型',
      extras: '20TB 云空间 · 非 iOS 正规卡充',
      eligibility: '无订阅号 + 须关闭付款资料',
    },
  },
  {
    slug: 'gemini-ultra-20x-30tb',
    goodsNo: 'G81916411',
    sourceOriginalName: '【卡冲官方充值】土区Gemini Ultra 20x 30TB 一个月（质保订阅/只能冲新号）',
    brand: 'gemini',
    name: 'Gemini Ultra 20X 旗舰月卡',
    tierCode: 'ULTRA 20X · 30TB',
    coverMetric: '30TB 空间 · 仅限新白号',
    subtitle: '对应官网 $199.99/月顶配，用量约为 Pro 的 20 倍，附赠 30TB 云空间',
    badge: '顶配 20X 用量',
    listPrice: 1521.25,
    promoPrice: 1445.19,
    officialRef: '官网 $199.99/月',
    stockQty: 39,
    stockStatus: 'high',
    region: '土耳其区官方卡',
    channel: '全自动官方卡自助充值（非 iOS）',
    duration: '1 个月（到期不自动扣费）',
    warranty: '30 天订阅质保',
    tags: ['20倍用量', '含 30TB 空间', '仅限全新白号', '官方账单可查'],
    checkoutWarning: '强提醒：仅限从未充值过任何会员的全新白号！老订阅号无法充值！',
    highlights: [
      '对应谷歌官网 $199.99/月 Ultra 20X 最高个人档位，用量约为 Pro 的 20 倍',
      '适合全天重度科研、超长文档、复杂编程及高配额 Veo / Flow 视频生图任务',
      '附赠 30TB Google One 海量存储空间，个人账号独享，官网可查订阅与账单',
      '24 小时全自动卡密发货，拍下立充无需等待，单次 1 个月到期不自动续费',
    ],
    specs: [
      { label: '套餐档位', value: 'Gemini Ultra 20X（官网 $199.99 档）' },
      { label: '附赠空间', value: '30TB Google One 云空间' },
      { label: '充值地区', value: '土耳其区正规卡充（非 iOS）' },
      { label: '账号要求', value: '必须为从未充过任何会员的全新白号' },
      { label: '质保承诺', value: '30 天订阅质保' },
    ],
    requirements: [
      '【核心硬性条件】必须使用「新号 / 白号」，即历史上从未充值过任何 Google 会员的账号！',
      '充入您自己的谷歌账号，个人独享，非成品号、非家庭组、非共享号',
      '单次有效期 1 个月，到期不会自动扣费，如需续费重新下单即可',
      '下单后自动发放卡密与自助兑换地址，全程无需提供谷歌账号密码',
    ],
    warrantyRules: [
      '提供 30 天订阅周期质保，确保订阅正常到账',
      '若使用非白号/历史已订阅号导致无法充值，或因官方风控封号，不在售后赔付范围内',
    ],
    steps: [
      '准备一个从未开通过任何 Google 会员的全新白号',
      '点击「立即购买」付款，系统秒发卡密与兑换地址',
      '打开兑换地址按指引自助提交，等待系统自动完成官方直充',
      '查收谷歌官方订阅邮件，在「付款和订阅」确认 20X 与 30TB 权益生效',
    ],
    comparison: {
      tierLabel: 'Ultra 20X',
      usageQuota: '约 20 倍 Pro 用量 · 个人最高配额',
      extras: '30TB 云空间 · 官方账单邮件',
      eligibility: '严格限从未充值过的新白号',
    },
  },

  // ==================== xAI / Grok (2) ====================
  {
    slug: 'grok-plus-monthly',
    goodsNo: 'G14386568',
    sourceOriginalName: '【墨西哥区】Gro-K Plus 正价月卡｜自助充值｜30天订阅保障',
    brand: 'grok',
    name: 'Grok Plus 个人月卡',
    tierCode: 'PLUS · MX',
    coverMetric: '墨西哥区 · 亲民入门',
    subtitle: '正价月付个人账号自助充值，涵盖日常对话、语音、生图与编程体验',
    badge: '高性价比入门',
    featured: true,
    listPrice: 64.50,
    promoPrice: 61.27,
    stockQty: 10,
    stockStatus: 'normal',
    region: '墨西哥区 (MX)',
    channel: '正价月卡 · 自动发码自助兑换',
    duration: '1 个月（30 天）',
    warranty: '30 天按剩余天数保障',
    tags: ['充自己号', '墨西哥区', '自动发码', '30天保障'],
    checkoutWarning: '本商品为本人账号充值（不含成品号），已有会员请等待到期后再兑换，不可叠加。',
    highlights: [
      '墨西哥区（MX）正价月付渠道，折后仅约 ¥61.27，低门槛体验 Grok 付费权益',
      '覆盖日常聊天、语音交互、图片生成与代码辅助（具体额度以官方账号页为准）',
      '付款后自动发放兑换码与操作说明，本人账号自助兑换，安全免密',
      '提供 30 天订阅保障，渠道原因提前掉订阅按剩余未使用天数比例处理',
    ],
    specs: [
      { label: '套餐档位', value: 'Grok Plus 正价月卡' },
      { label: '适用地区', value: '墨西哥区（MX）' },
      { label: '订阅周期', value: '1 个月（30 天）' },
      { label: '交付方式', value: '付款后自动发放兑换码 + 教程' },
      { label: '质保规则', value: '30 天订阅保障（按剩余天数比例处理）' },
    ],
    requirements: [
      '本商品仅用于本人账号自助充值，不含成品账号',
      '不支持叠加已有订阅，当前有会员的账号请等原订阅彻底到期后再兑换',
      '购买前请仔细核对套餐档位与适用地区',
    ],
    warrantyRules: [
      '订阅保障 30 天：因渠道问题提前掉订阅，按剩余未使用天数比例处理（不含平台支付手续费）',
      '账号封禁、风控或违规使用不在保障范围内',
    ],
    steps: [
      '确认本人账号当前无活跃会员后，点击「立即购买」完成付款',
      '在订单页面领取自动发放的兑换码与使用说明',
      '按照说明自助完成兑换，刷新账号即可解锁 Grok Plus',
    ],
    comparison: {
      tierLabel: 'Grok Plus',
      usageQuota: '日常对话、语音、生图与编程共享额度',
      extras: '墨西哥区正价月卡 · 折后 ¥61.27',
      eligibility: '本人无订阅账号（不可叠加）',
    },
  },
  {
    slug: 'grok-premium-cdk',
    goodsNo: 'G23756265',
    sourceOriginalName: '【卡冲官方充值】美区 Gork Premium CDK',
    brand: 'grok',
    name: 'Grok Premium 美区兑换码',
    tierCode: 'PREMIUM · US',
    coverMetric: '美区官充 · 带官方账单',
    subtitle: '美区官方卡充 CDK，支持在账号设置查看官方账单，库存充足秒发',
    listPrice: 243.40,
    promoPrice: 231.23,
    stockQty: 187,
    stockStatus: 'high',
    region: '美国区 (US)',
    channel: '官方卡充 CDK · 自助兑换',
    duration: '1 个月（30 天）',
    warranty: '30 天质保掉订阅',
    tags: ['美国区', '带官方账单', '自助 CDK', '现货 189 件'],
    checkoutWarning: '会员不可覆盖；极少数账号可能触发官方拒付，可重试或更换账号充值。',
    highlights: [
      '美区官方卡付渠道 CDK，充值完成后可在「左下角头像 -> 设置 -> 账单」查看正规账单',
      '全自动秒发卡密，在官方自助兑换页即时激活，库存充足稳定供应',
      '支持 30 天质保掉订阅；如已有 Grok 会员想升级高档位支持查询升级报价',
    ],
    specs: [
      { label: '套餐档位', value: 'Grok Premium 美区 CDK' },
      { label: '充值地区', value: '美国区（US）官方卡充' },
      { label: '账单凭据', value: '支持在账号设置中查看官方账单' },
      { label: '交付方式', value: '24 小时自动发货 CDK 卡密' },
      { label: '质保规则', value: '30 天质保掉订阅（封号不质保）' },
    ],
    requirements: [
      '会员不支持覆盖充值，请确保待充账号当前无有效会员',
      '极个别账号可能出现官方拒付提示，遇到时可稍候重试；多次失败建议更换账号充值',
      '已开通会员想要升级至更高档位，下单后可按说明页查看升级报价方案',
    ],
    warrantyRules: [
      '提供 30 天掉订阅质保',
      '账号被官方封禁、触发风控或违规操作不质保不售后',
    ],
    steps: [
      '点击「立即购买」填写联系邮箱并完成付款',
      '获取系统自动发放的 CDK 卡密与兑换网址',
      '访问兑换页面自助完成激活，并在账号账单页确认生效',
    ],
    comparison: {
      tierLabel: 'Grok Premium',
      usageQuota: '美区标准高阶会员权益',
      extras: '美区官方卡充 · 可查官方账单',
      eligibility: '无订阅账号（不可覆盖）',
    },
  },
  // ==================== Anthropic / Claude (4 - 当前缺货快照) ====================
  {
    slug: 'claude-pro-ios',
    goodsNo: 'G37579396',
    sourceOriginalName: 'Claude Pro IOS代充（质保订阅）',
    brand: 'claude',
    name: 'Claude Pro 月度直充 (iOS)',
    tierCode: 'PRO · iOS',
    coverMetric: 'iOS 正规直充 · 补货中',
    subtitle: 'iOS 正规渠道直充个人账号，30 天订阅质保，适合有历史订阅记录的老号',
    listPrice: 165.51,
    promoPrice: 157.23,
    stockQty: 0,
    stockStatus: 'out',
    region: 'iOS 正规渠道',
    channel: 'iOS 自助直充',
    duration: '1 个月（30 天）',
    warranty: '30 天订阅质保（不保封号）',
    tags: ['iOS 正规直充', '不支持覆盖', '需有历史订阅', '暂时缺货'],
    checkoutWarning: '当前缺货中。补货后请注意：不支持新号、无历史订阅号及已有订阅覆盖。',
    highlights: [
      'iOS 正规渠道充值，提供完整苹果充值订单凭据，Pro 档位极少触发 KYC',
      '充值成功后享 30 天订阅周期质保',
      '当前库存为 0（补货中），可关注店铺或联系客服预约补货通知',
    ],
    specs: [
      { label: '套餐档位', value: 'Claude Pro (iOS 正规代充)' },
      { label: '充值渠道', value: 'iOS 正规渠道自助兑换' },
      { label: '当前库存', value: '暂时售罄（待补货）' },
      { label: '质保规则', value: '30 天订阅质保（不保封号与 KYC）' },
    ],
    requirements: [
      'Claude 严格不支持覆盖充值！已有订阅、团队版、宽限期或未取消续费账号请勿充值',
      '请勿使用新注册号、提前过 KYC 的号或历史上从未订阅过的账号（此类号有概率不到账）',
      '禁止 Google 账单逾期、卡付未取消或 0 元购账号下单；如遇 KYC 需自行验证解决',
    ],
    warrantyRules: [
      '质保 30 天订阅，不保官方封号，不承担 KYC 验证风险',
      '违反上述账号前置条件导致不到账仅提供苹果充值订单核对，不承担额外赔付',
    ],
    steps: [
      '该商品当前暂时缺货，可点击「查看店铺实时库存」或添加客服微信咨询补货时间',
      '补货上架后确认账号符合历史订阅条件再行下单兑换',
    ],
    comparison: {
      tierLabel: 'Claude Pro (iOS)',
      usageQuota: 'Claude Pro 标准个人高阶额度',
      extras: 'iOS 正规渠道 · 极少触发 KYC',
      eligibility: '需有历史订阅且当前无会员老号',
    },
  },
  {
    slug: 'claude-pro-us-code',
    goodsNo: 'G87261819',
    sourceOriginalName: 'Claude Pro 兑换码（美国区）',
    brand: 'claude',
    name: 'Claude Pro 官方兑换码',
    tierCode: 'PRO · US CODE',
    coverMetric: '美区数字卡密 · 补货中',
    subtitle: '美国区官方会员数字兑换码，发码后可随时在在线兑换中心自助验证开通',
    listPrice: 206.77,
    promoPrice: 196.43,
    stockQty: 0,
    stockStatus: 'out',
    region: '美国区 (US)',
    channel: '自动发放数字兑换码',
    duration: '1 个月官方会员',
    warranty: '未使用前卡密有效',
    tags: ['美区兑换码', '自助激活', '免密码', '暂时缺货'],
    checkoutWarning: '当前暂时缺货。发码后套餐与地区固定，未使用前卡密保持有效。',
    highlights: [
      '美国区官方 Claude Pro 数字兑换码，支持在线兑换中心自助验证开通',
      '自动发码、全程免密，卡密保持未使用状态前持续有效',
      '当前库存为 0，待供应商补货后自动恢复购买',
    ],
    specs: [
      { label: '套餐档位', value: 'Claude Pro 数字兑换码' },
      { label: '适用地区', value: '美国区（US）' },
      { label: '交付方式', value: '自动发送数字卡密' },
      { label: '当前库存', value: '暂时售罄（待补货）' },
    ],
    requirements: [
      '发码后套餐档位与适用付款地区（美国区）即固定，不可更换',
      '卡密保持未使用状态前有效；会员服务周期自实际兑换开通日起算',
    ],
    warrantyRules: [
      '确保发出的数字兑换码真实可用，兑换开通后服务周期以官方账号显示为准',
    ],
    steps: [
      '当前补货中，可联系客服微信 1534915553 获取到货提醒',
      '有货后付款获取数字卡密，前往在线兑换中心自助验证开通',
    ],
    comparison: {
      tierLabel: 'Claude Pro (美区码)',
      usageQuota: 'Claude Pro 标准个人高阶额度',
      extras: '美区数字兑换码 · 自助验证开通',
      eligibility: '适用美国区付款环境',
    },
  },
  {
    slug: 'claude-max-5x-us-code',
    goodsNo: 'G40521482',
    sourceOriginalName: 'Claude Max 5x 兑换码（美国区）',
    brand: 'claude',
    name: 'Claude Max 5X 官方兑换码',
    tierCode: 'MAX 5X · US',
    coverMetric: '5倍用量 · 美区卡密',
    subtitle: '面向深度 Claude Code 与长上下文开发者的美区 Max 5X 官方数字兑换码',
    listPrice: 986.83,
    promoPrice: 937.49,
    stockQty: 0,
    stockStatus: 'out',
    region: '美国区 (US)',
    channel: '自动发放数字兑换码',
    duration: '1 个月官方会员',
    warranty: '未使用前卡密有效',
    tags: ['Max 5X', '美区兑换码', '开发者优选', '暂时缺货'],
    checkoutWarning: '当前暂时缺货。发码后套餐与美区归属固定，请留意补货动态。',
    highlights: [
      'Claude Max 5X 官方会员数字兑换码，提供 5 倍 Pro 级别高阶模型额度',
      '适合高频使用 Claude Code、大型仓库重构与长上下文分析的开发者',
      '美国区正规数字卡密，在线兑换中心自助验证开通',
    ],
    specs: [
      { label: '套餐档位', value: 'Claude Max 5X 数字兑换码' },
      { label: '适用地区', value: '美国区（US）' },
      { label: '交付方式', value: '自动发送数字卡密' },
      { label: '当前库存', value: '暂时售罄（待补货）' },
    ],
    requirements: [
      '发码后套餐与美国区付款地区固定不可变更',
      '卡密未使用前有效，会员服务周期以实际兑换生效后计算',
    ],
    warrantyRules: [
      '保证发码全新未用；兑换成功后不支持退换',
    ],
    steps: [
      '当前补货中，可联系客服预约到货通知',
      '有货后下单领取卡密并在在线兑换中心完成自助激活',
    ],
    comparison: {
      tierLabel: 'Claude Max 5X',
      usageQuota: '5 倍 Pro 高阶用量 · 重度编程推荐',
      extras: '美区数字兑换码 · 随时自助兑换',
      eligibility: '适用美国区付款环境',
    },
  },
  {
    slug: 'claude-max-20x-us-code',
    goodsNo: 'G38792129',
    sourceOriginalName: 'Claude Max 20x 兑换码（美国区）',
    brand: 'claude',
    name: 'Claude Max 20X 官方兑换码',
    tierCode: 'MAX 20X · US',
    coverMetric: '20倍旗舰 · 美区卡密',
    subtitle: 'Anthropic 旗舰 20 倍高配额会员数字兑换码，专为全天候工程团队与极客打造',
    listPrice: 1973.56,
    promoPrice: 1874.88,
    stockQty: 0,
    stockStatus: 'out',
    region: '美国区 (US)',
    channel: '自动发放数字兑换码',
    duration: '1 个月官方会员',
    warranty: '未使用前卡密有效',
    tags: ['Max 20X', '旗舰顶配', '美区兑换码', '暂时缺货'],
    checkoutWarning: '当前暂时缺货。补货后开放下单，发码后套餐与美区归属固定。',
    highlights: [
      'Claude Max 20X 旗舰级官方会员兑换码，高达 20 倍 Pro 额度上限',
      '支撑长时间连续 Agent 编程任务与超高频 Opus / Sonnet 推理需求',
      '美国区数字卡密自动发货，未使用前保持有效',
    ],
    specs: [
      { label: '套餐档位', value: 'Claude Max 20X 数字兑换码' },
      { label: '适用地区', value: '美国区（US）' },
      { label: '交付方式', value: '自动发送数字卡密' },
      { label: '当前库存', value: '暂时售罄（待补货）' },
    ],
    requirements: [
      '发码后套餐与适用付款地区（美国区）固定',
      '会员周期非兑换码有效期，卡密在未兑换前保持有效',
    ],
    warrantyRules: [
      '保证发码全新有效；虚拟卡密一经兑换不退不换',
    ],
    steps: [
      '当前暂时缺货，如需大额/旗舰档位补货通知请添加客服微信 1534915553',
      '补货后下单领取卡密并在在线兑换中心自助激活',
    ],
    comparison: {
      tierLabel: 'Claude Max 20X',
      usageQuota: '20 倍 Pro 旗舰用量 · 全天候工程开发',
      extras: '美区数字兑换码 · 最高优先级额度',
      eligibility: '适用美国区付款环境',
    },
  },

  // ==================== 成品号 (4) ====================
  {
    slug: 'account-chatgpt-free-2fa',
    goodsNo: 'G36394337',
    sourceOriginalName: 'G Free-账密 2fa AT（不保AT失效 ） ——适合各类业务(可网页，除Codex)',
    brand: 'account',
    name: 'ChatGPT Free 成品号 (2FA/AT)',
    tierCode: 'GPT FREE',
    coverMetric: '含账密 · 2FA · AT',
    subtitle: '适用于各类网页端与日常业务场景（不可用于 Codex），自动发货现货充足',
    badge: '超高性价比',
    listPrice: 0.08,
    promoPrice: 0.08,
    stockQty: 506,
    stockStatus: 'high',
    region: '通用成品号',
    channel: '24 小时自动发卡',
    duration: '成品号交付',
    warranty: '质保首登测试',
    tags: ['含 2FA', '含 AT 令牌', '不可用于 Codex', '现货 506 件'],
    checkoutWarning: '未绑定手机接码，不可用于 Codex；不保 AT 失效，质保仅限提取后立即首登测试。',
    highlights: [
      '完整交付格式：邮箱----密码----2FA----access_token，适合各类网页端常规业务',
      '单价极低（¥0.08），单次最高可购 10 件，24 小时全自动发卡',
      '支持提取后立即首次登录测试质保',
    ],
    specs: [
      { label: '账号类型', value: 'ChatGPT Free 基础成品号' },
      { label: '发货格式', value: '邮箱----密码----2fa----access_token' },
      { label: '适用范围', value: '网页端与常规业务（不可用于 Codex）' },
      { label: '单笔限购', value: '最多 10 件' },
      { label: '质保规则', value: '仅保提取后立即测试的首次登录' },
    ],
    requirements: [
      '本商品未接码，不可用于 Codex 业务，拍前请确认用途（不会用请勿下单）',
      '不保 AT（access_token）失效：如 AT 失效请直接使用账密与 2FA 重新登录获取',
      '账号一经成功登录、修改资料或延迟测试即视为交付完成，免费试用资格不在售后范围内',
    ],
    warrantyRules: [
      '仅质保提取后立即测试的首次登录，因 AT 失效或免费试用资格申请退款不予支持',
      '非商品本身质量问题不退不换',
    ],
    steps: [
      '点击「立即购买」完成支付，系统自动发放 4 段格式卡密',
      '收货后请立即在干净网络环境下使用账密与 2FA 完成首登测试',
    ],
    comparison: {
      tierLabel: 'GPT Free 成品号',
      usageQuota: '网页端常规 Free 使用（除 Codex）',
      extras: '含 2FA + AT · 支持多件采购',
      eligibility: '仅保立即首登，不保 AT 失效',
    },
  },
  {
    slug: 'account-claude-free-us',
    goodsNo: 'G70604292',
    sourceOriginalName: 'Claude成品号Free版微软邮箱美国家宽注册',
    brand: 'account',
    name: 'Claude Free 成品号 (美国家宽)',
    tierCode: 'CLAUDE FREE',
    coverMetric: '8段完整交付 · 可换绑',
    subtitle: '美国家宽原生环境 + 微软长效邮箱注册，附带辅助安全邮箱与 SessionKey，支持 100% 私有化换绑',
    badge: '支持私有换绑',
    listPrice: 2.08,
    promoPrice: 1.98,
    stockQty: 296,
    stockStatus: 'high',
    region: '美国家宽原生环境',
    channel: '24 小时自动发卡（8 段卡密）',
    duration: '成品号交付',
    warranty: '24h 首登首用质保',
    tags: ['美国家宽', '微软长效邮箱', '附辅助邮箱可换绑', '含 SessionKey'],
    checkoutWarning: '为未订阅 Free 体验版（非 Pro），请在 24 小时内使用干净海外环境完成首登并换绑安全信息。',
    highlights: [
      '海外原生家宽环境注册 + 微软 Hotmail 长效邮箱，纯净未订阅状态，适合体验与后续自充',
      '8 段完整交付：主邮箱、密码、Client_ID、Refresh_Token、131 位完整 SessionKey、辅助邮箱及取件网址',
      '附带辅助安全邮箱，可在微软安全中心收码直接换绑个人手机/邮箱并删旧绑，100% 资产私有化',
      '支持账密登录、Cookie 写入 SessionKey 免密直登、OAuth2 API/IMAP 快捷取件多种用法',
    ],
    specs: [
      { label: '账号类型', value: 'Claude Free 纯净成品号（非 Pro）' },
      { label: '注册环境', value: '美国家宽原生网络 + 微软邮箱' },
      { label: '发货格式', value: '8 段完整卡密（含 RT / SessionKey / 辅助邮箱）' },
      { label: '安全换绑', value: '支持删除原辅助邮箱，换绑个人安全方式' },
      { label: '质保时效', value: '收货后 24 小时内首登首用质保' },
    ],
    requirements: [
      '本账号为 Free 未订阅体验版（不含 Pro 会员），适合轻量使用或自行充值升级',
      '收货后请务必在 24 小时内于干净独立的海外合规网络环境下完成首次登录测试',
      '建议到手后及时登录微软安全中心换绑个人安全邮箱/手机号以保障账号长期归属',
    ],
    warrantyRules: [
      '提供收货后 24 小时内首登首用质保',
      '因脏 IP、高风控网络环境或超期未测试导致的验证/封禁不在售后范围内',
    ],
    steps: [
      '下单付款后获取 8 段完整卡密字段',
      '可使用主邮箱+密码登录 claude.ai，或将第 5 段 SessionKey 写入 Cookie 免密直登',
      '通过辅助邮箱网址收码，在微软安全中心换绑为个人安全方式并删除旧辅助邮箱',
    ],
    comparison: {
      tierLabel: 'Claude Free 成品号',
      usageQuota: 'Claude Free 基础版（可自充升级）',
      extras: '8 段完整字段 · 含辅助邮箱防找回',
      eligibility: '需 24h 内在干净海外环境首登',
    },
  },
  {
    slug: 'account-antigravity-aged-2fa',
    goodsNo: 'G17812411',
    sourceOriginalName: '⭐【优质】Antigravity反重力资格普号2fa，🔥1年老号稳定抗封👊（仔细看商品说明）',
    brand: 'account',
    name: 'Antigravity 资格老号 (1年普号 2FA)',
    tierCode: 'ANTIGRAVITY',
    coverMetric: '1年老号 · 含资格普号',
    subtitle: '带反重力资格的 1 年美区为主老号（不含 Pro），含 2FA，适合懂纯净 IP 养号的进阶用户',
    badge: '1年抗封老号',
    listPrice: 30.43,
    promoPrice: 28.91,
    stockQty: 4,
    stockStatus: 'low',
    region: '美区为主（混合 IP）',
    channel: '24 小时自动发卡',
    duration: '1 年老号成品交付',
    warranty: '1 小时内首登质保',
    tags: ['含反重力资格', '不含 Pro', '需手机养号 7 天', '新手慎拍'],
    checkoutWarning: '强提醒：到手须用手机纯净固定 IP 静置养号 7 天，7 天内严禁登 PC 或直接登反重力，且仅保 1 小时首登！',
    highlights: [
      '1 年沉淀老号，已带 Antigravity 反重力资格（普通白号，不含 Pro 订阅）',
      '发货格式：邮箱名 + 密码 + 2FA（不含 RT），支持安卓 Google Play / 苹果 Gmail App 稳妥过户登录',
      '发货起 1 小时内首次登录失败（账密错误/无法访问等非用户责任）包换',
    ],
    specs: [
      { label: '账号类型', value: 'Antigravity 资格 1 年老号（普号不含 Pro）' },
      { label: '发货格式', value: '邮箱名 + 密码 + 2FA（不含 RT）' },
      { label: '登录入口', value: 'accounts.google.com（建议先手机端登录）' },
      { label: '养号要求', value: '固定纯净 IP 手机静置 7 天后再登 PC/反重力' },
      { label: '质保范围', value: '发货起 1 小时内首次登录质保' },
    ],
    requirements: [
      '【极其重要】必须先用手机固定纯净 IP（安卓 Google Play / 苹果 Gmail App）登录静置养号 7 天，7 天内禁止登 PC、禁止改密/改 2FA/绑支付方式、禁止直接登录反重力',
      '反重力后续如触发二次/三次验证（扫脸/短信等）需用户本人完成，不适合批量囤号',
      '新手、不了解 IP 纯净度或使用免费/万人共享代理的用户请勿下单；自营不保可薅谷歌订阅羊毛',
    ],
    warrantyRules: [
      '仅质保「发货起 1 小时内首次登录」：非用户原因导致首登失败可联系客服更换',
      '一旦登录成功或超过 1 小时即视为售后结束；未按要求手机养号直接 PC 登录触发风控无售后',
    ],
    steps: [
      '准备干净独立的海外住宅/固定 IP 与手机端 Gmail 或 Google Play',
      '下单取货后 1 小时内登录 accounts.google.com 完成首登验证',
      '保持静置养号满 7 天后再修改安全信息及在 PC 端使用反重力',
    ],
    comparison: {
      tierLabel: 'Antigravity 1年老号',
      usageQuota: '带反重力资格（普号，不含 Pro）',
      extras: '1 年老号 · 账密 + 2FA',
      eligibility: '仅限进阶用户，须手机养号 7 天',
    },
  },
  {
    slug: 'account-x-new-token',
    goodsNo: 'G53030632',
    sourceOriginalName: 'X|账号-高品质成品新号1-10天-自动发货',
    brand: 'account',
    name: 'X (Twitter) 高品质成品新号',
    tierCode: 'X ACCOUNT',
    coverMetric: '1-10天新号 · 含 Token',
    subtitle: '自带 2FA、Token 与原邮的高品质 X 成品新号，支持 Token 插件登录，质保 24h 首登',
    listPrice: 5.48,
    promoPrice: 5.21,
    stockQty: 10,
    stockStatus: 'normal',
    region: '通用海外账号',
    channel: '24 小时自动发卡',
    duration: '1-10 天成品新号',
    warranty: '24 小时首登质保',
    tags: ['含 Token / 2FA', '附带原邮', '自动发货', '建议先测 1 个'],
    checkoutWarning: '仅质保发货后 24 小时内登录前首页冻结，建议使用 Token 插件 + 独立 IP 登录，先拍 1 个测试。',
    highlights: [
      '完整交付 6 段信息：账号 - 密码 - 2FA - Token - 邮箱 - 邮箱密码',
      '1-10 天高品质成品新号，24 小时全自动发货，支持 Chrome X-Token-Login 插件快捷登录',
      '提供发货后 24 小时内登录前首页冻结售后保障',
    ],
    specs: [
      { label: '账号类型', value: 'X (Twitter) 1-10 天成品新号' },
      { label: '发货格式', value: '账号-密码-2FA-Token-邮箱-邮箱密码' },
      { label: '2FA / 邮箱', value: '支持 2fa.vip 与 Outlook / Firstmail 取件' },
      { label: '质保规则', value: '发货后 24 小时内首登（仅保登前首页冻结）' },
    ],
    requirements: [
      '多号批量操作请务必配合指纹浏览器与独立 IP 环境隔离，切勿同 IP 多登引发连环封号',
      '建议先拍 1 个测试环境兼容性，确认可用后再按需采购',
      '长期使用请先用 Token 登录后再修改密码，避免直接异常触发风控',
    ],
    warrantyRules: [
      '仅质保发货后 24 小时内「登录前即已冻结」的情况，超时或登录后触发的风控一律不售后',
    ],
    steps: [
      '下单自动领取 6 段格式账号信息',
      '使用独立 IP 浏览器（推荐配合 X Token Login 插件）在 24 小时内完成首登测试',
      '稳定登录后按需修改密码与安全设置',
    ],
    comparison: {
      tierLabel: 'X 成品新号',
      usageQuota: '1-10 天新号 · 含 Token 与原邮',
      extras: '支持插件登录 · 24h 首登质保',
      eligibility: '需独立 IP，建议先购 1 个测试',
    },
  },

  // ==================== 邮箱 (5) ====================
  {
    slug: 'email-outlook-oauth2',
    goodsNo: 'G35101285',
    sourceOriginalName: '【零】全新 微软邮箱Outlook Hotmail-令牌长效(已授权oauth2，IMAP GRAPH)',
    brand: 'email',
    name: '微软 Outlook / Hotmail 全新邮箱',
    tierCode: 'OUTLOOK · OAuth2',
    coverMetric: '长效令牌 · IMAP/GRAPH',
    subtitle: '全新未注册任何项目的微软邮箱，已授权 OAuth2 / IMAP / GRAPH 长效令牌，批发级超低价',
    listPrice: 0.05,
    promoPrice: 0.05,
    stockQty: 2804,
    stockStatus: 'high',
    region: '微软全球邮箱',
    channel: '24 小时自动发卡',
    duration: '长效 OAuth2 令牌',
    warranty: '低价批发无售后',
    tags: ['全新未注册', 'OAuth2 / IMAP', '快捷取件', '限购 10 件'],
    checkoutWarning: '仅支持通过快捷取件网址/API 收信，无法直接登录微软官网；低价批发链接无售后，重要业务慎用。',
    highlights: [
      '全新纯净 Outlook / Hotmail 微软邮箱，未注册任何第三方项目',
      '已授权 OAuth2、IMAP 与 Microsoft Graph，附带 client_id 与长效 refresh_token',
      '支持快捷取件平台（mail.leadbee.cn）一键粘贴查收邮件，单价仅 ¥0.05',
    ],
    specs: [
      { label: '邮箱类型', value: '微软 Outlook / Hotmail（通用）' },
      { label: '发货格式', value: '邮箱----密码----client_id----refresh_token' },
      { label: '收信方式', value: '快捷取件网址 / OAuth2 API / IMAP' },
      { label: '单笔限购', value: '最多 10 件' },
      { label: '售后说明', value: '微利批发价，售出无售后' },
    ],
    requirements: [
      '只能通过配套快捷取件网址或 API/IMAP 取件，无法直接登录微软网页版官网',
      '适合短期/批量业务注册收码，重要核心业务请勿使用此类批发货源邮箱',
      '对邮箱后缀有特定需求请在下单前先联系客服确认；收货后请自行刷新 token',
    ],
    warrantyRules: [
      '批发特价商品（¥0.05），利润微薄，拍下即认可无售后条款，看好再下单',
    ],
    steps: [
      '点击「立即购买」自动获取 4 段邮箱与令牌卡密',
      '复制整行卡密粘贴到快捷取件页或接入自有 IMAP/GRAPH 程序即可收件',
    ],
    comparison: {
      tierLabel: 'Outlook OAuth2',
      usageQuota: '短期/批量收码 · 已授权 IMAP/GRAPH',
      extras: '¥0.05 批发价 · 现货 2894 件',
      eligibility: '仅快捷取件/API，不可登官网',
    },
  },
  {
    slug: 'email-icloud-api',
    goodsNo: 'G55810085',
    sourceOriginalName: 'icloud邮箱',
    brand: 'email',
    name: 'iCloud 快捷收码邮箱 (带 API)',
    tierCode: 'iCLOUD · API',
    coverMetric: '99.9% 接码 · 独立链接',
    subtitle: '自带独立收件 API 网址的 iCloud 邮箱，打开链接直接看最新验证码，注册辅助利器',
    listPrice: 0.15,
    promoPrice: 0.14,
    stockQty: 1471,
    stockStatus: 'high',
    region: 'iCloud 邮箱',
    channel: '24 小时自动发卡',
    duration: '卡密即时交付',
    warranty: '售出无售后',
    tags: ['附独立收件 API', '即开即收', '注册辅助', '现货 1476 件'],
    checkoutWarning: '售出即无售后！若用于注册 OpenAI，请务必立刻设置密码并开启 2FA 防后续依赖邮箱。',
    highlights: [
      '发货格式清晰：icloud邮箱----专属收件API链接，打开浏览器直接查看最新邮件',
      '99.9% 高稳定收码率，无需配置客户端或登录苹果账号，即买即用',
      '库存充足（1476 件），折后仅 ¥0.14/个',
    ],
    specs: [
      { label: '邮箱类型', value: 'iCloud 专属收码邮箱' },
      { label: '发货格式', value: 'icloud邮箱----专属接码 API 网址' },
      { label: '查收方式', value: '浏览器打开 API 链接刷新查看最新一封邮件' },
      { label: '售后说明', value: '特价消耗品，售出即无售后' },
    ],
    requirements: [
      '收件链接仅显示最新一条邮件；如发送后未立即显示，请刷新页面或重发一次邮件',
      '若用于注册 OpenAI 等重要平台账号，注册后请务必立即设置独立密码并开启 2FA 动态验证，避免日后邮箱失效影响登录',
    ],
    warrantyRules: [
      '低价消耗品，售出即无售后，请确认适用场景后再下单',
    ],
    steps: [
      '下单后自动获取「iCloud 邮箱 + 专属收件链接」',
      '填写该邮箱接收验证码，打开配套 API 链接刷新读取最新验证码',
      '完成注册后第一时间给目标账号设置密码与 2FA',
    ],
    comparison: {
      tierLabel: 'iCloud API 邮箱',
      usageQuota: '网页 API 直接读取最新验证码',
      extras: '¥0.14/个 · 免客户端配置',
      eligibility: '售出无售后，注册后须设 2FA',
    },
  },
  {
    slug: 'email-mailcom',
    goodsNo: 'G19326247',
    sourceOriginalName: 'Mail 邮箱',
    brand: 'email',
    name: 'Mail.com 独立个人邮箱',
    tierCode: 'MAIL.COM',
    coverMetric: '网页直登 · 到手可用',
    subtitle: '海外主流 Mail.com 独立账密邮箱，直接登录官网收发邮件，质保到手可登',
    listPrice: 1.83,
    promoPrice: 1.74,
    stockQty: 69,
    stockStatus: 'high',
    region: 'Mail.com 官网直登',
    channel: '24 小时自动发卡',
    duration: '独立成品邮箱',
    warranty: '质保到手可登录',
    tags: ['mail.com 官网', '账密直登', '非 Gmail', '现货 70 件'],
    checkoutWarning: '注意：本品为 mail.com 邮箱，不是 Gmail！拍错不退，不保证能注册所有第三方风控平台。',
    highlights: [
      '海外主流 mail.com 独立个人邮箱，发货格式简洁：邮箱----邮箱密码',
      '支持直接访问 mail.com 官网收发邮件，质保到手可正常登录',
    ],
    specs: [
      { label: '邮箱类型', value: 'Mail.com 个人邮箱（非 Gmail）' },
      { label: '发货格式', value: '邮箱----邮箱密码' },
      { label: '登录入口', value: 'https://www.mail.com' },
      { label: '质保范围', value: '质保邮箱到手可正常登录' },
    ],
    requirements: [
      '请注意这是 mail.com 邮箱，不是 Gmail 邮箱，拍错不退',
      '邮箱本身可正常登录不代表保证能通过所有第三方平台注册风控，第三方平台拒注不作为退款依据',
    ],
    warrantyRules: [
      '质保到手可正常登录 mail.com，拍错或第三方平台注册限制不在售后范围内',
    ],
    steps: [
      '下单后获取「邮箱----密码」卡密',
      '访问 mail.com 官网直接登录收发邮件',
    ],
    comparison: {
      tierLabel: 'Mail.com 邮箱',
      usageQuota: '独立个人网页邮箱直登',
      extras: '账密交付 · 质保到手可登',
      eligibility: '非 Gmail，不包特定平台注册',
    },
  },
  {
    slug: 'email-google-2fa',
    goodsNo: 'G94136664',
    sourceOriginalName: '【特价Google个人邮箱】｜2fa登录，无任何售后',
    brand: 'email',
    name: '特价 Google 个人邮箱 (含 2FA)',
    tierCode: 'GMAIL · 2FA',
    coverMetric: '谷歌个人号 · 含 2FA',
    subtitle: '特价谷歌个人 Gmail 账号，附带 2FA 密钥辅助安全验证，仅保首次可登录',
    listPrice: 7.91,
    promoPrice: 7.51,
    stockQty: 5,
    stockStatus: 'low',
    region: 'Google 个人账号',
    channel: '24 小时自动发卡',
    duration: '个人成品号交付',
    warranty: '仅保首次登录',
    tags: ['Google 个人邮', '含 2FA 密钥', '特价清仓', '新手慎拍'],
    checkoutWarning: '特价商品无后续售后，仅保证第一次能正常登录，不熟悉 Google 2FA 登录流程请勿下单。',
    highlights: [
      '标准 Google 个人邮箱账号，完整交付：Google账号----密码----2FA 密钥',
      '折后仅 ¥7.51，性价比突出，自动秒发',
    ],
    specs: [
      { label: '邮箱类型', value: '特价 Google 个人 Gmail 邮箱' },
      { label: '发货格式', value: 'Google账号----密码----2FA' },
      { label: '库存状态', value: '快照余 6 件' },
      { label: '售后说明', value: '特价无后续售后，仅保证首次可登录' },
    ],
    requirements: [
      '仅保证第一次登录可正常进入，请使用干净海外网络环境并熟悉 2FA 动态码验证',
      '不会使用 2FA 或不熟悉谷歌账号登录的用户请勿下单',
    ],
    warrantyRules: [
      '特价款无后续长期售后，仅保障首次登录有效',
    ],
    steps: [
      '下单获取「Google 账号 + 密码 + 2FA 密钥」',
      '使用干净节点登录 Google，输入 2FA 动态验证码完成首次登录',
    ],
    comparison: {
      tierLabel: '特价 Google 邮箱',
      usageQuota: '个人 Gmail 账号（含 2FA）',
      extras: '¥7.51 特价 · 自动秒发',
      eligibility: '仅保首次登录，无后续售后',
    },
  },
  {
    slug: 'email-us-edu',
    goodsNo: 'G82767562',
    sourceOriginalName: '【教育邮箱】【美区】edu 结尾【成品号非租用】【附姓名学号】',
    brand: 'email',
    name: '美区 .edu 高校教育邮箱 (附姓名学号)',
    tierCode: 'US .EDU',
    coverMetric: '成品非租用 · 微软颁发',
    subtitle: '美国正规高校 .edu 结尾成品教育邮箱，完整附带学生姓名、学号、学校与 2FA 密钥',
    badge: '成品非租用',
    listPrice: 48.68,
    promoPrice: 46.25,
    stockQty: 18,
    stockStatus: 'normal',
    region: '美国高校 (.edu)',
    channel: '24 小时自动发卡',
    duration: '成品教育邮箱（非租用）',
    warranty: '售出不退（仅售邮箱）',
    tags: ['美区 .edu', '附姓名学号', '微软教育邮', '成品非租用'],
    checkoutWarning: '本教育邮箱为微软体系颁发，不能直接当作 Google 账号登录！仅售邮箱本身，不提供衍生业务教学，售出不退。',
    highlights: [
      '美国正规高校 .edu 结尾成品教育邮箱（非租用），归属清晰',
      '6 段完整资料交付：学生邮箱----密码----2FA 密钥----姓名----学号----学校',
      '支持通过高校官网学生门户（如 UMGC 等）配合 2FA 登录进入个人工作台',
    ],
    specs: [
      { label: '邮箱类型', value: '美国高校 .edu 成品教育邮箱（非租用）' },
      { label: '邮件系统', value: '微软教育邮箱体系（非 Google 体系）' },
      { label: '发货格式', value: '邮箱----密码----2FA密钥----姓名----学号----学校' },
      { label: '2FA 验证', value: '支持 2fa.fan 等标准 TOTP 工具生成动态码' },
      { label: '售后说明', value: '仅售邮箱本身，售出不退不提供第三方教学' },
    ],
    requirements: [
      '该教育邮箱为微软体系颁发，不能直接作为 Google 账号使用，请勿以此申请售后退款',
      '仅销售教育邮箱本身，不负责各类第三方学生优惠/福利的具体申请教学，不会使用请勿拍',
      '虚拟成品资料类商品售出后不支持退换',
    ],
    warrantyRules: [
      '确保交付的高校教育邮箱及配套学生资料完整真实；售出不退，不承担第三方福利审核结果',
    ],
    steps: [
      '下单获取 6 段完整学生邮箱与 2FA 密钥资料',
      '打开对应高校官网进入「学生门户」使用教育邮箱与密码登录',
      '通过 2FA 工具输入密钥生成 6 位动态验证码，完成验证进入工作台',
    ],
    comparison: {
      tierLabel: '美区 .edu 教育邮',
      usageQuota: '美国高校成品 .edu（附姓名学号）',
      extras: '非租用 · 含 2FA 密钥与学校信息',
      eligibility: '微软体系（非谷歌），售出不退',
    },
  },

  // ==================== 验证码 (2) ====================
  {
    slug: 'sms-openai-icloud-otp',
    goodsNo: 'G46838746',
    sourceOriginalName: 'Icloud 短效谷歌验证码 接马邮箱（注册openai专用）',
    brand: 'sms',
    name: 'OpenAI 注册专用短效收码邮箱',
    tierCode: 'OTP · 3 CODES',
    coverMetric: '有效 20 分钟 · 最多 3 码',
    subtitle: '专为注册 OpenAI 打造的短效 iCloud 收码服务，CDK 自助兑换，建议注册后立即开启 2FA',
    badge: '注册 OpenAI 专用',
    listPrice: 0.31,
    promoPrice: 0.29,
    stockQty: 46,
    stockStatus: 'high',
    region: 'OpenAI 注册专用',
    channel: 'CDK 自助兑换收码',
    duration: '有效 20 分钟 / 最多 3 码',
    warranty: 'CDK 无效/分配失败售后',
    tags: ['有效 20 分钟', '最多收 3 码', 'CDK 自助兑换', '折后 ¥0.29'],
    checkoutWarning: '短效收码服务（不含邮箱登录密码），有效约 20 分钟、最多收 3 码！注册后务必 5-10 分钟内设密码并开 2FA。',
    highlights: [
      '专为 OpenAI 新号注册流程优化，CDK 自助兑换立即分配短效收码邮箱',
      '每个 CDK 有效约 20 分钟、最多可接收 3 次验证码，足以完成注册与安全初始化',
      '折后仅 ¥0.29，支持 CDK 无效或邮箱分配失败售后',
    ],
    specs: [
      { label: '服务类型', value: 'OpenAI 注册专用短效收码服务' },
      { label: '有效时长', value: '20 分钟（请兑换后尽快完成注册）' },
      { label: '收码次数', value: '最多接收 3 次验证码' },
      { label: '交付方式', value: '自动发 CDK 卡密，自助页面兑换' },
      { label: '质保范围', value: '仅支持 CDK 无效或邮箱分配失败售后' },
    ],
    requirements: [
      '本商品为短效收码服务，不含长期邮箱登录密码，请在兑换后的 20 分钟有效窗口内一气呵成完成注册',
      '注册 OpenAI 后请立即设置独立密码，并在 5～10 分钟内开通 2FA 认证器保存密钥，后续用「密码 + 2FA」登录',
      '拍错一律不售后，请看清为短效收码服务再下单',
    ],
    warrantyRules: [
      '仅针对 CDK 无效或系统分配邮箱失败提供售后补发/处理',
      '超时未注册、拍错或未及时开启 2FA 导致后续无法收码不在售后范围内',
    ],
    steps: [
      '准备好注册环境后再下单并兑换 CDK 获取短效邮箱',
      '立刻前往 OpenAI 注册并在收码页查收验证码（最多 3 次）',
      '注册成功后第一时间设置账号密码并开启 2FA 认证器，妥善保存恢复密钥',
    ],
    comparison: {
      tierLabel: 'OpenAI 短效收码',
      usageQuota: '20 分钟有效 · 最多收 3 次验证码',
      extras: 'CDK 自助兑换 · ¥0.29/次',
      eligibility: '仅收码无密码，注册后须开 2FA',
    },
  },
  {
    slug: 'sms-codex-us-phone',
    goodsNo: 'G34676019',
    sourceOriginalName: '【Codex】美区手机号｜一次性短信',
    brand: 'sms',
    name: 'Codex 美区 (+1) 一次性短信验证',
    tierCode: 'US +1 · OTP',
    coverMetric: 'Codex 专用 · 免费换号 10 次',
    subtitle: '用于 OpenAI Codex / 客户端登录手机号验证，支持最多 10 次免费换号，质保首码必到',
    listPrice: 2.19,
    promoPrice: 2.08,
    stockQty: 76,
    stockStatus: 'high',
    region: '美国 (+1)',
    channel: 'CDK 自助取号接码',
    duration: '一次性单次验证',
    warranty: '质保首码成功接收',
    tags: ['美区 +1 号码', 'Codex 专用', '免费换号 10 次', '不支持注册'],
    checkoutWarning: '仅用于 Codex / 客户端登录时的手机验证，不支持新账号注册，且不支持后续二次验证！',
    highlights: [
      '美国（+1）号码资源，专用于 OpenAI Codex 及客户端登录手机短信验证',
      '遇到号码不可用或未收到短信时，可在自助兑换页免费换号最多 10 次（间隔 30 秒）',
      '质保首码成功接收，24 小时自动发卡，现货 77 件',
    ],
    specs: [
      { label: '适用场景', value: 'OpenAI Codex / 客户端登录手机验证' },
      { label: '号码归属', value: '美国（+1）一次性号码' },
      { label: '使用次数', value: '仅限一次性收码（不支持二次验证）' },
      { label: '换号机制', value: '未收码支持自助免费换号最多 10 次（每次间隔 30 秒）' },
      { label: '质保规则', value: '仅质保首码，成功收到验证码即服务完成' },
    ],
    requirements: [
      '仅用于 Codex / 客户端登录阶段的手机号验证，不支持用于账号注册',
      '一次性号码不保证后续可复用，不支持日后二次短信验证',
      '收不到验证码时请勿急于关闭页面，直接在兑换页点击免费换号（最多 10 次）',
    ],
    warrantyRules: [
      '仅质保首码接收，成功接收验证码即视为服务交付完成',
      '官方风控、后续二次验证及号码自然失效不在质保范围；除卡密本身质量问题外概不退款',
    ],
    steps: [
      '点击「立即购买」自动获取接码 CDK 与自助兑换地址',
      '打开兑换页获取美区（+1）手机号并填入 Codex 验证页',
      '如 30 秒未收到验证码，可直接点击免费换号重试直至成功接收首码',
    ],
    comparison: {
      tierLabel: 'Codex 美区短信',
      usageQuota: '一次性首码接收 · 最多免费换号 10 次',
      extras: '美国 (+1) 号码 · 质保首码',
      eligibility: '仅限 Codex/客户端登录，不可注册',
    },
  },
]

export const PRODUCTS = catalog.map(product => {
  const cents = Math.round(product.listPrice * 100)
  const discount = promoActive ? Math.round(cents * (1 - STORE_CONFIG.promo.discountRate)) : 0
  return { ...product, promoPrice: (cents - discount) / 100 }
})

export const FAQS = [
  {
    q: '购买直充或兑换码需要提供我的账号密码或验证码吗？',
    a: '完全不需要。AI 星球所有订阅均采用「卡密发货 + 官方自助充值/兑换」模式，付款后系统会发送卡密和图文指引，由您本人在官方环境自助完成激活。请勿向任何人发送账号密码、短信验证码或长期登录凭证。',
  },
  {
    q: '「年末 1 件 9.5 折」优惠怎么使用？需要领券吗？',
    a: '无需领券。截至 12 月 27 日 23:59，全场单件下单即自动享受 9.5 折。点击「立即购买」跳转至 16688 单品结算页后，底部会自动显示「活动优惠」和折后「支付金额」。页面展示的价格为本次核对快照，最终实付以 16688 实时结算页为准。',
  },
  {
    q: '如果我的账号里已经有会员，可以直接叠加或续费吗？',
    a: '不可以。绝大多数直充套餐（包括 ChatGPT、Gemini、Grok、Claude）均要求账号处于「无有效订阅（Free 免费版）」状态，不支持在有效订阅上覆盖或叠加。已取消自动续费但尚未到期的账号，也需等彻底变为 Free 状态后再充值。',
  },
  {
    q: '为什么点击购买后会跳转到 16688 页面付款？安全吗？',
    a: 'AI 星球是独立品牌展示与导购商城，资金结算、支付宝/微信担保交易与 24 小时自动发卡由 16688 交易平台提供底层保障。点击「立即购买」直接打开对应单品的 16688 官方收银页，电脑端和手机端拉起支付宝/微信支付及自动回调都最稳定。',
  },
  {
    q: '付款完成后在哪里查看卡密、兑换教程和订单状态？',
    a: '下单时填写的「联系邮箱」会自动收到发货通知。您也可以随时点击本站顶部导航栏的「订单查询」，输入联系邮箱或订单号即可实时查询发货卡密与兑换指引。',
  },
  {
    q: '30 天订阅质保包含哪些情况？什么情况不在质保内？',
    a: '在 30 天订阅周期内，若因渠道原因出现非封号类「提前掉订阅」，请凭订单号第一时间联系客服核实处理（部分套餐支持按剩余未使用天数折算退差价）。因账号自身违规、批量调用、反代、频繁切 IP、历史黑卡记录或官方风控封禁导致的问题，不在质保范围内。',
  },
  {
    q: '购买 Gemini Ultra 5X / 20X 有什么特别前置条件？',
    a: '① Gemini Ultra 5X（20TB）下单前必须登录 payments.google.com 在设置最底部「关闭付款资料」，并确保无活跃订阅及余额；② Gemini Ultra 20X（30TB）为土耳其区官充，严格要求使用「从未充值过任何会员的全新白号」。请务必在商品详情的「购买须知」中逐条核对后再下单。',
  },
  {
    q: '为什么目前 Claude 系列商品显示暂时缺货？可以开票吗？',
    a: '库存为最近一次店铺快照，当前 Claude 系列 4 款商品库存为 0，已自动禁止误下单，补货后将第一时间开放。如需补货提醒或咨询开票事宜（部分商品开票需额外收费），可点击右上角「联系客服」添加微信 1534915553。',
  },
].filter(item => promoActive || !item.q.includes('9.5 折'))
