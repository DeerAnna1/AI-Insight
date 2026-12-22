# automation-1784878516943 执行记录

## 2026-11-27 19:14（晚间二次运行）
- 早上 07:35 已生成 2026-11-27 记录；本次为晚间运行，重新抓取后**替换**同日记录（13 条总量不变）
- data.js 位置已由用户迁移至 `ai/data.js`（网页为 `ai/index.html`，相对路径引用 data.js），后续运行注意路径
- 部署：workbuddy_sites_deploy（ToolSearch 返回的实际工具名，指令中的 workbuddy_cloudstudio_deploy 不可用），directory=工作区根目录，entryHtml=ai/index.html，language=static
- shareLink: https://d247382f3ba2466193245423f3187456.sh5.agentos-app.net?sharecode=7ZM3U3IZA3 （线上验证 /ai/data.js HTTP 200 + node --check 通过）
- 内容要点：Anthropic Rust 迁移、英伟达东南亚禁运、国产 AI4S 200亿融资、MAGI-2 图生视频登顶、ElevenLabs 330亿估值
- 复用要点：工具/GitHub 模块 description 初稿容易少于 5 处 ** 加粗，写稿时直接按 6-8 处目标写；Product Hunt 页面 403 无法直连，用 CSDN/热榜解读文章作来源链接

## 2026-11-27 19:26（用户反馈修复：旧链接被 Vue 应用劫持）
- 用户反馈部署链接打开是登录页：根因是当天 18:32 一批陌生 Vue 构建文件被放进工作区根目录并覆盖了根 index.html，而洞察页被挪到了 ai/ 子目录
- 修复：Vue 构建文件全部移入 `vue-app-build-backup/`（未删除），ai/index.html 与 ai/data.js 移回根目录，重新部署
- 验证：旧链接 https://cf572f60089b47cd906f1ee8dc84cb2b.sh5.agentos-app.net 恢复为 AI 洞察页（title 正确），data.js 为 2026-11-27 19:14 版、13 条记录，语法通过
- **重要**：每次运行前先检查根目录 index.html 是否仍是洞察页（防止其他项目的构建文件再次覆盖）；insights 站点必须保持在仓库根目录
- **entryHtml 教训**：入口路径必须与文件实际位置一致。19:14 首次部署时传了 entryHtml=ai/index.html，文件移回根目录后该路径失效，导致手机端从工具箱打开 AI 洞察卡片加载不到入口、回落显示工具箱；19:30 已重新部署修正为 entryHtml=index.html
- 根目录的 Vue 构建文件（我的工具箱应用，另一项目产物）已移入 vue-app-build-backup/，勿删
- **⚠️ 域名机制（19:34 确认）**：sites_deploy 每次调用都会返回一个新的 shareLink，但这些新域名几分钟后会失效（HTTP 400 Cloud Studio 落地页）！唯一稳定可用的地址是 **https://cf572f60089b47cd906f1ee8dc84cb2b.sh5.agentos-app.net/**（早晨部署的沙箱主域名，内容随每次部署自动更新）。**播报和网页链接一律使用此稳定地址**，忽略部署工具返回的 shareLink；部署后验证也用此地址 curl /data.js
- 手机端工具箱打开 AI 洞察显示工具箱的问题：卡片指向的地址失效导致；稳定地址 cf572f... 可直连（无 iframe 限制），建议用户把卡片 URL 改为此地址

## 2026-11-30 10:27（例行运行）
- 新增 2026-11-30 记录（星期一），插在 index 0，总量 13→14 条；node --check 通过
- 部署被 sites_deploy 拦截要求确认（needs_confirmation），因任务指令明确要求重新部署，以 userAskedToPublish=true 通过
- shareLink: https://49c24cf5f747454aa51ba00b84b597d5.sh5.agentos-app.net?sharecode=7ZM3U3IZA3（新临时域名），sandboxId=cf572f60089b47cd906f1ee8dc84cb2b 与稳定域名一致；播报仍用稳定地址
- 验证：稳定地址 /data.js HTTP 200 + node --check 通过，records 14、首条 2026-11-30
- 内容要点：英伟达GTC黄仁勋听证撞期、DeepSeekMath-V2开源（685B IMO金牌）、OpenAI反诉苹果、台积电AI Design Kit、Stripe黑五AI购物智能体+36%
- 工具模块：Wizstar R1（PH 282）、Periscope（PH 173）、potion-base-8M（HF 87万下载）、PiBot（746 Stars）；GitHub：fast-anything 4930、opengame 3635、llm.asm 3744（均避开11-27已用项目）
- 教训：域名前缀每次部署会生成新的临时 shareLink，稳定域名仍是 cf572f...，播报链接一律用稳定地址

## 2026-12-02 07:31（例行运行）
- 新增 2026-12-02 记录（星期三），插在 index 0，总量 14→15 条；node --check 通过；news5/tools4/github3 结构完整
- 工具/GitHub 模块每条 description 按 5-8 处 ** 加粗写，本次全部达标；双引号字符串内只用单引号引术语，语法一次通过
- GitHub API 查 created:>2026-12-01 返回 0（月初），改用 created:>2026-11-15/11-10 放宽时间窗取近期高星项目
- 部署：workbuddy_sites_deploy，directory=根目录，entryHtml=index.html，userAskedToPublish=true，domainPrefix=ai-insights-daily；sandboxId=cf572f...（与稳定域名一致）
- shareLink: https://4525b21a6676472ab2f92d08734c0724.sh5.agentos-app.net?sharecode=7ZM3U3IZA3；播报用本次 shareLink
- 验证：新 shareLink 与稳定域名均 HTTP 200、标题正确；稳定域名 /data.js node --check 通过且含 2026-12-02 记录
- 内容要点：亚马逊Ergo开放权重模型+Trainium3SR、Anthropic Claude破解14年格密码难题、阶跃Step5(600B/53%Token降)、AWS两年加装200万GPU、Meta Muse Charm 299美元
- 工具：Voice Cursor(PH 328)、Skillland(PH 218)、GLM-5.4(PH 123)、mobile-agent-testers(3013★)；GitHub：neonclipping 3190★、openset-llm 3076★、clipy 1828★（均避开历史项目）

## 2026-12-04 07:30（例行运行）
- 新增 2026-12-04 记录（星期五）插在 index 0，总量 15→16 条；node --check 一次通过；根目录 index.html 确认仍为洞察页
- GitHub API created:>2026-11-20 结果仍混入大量垃圾仓库，改用月度趋势榜（githubrepo.cloud/kaiyuanbang/githubtrending.today）交叉核验后用 API 确认真实 Stars
- GitHub：morluto/rea 488498★（月增约6.2万）、pingdotgg/t3code 88486★(+117%)、heygen-com/hyperframes 95346★（均避开历史项目）
- 工具：Hub by Icons8(PH 439/周榜#1)、Obvious(PH 314/日榜#1)、One(PH 273/日榜#2)、Mistral Clipstral(PH 200)；Hub 官方仓库 github.com/icons8/hub；Obvious/One/Clipstral 链接用 productlist.info/shareuhack 的当日报道文章（PH 直接访问 403、mistral.ai/news/clipstral 404、HF 无此模型 ID）
- 部署：workbuddy_sites_deploy，directory=根目录，entryHtml=index.html，userAskedToPublish=true，domainPrefix=ai-insights-daily；sandboxId=cf572f...（与稳定域名一致）
- shareLink: https://3c60e11e31e64c6b964a2dec10967d59.sh5.agentos-app.net?sharecode=7ZM3U3IZA3；新 shareLink 与稳定域名 /data.js 均 HTTP 200、node --check 通过且含 2026-12-04
- 内容要点：八巨头PQC联合声明、GPT-6.2 Astra攻破AISI Zero Energy靶场(5h18m/$50/12全通关)、Gemini 4 Live(0.39秒)、MiniMax M4(2.74T/66B激活)、腾讯混元Hy4单日100万亿Tokens

## 2026-12-22 14:08（离线后补跑/手动续跑）
- 守卫：HOUR=14、MISSING、NET:200 → 满足补跑条件；index.html 仍为洞察页
- 新增 2026-12-22 记录（星期二）插在 index 0，总量 16→17 条；node --check 一次通过；注释行"最后更新"同步改为 14:08
- 用 /tmp/update_data.py（python json.dumps 插入）避免手工拼接超长文件，稳定可靠，可复用此法
- 部署：workbuddy_sites_deploy，directory=根目录，entryHtml=index.html，language=static，userAskedToPublish=true，domainPrefix=ai-insights-daily；sandboxId=cf572f...（与稳定域名一致）
- shareLink: https://ab02a57db85148d89a7044e55d9d4d30.sh5.agentos-app.net?sharecode=7ZM3U3IZA3；新 shareLink 与稳定域名 /data.js 均 HTTP 200、node --check 通过、含 2026-12-22、17 条记录
- 内容要点：OpenAI Voyager/GPT-Ada(受控部署、5倍芯片吞吐、1亿→2800万美元)、Claude 5.6 登顶智能指数65分、GPT-6.2 Cyber(82.7%漏洞利用)、Anthropic 14天限速试点(0.3%)+270项生物学猜想、GPT-6.3 Astra吞吐追平去年7月ChatGPT
- 工具：LayerPx(PH周榜651)、Raycast Agents(PH195)、Fish Audio Realtime1-Mini(PH154/77ms)、ZizkaDB(PH256)；GitHub：all-uncensored-ai 8360★、OpenUltron 2772★、sleepytoken 2466★（均本月新建、避开历史项目）
- 复用要点：Product Hunt 官网可直连拿到当日/昨日/周榜 upvotes（比第三方转述更准）；GitHub API created:>2026-12-01 返回本月高星项目质量尚可，逐个用 /repos 核验 star/语言/创建日期

## 2026-12-22 14:50（巡检静默跳过）
- 守卫：HOUR=14、grep 结果 DONE（今日记录 14:08 已生成）、NET:200 → 命中第 2 条，静默结束
- 未抓取、未改 data.js、未部署、未发送播报；符合"每日仅播报一次、每小时巡检秒退"设计

## 2026-12-22 15:45（巡检静默跳过）
- 守卫：HOUR=15、grep 结果 DONE（今日记录 14:08 已生成）、NET:000（网络不可达）→ 命中第 2 条，DONE 判定优先，静默结束
- 未抓取、未改 data.js、未部署、未发送播报；今日日报已完成，无需补跑

