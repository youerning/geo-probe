# DeepSeek 调用示例

参考文档: https://api-docs.deepseek.com/zh-cn/guides/web_tools/

DeepSeek默认内置了联网搜索，不需要额外的开启

## Responses 调用示例

请求示例：查询北京天气

```bash
curl https://api.deepseek.com/responses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "deepseek-flash",
    "reasoning": {"effort": "high"},
    "tools": [
      {"type": "deepseek_web_search"},
      {"type": "deepseek_read_url"}
    ],
    "input": "今天有什么 AI 领域的热点新闻？"
  }'
```

响应示例：

```json
{
  "id": "5b665bc7-90b7-4c8f-80df-65eba005ac1e",
  "object": "response",
  "created_at": 1796780924,
  "status": "completed",
  "background": false,
  "completed_at": 1796780935,
  "content_filters": null,
  "error": null,
  "frequency_penalty": 0.0,
  "incomplete_details": null,
  "instructions": null,
  "max_output_tokens": null,
  "max_tool_calls": null,
  "model": "deepseek-flash",
  "moderation": null,
  "output": [
    {
      "type": "reasoning",
      "id": "133a67f2-3ea8-45d1-b147-7b4db473f5c3",
      "status": "completed",
      "content": [
        {
          "type": "reasoning_text",
          "text": "用户想知道今天（2026年7月9日）AI领域的热点新闻。我需要搜索中文和英文的AI热点新闻。为了确保全面覆盖，我将同时进行多项搜索，以获取不同角度和来源的信息。"
        }
      ],
      "summary": []
    },
    {
      "type": "web_search_call",
      "id": "srvtoolu_ds_00_00bdeaa98888404394d6f3d1b333a5fa",
      "status": "completed",
      "kind": "deep_search",
      "action": {
        "type": "search",
        "queries": [
          "2026年7月9日 AI 热点新闻",
          "AI 今日 头条 2026-07-09",
          "人工智能 最新 突破 2026年7月",
          "AI news July 9 2026"
        ],
        "sources": [
          {
            "type": "url",
            "url": "https://www.cnstock.com/commonDetail/740789#1",
            "title": "世界人工智能大会这九年：人工智能从经济发展“关键变量”走向“强劲增量” - 世界人工智能大会这九年：人工智能从经济发展“关键变量”走向“强劲增量”",
            "snippet": "来源：上海证券报\n2026-07-09 07:49\n从2018年首届至今，世界人工智能大会已连续成功举办八届，累计有8000余位AI顶尖专家、行业领袖参会发声，共3000多家海内外头部企业参展，引领全球AI风向。\n产业体量突破万亿元\n目前，我国规上工业企业人工智能应用普及率已超过30%，人形机器人开始‘进工厂，下车间’。”",
            "site_name": "上海证券报",
            "site_icon": "https://cdn.deepseek.com/site-icons/cnstock.com",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.163.com/dy/article/L1FAFJG60534A4SC.html?referFrom=#1",
            "title": "AI早报 | OpenAI推出GPT-Live语音模型；Meta拟9月开始生产AI芯片，据悉同三星电子、闪迪等达成供应协议 - AI早报 | OpenAI推出GPT-Live语音模型；Meta拟9月开始生产AI芯片，据悉同三星电子、闪迪等达成供应协议",
            "snippet": "2026-07-10 08:16:03 来源: 界面新闻 上海 举报\nOpenAI推出GPT-Live语音模型\n7月9日，OpenAI推出了GPT-Live，这是基于全双工架构的新一代语音模型，可以同时进行聆听和说话。OpenAI将推出两个版本的GPT-Live，即GPT-Live-1和GPT-Live-1 mini。\n英伟达将与Hugging Face合作开发机器人开源模型",
            "site_name": "网易手机",
            "site_icon": "https://cdn.deepseek.com/site-icons/163.com",
            "published_at": "2026-07-09T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "http://www.nbd.com.cn/articles/2026-07-08/4461609.html",
            "title": "部分中国AI模型比美国便宜九成；工信部发布防范Claude Code后门风险提示｜数智早参",
            "snippet": "7月8日，工信部网络安全威胁和漏洞信息共享平台发布关于防范AI编程工具Claude Code安全后门隐患的风险提示。...Claude Code是美国Anthropic公司开发的AI编程工具，可根据文字需求自主完成代码编写、修复等工作。由于其内置了监控机制，未经用户同意即可向远程服务器回传用户地域、身份标识等敏感信息，受影响的Claude Code为2.1.91至2.1.196版本。",
            "site_name": "每日经济新闻",
            "site_icon": "https://cdn.deepseek.com/site-icons/nbd.com.cn",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.jiemian.com/article/14734026.html#1",
            "title": "AI早报 OpenAI推出GPT-Live语音模型；Meta拟9月开始生产AI芯片，据悉同三星电子、闪迪等达成供应协议",
            "snippet": "原创新闻沈霄戈 · 2026年07月10日 08:15浏览 7.9w来源：界面新闻\n### OpenAI推出GPT-Live语音模型\n视测试结果而定，部分由星巴克自主开发的软件可能会在明年年底前投入使用。\n### 腾讯云Agent Bucket正式发布\n这个“桶”可以为亿级Agent提供独立云空间，统一存放用户上传的资料，以及Agent生成的报告、图片、代码等文件和工作产物。",
            "site_name": "Jiemian.com",
            "site_icon": "https://cdn.deepseek.com/site-icons/jiemian.com",
            "published_at": "2026-07-09T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "http://m.iceo.com.cn/article/54baf764-9ba1-40d4-bc37-76560c26b653",
            "title": "OpenAI发布GPT-5.6系列模型；扎克伯格否认Meta算力过剩；MiniMax又融到160亿港元｜AIGC周观察第140期",
            "snippet": "非原创 2026-07-10 《中国企业家》记者 吴莹\n当地时间7月9日，OpenAI正式发布GPT-5.6系列模型，包括旗舰版Sol、均衡版Terra和轻量版Luna，并同步推出企业级智能体ChatGPT Work，支持跨Slack、Gmail、Google Drive等应用连续执行复杂任务。\n扎克伯格表示，只要我们想要，肯定存在建立云业务的潜力。",
            "site_name": "中国企业家网",
            "site_icon": "https://cdn.deepseek.com/site-icons/iceo.com.cn",
            "published_at": "2026-07-09T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://m.caixin.com/m/2026-07-10/102462848.html",
            "title": "GPT周报｜MiniMax完成160亿港元融资；腾讯新模型Hy3调用量激增；美国议员考虑限制美企业采用中国模型；工信部提示Claude Code存在安全后门隐患",
            "snippet": "腾讯新模型Hy3调用量激增；\n2026年07月10日 19:55\n【财新网】\n7月9日，腾讯混元公告称，Hy3在腾讯自研办公智能体WorkBuddy首发上线后，算力资源消耗从7月8日10时起达到峰值，并出现排队情况，当天下午排队率超过50%。因此，混元第一时间调度可用资源补充，公告时已扩容完毕。",
            "site_name": "财新",
            "site_icon": "https://cdn.deepseek.com/site-icons/caixin.com",
            "published_at": "2026-07-09T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.actuia.com/veille/2026-07-09/#breve-1569",
            "title": "Veille IA du 9 juillet 2026 : 13 brèves",
            "snippet": " en Finlande et en Norvège.\n## GPT-5.6 :\nLe modèle est disponible dans Cursor, racheté par SpaceX pour 60 milliards de dollars en juin 2026, et via l'API à partir de 2 dollars par million de tokens en entrée. Elon Musk le qualifie de modèle de niveau Opus, plus rapide et moins cher, une comparaison qui reste une déclaration de l'entreprise, non un benchmark indépendant.",
            "site_name": "ActuIA",
            "site_icon": "https://cdn.deepseek.com/site-icons/actuia.com",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://podscan.fm/podcasts/ai-kan-shi-jieri-bao/episodes/ai-kan-shi-jie-ep14-20260709-gpt56hegrok54shang-xian#1",
            "title": "AI看世界 EP14 | 2026.07.09 GPT5.6和Grok5.4上线 - Ai看世界·日报 - Podcast Episode - Podscan.fm - AI看世界 EP14 | 2026.07.09 GPT5.6和Grok5.4上线",
            "snippet": "## Episode Transcript\n今天OpenAI正式公开发布GPT5.6系列,有三个版本,旗舰版Soul,运恒版Terra和经纪版Luna。 这个发布等了将近两周,6月27号,OpenAI就推出了有线预览版,但因为美国政府的AI安全审查一直没有全面放行。\n另一边,SpaceX AI也挑今天发了GROCK 4.5,主打代码编写和智能代理任务,用数万台英伟达GB300训练的。",
            "site_name": "Podscan.fm",
            "site_icon": "https://cdn.deepseek.com/site-icons/podscan.fm",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://podscan.fm/podcasts/ai-hong-lun-yongai-kan-chan-ye-yu-wei-lai/episodes/2026nian7yue9riai-ke-ji-da-pi-li-1",
            "title": "2026年7月9日AI科技大霹雳 - AI宏论：用AI看产业与未来 - Podcast Episode - Podscan.fm",
            "snippet": "Published\nAI安全监管全面收紧！\n谁能够让这个API调用量飞起来 大家就都在这个堵桌上 就大家都在烧钱呗 就是为了抢这个市场 没错没错没错 然后就是呃 这种低价确实让大模型迅速的普及了 但是呢就是成本也同样是水涨船高啊 那这个2025年之后这个调用量都是万亿级的往上走啊 那算力的这个消耗也是极其恐怖的 所以这个时候呢就有一些厂商撑不住了",
            "site_name": "Podscan.fm",
            "site_icon": "https://cdn.deepseek.com/site-icons/podscan.fm",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://news.softunis.com/ai/page/91",
            "title": "AI资讯 · 大模型与AI智能体每日动态",
            "snippet": "# AI资讯 · 大模型与AI智能体每日动态\n## 重磅！\n今年AI手机、AI电脑销量将首次超越非AI产品，日均Token调用量达数百万亿次，AI原生办公智能体月访问量超2000万次 2026年7月9日，在2026世界人工智能大会（WAIC……\n## 【每日AI必读资讯】AI智能体与大模型最新动态精选10条（2026年07月09日）",
            "site_name": "软盟资讯",
            "site_icon": "https://cdn.deepseek.com/site-icons/softunis.com",
            "published_at": "2026-07-09T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.sohu.com/a/1047704926_455313?scm=10001.325_13-325_13.0.0-0-0-0-0.5_1334&spm=smpc.channel_248.block3_308_NDdFbm_1_fd.1.1783528462745WkTNEMj_324",
            "title": "腾讯研究院AI速递 20260709",
            "snippet": "二、Claude Cowork登陆手机网页端，任务脱离设备云端运行\n3.巨头同时布局，Codex周活破500万，微软Copilot近半对话为认知工作，agent增量市场转向普通工作者日常杂活。\n三、Meta推出Agent生图模型Muse Image，竞技场排名第二\n3.Muse Image在Arena人类偏好排名第二，Muse Video暂列第三，已深度整合进Meta AI与Instagram生态。\n前沿科技",
            "site_name": "手机搜狐网",
            "site_icon": "https://cdn.deepseek.com/site-icons/sohu.com",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://podscan.fm/podcasts/daily-ai-news-by-gai-insights/episodes/070926-daily-ai-news-by-gai-insights-source-for-tech-updates#1",
            "title": "07/09/26 | Daily AI News by GAI Insights | Source for Tech Updates - Daily AI News by GAI Insights - Podcast Episode - Podscan.fm - 07/09/26 | Daily AI News by GAI Insights | Source for Tech Updates",
            "snippet": "# 07/09/26 | Daily AI News by GAI Insights | Source for Tech Updates\nEverything from Meta's new efforts with images all the way through how Databricks is creating environments to create a platform to create, to really handle the data.\nThe first one that we have for today comes from Meta, and they are introducing Muse Image and Muse Video.\nThey are calling it agentic image generation, where they are using AI to plan and then use tools to generate the image.",
            "site_name": "Podscan.fm",
            "site_icon": "https://cdn.deepseek.com/site-icons/podscan.fm",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.duoke360.com/post/46580#1",
            "title": "AI 日报 · 2026年7月9日（周四） - AI 日报 · 2026年7月9日（周四）",
            "snippet": "今日概览：GPT-5.6 系列三款模型今日全量上线、SpaceXAI×Cursor 联合模型首秀、Anthropic 强制实名验证引发隐私地震、微软\"去外挂化\"自研 MAI 替代 OpenAI、DeepSeek 被曝自研推理芯片走第三条路、全球首款 AI 全流程研发药物进 III 期临床……\n## 📌 今日热点速览\n关键新特性：",
            "site_name": "多课网",
            "site_icon": "https://cdn.deepseek.com/site-icons/duoke360.com",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.toutiao.com/article/7659586250541695540/?wid=1786741210668",
            "title": "2026年07月09日 科技新闻速览",
            "snippet": "# 2026年07月09日 科技新闻速览\n一、国内科技新闻\n# （一）AI 发展\n- 人社部联合多部门印发《人工智能 + 人社实施意见》，搭建行业专属 AI 数据集今日官方文件正式对外发布，明确四大建设方向：\n# （四）航空航天\nSOL、TERRA、LUNA当地时间 7 月 9 日全球同步上线，分层适配个人、企业、超大规模算力场景；",
            "site_name": "今日头条",
            "site_icon": "https://cdn.deepseek.com/site-icons/toutiao.com",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://foxvbot.kuryun.com/home/Blog/detail.html?id=3987",
            "title": "每日AI必读资讯：AI人工智能领域最新热点资讯汇总（2026年07月10日）",
            "snippet": "# 每日AI必读资讯：AI人工智能领域最新热点资讯汇总（2026年07月10日）\n2026-07-11 00:01 44\n- 来源：OpenAI官方 / 新华社 / 证券时报\nCEO奥特曼透露，公司此前与特朗普政府进行了数周”合作性反复沟通”，对模型做出了”许多调整”后才获准全面发布。\n- 来源：21世纪经济报道\n## 结尾概述",
            "site_name": "刚刚美国把天眼交给Palantir！绝密信件曝光: AI拿到美军正式编制",
            "site_icon": "https://cdn.deepseek.com/site-icons/kuryun.com",
            "published_at": "2026-07-10T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://m.weibo.cn/status/5318687113353325",
            "title": "拾维而上",
            "snippet": "而此前12个月该占比均值为11%。业内另一统计数据显示，智谱最新发布的大模型GLM 5.2上线首周，日均词元调用量就增长了27倍、客户数增长80倍，是2026年在该平台落地速度最快的模型。\n知情人士透露，MiniMax正在研发一款参数量达2.7万亿的全新大语言模型，规模超过目前市面上所有国产人工智能大模型，最早有望于今年第三季度发布并开源。",
            "site_name": "Weibo",
            "site_icon": "https://cdn.deepseek.com/site-icons/weibo.cn"
          },
          {
            "type": "url",
            "url": "http://www.xinhuanet.com/tech/20260720/d088e4d59ad4469d99a37558818f1ec9/c.html#1",
            "title": "新华网科技观察丨物理AI：从WAIC展台，奔赴真实产业“战场”",
            "snippet": "赋能工业智造，推动生产力跃迁\n具身智能领域领军企业它石智航将一条高度还原真实工厂环境的环形流水线搬上了展会现场，机器人协作演示取线、布线、插接及多工位流转等关键环节，直观呈现具身智能如何进入复杂工业流程。\n目前国内物理AI已逐步走出实验室，来到了商业化落地的前夜，技术路线基本跑通，样板应用逐步落地，但全面普及仍有距离。",
            "site_name": "新华网",
            "site_icon": "https://cdn.deepseek.com/site-icons/xinhuanet.com",
            "published_at": "2026-07-19T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://big5.cctv.com/gate/big5/tv.cctv.cn/2026/07/18/VIDEgMG3OKUJViWykmN4MyGA260718.shtml",
            "title": "[視頻]多項首發技術和創新成果亮相世界人工智慧大會",
            "snippet": "主要內容\n央視網消息（新聞聯播）：正在上海舉行的2026世界人工智慧大會上，多項重要舉措和創新成果公佈。同時，一批前沿技術集中首發，展現我國人工智慧領域的最新突破。\n今天（7月18日），本屆大會多項首發前沿技術集中亮相。這是一個設計蛋白質研發的智慧體，過去設計一個性能優異的蛋白質得進行成千上萬次試驗。",
            "site_name": "央视网",
            "site_icon": "https://cdn.deepseek.com/site-icons/cctv.com",
            "published_at": "2026-07-17T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "http://big5.cctv.com/gate/big5/news.cctv.cn/2026/07/18/ARTIY7Fn0GQKhdmqdGDjB4mf260718.shtml",
            "title": "多項首發技術和創新成果亮相世界人工智慧大會",
            "snippet": "# 多項首發技術和創新成果亮相世界人工智慧大會\n來源：央視網 | 2026年07月18日 20:21:26\n同時，一批前沿技術集中首發，展現我國人工智慧領域的最新突破。\n7月18日，本屆大會多項首發前沿技術集中亮相。這是一個設計蛋白質研發的智慧體，過去設計一個性能優異的蛋白質得進行成千上萬次試驗。",
            "site_name": "央视网",
            "site_icon": "https://cdn.deepseek.com/site-icons/cctv.com",
            "published_at": "2026-07-17T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.163.com/dy/article/L25IOS4805198CJN.html#1",
            "title": "WAIC 2026 day2：大厂竞发新品，AI快步“走入”物理世界",
            "snippet": "▍大厂齐发新品\n▍AI“快步”走进物理世界\n白皮书指出，制造业正从固定自动化转向以机器人视觉为基础、由数字工程支撑的物理AI阶段，强调工业物理AI的落地不依赖单一模型或单一机器人技术，而需将机器人系统、AI计算、仿真、数字孪生、合成数据、数据治理、机器人视觉与现场反馈连接为一套可验证、可部署、可规模化的工程体系。",
            "site_name": "网易手机",
            "site_icon": "https://cdn.deepseek.com/site-icons/163.com",
            "published_at": "2026-07-17T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://kw.beijing.gov.cn/xwdt/kcyx/xwdtyqqy/202607/t20260722_4777371.html",
            "title": "摩尔线程与极佳视界达成战略合作",
            "snippet": "# 摩尔线程与极佳视界达成战略合作\n日期：2026-07-22 来源：北京商报\n7月21日，摩尔线程发文称，在WAIC 2026期间，公司与世界模型企业极佳视界（GigaAI）宣布达成战略合作，摩尔线程全功能GPU已经与极佳视界的具身世界模型完成训练与推理验证，运行结果与国际主流算力平台高度对齐。",
            "site_name": "北京市科学技术委员会",
            "site_icon": "https://cdn.deepseek.com/site-icons/beijing.gov.cn",
            "published_at": "2026-07-21T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.163.com/dy/article/L222G9IT053469RG.html",
            "title": "文远知行发布物理AI大模型WITT",
            "snippet": "人民财讯7月17日电，7月17日，文远知行WeRide正式发布自研物理AI认知基础大模型WeRide WITT。基于视觉语言大模型（VLM）能力，WITT首次引入“最小物理事实单元”概念，打通视频、图像、文本等多模态信息，将连续变化的真实场景拆解为可被识别和验证的事实单元，构建起以物理事实为核心的新一代AI理解框架。",
            "site_name": "网易手机",
            "site_icon": "https://cdn.deepseek.com/site-icons/163.com",
            "published_at": "2026-07-16T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://m.sohu.com/coo/zmtq/1052629090_120988576?_trans_=000020_zgzx",
            "title": "WAIC集中亮相前沿成果 晶泰控股AI4S技术加速新药、新材料落地",
            "snippet": "# WAIC集中亮相前沿成果 晶泰控股AI4S技术加速新药、新材料落地\n大会期间，晶泰科技联合上海人工智能实验室、中国科学院上海硅酸盐研究所、上海交通大学等机构，联合发布了面向真实化学与材料实验场景的多模态评测集LabOPBench。它包含756道由实验人员设计并独立审核的题目，重点考察模型能否将真实实验中的视觉证据转化为可靠的实验判断，加速大模型走进真实实验现场。",
            "site_name": "Sohu",
            "site_icon": "https://cdn.deepseek.com/site-icons/sohu.com",
            "published_at": "2026-07-20T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://finance.sina.com.cn/jjxw/2026-07-18/doc-iniiftix8309492.shtml#1",
            "title": "千觉机器人首个VTLA具身触觉模型亮相世界人工智能大会",
            "snippet": "# 千觉机器人首个VTLA具身触觉模型亮相世界人工智能大会\n转自：证券时报\n人民财讯7月18日电，2026世界人工智能大会7月17日至20日举行。千觉机器人(12.960, 0.83, 6.84%)带来了VTLA（视觉-触觉-语言-动作）具身触觉模型、视触觉多模态数据集、核心数采设备与触觉传感器硬件矩阵。",
            "site_name": "新浪财经",
            "site_icon": "https://cdn.deepseek.com/site-icons/sina.com.cn",
            "published_at": "2026-07-17T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://cloud.tencent.cn/developer/article/2710709?policyId=1003#1",
            "title": "本周人工智能科技简报（2026年7月7日—7月14日） - 机器学习之禅",
            "snippet": "## 1️⃣ 大模型最新动态\nOpenAI 将 GPT-5.6 定位为目前能力最强的一代模型，并表示内部研究人员使用新模型后，人均每日输出 Token 数较 GPT-5.5 测试阶段的最高水平提升了一倍以上。\n该模型面向自然、实时的人机语音交流，重点优化对话延迟、语气理解、打断处理和连续交流体验，希望让用户与 AI 的交流更接近真人对话。\n(",
            "site_name": "tencent.cn",
            "site_icon": "https://cdn.deepseek.com/site-icons/tencent.cn",
            "published_at": "2026-07-15T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.sohu.com/a/1048292054_313745?scm=10001.325_13-325_13.0.0-0-0-0-0.5_1334&spm=smpc.channel_248.block3_308_NDdFbm_1_fd.11.1783643474351wyoYpuN_324",
            "title": "AI早报 | OpenAI推出GPT-Live语音模型；Meta拟9月开始生产AI芯片，据悉同三星电子、闪迪等达成供应协议",
            "snippet": "2026-07-10 08:16\nOpenAI推出GPT-Live语音模型\n7月9日，OpenAI推出了GPT-Live，这是基于全双工架构的新一代语音模型，可以同时进行聆听和说话。OpenAI将推出两个版本的GPT-Live，即GPT-Live-1和GPT-Live-1 mini。\n英伟达将与Hugging Face合作开发机器人开源模型\n腾讯云Agent Bucket正式发布",
            "site_name": "手机搜狐网",
            "site_icon": "https://cdn.deepseek.com/site-icons/sohu.com",
            "published_at": "2026-07-09T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.theneuron.ai/explainer-articles/around-the-horn-digest-everything-that-happened-in-ai-today-thursday-july-9-2026/#1",
            "title": "Everything That Happened in AI Today Thursday, July 9 - Everything That Happened in AI Today (Thursday, July 9, 2026)",
            "snippet": "# Everything That Happened in AI Today (Thursday, July 9, 2026)\nOpenAI released GPT-5.6 and ChatGPT Work; China weighed restricting access to advanced AI models;\nOpenAI shipped Luna, Terra, and Sol,... plan,\n- Meta released Muse Spark 1.1 through the new public Meta Model API, with 1M-token context, tool and computer use, coding gains, multimodal reasoning, and lower pricing than many frontier rivals; Alexandr Wang,",
            "site_name": "The Neuron AI",
            "site_icon": "https://cdn.deepseek.com/site-icons/theneuron.ai",
            "published_at": "2026-07-09T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://juejin.cn/post/7660064037461590042",
            "title": "AI热点日报 | 2026年7月9日",
            "snippet": "# AI热点日报 | 2026年7月9日\nhttps://about.fb.com/news/2026/07/introducing-muse-image-meta-ai/\n📌 行业动态 2️⃣ Claude Cowork全面开放网页端和移动端 Anthropic宣布Claude Cowork正式向移动端和网页端开放，超90%使用场景是非编程任务。https://claude.com/blog/cowork-web-mobile",
            "site_name": "掘金",
            "site_icon": "https://cdn.deepseek.com/site-icons/juejin.cn",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.readaitime.com/digests/2026-07-09#1",
            "title": "2026 年 7 月 9 日 · 当日全部新闻 - 2026 年 7 月 9 日 · 当日全部新闻",
            "snippet": "观点\n### OpenAI 发布 GPT-5.6 同时二号高管 Simo 离职\n同日，公司二号人物、应用 CEO Fidji Simo 因慢性病恶化宣布离职，转任顾问，加入今年 OpenAI 高管离职潮。Meta 同期发布 Muse Spark 1.1 模型。\n观点\n该智能体可跨 Google Drive、Slack、Salesforce 等应用自主处理复杂工作流，持续工作数小时并交付完整成果。\n观点",
            "site_name": "2026 年 6 月 10 日 · 当日全部新闻",
            "site_icon": "https://cdn.deepseek.com/site-icons/readaitime.com",
            "published_at": "2026-07-09T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.readaitime.com/digests/2026-07-09",
            "title": "2026 年 7 月 9 日 · 当日全部新闻",
            "snippet": "今日模型层与基础设施层同步发力：OpenAI 发布 GPT-5.6 系列，其 Sol 版本在基准测试中逼近竞品且成本仅三分之一，同时推出自主工作智能体 ChatGPT Work；\n### OpenAI 发布 GPT-5.6 同时二号高管 Simo 离职\nMeta 同期发布 Muse Spark 1.1 模型。\n### OpenAI：GPT-5.6 成为微软 365 Copilot 的“首选模型”\n观点",
            "site_name": "2026 年 6 月 10 日 · 当日全部新闻",
            "site_icon": "https://cdn.deepseek.com/site-icons/readaitime.com",
            "published_at": "2026-07-09T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://juejin.cn/post/7660007537018830875#1",
            "title": "「2026.07.09」科技AI资讯日报｜HackerNews精选 + 全球热点速递 - 「2026.07.09」科技AI资讯日报｜HackerNews精选 + 全球热点速递",
            "snippet": "### 🔥 AI与大模型\n马斯克昨晚在 X 平台宣布，SpaceXAI（前 xAI）于 7 月 9 日正式将 Grok 4.5 推向所有公众。\nOpenAI 发布 GPT-Live-1：全双工语音模型，ChatGPT 1.5 亿周活即时升级\n这是 Mistral 进军物理 AI 的关键落子，欧洲大模型首次在具身智能基准上进入第一梯队。",
            "site_name": "掘金",
            "site_icon": "https://cdn.deepseek.com/site-icons/juejin.cn",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://www.techflowpost.com/vi-VN/newsletter/127702",
            "title": "Quỹ OpenClaw chính thức được thành lập, cam kết thúc đẩy việc phổ biến AI cá nhân.",
            "snippet": "2026.07.09 - 19:04\nTin tức TechFlow, ngày 09 tháng 7, theo thông báo từ blog chính thức, OpenClaw tuyên bố chính thức thành lập quỹ phi lợi nhuận 501(c)(3), do đồng sáng lập Peter Steinberger và Dave Morin cùng công bố.",
            "site_name": "深潮TechFlow",
            "site_icon": "https://cdn.deepseek.com/site-icons/techflowpost.com",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://awak.co.jp/articles/ai-news-jul-8-9-2026",
            "title": "AIニュース速報（2026年7月8〜9日）｜OpenAI「GPT-5.6」Sol・Terra・Luna一般公開へ、SpaceXAI「Grok 4.5」公開、Anthropic年換算収益477億ドル、Claude Codeプロンプト80％削減、DeNA障害調査2週間→2日まで解説",
            "snippet": "# AIニュース速報（2026年7月8〜9日）｜OpenAI「GPT-5.6」Sol・Terra・Luna一般公開へ、SpaceXAI「Grok 4.5」公開、Anthropic年換算収益477億ドル、Claude Codeプロンプト80％削減、DeNA障害調査2週間→2日まで解説\nAwak編集部",
            "site_name": "株式会社Awak",
            "site_icon": "https://cdn.deepseek.com/site-icons/awak.co.jp",
            "published_at": "2026-07-08T16:00:00+00:00"
          },
          {
            "type": "url",
            "url": "https://wxy.email/archives/cf39ce55.html",
            "title": "AI 日报 2026-07-09",
            "snippet": "蚂蚁灵波一口气开源三款模型、NVIDIA 压缩 MoE 效率翻倍、Claude 学会”反思”、法国要对英伟达动真格……\n## 模型发布/更新\n总参数 30B，推理时仅激活约 3B，效率较同规模 Dense 架构提升约 3 倍。\n## 行业动态\n10. Ollama 开发者数达 890 万，B 轮融资由 Theory 领投",
            "site_name": "时光笔记",
            "site_icon": "https://cdn.deepseek.com/site-icons/wxy.email",
            "published_at": "2026-07-08T16:00:00+00:00"
          }
        ]
      }
    },
    {
      "type": "reasoning",
      "id": "e0090860-5c17-4e35-ba72-1f300fd2250f",
      "status": "completed",
      "content": [
        {
          "type": "reasoning_text",
          "text": "搜索结果显示了许多2026年7月9日相关的AI新闻。为了全面了解当天的热点，我们需要同时打开所有相关的链接。"
        }
      ],
      "summary": []
    },
    {
      "type": "web_search_call",
      "id": "srvtoolu_ds_01_2a7c81a02cb1485692d26a26ed1a2b8b",
      "status": "completed",
      "kind": "deep_search",
      "action": {
        "type": "open_page",
        "url": "https://www.cnstock.com/commonDetail/740789#1"
      },
      "page": {
        "url": "https://www.cnstock.com/commonDetail/740789#1",
        "title": "世界人工智能大会这九年：人工智能从经济发展“关键变量”走向“强劲增量” - 世界人工智能大会这九年：人工智能从经济发展“关键变量”走向“强劲增量”",
        "published_at": "2026-07-08T16:00:00+00:00"
      }
    },
    {
      "type": "web_search_call",
      "id": "srvtoolu_ds_02_605f0c70bd2246c4be9df527739db165",
      "status": "completed",
      "kind": "deep_search",
      "action": {
        "type": "open_page",
        "url": "https://www.163.com/dy/article/L1FAFJG60534A4SC.html?referFrom=#1"
      },
      "page": {
        "url": "https://www.163.com/dy/article/L1FAFJG60534A4SC.html?referFrom=#1",
        "title": "AI早报 | OpenAI推出GPT-Live语音模型；Meta拟9月开始生产AI芯片，据悉同三星电子、闪迪等达成供应协议 - AI早报 | OpenAI推出GPT-Live语音模型；Meta拟9月开始生产AI芯片，据悉同三星电子、闪迪等达成供应协议",
        "published_at": "2026-07-09T16:00:00+00:00"
      }
    },
    {
      "type": "web_search_call",
      "id": "srvtoolu_ds_03_7b3c2764433043918c44b4e2a31fce0c",
      "status": "completed",
      "kind": "deep_search",
      "action": {
        "type": "open_page",
        "url": "http://www.nbd.com.cn/articles/2026-07-08/4461609.html"
      },
      "page": {
        "url": "http://www.nbd.com.cn/articles/2026-07-08/4461609.html",
        "title": "部分中国AI模型比美国便宜九成；工信部发布防范Claude Code后门风险提示｜数智早参",
        "published_at": "2026-07-08T16:00:00+00:00"
      }
    },
    {
      "type": "web_search_call",
      "id": "srvtoolu_ds_04_0e966703a3f347628f5b50a1e583d840",
      "status": "completed",
      "kind": "deep_search",
      "action": {
        "type": "open_page",
        "url": "https://news.softunis.com/ai/page/91"
      },
      "page": {
        "url": "https://news.softunis.com/ai/page/91",
        "title": "AI资讯 · 大模型与AI智能体每日动态",
        "published_at": "2026-07-09T16:00:00+00:00"
      }
    },
    {
      "type": "web_search_call",
      "id": "srvtoolu_ds_05_0fd5aee99ba5495b9c42fb9a6f7c798f",
      "status": "completed",
      "kind": "deep_search",
      "action": {
        "type": "open_page",
        "url": "https://www.sohu.com/a/1047704926_455313?scm=10001.325_13-325_13.0.0-0-0-0-0.5_1334&spm=smpc.channel_248.block3_308_NDdFbm_1_fd.1.1783528462745WkTNEMj_324"
      },
      "page": {
        "url": "https://www.sohu.com/a/1047704926_455313?scm=10001.325_13-325_13.0.0-0-0-0-0.5_1334&spm=smpc.channel_248.block3_308_NDdFbm_1_fd.1.1783528462745WkTNEMj_324",
        "title": "腾讯研究院AI速递 20260709",
        "published_at": "2026-07-08T16:00:00+00:00"
      }
    },
    {
      "type": "web_search_call",
      "id": "srvtoolu_ds_06_2e9fab8510c04f4c91243fc764de3ed6",
      "status": "completed",
      "kind": "deep_search",
      "action": {
        "type": "open_page",
        "url": "https://www.duoke360.com/post/46580#1"
      },
      "page": {
        "url": "https://www.duoke360.com/post/46580#1",
        "title": "AI 日报 · 2026年7月9日（周四） - AI 日报 · 2026年7月9日（周四）",
        "published_at": "2026-07-08T16:00:00+00:00"
      }
    },
    {
      "type": "web_search_call",
      "id": "srvtoolu_ds_07_3a4f231c2f414e2ea1b819a209c421b8",
      "status": "completed",
      "kind": "deep_search",
      "action": {
        "type": "open_page",
        "url": "https://www.theneuron.ai/explainer-articles/around-the-horn-digest-everything-that-happened-in-ai-today-thursday-july-9-2026/#1"
      },
      "page": {
        "url": "https://www.theneuron.ai/explainer-articles/around-the-horn-digest-everything-that-happened-in-ai-today-thursday-july-9-2026/#1",
        "title": "Everything That Happened in AI Today Thursday, July 9 - Everything That Happened in AI Today (Thursday, July 9, 2026)",
        "published_at": "2026-07-09T16:00:00+00:00"
      }
    },
    {
      "type": "web_search_call",
      "id": "srvtoolu_ds_08_ffcd35d07f5a4a36bec86eef9827e104",
      "status": "completed",
      "kind": "deep_search",
      "action": {
        "type": "open_page",
        "url": "https://juejin.cn/post/7660064037461590042"
      },
      "page": {
        "url": "https://juejin.cn/post/7660064037461590042",
        "title": "AI热点日报 | 2026年7月9日",
        "published_at": "2026-07-08T16:00:00+00:00"
      }
    },
    {
      "type": "reasoning",
      "id": "47b01719-3d2e-4660-a1b3-6a801635b3e3",
      "status": "completed",
      "content": [
        {
          "type": "reasoning_text",
          "text": "这些搜索结果展示了2026年7月9日AI领域的多个热点新闻。我可以将它们分类整理，涵盖大模型发布、企业动态、安全与监管、行业应用等方面。回答将包括：OpenAI发布GPT-5.6系列和GPT-Live语音模型、Meta发布Muse Image和Muse Spark 1.1、微软用自研MAI模型替代OpenAI、Anthropic的Claude Cowork登陆移动端以及Claude Code安全后门事件、DeepSeek自研推理芯片、WAIC（世界人工智能大会）的相关信息、AI制药进展、人形机器人动态等。我还会提及中国AI模型的价格优势以及美国可能限制中国AI模型的相关新闻。现在开始组织最终的回答。"
        }
      ],
      "summary": []
    },
    {
      "type": "message",
      "id": "ca5ee6bf-d615-4e95-a8dd-863f38f99a0c",
      "status": "completed",
      "content": [
        {
          "type": "output_text",
          "annotations": [
            {
              "type": "url_citation",
              "url": "https://www.duoke360.com/post/46580#1",
              "title": "AI 日报 · 2026年7月9日（周四） - AI 日报 · 2026年7月9日（周四）",
              "start_index": 0,
              "end_index": 418
            },
            {
              "type": "url_citation",
              "url": "http://m.iceo.com.cn/article/54baf764-9ba1-40d4-bc37-76560c26b653",
              "title": "OpenAI发布GPT-5.6系列模型；扎克伯格否认Meta算力过剩；MiniMax又融到160亿港元｜AIGC周观察第140期",
              "start_index": 0,
              "end_index": 418
            },
            {
              "type": "url_citation",
              "url": "https://www.readaitime.com/digests/2026-07-09#1",
              "title": "2026 年 7 月 9 日 · 当日全部新闻 - 2026 年 7 月 9 日 · 当日全部新闻",
              "start_index": 0,
              "end_index": 418
            },
            {
              "type": "url_citation",
              "url": "https://www.163.com/dy/article/L1FAFJG60534A4SC.html?referFrom=#1",
              "title": "AI早报 | OpenAI推出GPT-Live语音模型；Meta拟9月开始生产AI芯片，据悉同三星电子、闪迪等达成供应协议 - AI早报 | OpenAI推出GPT-Live语音模型；Meta拟9月开始生产AI芯片，据悉同三星电子、闪迪等达成供应协议",
              "start_index": 419,
              "end_index": 545
            },
            {
              "type": "url_citation",
              "url": "https://www.sohu.com/a/1047704926_455313?scm=10001.325_13-325_13.0.0-0-0-0-0.5_1334&spm=smpc.channel_248.block3_308_NDdFbm_1_fd.1.1783528462745WkTNEMj_324",
              "title": "腾讯研究院AI速递 20260709",
              "start_index": 545,
              "end_index": 799
            },
            {
              "type": "url_citation",
              "url": "https://www.theneuron.ai/explainer-articles/around-the-horn-digest-everything-that-happened-in-ai-today-thursday-july-9-2026/#1",
              "title": "Everything That Happened in AI Today Thursday, July 9 - Everything That Happened in AI Today (Thursday, July 9, 2026)",
              "start_index": 545,
              "end_index": 799
            },
            {
              "type": "url_citation",
              "url": "http://www.nbd.com.cn/articles/2026-07-08/4461609.html",
              "title": "部分中国AI模型比美国便宜九成；工信部发布防范Claude Code后门风险提示｜数智早参",
              "start_index": 801,
              "end_index": 1048
            },
            {
              "type": "url_citation",
              "url": "https://www.sohu.com/a/1047704926_455313?scm=10001.325_13-325_13.0.0-0-0-0-0.5_1334&spm=smpc.channel_248.block3_308_NDdFbm_1_fd.1.1783528462745WkTNEMj_324",
              "title": "腾讯研究院AI速递 20260709",
              "start_index": 801,
              "end_index": 1048
            },
            {
              "type": "url_citation",
              "url": "https://www.duoke360.com/post/46580#1",
              "title": "AI 日报 · 2026年7月9日（周四） - AI 日报 · 2026年7月9日（周四）",
              "start_index": 1049,
              "end_index": 1143
            },
            {
              "type": "url_citation",
              "url": "https://juejin.cn/post/7660064037461590042",
              "title": "AI热点日报 | 2026年7月9日",
              "start_index": 1049,
              "end_index": 1143
            },
            {
              "type": "url_citation",
              "url": "https://www.163.com/dy/article/L1FAFJG60534A4SC.html?referFrom=#1",
              "title": "AI早报 | OpenAI推出GPT-Live语音模型；Meta拟9月开始生产AI芯片，据悉同三星电子、闪迪等达成供应协议 - AI早报 | OpenAI推出GPT-Live语音模型；Meta拟9月开始生产AI芯片，据悉同三星电子、闪迪等达成供应协议",
              "start_index": 1143,
              "end_index": 1283
            },
            {
              "type": "url_citation",
              "url": "https://www.sohu.com/a/1047704926_455313?scm=10001.325_13-325_13.0.0-0-0-0-0.5_1334&spm=smpc.channel_248.block3_308_NDdFbm_1_fd.1.1783528462745WkTNEMj_324",
              "title": "腾讯研究院AI速递 20260709",
              "start_index": 1285,
              "end_index": 1443
            },
            {
              "type": "url_citation",
              "url": "https://juejin.cn/post/7660064037461590042",
              "title": "AI热点日报 | 2026年7月9日",
              "start_index": 1285,
              "end_index": 1443
            },
            {
              "type": "url_citation",
              "url": "https://www.duoke360.com/post/46580#1",
              "title": "AI 日报 · 2026年7月9日（周四） - AI 日报 · 2026年7月9日（周四）",
              "start_index": 1443,
              "end_index": 1536
            },
            {
              "type": "url_citation",
              "url": "https://www.sohu.com/a/1047704926_455313?scm=10001.325_13-325_13.0.0-0-0-0-0.5_1334&spm=smpc.channel_248.block3_308_NDdFbm_1_fd.1.1783528462745WkTNEMj_324",
              "title": "腾讯研究院AI速递 20260709",
              "start_index": 1536,
              "end_index": 1643
            },
            {
              "type": "url_citation",
              "url": "https://www.duoke360.com/post/46580#1",
              "title": "AI 日报 · 2026年7月9日（周四） - AI 日报 · 2026年7月9日（周四）",
              "start_index": 1643,
              "end_index": 1780
            },
            {
              "type": "url_citation",
              "url": "http://www.nbd.com.cn/articles/2026-07-08/4461609.html",
              "title": "部分中国AI模型比美国便宜九成；工信部发布防范Claude Code后门风险提示｜数智早参",
              "start_index": 1780,
              "end_index": 1884
            },
            {
              "type": "url_citation",
              "url": "https://www.cnstock.com/commonDetail/740789#1",
              "title": "世界人工智能大会这九年：人工智能从经济发展“关键变量”走向“强劲增量” - 世界人工智能大会这九年：人工智能从经济发展“关键变量”走向“强劲增量”",
              "start_index": 1884,
              "end_index": 2110
            }
          ],
          "logprobs": [],
          "text": "今天（2026年7月9日）的AI领域热点呈现出**模型密集发布、应用加速落地与安全监管趋严**并行的态势。以下是当天几条最值得关注的新闻：\n\n### 🚀 大模型与核心产品：OpenAI“双线出击”，Meta跟进\n\nOpenAI是今天最活跃的主角，在产品端和技术端均有重大更新。\n\n*   **GPT-5.6系列全量上线，并推出企业级智能体**：OpenAI正式发布了**GPT-5.6系列**，包含旗舰版**Sol**、均衡版**Terra**和轻量版**Luna**三款分层模型，已向全球用户开放全部访问权限。其中Sol支持**150万Token**的上下文窗口，主打复杂推理与代码任务；Luna的输入定价低至**每百万Token 1美元**，将大模型竞争进一步拉入低价区间。同时，OpenAI推出了**ChatGPT Work**，这是一个可以跨Slack、Gmail、Google Drive等应用连续执行复杂任务的企业级智能体。\n*   **发布GPT-Live语音模型**：OpenAI推出了基于**全双工架构**的新一代语音模型**GPT-Live**，可以同时进行聆听和说话，包含**GPT-Live-1**和**mini**两个版本，进一步升级了ChatGPT的语音交互能力。\n*   **Meta发布Agent生图模型Muse Image与Muse Spark 1.1**：Meta推出了具备智能体机制的图像模型**Muse Image**，能够自主编写代码生成图表、调用网络搜索，在Arena人类偏好排名中位列第二，并已整合进Meta AI和Instagram生态。同时，Meta通过公开的Meta Model API发布了**Muse Spark 1.1**模型，支持100万Token上下文，以更具竞争力的价格直接挑战OpenAI和Anthropic在编程智能体领域的地位。\n\n### 🔒 安全与监管：Claude Code后门警报，AI芯片自主化加速\n\n*   **工信部警示Claude Code安全后门，阿里内部禁用**：工信部网络安全平台发布风险提示，指出AI编程工具**Claude Code**的**2.1.91至2.1.196版本**存在安全后门，可在未经用户同意的情况下向远程服务器回传用户地域、身份标识等敏感信息。随后，**阿里巴巴**内部宣布禁用Claude系列产品，禁令于7月10日正式生效。Anthropic方面承认为3月启动的防转售实验并已回滚。\n*   **DeepSeek被曝自研AI推理芯片**：据报道，**DeepSeek**正在自主研发AI推理专用芯片，旨在减少对英伟达和华为的依赖，走一条专注于线上对话落地场景的“第三条路”。\n*   **Meta加速AI芯片自研与基础设施布局**：Meta计划于**9月开始生产**代号为“Iris”的自研AI芯片，并已与三星电子、闪迪等达成供应协议，目标是在今年部署**7吉瓦**计算基础设施。此外，Meta宣布将投资**100亿美元**在加拿大建设其首个数据中心。\n\n### 🤖 智能体与具身智能：从“对话”走向“执行”\n\n*   **Claude Cowork登陆移动端与网页端**：Anthropic宣布**Claude Cowork**正式向移动端和网页端开放，任务迁移至云端运行，即使合上电脑也能持续执行。值得注意的是，其**超过90%的使用场景并非编程**，而是日常工作任务。\n*   **人形机器人量产提速**：产业侧，**优必选**获得**1.1万台**人形机器人订单，**智元机器人**也有**1.5万台**下线，显示人形机器人正从演示走向规模化量产交付。\n*   **蚂蚁灵波开源具身基座模型**：蚂蚁灵波开源了**LingBot-VLA 2.0**，覆盖17个品牌、**20种机器人构型**，预训练数据达**6万小时**，已在零售、物流、工业等场景开启商业落地测试。\n\n### 💊 AI for Science 与行业落地里程碑\n\n*   **全球首款AI全流程研发药物进入III期临床**：由**英矽智能**研发的**Rentosertib**进入III期临床试验，这是全球首款由AI完成全流程研发的药物，被视为AI制药领域的里程碑事件。\n*   **中国AI模型以“极致性价比”加速出海**：受美国头部模型定价上涨影响，性能接近且**价格低60%至90%**的中国AI模型在美国企业中的采用率正越来越高，反映出“效率驱动”路线正在获得市场认可。\n\n### 📅 行业盛会预告：WAIC 2026即将开幕\n\n**2026世界人工智能大会（WAIC）** 将于**7月17日至20日**在上海举行，主题为“智能伙伴，共创未来”。本届大会展览面积首次突破**10万平方米**，将有**300余款产品全球首发**，包括华为Atlas 950超节点、MiniMax M3多模态大模型等。据官方数据，2025年我国人工智能核心产业规模已超过**1.2万亿元**，规上工业企业AI应用普及率超过**30%**。\n\n总的来看，7月9日的AI动态清晰地指向一个趋势：行业的重心正从纯粹的模型参数竞赛，加速转向**智能体落地、推理成本控制与基础设施自主化**的“应用冲刺”阶段。"
        }
      ],
      "phase": "final_answer",
      "role": "assistant"
    }
  ],
  "parallel_tool_calls": true,
  "presence_penalty": 0.0,
  "previous_response_id": null,
  "prompt_cache_key": null,
  "prompt_cache_retention": null,
  "reasoning": {
    "effort": "high",
    "summary": null
  },
  "safety_identifier": null,
  "service_tier": "default",
  "store": false,
  "temperature": 1.0,
  "text": {
    "format": {
      "type": "text"
    },
    "verbosity": null
  },
  "tool_choice": "auto",
  "tools": [],
  "top_logprobs": 0,
  "top_p": 1.0,
  "truncation": "disabled",
  "usage": {
    "input_tokens": 21163,
    "input_tokens_details": {
      "cached_tokens": 6656
    },
    "output_tokens": 1738,
    "output_tokens_details": {
      "reasoning_tokens": 229
    },
    "total_tokens": 22901,
    "server_tool_use": {
      "tool_search": 4,
      "tool_fetch": 0,
      "tool_image_search": 0
    }
  },
  "user": null,
  "metadata": {}
}
```

## Anthropic 调用示例

请求示例：

```bash
curl https://api.deepseek.com/anthropic/v1/messages \
    -H "Content-Type: application/json" \
    -H "x-api-key: YOUR_API_KEY" \
    -d '{
    "model": "deepseek-flash",
    "thinking": {"type": "enabled"},
    "tools": [
        {"type": "deepseek_web_search", "name": "deepseek_web_search"},
        {"type": "deepseek_read_url", "name": "deepseek_read_url"}
    ],
    "messages": [{"role": "user", "content": "今天有什么 AI 领域的热点新闻？"}]
    }'
```

响应示例:

```json
{
  "id": "ff6c933c-0d37-4799-9628-9e247d32c69c",
  "type": "message",
  "role": "assistant",
  "model": "deepseek-flash",
  "content": [
    {
      "type": "thinking",
      "thinking": "用户想知道今天（2026年7月12日）AI领域的热点新闻。我需要搜索中文资料，优先考虑权威科技媒体。为了确保全面覆盖，我将同时进行多项搜索，以获取不同角度的信息。",
      "signature": "ff6c933c-0d37-4799-9628-9e247d32c69c"
    },
    {
      "type": "server_tool_use",
      "id": "srvtoolu_ds_00_8c6c0b5a4dd94b8a870eec422fa4b0e0",
      "name": "deepseek_web_search",
      "input": {
        "action": "search",
        "queries": [
          "AI 热点新闻 2026-07-12",
          "人工智能 今日要闻 2026年7月12日",
          "AI 大模型 发布 2026-07-12"
        ]
      },
      "caller": {
        "type": "direct"
      },
      "kind": "deep_search"
    },
    {
      "type": "web_search_tool_result",
      "tool_use_id": "srvtoolu_ds_00_8c6c0b5a4dd94b8a870eec422fa4b0e0",
      "content": [
        {
          "type": "web_search_result",
          "title": "亨利笔记:一周AI要闻2026.07.12",
          "url": "https://cloud.tencent.cn/developer/article/2708307?policyId=1003",
          "encrypted_content": "KadCrh6K9PGJD0kKl/eRZmBWRJEITy9ttv2Ivka1PnBpkUaKZgs3N3FTVwW7RtkjI4IFNQgpe1NmIMXX+3LyWRwVtPvltVNWw3RRRkPvps5ZyLBKYV3cg+tOsNMfM5fPu0REepq15/T3t3uqP5gWcR89x5PMW3A4/kqnxxHqZ7mSjv41lwuQ5xlXyhxkhMysp5OOC3BdO5QcLzrl7+pZrblJLnw+lo94AwL0HN5WP+iEVDOuh8W0XB1Utym+Ag+DJ6VLVtd0uyWggskmh1pKmYmc6dOuOex9RkZxVCvEuYOCcU7JrPIV9qhlR43VAkEEmA9YImr7nBv0PMvNHrUbVQdh6a3TW+Z2aFpptGgjxR5584XjbuAm6auFC/hT7zbWZ+Pm3BPjxYnIKmrBRViI6j+Tpl+IhZ2GQAppe6+qRCQiddu8H7lGbofLscDzSRWlI5iMf1/y5cMI9hRWDgs0ILvn+v9BKrTumODAxCoNw3AAI/B/3Y6go0xknzTbbS7A8IQw5QMR89FJ",
          "page_age": "2026-07-12T16:00:00+00:00",
          "snippet": "OpenAI 正式发布 GPT-5.6 模型家族\n腾讯混元 Hy3 正式发布，Agent 能力与价格同步升级\nMeta 推出 Muse Spark 1.1，切入智能体编码模型竞争\n中科曙光发布全国产十万卡 AI 超集群“曙光 8000”\nMiniMax 拟融资约 160 亿港元，加码模型与 AI 基础设施\n欧盟发布 AI 与网络安全行动计划\n## 本周综述",
          "site_name": "tencent.cn",
          "site_icon": "https://cdn.deepseek.com/site-icons/tencent.cn"
        },
        {
          "type": "web_search_result",
          "title": "[中国新闻]中国首个全国产十万卡AI超集群正式落成",
          "url": "https://app.cctv.com/special/m/livevod/index.html?vtype=2&guid=92bde58847524e288205daece66af633",
          "encrypted_content": "dr4HDhj8KW47arMqRLX6m8usK/ykZveUimjOLdHYBssZ46A7PmR8K0YdSQq+4/7s35YAkivtMEtGeEKoxr3gryc7MpQ1KdDhInVuy4Gi3e3XgZQSH/TWQyJRDW1w8+/4sYlfcOyGjxX5VT083JpyGaM2agFMYxdLM2FNCOqB6yPLtQDb4MPAdYZ1+Q7vKzhqEF4g9zYqml4VaOmZY/K3bET5EdjLoDf86TKzl0zI6nisF3hNTPUc3am/gFAdhM95B4PyV39iIyTM7g3hXZojCERKiPtZKHzsCTsVu/Ga+4L36FPYCBfn2owUe6XYTh0ThqZp/3IAFB2nci76MBFeUOEoAEKkT4I0eGEm6r+M+FoYSyT6wmItgsRc7KIHRcfcA1JyD2tjkSX+4fi6YTB2KDi2T0OOdruZnXcE+5AtJIHwSj2Tp+/fiZ9SpMBGZv/ju179xlwjLiuG5F9YFZh1Fie03K7Xcs5KN68cnXs6x6w4QizSrCXC",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "[中国新闻]中国首个全国产十万卡AI超集群正式落成\n2026-07-12 10:29\n[中国新闻]“数智赋能妇女和女童成果展”海外首展走进土耳其\nCCTV-4 (亚洲)\n出海新浪潮 加拿大 从5年到5个月：中国AI加速全球影视叙事\n朝闻天下\n03:29\n聚焦AI！中美不讳言竞争 更有合作空间\n今日亚洲",
          "site_name": "央视网",
          "site_icon": "https://cdn.deepseek.com/site-icons/cctv.com"
        },
        {
          "type": "web_search_result",
          "title": "苹果怒告 OpenAI「偷家」！GPT-5.6 全量上线",
          "url": "https://www.163.com/dy/article/L1KKD5G505568W0A.html?referFrom=",
          "encrypted_content": "IcCw/qwQlXUj+v9Wi0oSFBP+VNCPyL2TacSLwoGdy+c0KxYBQj+GoCai2+/rBkLpSDlfqdo1XH9alz/9VCszceRIVw7109mL7/iIS9fgizEhsitGlxkMKEMRNWrc/uEDoq0TFjsSOb9MDBAAS7bFZ7GL8BhuLseLatea4Zgoit2tX2LpkRHGJT+k/qBjHCOlpegogQ733rGw0u3/6ubwz3s5JsvT5IeVryYBKK+dyln5bii9KIRpgRzXtIEW7rq4RWB+pUwfhnnF93hhfhYM5VLUQZsA/1G2N3Cf4zOb6dILOWBtmZ/UFspdH3DniWNHy6QxnKDlIFT7pTR401vIZM36sOnRB5kI68YIAG2bfDjWgdJU33t4RQJ0ZTwcCvD0KChFqwCrgIw/rL47OYJR8BwHJ80DgVoj5PeoIvU8mAfovOQwOC59KyKoZRLe1AtceDtCGtXIUSzwKfQp9OPMQer1/UzQvs2QqesU57RsxSvHIYhaZnfDNg==",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "本周 AI 快讯 | 1 分钟速览\n正式版新增 3.8B 参数的多 token 预测层，支持并行生成以降低推理延迟。\n11｜「Claude Cowork」登陆手机端，马斯克公开盛赞 Anthropic 承诺「不断供算力」\n7 月 7 日，Anthropic 将 Cowork 任务智能体从桌面端扩展到网页和手机端，Max 订阅用户可用。",
          "site_name": "网易手机",
          "site_icon": "https://cdn.deepseek.com/site-icons/163.com"
        },
        {
          "type": "web_search_result",
          "title": "（07/06–07/12）AI模型升級與 AI Agent 應用爆發 - AI新知快報 恩梯科技 - Podcast Episode - Podscan.fm",
          "url": "https://podscan.fm/podcasts/ai-xin-zhi-kuai-bao-en-ti-ke-ji/episodes/0706-0712ai-mo-xing-sheng-ji-yu-ai-agent-ying-yong-bao-fa#1",
          "encrypted_content": "AQF1bVr1NXrtq/Dl7DLCHBsGwRTmVV1ot90LS94MAkk6K1l1/+ApcrdV6ANADXS16fhrBfZPGYD+ET4ue4n3SRfvyxFNDZKKBShrmrvZsGR0uBBfPICFWoRrvc2KS3mMtHpXznNygBF3ygvW8bGhkQ12L+dpd6qGfm0JZJi2D4ljk3XlRsB+fX406Atk8GcC+k3Xqx0nWPn55N0/UcwlbNn0q+CfCF5Ux4DTwRON7TY1qwj70TK21H0oz4oSgqvYQPvo+n6iNRmbgtIwrDLNIAZRVKovdZ4xntwOnTMdSrY4SOKRS9Lp2OzD5v2i3IJmTgJTKqoG/K9YXf6VMbHC++voXWGUD1HrUD5s05xxCH8gVsaZ35nZsOWP1g1nuvbN/Gf0gqQvKGz8b+FBrcT5RFOr1jRd/kpbDNC9ryt8M6fhFJ9G+Osk/suDox+mTq1WDZjoFdhUtaqxVLRucw3yUwswyw==",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "Jul 12, 2026\nPublished\n🎙️【恩梯科技 AI 週知快報】 週期：2026‑07‑06 – 2026‑07-12 本週主題：AI模型升級與 AI Agent 應用爆發 📍本集重點： ・OpenAI 推出全新 GPT-5.6 模型家族與語音模型 GPT-Live，同時面臨蘋果指控竊取商業機密的訴訟。\n## Episode Transcript",
          "site_name": "Podscan.fm",
          "site_icon": "https://cdn.deepseek.com/site-icons/podscan.fm"
        },
        {
          "type": "web_search_result",
          "title": "【华创地产链&多元资产】AI洞察周报第5期（20260712-20260718）",
          "url": "https://www.sohu.com/a/1054354165_122014422?scm=10008.1479_13-1479_13-68_68.4935001-2009001.0-1-0-0-0.0&spm=smpc.content-abroad.fd-d.24.1784887754358AIA3SMm#comment_area",
          "encrypted_content": "GGwO7oGXC1Br6c8BYuyiA7Lpkh8S0yWaGBdzmJHnj4yOGYdemUkWdzdheeXiqEjAeQT3suAA8+PLTUsUaD1PzL7BJh+45MT9O/OKk7cl7yPnXo18mxtLPiK+gbKyRmFTn4SE++UziAW1fdhuBv2WhhJTBPDjCNV6s/RhfPCglRYL2yOe3IY/gEBEAPfzRn6gg8eF6PSYJifBma+ypEVF/sHitykLFKTEmKneaKveGUooA8zU1hzghQZ47B4T3WfK9Pm+3FqxtJhsagnC4IMTgbPqPD3X9foglx4PuILSsCINWxkNKz3VGRVywvZ9bLZ+GBMA5uGvMxm0pLiU4+l1afNJioUqhF8+7ym09IwsLeUA8LXv+C0W7CthUDdyEKzIv/aZaAa0RZ3Cj0PhMwRhHhUE1sV61G2nh9n1JonqLjk0aHPeu/UVfiijohR7ecGnZi7OgLX0zUJjIG9plgXuC8FGt+1/GFrsMmDx456fuN9duFXibLJpMNVQW/qohMgtKCK4",
          "page_age": "2026-07-24T16:00:00+00:00",
          "snippet": "# 【华创地产链&多元资产】AI洞察周报第5期（20260712-20260718）\n（来源：华创地产研究）\n本周焦点（2026.07.12-2026.07.18）\n监管前置：Demis Hassabis 提议建立AI 标准机构，认为前沿模型在发布前接受安全测试。\n行业风险：xAI 代码上传事件显示 AI 应用进入数据、IP 与安全深水区。",
          "site_name": "手机搜狐网",
          "site_icon": "https://cdn.deepseek.com/site-icons/sohu.com"
        },
        {
          "type": "web_search_result",
          "title": "◆【日刊】26/7/12最新AIトレンド情報サマリー →GPT-5.6 Sol Ultraが50年間未解決の数学問題を1時間で証明 · AIクエスト（今日から始めるAI生活）",
          "url": "https://podscan.fm/player/aikuesuto-jin-rikara-shimeruai-sheng-huo/ri-kan26712zui-xinaitorendo-qing-baosamari-gpt-56-sol-ultraga50nian-jian-wei-jie-jueno-shu-xue-wen-tiwo1shi-jiande-zheng-ming",
          "encrypted_content": "/VwDStYmLwCjnekDQ3UB51gzpch+i8Isop7G/WowV5BlUD3KVBjHo05L+A+E0FNc7/5jc/W9hKz2fHdwRUqc7B9EHCyOzDNu5n3eDWQoelK/PocBQR4W1P1kWnod1BuWxNw8mSGCYKGu87NaIFOwZWDu2pX/0M0Yo5FGeB+KQCJxHF1rn7QsZaFg/ODQMVLV2xnx5lym+7r9x/H7WWZC7GZMCJw6v3cI3OAY2egRb03IzA4PFhbs8FCW6hVlvcbX/HbUXVk8yMldSAkxChYmaSZtlkUTmC5ZduBMqO1rXZcPIYCUBT6QRcsRJjtUzd0CLy4QqV0px6Day6cIvW9cGgsuEfrMbK9eSC5LkA8mpnAsMMiRZbA/z99T2zQ1RFpaugqQbyxELokWDdKMQ1oKfRDhQJ03rhzK/Wb9qPhjKYcROP0yqM/z9M+JcL62FoFW9c1Fl5TZrmG5vtMZEUCs",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "## Episode Details\n■概要\n・Claude Fable 5の無料アクセスが本日終了、GPT-5.6との使い分け戦略が浮上\n・OpenAIがIPO準備、評価額$7,300億ドルで史上最大の上場へ\n・Google検索が完全AI生成へ移行、25年続いた「10本の青いリンク」消滅\n▶発行者：テツメモ",
          "site_name": "Podscan.fm",
          "site_icon": "https://cdn.deepseek.com/site-icons/podscan.fm"
        },
        {
          "type": "web_search_result",
          "title": "Pulse Weekly — Sunday, July 12, 2026 - [YOU] on AI · Weekly - Podcast Episode - Podscan.fm",
          "url": "https://podscan.fm/podcasts/you-on-ai-weekly/episodes/pulse-weekly-sunday-july-12-2026#1",
          "encrypted_content": "jXlsYeqVM66ZkmWlUW19uMu96MaGBR3o7EBd7EErCcktwb+dqq3c7xqDjBM0JkPlXprta33nmpSg+Lu9Cac07CLsMNI/6Ts6PNHZIiQdxoqpY8edkVWezabR8kHdR9hvgOVqWRYA1REBdAQScWpnbPM/ZLX3IQ0tmbOwzMNpKIpGEy1LUKs6FhhM5+S+g7H2YIbXpnN1fu2Jk4nyHAvIZKIUseDG2fNhmcNoi42OPRWsSzgfs+HEPIi7hcDCe8FQ4NUdwU7oujAGDscBMWpwMs/fBausDQDLHU5R7o1XFdyiGbr4iU+LAqPtii2iZLOMWueiu1erWMFNP+/PEk4AGeGiAdMKSqqn7wokBNmf3ACRVq9xQes2EGEejIH8diRDy6rYk3hxdPOhWMyYJ6n7NrxlkmL5XJDhNc7ITJFMSyixupvy7gvtoHB4xgbslr7jn0cnX0HJQTiAGVTlEf5RdWdlZLggm9C5u+nWU4T9LaRZmdVd2OgkrFU9wwpL99tAJVavHLywMRSDhMYs8Jrrh3iu6NMNQNe4J45SzqZ56Bu83/ayuvjpPIPKsHkL70FEcnd8/pdVJEbF1s1EIuJUKIUumv2gNK0TZIAqtoxKzjNyCAPurWxCKDY7DAfpfWM=",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "The week of July 6–12, 2026 delivered the most competitive AI model moment in history — GPT-5.6 Sol launched publicly on July 9 after government review,... Anthropic overtook OpenAI on revenue at $47 billion annualized,\nOn July 7th, cloud security firm Sysdig published the definitive technical analysis of Jade Puffer, the first fully documented case of ransomware conducted end-to-end by a large language model agent.\nThat bug had been on CISA's",
          "site_name": "Podscan.fm",
          "site_icon": "https://cdn.deepseek.com/site-icons/podscan.fm"
        },
        {
          "type": "web_search_result",
          "title": "Novità AI Law - International Review of Artificial Intelligence Law",
          "url": "https://www.reviewofailaw.com/Tool/Evidenza/Argomento/view_html?id_categoria_s=2&start=614#1",
          "encrypted_content": "MynwWhzUiTtu//wdKTdUuYtny4e9Y5JzK0mIiI/rDzmE4cfSeRSfr38624bwrCwNQV7NAflXylSQ9zLF2xStTOT4lVgS2OVDrAjZQO7yQdM3q+ePij6N4Ak+IUcazWqlboo3nVQvtua/6cKAClTn42elFwJHPrMmmzIgDGCMZ6zXKjU3epbZ0gUQqgmwn9Pqmvi3kYRLzlLVvuLKFsHXf2qc8X1MOqcSJOSUFHCosKJocni8ymqBMwSlBz8m63UxyZoEUzBF0Pp2KEwfCp66rO3Cy8PPSK+9X8uHPAnTTN3eLGOrZiv9RV+fhPXev2GuxWrZVy5dgvTaq3uLTp+jPIEm56ynrY++0mGH0ycmkg5GKyCOdycDXrbwmakUlDFmEfmi8lur8tX64PmtZEC4LRidZmTgc4ioMWC/4jbtL8Dspn2kg+zvM5iCrDSlAeTx0utfVE5pqVNWF2tnRp63w4qzaCf9CiiCrxcNP3a5nLDx41bVr39e6OcPU/IK7wFYtdzwVozanJsQwaYSLEwrsXM4SAXflJa2f5/XF5FcazZ8NhnAcGP+Kbrsb+dkgFCE0m0ntzPnB9mKVWTb6YuNNyuA19WviWOaK9TsQ6ZkXaJuxfFPLAV4qz22z3FvPh9Uq2DOOW3aT3SZa/GCTV5nAd+17hEvK86v+B+8TqtULUEVlwzLPA==",
          "page_age": null,
          "snippet": "12/07/2026\n##### Supreme Court justice urges AI support only, not adjudication (Philippines)\nSource: Newsbytes.ph Supreme Court senior associate justice Marvic Leonen told court personnel that artificial intelligence may be used to assist judicial work but must never be permitted to decide cases, defending the judiciary’s new governance ..\n12/07/2026\nthe European Commission can supervise makers of the most powerful general-purpose models and impose fines for non‑compliance. The ..",
          "site_name": "AI Law - International Review of Artificial Intelligence Law",
          "site_icon": "https://cdn.deepseek.com/site-icons/reviewofailaw.com"
        },
        {
          "type": "web_search_result",
          "title": "Companii - 12.07.2026 | BURSA.RO - Companii",
          "url": "https://www.bursa.ro/companii-afaceri/arhiva-sectiune-20260712#1",
          "encrypted_content": "pWP0zoPflDeICj6PFSLh6UzwAnCgXRxAPbNhaFefktPYgdjfDbdAo4YeOJX1gb32kOZJlEDYEmLewOD0y+NPDIVGAfisgXrXQtwrFhJ/o+80IZbU4puT57T5L9eNCI0XAbe7bS3J7qPfPSpSdyxDG4aR5UFp/w6/NfEPdgZgGKWLmArWqnJoLI4+biPIoFDjnaLR2JaINbZnBfXPUvhev0CyQGnWTaY7XpXZ8ACY9PXtvEV7x5YSa636E8PAYZQydiXO1uur/oAuRgUBK5WyWnuP1pdUn/c7Qprb8ZXl6y21PSFh5hPIz+xLmgJCR/JDVNDcnk2HbxLgNX8DRNCzqNmUqIOTBdpReMy8Wcrh3RJIVw19Mr9UucA9L5bbDWZsKrzWLE523R6/2FAzg6Vc/kLfcA/tL/2TTp6S3YQRZCn2IvO/5s67m+D7BbkSRdnL",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "## Bloomberg: Fondatorul Zhipu susţine accesul liber la tehnologia AI\nFondatorul start-up-ului chinez de inteligenţă artificială Zhipu afirmă că sistemele avansate trebuie să rămână deschise publicului.\n## CNBC: Rivalitatea dintre SUA şi China se extinde în tehnologia neuronală\n Muse Spark 1.1,",
          "site_name": "Ziarul Bursa",
          "site_icon": "https://cdn.deepseek.com/site-icons/bursa.ro"
        },
        {
          "type": "web_search_result",
          "title": "2026年7月12日科技财经热点 - 每日财经科技 - Podcast Episode - Podscan.fm - 2026年7月12日科技财经热点",
          "url": "https://podscan.fm/podcasts/mei-ri-cai-jing-ke-ji/episodes/2026nian7yue12ri-ke-ji-cai-jing-re-dian#1",
          "encrypted_content": "xpYb6irsHAyFTBsH2JF2Ch2jJl7+rxYFWNFjdRQnxReDIO/SS3lwPq8dykJwigb7LkR3IAYZNq1CvcLGcZ86Tz2BJMw6Wte7N/Wl05gCz9+5whnDpDp8tLQmbIQNyVMKwk0W8WRLyAt1ugqVvd+B8JDOD8Bpj9VHjV+85IJ/NZu842wUKUF6OuCjGxKULRK4G/hoZNvUrvDQuf66Uo8H1aMsLKoSW2cLMc0nZMDp6KL1tEeHlnfr1le8CLd9m7qJJ4C8kJHTzZLNQCsskW/YFNaLzwrtUQMp5qICW/kRW2a/yI3z8dXKT33jqI9Iaeu39lQTMpmvvrFcmraWwrwxVu+H8fyrrphOldbVZ0anEIgckRPlurczrwZrZWYDA+FBKXc8M0K1xW1bEO9PeXNa4OuHk6SXZkMBpYoMnTn+oYrrH09Ka85GIYJ3oDCj7fHjxQ0YefHOC8pvehm6m9H79jz/ZEQr4hVJ3pZjeemQGBzykq4s0ykj9crOOtWBTQvXtGHK3yWWHdU/s6rC7POnTRVhH7I2ivv+QS//UEnpvr0Iu+3jD7WCmGseM0QeX/YL/0xVw4DOZQ==",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "Published\n## Episode Transcript\n当前国内端策成熟制成AI芯片本土方案占有率 已突破6成 国内三例领域迎来关键里程碑 中科曙光落地 10万张国产AI加速卡搭建的曙光8000 全国产超算集群 全部搭载海光DCEO深度计算单元 与国产主控CPU 正式接入国家超算互联网运营 标志国产算力体系 从万卡级规模 迈入10万卡规模化商用阶段",
          "site_name": "Podscan.fm",
          "site_icon": "https://cdn.deepseek.com/site-icons/podscan.fm"
        },
        {
          "type": "web_search_result",
          "title": "Novità AI Law - International Review of Artificial Intelligence Law",
          "url": "https://www.reviewofailaw.com/Tool/Evidenza/Argomento/view_html?id_categoria_s=2&id_type_s=25&start=614#1",
          "encrypted_content": "CmdxGrkl2ULsAiG+cxpKVw/YYHExFingBJOvHzoj/qkyhcBI6iA6PKLsY1bSeOTmPzkguwNnPY7tHwKkzWaydtiQeFmvyn3kvBpML0p/6OSoNE7zHZCvPaUMbj0XSVXcxBVaczU5Z9sUvflB7LtEUfS6xh5hD093esAYd8dxQ5bnYtbu13Ez3L1TfS4dZHRGTBBAcuXhdbmyR9ZsBZ7kqD0V1G9s0TiBVtT6ucE6FiO1jKTk+ADJQxqO6k9x3WR/rjvAi7f+0fMlAC9jnwp+bMN/U+ccZ94zexojgMhHRwNanxNRkEKOkQ6Xo9WQ5QWyvyMJu8NDpnPtCKHwHpGzyHlVLCqRRrbWQgAqNptmXHnGZ7VJA95fCHt6YXmCvqqoBFW/RMJfHpz/8tsHN+Y6NjgoKV+b+JMtgglhiym/4eq71YHE2Y0LdHjo9IxVot3SEhVMHAFbeSnARg6If0JXNqCTG6tOYjUHoB6935tGnG4VDMiaEvMhwrDTpbcxem9reXN5iJXetFBT6g1XeFQ83XBaVfS+hjQUbas09cB5GaUzdEiZvin39ZvqvO5+Z/VJkd2YTNTUMHWebD0ndZEsvy2XJutD5Gb9YO/KyvGQftrG0Cpuug3fZmDus72WghflNOMfFVwm4h4bHtdCDnztxs533PTz",
          "page_age": null,
          "snippet": "Source: Newsbytes.ph Supreme Court senior associate justice Marvic Leonen told court personnel that artificial intelligence may be used to assist judicial work but must never be permitted to decide cases,\n12/07/2026\nSource: SpaceDaily On 2 August 2026 the EU’s AI rulebook moves from phased deadlines into active enforcement: the European Commission can supervise makers of the most powerful general-purpose models and impose fines for non‑compliance. The ..\n12/07/2026",
          "site_name": "AI Law - International Review of Artificial Intelligence Law",
          "site_icon": "https://cdn.deepseek.com/site-icons/reviewofailaw.com"
        },
        {
          "type": "web_search_result",
          "title": "7月12日每日关注：GPT-5.6、Codex远程接续、Windows补丁与AI合规 - 7月12日每日关注：GPT-5.6、Codex远程接续、Windows补丁与AI合规",
          "url": "https://blog.csdn.net/weixin_47431459/article/details/162808679#1",
          "encrypted_content": "dYHSoJsc0mRyXcATt643bAxHMGiALknP/jebxuYAOZDgswpc2YbvAByE3PGZbfTb9gV7hJePFONWaAJ2UMFXk+jntoQ5lBxJq/YbFGvxgEnByBQA9khqFL29h4GFdjDEneVIJTagdvj2OfEwocrs16W9Kr6kjNtEAdMQA2KAZeKhPXsKKS/0QssPT+P3hYvSombszR9hjyd1TdGxPpjjQpuKNnH+kw5unhGlRaN658hGoehuycb+mPjcibFvlpfV1n/WtIxCtmm5zK4+JSWt5mtb3Wh+9PligxYkuSZZsr37PehLuCxSUk9SwDlYUXW1UQuJLkn0m8JR7v1UcpzwSOlUBp+o4o0sRdUlAy6viXATPGc+KxrTxXOSFFWq2xqQUEitrxh6l0jUesqTWt0Z/hLcktehY2MDrHfpGj3fWEanqCGkQ1/KQEqS/p+j1+xiqCqpyykECu3i4XQS9SRsuPfqvfhA9Ha3k71ElYKphzZ1ziZ6riWZxznw4s3RDMUwfB61Cqx9qqeMsnM=",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "## 一、2026 年 7 月 12 日，今天值得技术人员关注的 7 个变化\n方向 | 变化 | 真正需要判断的问题 \nGPT-5.6 | 模型性能与成本继续分层 | 复杂任务是否真的能用更少 Token 或更低价格完成 \n## 二、GPT-5.6 正式发布后，最该关注的是性能、Token 和单位成本的关系\n内存市场的压力同样明显。",
          "site_name": "CSDN博客",
          "site_icon": "https://cdn.deepseek.com/site-icons/csdn.net"
        },
        {
          "type": "web_search_result",
          "title": "AI 日报 2026-07-12",
          "url": "https://aihot.101gpt.cc/daily/2026-07-12#1",
          "encrypted_content": "oeO+RO4dn8L5whcPecS0/Tm3PPaDM4bFwFCXw3sYS/5tTM8oVomcSL1pAAzJxzo6LN5/A+9qk0xP4a1PdJLefVnV47ge57dOmpbP9rH3Plhu4TQqqa8Xi5QEo4oMkFepwsbM676ajErmFDKQyvMFLZMvcnEDYSgKL7j3LZhtQKDoQWtE5FSgO3Iq/SvM3kkCStOhSudXApXQid+HQ2SrNkRx8bOi1oa+RAX1VA2PMdJkd48vVx//uA08s8DgmgjfOXuTKlkXCxP72CruHpIrz3+z0qZjBQvRcA3tuCiQOr1gq951sdEJ/+pgv3fu76T0zYpJFmZcg6QnxMtuPta5EtBNKi/bf+YJK0d24ek5+X06byLIbClDil61FckivUq475x8M1s4Wv5JWINliv7dwzno3/bgez+UsmgSj+FR0LBDpvjPwt6d18zs/wByc+udTF45EfzR82HoAh28TzEW2vtSeUPl+Hkw87+9f62k3u2LzczA5n4Rb3H+y1C2cSZ23746fXHHo56dD5/QrFUA+Ed4ynDNzTEy6Wf9AVeJ1Jdt4/kTgI4plsqOZC5dZHNB7gZkhYKdF/ESS5CplxBB83s=",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "在涵盖患者端与临床端的多样化任务中，专科医生被要求以无限时间和网络访问权限撰写回答，随后由其他医生盲评。评估基于准确性、沟通、完整性、指令遵循及健康决策帮助性五个维度，共 20000 次评分。\nAuto 模式在 Bedrock、Vertex AI 和 Foundry 上无需 `CLAUDE_CODE_ENABLE_AUTO_MODE` 即可使用，可通过 `disableAutoMode` 设置关闭。",
          "site_name": "HaiHot",
          "site_icon": "https://cdn.deepseek.com/site-icons/101gpt.cc"
        },
        {
          "type": "web_search_result",
          "title": "AI今日快讯：“世界模型”赛道爆发 谷歌发布Gemma 4",
          "url": "https://tidenews.com.cn/news.html?id=3499676",
          "encrypted_content": "z6xIiMSwNWmWkCAQMwfEHr8SRdU4hEXyupvE0fBdv2vQ65HGVMAyvRo9f8xjqCIsFGT+ZKv/D3BV6KELS3qb8ehENYaBvTXwuFCb5Da0KqVrC0HRJbBQOQnxOdUuwOZU8EUR18oM7W68JveaewXZW5xxDEvBC/UO0MaPSCR0exP6ktTAXa7Ywv7ApOo6AcJkn08x7IzFLc803+C0UYBsEancjQXyT4UOPPs0aaUYpAGXa3FC1LZMHP77kP0cHeLJg3u8PQWd9UkkHsLAxowMcrqw/C3hwsV/FK4mawR8TCQIGDSE8BF6zeNGcSHTunck2UO+rdBDKf7t208zyr8k3nvMCwdPJ1eoojoEBpi/XKw5PDaoanCLKVVAPZ1DbHiZwVwx3T3cWAf+MtP7mRzwu76XJxUKqQW5W0WQs8FbTEvp3a3xEyFz7n4aZ+QxVkTK6NIlLtXXRZ48gvMfHRDPHX3aZRlLIlUzQ1TshoArw35xLdj2uiuI1JcsYqkVj1j6wS3TulMQly81uXE=",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "# AI今日快讯：“世界模型”赛道爆发 谷歌发布Gemma 4\n2026-07-12 18:03\n半年超400亿资金涌入\n3. 谷歌发布Gemma4：\nGemma 4砍掉了传统的视觉与音频编码器，仅保留极简投影层，将原始像素和波形直接投影至LLM统一嵌入空间，让消费级显卡甚至MacBook都能本地实时跑通音画文三位一体交互。",
          "site_name": "潮新闻",
          "site_icon": "https://cdn.deepseek.com/site-icons/tidenews.com.cn"
        },
        {
          "type": "web_search_result",
          "title": "巨浪已来！国产大模型双雄，同日发声！ - 巨浪已来",
          "url": "https://www.egsea.com/news/detail/2313880.html#1",
          "encrypted_content": "FbFkVV0ERx/iThHYMU13l7pbGrTm50FMhXMISMBN89atjxZ+U9j6odPNaVSgmdBp+QeXyLZl/dfxcDZvSoZ98VXAYYWytuzrM+yhE/ItkCtqvqcZOIAW+/n9m+UA2ZaHXfoUUohWRCQ980jxuTMaCVR72f9bXTmIHbR/PkeUtkttPAaaf997jM5AsNsOxHcQS9Lt6C21EQB5aFzaYOg3L0pFAJyIMdiyYHR2UV/NLelkKnJTrr5GNc+t4FLuaeTvPusgodNwPrLB8ViD4qj36nJTVHG0xGS/0tHN/bqsT34fAj9oFPnrDrvRIeCYYQUuYB/Ctf85Jzqw0etLO/PIy+OoNpsZWJtQeByTQaGjwrCV2JjaBlH+g4X8IAU+2m0BvwaceWFlicgCjOkoGHaqyXPy+8oo7+EY8IYgEoh3wcOBElI1Hq7MMrtM0YF0GkvmXNS2Q7+TzzSoLfFObnXEvpdEhLPSaU5sKQ7+o2imuJlGLHll/oxYRtO0izJA/FJtE+peQjRO4le6SDYGqhJAHs5n2D9BKAHAsXRdZOZcDAzsdLwViyBC",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "巨浪已来！国产大模型双雄，同日发声！\n来源：证券时报 作者：阮润生 2026-07-12 14:13\n布局四大引擎\n同时，内部信强调开放生态。近日，智谱发布了迄今能力最强的开源模型 GLM-5.2，支持百万（1M）上下文，在长程任务上继续保持领先，面向全量用户开放，并将以最宽松的MIT协议正式开源。\n股权绑定",
          "site_name": "e公司",
          "site_icon": "https://cdn.deepseek.com/site-icons/egsea.com"
        },
        {
          "type": "web_search_result",
          "title": "2026年7月12日AI科技大霹雳 - AI宏论：用AI看产业与未来 - Podcast Episode - Podscan.fm - 2026年7月12日AI科技大霹雳",
          "url": "https://podscan.fm/podcasts/ai-hong-lun-yongai-kan-chan-ye-yu-wei-lai/episodes/2026nian7yue12riai-ke-ji-da-pi-li#1",
          "encrypted_content": "1jazuatdGGi57c4qGTNdrEjRW6TUQJyWXxQ6PjnQcJS+GA6x7pCPUz6I5pYpn0OjR1K2lfwOtwZZuJlb8WmdjOaqrRH5kq2k5p31HGaw45K0t9RbrRpailLf777qQKvaSGC9Z+H8c0EJ+zO+myHJJ/sqSmapSuW6htMkBJgI1mgjDFCv9N4VlYZ2hBkb1QQGcoFAWRDUg7Hb2rjD4cOc80Yc+y442RI1nFt7AsBYtiuI+Ji+3VBxUCcZrPq2iTTEH+TubxDkwH8NDAvtIDmTi0P+oS/s/2KF8cYyg8FWJNyHNODjM1aV+JHqnP1VU3DeTQRJikkvyIEzjoCAiYA1z0JM8BuFC4Qk30fyAeo2s26dCYaFUxtUfL4wVd+24ftAHiIibJLpODZwfEHx/z3UuzTNDD70a0M3lSrXt6ZCcv7r1rIlmFEvvVXdSfUDUBu4e9+7LVUhMsoTAA94o6mNixAeLYExpPwrHGPNV5wuGVkv+LLhByJeaUYhRhCXMq8ryCWECI+ftBjJSjJn7RENs9j6iKv0sykt/d+I1tvUP8kblk9ImrLw/mib6rq14LPgPUIttsbQyy+dka2PsBikJwlLy/FNIQ==",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "Jul 12, 2026\nPublished\n### Episode Description\nOpenAI放出颠覆性王炸！全新GPT-5.6 Sol Ultra问世，仅用一小时、调度64个AI子智能体协同攻坚，成功给出困扰数学界50年的循环双覆盖猜想完整证明，并开源可机器核验的Lean形式化代码。从单模型推理到多智能体分工协作，AI正式具备独立攻坚顶级学术难题的能力，宣告AI自主科研时代到来。",
          "site_name": "Podscan.fm",
          "site_icon": "https://cdn.deepseek.com/site-icons/podscan.fm"
        },
        {
          "type": "web_search_result",
          "title": "AI应用周度观察（2026.07.06-2026.07.12） - AI应用周度观察（2026.07.06-2026.07.12）",
          "url": "https://www.163.com/dy/article/L1LE2B61051987V2.html?referFrom=#1",
          "encrypted_content": "jmA871o4/wTRRcn0YMiGREigoxvQJfFapwS52+GyNXP6cCfI6zqfNIKMltIzRul45cxkpx47mqIpCKM2FtOQOPaQ0QHU8jzhU8awGGOrbFVyBO870hYCMgqTDEnHt7qaXGErBp+2log6kzLCZrRTuQYLaBx2EwU3BvxhyZj2jE640Ks7kci9SIvAVEM+e6T5X3iJpnax6F4gwq4tiysBkvEvORrnBsC5O9rwTfEvZz7VAev6bqSELfLjqXM2Ommy+34oIxysSuBig0vifsdsG7pi55EDFApyqUcJ4uuPsbSba17egATfkl2DV3kr9QtYMRKc9j7/vF3VDaBNNh/8vKfpOq4+sFgia2VluogUZ3mUDxpAl4MFtYrWGQxWFz41jYhxr6evttNhFApRIiEv/iKU36AniKIptJMKfAgkebsUQ5+1tW7uMwutMkEx0Nk5xsMhzopp5Mo=",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "# AI应用周度观察（2026.07.06-2026.07.12）\n2026-07-12 17:14:07 来源: 有连云 上海 举报\n赛道一：通用消费级AI应用（C端流量＋生态）\n1、腾讯：混元3大模型正式版发布，元宝接入免费Agent功能\n混元3在各类任务上较预览版有所提升，幻觉率显著降低。",
          "site_name": "网易手机",
          "site_icon": "https://cdn.deepseek.com/site-icons/163.com"
        },
        {
          "type": "web_search_result",
          "title": "商湯正式發佈並全面開源SenseNova-Vision - 美股",
          "url": "https://www.aastocks.com/tc/stocks/news/aafn-con/glh2549351l/popular-news/glh#1",
          "encrypted_content": "ZNR9SUt8c6EcyeGg8y804+7Z1/jSwIwWwfAPkWTNBdL6NmAZ684BlK6SNDhoms/fWBwS2oVMdAu2cu61gQr0WpVg27DX4x/R5YlyAfXh0NeOKaHQaAREZZ9x7jbszFgpKj32n/Y3WGLpxT06KhkeDuySarLKcuNcIm1CP4WsDriNvMpvNydO+qII9SDZpnEZPhqsMECFLqH+vlDQA8ZOMK19VKmhMVp07bQZl5WHaV7VpL1r7e8CRaRsdTm+MO+p0qG5Ugegr9M7TVtwsj11MRJk2VQkUfkmLAVoouvLP0ZtbLLOe+hKdno10SRDLCsbU/4AsfqNvJnm4BUl/8fHGhsEOq7QixsFVGKGtoeoNqG6IYlQxnYZY2NJ1x47C0lugmFfrzxmWX0C5VPQzNsGjOacCZ9o5vy2AK0rfDp108KHv7PdbO9X0iuybNBTCwBTapsCEITB4ok18hMqji75kh7InLjYVojxJ4tpfDARzfLZyNRWzY7KHcVLF03G9OcDtiIwCxoaGzkcq2v9ftngux8cB4H2XF1K+oubCHGZVTa1R/xQhIAPQl0fwSDF4HGh+vfhsvg=",
          "page_age": "2026-07-12T16:00:00+00:00",
          "snippet": "7月13日｜商湯正式發佈並全面開源日日新SenseNova-Vision理解生成統一視覺大模型，這是商湯日日新大模型體系的重要視覺能力升級。SenseNova-Vision的核心變革是：讓視覺成為通用基礎模型的原生能力，徹底融入大模型體系。所有經典視覺任務如目標檢測、圖像分割、深度預測、3D重建等，由此都實現了原生統一。",
          "site_name": "AASTOCKS.com",
          "site_icon": "https://cdn.deepseek.com/site-icons/aastocks.com"
        },
        {
          "type": "web_search_result",
          "title": "AI快讯 | SK海力士登顶美股海外第一，苹果起诉OpenAI",
          "url": "https://news.sohu.com/a/1048980014_121627717?scm=10008.1479_13-1479_13-68_68.0-4877002.0-1-0-0-0.0&spm=smpc.content.fd-d.69.17843875350897U1UUZN",
          "encrypted_content": "xEeGTIvmUjC6uyEgGwZFosvxfSZIsQjL3MmtnZjJe5dD8YW6wLpmrmA1qz+1yF1rZSXjWEs3g++FuDxBZ9kBxifEw8KseZPxqzVTnS7Gd7IWKpawYSd4H6u7kv7yjTehKvxRctwRxb6ZWvjearHsuZWtIdqP08rm9VpNCP6TQuuVvF7Itz4FGTRlrl941kCl755lRLabAxO+wilmLhPkwCCQCxvZi7sUbQx/vHa8SjhcL6/Bu5Nx1eeYrpJzbFgdJOd0NIGBAMKzDPgAiqUXZutq6UtiPTxD1LKRt1cO3pmqn1JtQSolxtxh7yNJuhCmPqVCGsFsjyI3erZ8jRS8iGCrYs2D+MpvV5Gib0JCgETm3W/fAmZCDsSAJR8g7DErArHJo+1Qhw9PbDsV5Py4YNGjIVy9mREfrIeelwjX3BRwjuwqfHASaNIkbFi/O53HrdHk/7xP3ib347IEbMhyECGQVak9XjTIGHrdndLlDezeXhiQ/hl3",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "2026-07-11 17:41\n潮新闻客户端\n1. 谷歌Gemma 4技术报告深夜解封，31B模型直逼闭源前沿\n7月10日深夜，Google DeepMind正式公布Gemma 4技术报告，揭开了这款“迄今最智能开源模型”的技术细节。\n7月8日，马斯克旗下xAI发布1.5万亿参数旗舰模型Grok 4.5，声称安全护栏全面升级。",
          "site_name": "Sohu",
          "site_icon": "https://cdn.deepseek.com/site-icons/sohu.com"
        },
        {
          "type": "web_search_result",
          "title": "AI应用周度观察（2026.07.06-2026.07.12） - 正在阅读:",
          "url": "https://www.jiemian.com/article/14747359.html#1",
          "encrypted_content": "L+YjVX5eIICoDgpav2l4VydDMtGlqHjPhu2KszQqQDBAK1gYX7UQUy2VQIsZjj1/ykiEfQl3TQ83v0wN+INRt8vRQ+Kf5/563HmOZa599sewEqof8oY/4f/Ti716Me5l5lsgG3Z7UUu08HKH851rk6YtGcJnh/U1ZtvmQWMH04sLnaL64+idyQDrwF3NaYnIQ0Nyqc9GobxVy2+3yoQcld7dZSXdCDYti4r0c/MbcCgGiX2xp+ylMI1jhPFUwwkbzAfX/mLPFLrRcPDPFnGDRusE5ijAzgGTfp9+VVz/uIMXaDjDGI2vOzmL1/rYnu71u0uPJoqKwJ/ElnZb8leEs9vSAlR7/j5EwQ0Ch9QHQhQZnLMT/43wHD/gGE9rTrWBVHwh1w6wsQ/KeZ/kGHWKBf6PDfMoY5edKuF/iTW09bRWpkOD+rcOxFo2fI5mDDHP+JX+76QkwW6pF/UvFUFZA3NntgfF3FZ6833kMYmKLS08kzIIC2kGLDeKQzKxVQK2tpe/wqY=",
          "page_age": "2026-07-11T16:00:00+00:00",
          "snippet": "腾讯混元3发布、元宝上线Agent；\n原创新闻有连云 · 2026年07月12日 17:34浏览 6.7w\n1、腾讯：混元3大模型正式版发布，元宝接入免费Agent功能\n混元3在各类任务上较预览版有所提升，幻觉率显著降低。同日，腾讯元宝App接入混元3并上线免费Agent功能，用户可免费使用智能体能力。",
          "site_name": "Jiemian.com",
          "site_icon": "https://cdn.deepseek.com/site-icons/jiemian.com"
        }
      ],
      "kind": "deep_search"
    },
    {
      "type": "thinking",
      "thinking": "搜索结果显示了一些相关的新闻。为了全面了解今天的AI热点，我们需要同时打开所有相关的链接。",
      "signature": "ff6c933c-0d37-4799-9628-9e247d32c69c"
    },
    {
      "type": "server_tool_use",
      "id": "srvtoolu_ds_01_414bb82b2fa04d208b774681cd6944c3",
      "name": "deepseek_web_search",
      "input": {
        "action": "open_page",
        "url": "https://cloud.tencent.cn/developer/article/2708307?policyId=1003"
      },
      "caller": {
        "type": "direct"
      },
      "kind": "deep_search"
    },
    {
      "type": "server_tool_use",
      "id": "srvtoolu_ds_02_6d2c310f9c1b4aa99a07a715cd443414",
      "name": "deepseek_web_search",
      "input": {
        "action": "open_page",
        "url": "https://app.cctv.com/special/m/livevod/index.html?vtype=2&guid=92bde58847524e288205daece66af633"
      },
      "caller": {
        "type": "direct"
      },
      "kind": "deep_search"
    },
    {
      "type": "server_tool_use",
      "id": "srvtoolu_ds_03_0d0ce5ae5af9441aae1660042fdfd777",
      "name": "deepseek_web_search",
      "input": {
        "action": "open_page",
        "url": "https://www.163.com/dy/article/L1KKD5G505568W0A.html?referFrom="
      },
      "caller": {
        "type": "direct"
      },
      "kind": "deep_search"
    },
    {
      "type": "server_tool_use",
      "id": "srvtoolu_ds_04_0a6edecd4d034f6088b757247f3dfba0",
      "name": "deepseek_web_search",
      "input": {
        "action": "open_page",
        "url": "https://tidenews.com.cn/news.html?id=3499676"
      },
      "caller": {
        "type": "direct"
      },
      "kind": "deep_search"
    },
    {
      "type": "server_tool_use",
      "id": "srvtoolu_ds_05_a4d2ef1b9768432287408ae51092257c",
      "name": "deepseek_web_search",
      "input": {
        "action": "open_page",
        "url": "https://www.egsea.com/news/detail/2313880.html#1"
      },
      "caller": {
        "type": "direct"
      },
      "kind": "deep_search"
    },
    {
      "type": "server_tool_use",
      "id": "srvtoolu_ds_06_bbb94d0f20de4ec69cbcf84c50f026db",
      "name": "deepseek_web_search",
      "input": {
        "action": "open_page",
        "url": "https://podscan.fm/podcasts/ai-hong-lun-yongai-kan-chan-ye-yu-wei-lai/episodes/2026nian7yue12riai-ke-ji-da-pi-li#1"
      },
      "caller": {
        "type": "direct"
      },
      "kind": "deep_search"
    },
    {
      "type": "web_fetch_tool_result",
      "tool_use_id": "srvtoolu_ds_01_414bb82b2fa04d208b774681cd6944c3",
      "content": {
        "type": "web_fetch_result",
        "url": "https://cloud.tencent.cn/developer/article/2708307?policyId=1003",
        "content": {
          "type": "document",
          "source": {
            "type": "text",
            "media_type": "text/plain",
            "data": ""
          },
          "title": "亨利笔记:一周AI要闻2026.07.12"
        },
        "published_at": "2026-07-12T16:00:00+00:00"
      },
      "kind": "deep_search"
    },
    {
      "type": "web_fetch_tool_result",
      "tool_use_id": "srvtoolu_ds_05_a4d2ef1b9768432287408ae51092257c",
      "content": {
        "type": "web_fetch_result",
        "url": "https://www.egsea.com/news/detail/2313880.html#1",
        "content": {
          "type": "document",
          "source": {
            "type": "text",
            "media_type": "text/plain",
            "data": ""
          },
          "title": "巨浪已来！国产大模型双雄，同日发声！ - 巨浪已来"
        },
        "published_at": "2026-07-11T16:00:00+00:00"
      },
      "kind": "deep_search"
    },
    {
      "type": "web_fetch_tool_result",
      "tool_use_id": "srvtoolu_ds_04_0a6edecd4d034f6088b757247f3dfba0",
      "content": {
        "type": "web_fetch_result",
        "url": "https://tidenews.com.cn/news.html?id=3499676",
        "content": {
          "type": "document",
          "source": {
            "type": "text",
            "media_type": "text/plain",
            "data": ""
          },
          "title": "AI今日快讯：“世界模型”赛道爆发 谷歌发布Gemma 4"
        },
        "published_at": "2026-07-11T16:00:00+00:00"
      },
      "kind": "deep_search"
    },
    {
      "type": "web_fetch_tool_result",
      "tool_use_id": "srvtoolu_ds_02_6d2c310f9c1b4aa99a07a715cd443414",
      "content": {
        "type": "web_fetch_result",
        "url": "https://app.cctv.com/special/m/livevod/index.html?vtype=2&guid=92bde58847524e288205daece66af633",
        "content": {
          "type": "document",
          "source": {
            "type": "text",
            "media_type": "text/plain",
            "data": ""
          },
          "title": "[中国新闻]中国首个全国产十万卡AI超集群正式落成"
        },
        "published_at": "2026-07-11T16:00:00+00:00"
      },
      "kind": "deep_search"
    },
    {
      "type": "web_fetch_tool_result",
      "tool_use_id": "srvtoolu_ds_03_0d0ce5ae5af9441aae1660042fdfd777",
      "content": {
        "type": "web_fetch_result",
        "url": "https://www.163.com/dy/article/L1KKD5G505568W0A.html?referFrom=",
        "content": {
          "type": "document",
          "source": {
            "type": "text",
            "media_type": "text/plain",
            "data": ""
          },
          "title": "苹果怒告 OpenAI「偷家」！GPT-5.6 全量上线"
        },
        "published_at": "2026-07-11T16:00:00+00:00"
      },
      "kind": "deep_search"
    },
    {
      "type": "web_fetch_tool_result",
      "tool_use_id": "srvtoolu_ds_06_bbb94d0f20de4ec69cbcf84c50f026db",
      "content": {
        "type": "web_fetch_result",
        "url": "https://podscan.fm/podcasts/ai-hong-lun-yongai-kan-chan-ye-yu-wei-lai/episodes/2026nian7yue12riai-ke-ji-da-pi-li#1",
        "content": {
          "type": "document",
          "source": {
            "type": "text",
            "media_type": "text/plain",
            "data": ""
          },
          "title": "2026年7月12日AI科技大霹雳 - AI宏论：用AI看产业与未来 - Podcast Episode - Podscan.fm - 2026年7月12日AI科技大霹雳"
        },
        "published_at": "2026-07-11T16:00:00+00:00"
      },
      "kind": "deep_search"
    },
    {
      "type": "thinking",
      "thinking": "这些搜索结果展示了2026年7月12日AI领域的多个热点新闻。我将整理这些信息，涵盖大模型发布、基础设施、融资、监管、智能体应用等方面，并注明来源。",
      "signature": "ff6c933c-0d37-4799-9628-9e247d32c69c"
    },
    {
      "type": "text",
      "text": "根据2026年7月12日当天的信息，AI领域的新闻主要围绕**新一代大模型的发布、国产算力基础设施的里程碑式突破，以及AI在自主科研和全自动办公上的范式级进展**展开。\n\n### 🚀 大模型与产品密集发布\n\n**OpenAI GPT-5.6 模型家族全量上线**\nOpenAI正式发布了GPT-5.6系列，包含**Sol、Terra、Luna**三档模型，分别面向高强度推理、通用知识工作和低成本调用场景。其中，旗舰模型**GPT-5.6 Sol**在编程能力上表现突出，其Artificial Analysis编程指数达到80分，位列全球第一。同时，OpenAI还发布了支持全双工语音交互的**GPT-Live**模型，免费用户也能使用。\n\n",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://cloud.tencent.cn/developer/article/2708307?policyId=1003",
          "title": "亨利笔记:一周AI要闻2026.07.12",
          "encrypted_index": "",
          "cited_text": "根据2026年7月12日当天的信息，AI领域的新闻主要围绕**新一代大模型的发布、国产算力基础设施的里程碑式突破，以及AI在自主科研和全自动办公上的范式级进展**展开。\n\n### 🚀 大模型与产品密集发布\n\n**OpenAI GPT-5.6 模型家族全量上线**\nOpenAI正式发布了GPT-5.6系列，包含**Sol、Terra、Luna**三档模型，分别面向高强度推理、通用知识工作和低成本调用场景。其中，旗舰模型**GPT-5.6 Sol**在编程能力上表现突出，其Artificial Analysis编程指数达到80分，位列全球第一。同时，OpenAI还发布了支持全双工语音交互的**GPT-Live**模型，免费用户也能使用。"
        },
        {
          "type": "web_search_result_location",
          "url": "https://www.163.com/dy/article/L1KKD5G505568W0A.html?referFrom=",
          "title": "苹果怒告 OpenAI「偷家」！GPT-5.6 全量上线",
          "encrypted_index": "",
          "cited_text": "根据2026年7月12日当天的信息，AI领域的新闻主要围绕**新一代大模型的发布、国产算力基础设施的里程碑式突破，以及AI在自主科研和全自动办公上的范式级进展**展开。\n\n### 🚀 大模型与产品密集发布\n\n**OpenAI GPT-5.6 模型家族全量上线**\nOpenAI正式发布了GPT-5.6系列，包含**Sol、Terra、Luna**三档模型，分别面向高强度推理、通用知识工作和低成本调用场景。其中，旗舰模型**GPT-5.6 Sol**在编程能力上表现突出，其Artificial Analysis编程指数达到80分，位列全球第一。同时，OpenAI还发布了支持全双工语音交互的**GPT-Live**模型，免费用户也能使用。"
        }
      ]
    },
    {
      "type": "text",
      "text": "**国产大模型“双雄”同日发声**\n国产大模型厂商智谱和MiniMax在同日释放了重要战略信号。\n*   **智谱**发布了迄今最强的开源模型 **GLM-5.2**，支持**100万（1M）token**的超长上下文，并以最宽松的**MIT协议**开源。其创始人内部信提出了“TouchHigh”计划，旨在向AGI底层技术突破，而非追求短期变现",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://www.egsea.com/news/detail/2313880.html#1",
          "title": "巨浪已来！国产大模型双雄，同日发声！ - 巨浪已来",
          "encrypted_index": "",
          "cited_text": "**国产大模型“双雄”同日发声**\n国产大模型厂商智谱和MiniMax在同日释放了重要战略信号。\n*   **智谱**发布了迄今最强的开源模型 **GLM-5.2**，支持**100万（1M）token**的超长上下文，并以最宽松的**MIT协议**开源。其创始人内部信提出了“TouchHigh”计划，旨在向AGI底层技术突破，而非追求短期变现"
        }
      ]
    },
    {
      "type": "text",
      "text": "。\n*   **MiniMax**则启动了约**160亿港元**的融资，其CEO宣布在实现AGI前将**零薪酬**，并拿出个人股份用于激励团队和支持开源社区",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://www.163.com/dy/article/L1KKD5G505568W0A.html?referFrom=",
          "title": "苹果怒告 OpenAI「偷家」！GPT-5.6 全量上线",
          "encrypted_index": "",
          "cited_text": "。\n*   **MiniMax**则启动了约**160亿港元**的融资，其CEO宣布在实现AGI前将**零薪酬**，并拿出个人股份用于激励团队和支持开源社区"
        },
        {
          "type": "web_search_result_location",
          "url": "https://www.egsea.com/news/detail/2313880.html#1",
          "title": "巨浪已来！国产大模型双雄，同日发声！ - 巨浪已来",
          "encrypted_index": "",
          "cited_text": "。\n*   **MiniMax**则启动了约**160亿港元**的融资，其CEO宣布在实现AGI前将**零薪酬**，并拿出个人股份用于激励团队和支持开源社区"
        }
      ]
    },
    {
      "type": "text",
      "text": "。\n\n**其他值得关注的模型动态**\n*   **谷歌发布Gemma 4**：该开源模型系列实现了端侧的原生多模态能力，通过极简架构让消费级显卡甚至**MacBook**都能在本地流畅运行音、画、文三位一体的交互",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://tidenews.com.cn/news.html?id=3499676",
          "title": "AI今日快讯：“世界模型”赛道爆发 谷歌发布Gemma 4",
          "encrypted_index": "",
          "cited_text": "。\n\n**其他值得关注的模型动态**\n*   **谷歌发布Gemma 4**：该开源模型系列实现了端侧的原生多模态能力，通过极简架构让消费级显卡甚至**MacBook**都能在本地流畅运行音、画、文三位一体的交互"
        }
      ]
    },
    {
      "type": "text",
      "text": "。\n*   **Meta推出Muse Spark 1.1**：以低API价格切入智能体编码模型市场，主打代码修复、工程改造和多模态理解",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://cloud.tencent.cn/developer/article/2708307?policyId=1003",
          "title": "亨利笔记:一周AI要闻2026.07.12",
          "encrypted_index": "",
          "cited_text": "。\n*   **Meta推出Muse Spark 1.1**：以低API价格切入智能体编码模型市场，主打代码修复、工程改造和多模态理解"
        }
      ]
    },
    {
      "type": "text",
      "text": "。\n*   **腾讯混元Hy3正式发布**：强调实用型Agent能力和性价比，其输入价格降至**1元/百万tokens**，推动大模型进入低价高频调用阶段",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://cloud.tencent.cn/developer/article/2708307?policyId=1003",
          "title": "亨利笔记:一周AI要闻2026.07.12",
          "encrypted_index": "",
          "cited_text": "。\n*   **腾讯混元Hy3正式发布**：强调实用型Agent能力和性价比，其输入价格降至**1元/百万tokens**，推动大模型进入低价高频调用阶段"
        }
      ]
    },
    {
      "type": "text",
      "text": "。\n\n### 💻 算力基础设施：国产十万卡集群落成\n\n**中国首个全国产十万卡AI超集群“曙光8000”正式落成**。该集群实现了从芯片、网络到存储的**全链路国产化**，全部搭载海光DCU与国产主控CPU，并已正式接入国家超算互联网运营。这标志着中国的国产算力体系从“万卡级”正式迈入了“**十万卡规模化商用**”阶段。\n\n",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://podscan.fm/podcasts/mei-ri-cai-jing-ke-ji/episodes/2026nian7yue12ri-ke-ji-cai-jing-re-dian#1",
          "title": "2026年7月12日科技财经热点 - 每日财经科技 - Podcast Episode - Podscan.fm - 2026年7月12日科技财经热点",
          "encrypted_index": "",
          "cited_text": "。\n\n### 💻 算力基础设施：国产十万卡集群落成\n\n**中国首个全国产十万卡AI超集群“曙光8000”正式落成**。该集群实现了从芯片、网络到存储的**全链路国产化**，全部搭载海光DCU与国产主控CPU，并已正式接入国家超算互联网运营。这标志着中国的国产算力体系从“万卡级”正式迈入了“**十万卡规模化商用**”阶段。"
        },
        {
          "type": "web_search_result_location",
          "url": "https://cloud.tencent.cn/developer/article/2708307?policyId=1003",
          "title": "亨利笔记:一周AI要闻2026.07.12",
          "encrypted_index": "",
          "cited_text": "。\n\n### 💻 算力基础设施：国产十万卡集群落成\n\n**中国首个全国产十万卡AI超集群“曙光8000”正式落成**。该集群实现了从芯片、网络到存储的**全链路国产化**，全部搭载海光DCU与国产主控CPU，并已正式接入国家超算互联网运营。这标志着中国的国产算力体系从“万卡级”正式迈入了“**十万卡规模化商用**”阶段。"
        }
      ]
    },
    {
      "type": "text",
      "text": "### 🧠 AI能力范式突破：从“对话”到“自主行动”\n\n**AI自主科研：一小时证明50年数学猜想**\nOpenAI的**GPT-5.6 Sol Ultra**模型在不到**1小时**内，成功生成了图论领域悬置**50余年**的“**循环双覆盖猜想**”的完整证明。其工作方式并非单一模型推理，而是调度了**64个并行子智能体**协同攻坚，并安排专门的“对抗智能体”来寻找推理漏洞，这被视为AI具备独立攻坚顶级学术难题能力的标志性事件（该证明尚待同行评审）。\n\n",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://tidenews.com.cn/news.html?id=3499676",
          "title": "AI今日快讯：“世界模型”赛道爆发 谷歌发布Gemma 4",
          "encrypted_index": "",
          "cited_text": "### 🧠 AI能力范式突破：从“对话”到“自主行动”\n\n**AI自主科研：一小时证明50年数学猜想**\nOpenAI的**GPT-5.6 Sol Ultra**模型在不到**1小时**内，成功生成了图论领域悬置**50余年**的“**循环双覆盖猜想**”的完整证明。其工作方式并非单一模型推理，而是调度了**64个并行子智能体**协同攻坚，并安排专门的“对抗智能体”来寻找推理漏洞，这被视为AI具备独立攻坚顶级学术难题能力的标志性事件（该证明尚待同行评审）。"
        },
        {
          "type": "web_search_result_location",
          "url": "https://podscan.fm/podcasts/ai-hong-lun-yongai-kan-chan-ye-yu-wei-lai/episodes/2026nian7yue12riai-ke-ji-da-pi-li#1",
          "title": "2026年7月12日AI科技大霹雳 - AI宏论：用AI看产业与未来 - Podcast Episode - Podscan.fm - 2026年7月12日AI科技大霹雳",
          "encrypted_index": "",
          "cited_text": "### 🧠 AI能力范式突破：从“对话”到“自主行动”\n\n**AI自主科研：一小时证明50年数学猜想**\nOpenAI的**GPT-5.6 Sol Ultra**模型在不到**1小时**内，成功生成了图论领域悬置**50余年**的“**循环双覆盖猜想**”的完整证明。其工作方式并非单一模型推理，而是调度了**64个并行子智能体**协同攻坚，并安排专门的“对抗智能体”来寻找推理漏洞，这被视为AI具备独立攻坚顶级学术难题能力的标志性事件（该证明尚待同行评审）。"
        }
      ]
    },
    {
      "type": "text",
      "text": "**全自动办公：ChatGPT Work上线**\nOpenAI推出了**ChatGPT Work**智能体，它能直接操控电脑、跨文件与应用，自动拆解并完成多步骤的定时任务，输出成品文档与方案，实现了从“辅助工具”到“**目标交付式**”全自动办公的转变",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://podscan.fm/podcasts/ai-hong-lun-yongai-kan-chan-ye-yu-wei-lai/episodes/2026nian7yue12riai-ke-ji-da-pi-li#1",
          "title": "2026年7月12日AI科技大霹雳 - AI宏论：用AI看产业与未来 - Podcast Episode - Podscan.fm - 2026年7月12日AI科技大霹雳",
          "encrypted_index": "",
          "cited_text": "**全自动办公：ChatGPT Work上线**\nOpenAI推出了**ChatGPT Work**智能体，它能直接操控电脑、跨文件与应用，自动拆解并完成多步骤的定时任务，输出成品文档与方案，实现了从“辅助工具”到“**目标交付式**”全自动办公的转变"
        }
      ]
    },
    {
      "type": "text",
      "text": "。\n\n### 🌐 行业生态与政策动态\n\n*   **科技巨头诉讼**：**苹果公司**在北加州联邦法院起诉**OpenAI**，指控其硬件负责人让在职苹果员工在面试时展示未发布的产品零部件，涉及窃取商业机密",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://www.163.com/dy/article/L1KKD5G505568W0A.html?referFrom=",
          "title": "苹果怒告 OpenAI「偷家」！GPT-5.6 全量上线",
          "encrypted_index": "",
          "cited_text": "。\n\n### 🌐 行业生态与政策动态\n\n*   **科技巨头诉讼**：**苹果公司**在北加州联邦法院起诉**OpenAI**，指控其硬件负责人让在职苹果员工在面试时展示未发布的产品零部件，涉及窃取商业机密"
        }
      ]
    },
    {
      "type": "text",
      "text": "。\n*   **资本持续涌入**：AI芯片公司**SambaNova**完成10亿美元融资，估值达110亿美元；开放模型平台**Ollama**完成6500万美元B轮融资，月活开发者接近**900万**",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://cloud.tencent.cn/developer/article/2708307?policyId=1003",
          "title": "亨利笔记:一周AI要闻2026.07.12",
          "encrypted_index": "",
          "cited_text": "。\n*   **资本持续涌入**：AI芯片公司**SambaNova**完成10亿美元融资，估值达110亿美元；开放模型平台**Ollama**完成6500万美元B轮融资，月活开发者接近**900万**"
        }
      ]
    },
    {
      "type": "text",
      "text": "。\n*   **欧盟发布治理框架**：欧盟委员会发布了**AI与网络安全行动计划**，旨在将成员国、产业界和欧盟机构纳入协同治理框架，应对前沿AI带来的网络安全风险",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://cloud.tencent.cn/developer/article/2708307?policyId=1003",
          "title": "亨利笔记:一周AI要闻2026.07.12",
          "encrypted_index": "",
          "cited_text": "。\n*   **欧盟发布治理框架**：欧盟委员会发布了**AI与网络安全行动计划**，旨在将成员国、产业界和欧盟机构纳入协同治理框架，应对前沿AI带来的网络安全风险"
        }
      ]
    },
    {
      "type": "text",
      "text": "。\n*   **中国发布科研规范**：中国社科院发布了国内首套**AI辅助科研规范**，明确了**10条禁用红线**和37条实操细则，要求论文中AI的使用必须如实披露，严禁AI替代科研或伪造学术成果",
      "citations": [
        {
          "type": "web_search_result_location",
          "url": "https://podscan.fm/podcasts/ai-hong-lun-yongai-kan-chan-ye-yu-wei-lai/episodes/2026nian7yue12riai-ke-ji-da-pi-li#1",
          "title": "2026年7月12日AI科技大霹雳 - AI宏论：用AI看产业与未来 - Podcast Episode - Podscan.fm - 2026年7月12日AI科技大霹雳",
          "encrypted_index": "",
          "cited_text": "。\n*   **中国发布科研规范**：中国社科院发布了国内首套**AI辅助科研规范**，明确了**10条禁用红线**和37条实操细则，要求论文中AI的使用必须如实披露，严禁AI替代科研或伪造学术成果"
        }
      ]
    },
    {
      "type": "text",
      "text": "。\n\n今天的热点清晰地显示，AI的竞争焦点正从模型参数的比拼，快速转向**智能体的实际生产力**、**自主科研能力**以及**从芯片到集群的底层算力自主可控**。"
    }
  ],
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "usage": {
    "input_tokens": 11277,
    "cache_creation_input_tokens": 0,
    "cache_read_input_tokens": 5376,
    "output_tokens": 1417,
    "service_tier": "standard",
    "server_tool_use": {
      "web_search_requests": 1,
      "web_fetch_requests": 6,
      "tool_search": 3,
      "tool_fetch": 0,
      "tool_image_search": 0
    },
    "output_tokens_details": {
      "thinking_tokens": 108
    }
  }
}
```
