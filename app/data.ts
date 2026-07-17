export const SNAPSHOT_DATE = "2026-07-17";

export type Term = {
  slug: string;
  name: string;
  en: string;
  category: string;
  plain: string;
  analogy: string;
  use: string;
  pitfall: string;
  related: string[];
};

const term = (
  slug: string,
  name: string,
  en: string,
  category: string,
  plain: string,
  analogy: string,
  use: string,
  pitfall: string,
  related: string[] = [],
): Term => ({ slug, name, en, category, plain, analogy, use, pitfall, related });

export const terms: Term[] = [
  term("ai", "人工智能", "Artificial Intelligence", "基础概念", "让机器完成过去通常需要人类判断的任务。", "像给电脑请了一组会识别、归纳和生成内容的助手。", "理解所有 AI 产品的总称。", "AI 不是一个具体软件，也不等于有意识。", ["machine-learning", "agent"]),
  term("machine-learning", "机器学习", "Machine Learning", "基础概念", "让机器从数据里学规律，而不是把每条规则都写死。", "不是告诉孩子每只猫长什么样，而是让他看很多猫后自己总结。", "推荐、预测、分类和生成模型都离不开它。", "学到相关性不等于理解因果。", ["deep-learning", "training"]),
  term("deep-learning", "深度学习", "Deep Learning", "基础概念", "用多层神经网络从大量数据里学习复杂模式。", "像一层层筛网，从边缘、形状一直筛到完整概念。", "图像、语音和大模型训练。", "“深”指网络层次，不是思想更深刻。", ["neural-network", "llm"]),
  term("neural-network", "神经网络", "Neural Network", "基础概念", "由大量可调数字连接组成的计算结构。", "像一张有很多旋钮的调音台，训练就是不断调旋钮。", "识别模式并生成预测。", "它受到大脑启发，但不是人脑复制品。", ["parameter", "training"]),
  term("generative-ai", "生成式 AI", "Generative AI", "基础概念", "能够生成文字、图片、音频、视频或代码的 AI。", "从“判卷老师”升级为“能交作业的创作者”。", "内容创作、设计、编程和办公。", "会生成不代表内容一定真实或有版权。", ["llm", "diffusion"]),
  term("foundation-model", "基础模型", "Foundation Model", "模型原理", "先在海量数据上训练、再适配许多任务的大模型。", "像读过大量通识课程的毕业生，之后再做岗位培训。", "作为聊天、搜索、智能体等产品的底座。", "基础模型不是最终产品，使用体验还取决于工具和流程。", ["fine-tuning", "model"]),
  term("model", "模型", "Model", "模型原理", "把训练中学到的规律保存成可计算的参数集合。", "像一位厨师脑中的经验，而产品是前厅、菜单和服务。", "理解 ChatGPT 与 GPT、Claude 产品与模型的区别。", "公司、产品、模型、应用常被混叫成“AI”。", ["parameter", "inference"]),
  term("llm", "大语言模型", "Large Language Model", "模型原理", "通过预测下一个词元来理解和生成语言的模型。", "像一个读过巨量文本、非常擅长接话的写作伙伴。", "聊天、写作、问答、翻译、代码和智能体。", "语言流畅不等于事实正确。", ["token", "hallucination"]),
  term("multimodal", "多模态", "Multimodal", "模型原理", "能处理文字、图片、音频、视频等多种信息形式。", "从只会读文字，变成能看、能听、能说。", "图片理解、语音助手、视频创作。", "支持上传图片不代表所有模态能力都同样强。", ["vision-model", "text-to-video"]),
  term("parameter", "参数", "Parameter", "模型原理", "模型训练后保存下来的可调数字。", "像数十亿个微小旋钮，共同决定模型如何反应。", "理解 7B、70B 等模型规模标记。", "参数更多通常更强，但架构、数据和训练也很重要。", ["training", "quantization"]),
  term("token", "Token", "Token", "使用模型", "模型读写文字时使用的基本计量单位。", "像快递计费用的“包裹格”，一个汉字常接近一个格，但并非永远如此。", "估算上下文长度、速度和 API 成本。", "Token 不完全等于字、词或字符。", ["context-window", "prompt"]),
  term("context-window", "上下文窗口", "Context Window", "使用模型", "模型一次能看到的全部内容上限。", "像一张有限大小的工作台，放不下的材料会被挤出去。", "长文档、长对话和代码仓库任务。", "窗口很大不代表模型能同等准确地利用每一段。", ["token", "memory"]),
  term("prompt", "提示词", "Prompt", "使用模型", "你交给 AI 的任务、背景、材料和输出要求。", "像给同事写任务单：目标、资料、标准越清楚，返工越少。", "驱动生成、分析、编程和智能体任务。", "好提示词不是堆形容词，而是补齐关键约束。", ["system-prompt", "few-shot"]),
  term("system-prompt", "系统提示词", "System Prompt", "使用模型", "为模型设定长期角色、边界和行为规则的高优先级指令。", "像员工手册，普通问题则像当天工单。", "统一语气、格式、安全和业务规则。", "它能约束模型，但不是绝对安全墙。", ["prompt", "guardrail"]),
  term("few-shot", "少样本提示", "Few-shot Prompting", "使用模型", "在提示词中给几个输入输出示例，让模型照着做。", "与其解释饺子怎么包，不如先包两个给它看。", "固定格式、分类、文案风格和数据抽取。", "示例有偏差时，模型也会照着偏。", ["prompt", "fine-tuning"]),
  term("temperature", "温度", "Temperature", "使用模型", "控制模型输出随机程度的参数。", "低温像照标准答案写，高温像自由脑暴。", "在稳定抽取与创意发散间做选择。", "温度高不等于更聪明，只是更不确定。", ["sampling", "seed"]),
  term("sampling", "采样", "Sampling", "模型原理", "模型从多个可能的下一个词中选择一个的过程。", "像从概率不同的签筒里抽签。", "解释同一提示为何可能得到不同答案。", "随机性可以降低，但通常无法让所有服务绝对复现。", ["temperature", "seed"]),
  term("seed", "随机种子", "Seed", "图像视频", "用于初始化随机过程的数字。", "像洗牌前固定一种洗牌起点。", "尝试复现或微调同一构图。", "同一种子在不同模型、版本或参数下仍会变化。", ["diffusion", "sampling"]),
  term("hallucination", "幻觉", "Hallucination", "可靠性", "AI 生成了听起来合理、实际上错误或不存在的内容。", "像一个很自信但没查资料的同事。", "提醒你在事实、引用、医疗法律等场景做核验。", "幻觉不是系统看到的视觉幻象。", ["grounding", "rag"]),
  term("grounding", "依据约束", "Grounding", "可靠性", "让回答明确依托给定资料、数据库或工具结果。", "先把参考书放到桌上，再要求按页回答。", "减少无依据回答并方便追溯来源。", "有资料也可能误读，仍需评测。", ["rag", "citation"]),
  term("citation", "引用溯源", "Citation", "可靠性", "给答案附上可以检查的来源。", "像论文脚注，告诉你这句话从哪里来。", "研究、报告、知识库和高风险问答。", "有链接不等于链接真的支持那句话。", ["grounding", "eval"]),
  term("training", "训练", "Training", "模型原理", "用数据反复调整模型参数的过程。", "像做大量练习题并根据错误调整方法。", "构建或继续训练模型。", "使用聊天产品通常是在推理，不是在现场训练它。", ["inference", "fine-tuning"]),
  term("inference", "推理", "Inference", "模型原理", "训练完成的模型根据新输入生成结果。", "学习已经结束，现在是拿到题目现场作答。", "每次聊天、生成图片或调用 API。", "这里的“推理”也包括并不严密的内容生成。", ["training", "latency"]),
  term("fine-tuning", "微调", "Fine-tuning", "训练与定制", "用较小的专用数据继续训练模型，使它更适合特定任务。", "通识毕业后参加岗位培训。", "稳定风格、格式或领域能力。", "知识更新优先考虑 RAG；微调不是万能记忆库。", ["lora", "rag"]),
  term("lora", "LoRA", "Low-Rank Adaptation", "训练与定制", "用少量额外参数低成本微调模型的方法。", "不重装整间厨房，只加一套专用操作台。", "本地模型、角色画风和垂直任务适配。", "LoRA 文件必须匹配基础模型与版本。", ["fine-tuning", "checkpoint"]),
  term("rlhf", "人类反馈强化学习", "RLHF", "训练与定制", "用人类偏好反馈让模型更符合有用、安全等目标。", "不只判对错，还让老师比较哪个回答更好。", "理解聊天模型为何比原始模型更会配合。", "偏好训练会带入标注标准和价值取舍。", ["alignment", "reward-model"]),
  term("alignment", "对齐", "Alignment", "训练与定制", "让模型行为尽量符合人类目标、规范和安全要求。", "给能力很强的实习生补上工作规范和边界。", "模型安全、可控性与产品行为设计。", "不同组织对“符合目标”的定义可能不同。", ["rlhf", "guardrail"]),
  term("embedding", "向量嵌入", "Embedding", "知识与检索", "把文字、图片等转成能比较相似度的一串数字。", "给每段内容一个“意义坐标”。", "语义搜索、推荐、聚类和 RAG。", "相似不代表事实相同，也不直接生成答案。", ["vector-database", "rag"]),
  term("vector-database", "向量数据库", "Vector Database", "知识与检索", "专门保存并快速检索向量的数据库。", "不是按书名查，而是按“内容像不像”找书。", "企业知识库、相似图片和推荐。", "它不是普通数据库的全面替代品。", ["embedding", "rag"]),
  term("rag", "检索增强生成", "Retrieval-Augmented Generation", "知识与检索", "先找相关资料，再让模型基于资料回答。", "开卷考试：先翻资料，再组织答案。", "私有知识库、最新信息和有来源问答。", "检索错了、切分差了，最终回答也会差。", ["embedding", "chunking"]),
  term("chunking", "切块", "Chunking", "知识与检索", "把长文档拆成适合检索的小段。", "把一本书拆成带标题的知识卡片。", "建立 RAG 知识库。", "切得太碎会丢上下文，太大又难命中。", ["rag", "context-window"]),
  term("agent", "智能体", "Agent", "智能体", "能围绕目标规划步骤、调用工具并根据结果继续行动的 AI 系统。", "聊天模型像顾问，智能体更像会查资料、操作软件和交付结果的助理。", "跨步骤研究、编程、办公自动化。", "不是完全自主的人，也不代表无需监督。", ["tool-calling", "workflow"]),
  term("tool-calling", "工具调用", "Tool Calling", "智能体", "让模型按结构化格式选择并调用外部功能。", "模型负责决定要打哪个电话，程序负责真正拨号。", "搜索、数据库、日历、代码执行和业务系统。", "模型提出调用不等于工具一定安全或成功。", ["agent", "mcp"]),
  term("workflow", "工作流", "Workflow", "智能体", "把多个固定步骤和工具连接成可重复流程。", "像工厂流水线，每一站负责明确动作。", "批量内容、审批、数据处理和自动化。", "工作流通常比完全自主智能体更可控。", ["agent", "automation"]),
  term("memory", "记忆", "Memory", "智能体", "系统把过去信息保存后，在未来任务中重新提供给模型。", "不是模型天生记得，而是助理把笔记重新放回桌面。", "个性化、长期项目和连续协作。", "不同产品的记忆范围、隐私和保存方式不同。", ["context-window", "agent"]),
  term("mcp", "MCP", "Model Context Protocol", "智能体", "连接 AI 应用与外部工具、资料和提示模板的开放协议。", "像 AI 世界的通用转接头，让不同工具用统一方式接入。", "接入 GitHub、设计稿、知识库和内部系统。", "MCP 是连接规范，不是模型，也不会自动保证权限安全。", ["tool-calling", "api"]),
  term("skill", "Skill", "Skill", "智能体", "把一套可复用的专业流程、说明、脚本和参考资料打包给智能体。", "像给新同事一份会在合适时机取用的标准作业手册。", "复用写报告、做表格、审代码等稳定工作方法。", "Skill 不是模型训练，也不天然连接外部系统。", ["mcp", "plugin"]),
  term("plugin", "插件", "Plugin", "智能体", "可安装和分发的能力包，可能包含 Skill、工具连接或应用。", "Skill 像菜谱，插件像包含菜谱、厨具接口和材料清单的工具箱。", "团队分发一整套 AI 能力。", "不同产品对“插件”的定义并不完全相同。", ["skill", "mcp"]),
  term("api", "API", "Application Programming Interface", "开发基础", "软件之间按约定互相请求功能的接口。", "像餐厅菜单：写清能点什么、怎么点、会返回什么。", "把模型能力接进网站、应用和业务系统。", "API 不是网页账号，通常还涉及密钥、计费和权限。", ["sdk", "endpoint"]),
  term("sdk", "SDK", "Software Development Kit", "开发基础", "帮助开发者更方便调用某个平台的一组代码工具。", "API 是规则，SDK 是把常用步骤封装好的工具包。", "减少鉴权、请求和错误处理的重复代码。", "SDK 版本可能落后于最新 API。", ["api", "library"]),
  term("endpoint", "接口端点", "Endpoint", "开发基础", "API 中处理某类请求的具体地址。", "同一家餐厅里，点餐台、退款台各有窗口。", "阅读 API 文档和排查请求。", "网址相似不代表参数和权限相同。", ["api", "json"]),
  term("json", "JSON", "JavaScript Object Notation", "开发基础", "用键和值组织结构化数据的常见文本格式。", "像字段固定的电子表单。", "API 请求、工具调用和配置文件。", "格式多一个逗号或少一个引号都可能报错。", ["api", "tool-calling"]),
  term("open-source", "开源", "Open Source", "开放与部署", "源代码按许可证公开，允许查看、修改和再分发。", "不仅能吃到菜，还能看菜谱。", "自托管、学习、审计和二次开发。", "公开代码不代表模型权重或训练数据也公开。", ["open-weights", "license"]),
  term("open-weights", "开放权重", "Open Weights", "开放与部署", "模型参数可以下载，但训练代码、数据或许可证未必完全开源。", "能拿到成品配方参数，但不一定知道全部制作过程。", "本地部署和定制模型。", "“可下载”与“无限制商用”不是一回事。", ["open-source", "local-model"]),
  term("license", "许可证", "License", "开放与部署", "规定代码、模型或素材可以如何使用的法律条款。", "像租房合同，写清能不能转租、改造和商用。", "判断开源模型、图片和代码的商用边界。", "免费使用不等于没有许可证限制。", ["open-source", "copyright"]),
  term("local-model", "本地模型", "Local Model", "开放与部署", "在自己的电脑或服务器上运行的模型。", "不是把问题寄到云端，而是在自家厨房处理。", "隐私、离线、成本控制和定制。", "本地不自动等于安全，设备权限和数据管理仍重要。", ["quantization", "open-weights"]),
  term("quantization", "量化", "Quantization", "开放与部署", "用更少的数字精度保存模型，以降低内存和计算需求。", "把高清原图压成更小文件，尽量保留主要信息。", "让大模型在消费级设备上运行。", "体积变小可能带来能力损失，且不同量化方法效果不同。", ["local-model", "parameter"]),
  term("latency", "延迟", "Latency", "性能指标", "从发出请求到开始或完成响应所需的时间。", "下单后多久端上第一道菜。", "实时聊天、语音和交互式产品选型。", "首字延迟和完整响应时间是不同指标。", ["throughput", "inference"]),
  term("throughput", "吞吐量", "Throughput", "性能指标", "单位时间内系统能处理多少请求或生成多少 Token。", "一家餐厅每小时能接待多少桌。", "高并发服务和成本规划。", "单次很快不代表高并发仍然快。", ["latency", "token"]),
  term("benchmark", "基准测试", "Benchmark", "评测", "用一组固定任务比较模型表现。", "像统一考试，便于横向比较。", "观察推理、编程、速度等能力。", "考试高分不等于适合你的真实工作。", ["eval", "arena"]),
  term("eval", "评测", "Evaluation", "评测", "用任务、样例和评分标准系统检查 AI 输出质量。", "为 AI 建一套可重复的验收清单。", "上线前验证准确性、安全和稳定性。", "只看平均分会掩盖关键失败案例。", ["benchmark", "guardrail"]),
  term("arena", "盲测竞技场", "Arena", "评测", "把两个匿名模型的回答交给用户投票比较。", "先遮住品牌做双盲试吃，再统计偏好。", "观察真实用户对回答或视频的偏好。", "偏好分受题目、人群和样本量影响。", ["benchmark", "elo"]),
  term("elo", "Elo 分数", "Elo Rating", "评测", "根据成对胜负动态计算相对排名的评分方法。", "像棋手等级分，赢过强者涨得更多。", "Arena 模型、图片和视频排行榜。", "不同榜单的 Elo 分不能直接横向比较。", ["arena", "benchmark"]),
  term("guardrail", "护栏", "Guardrail", "可靠性", "在输入、工具和输出周围增加规则、检测与权限控制。", "高速公路护栏降低风险，但不能替代驾驶员。", "内容安全、数据保护和高风险流程。", "单一关键词过滤无法解决全部风险。", ["alignment", "prompt-injection"]),
  term("prompt-injection", "提示注入", "Prompt Injection", "可靠性", "恶意内容试图诱导智能体忽略原任务或泄露信息。", "资料里夹了一张假便条，骗助理执行不该做的事。", "浏览网页、读邮件、调用工具时必须防范。", "仅把系统提示写得更严厉通常不够。", ["guardrail", "sandbox"]),
  term("sandbox", "沙箱", "Sandbox", "可靠性", "把程序或智能体限制在受控环境中运行。", "让实验在隔离实验室里做，避免影响整栋楼。", "代码执行、文件访问和工具权限控制。", "沙箱边界取决于具体配置，并非绝对安全。", ["guardrail", "agent"]),
  term("vibe-coding", "Vibe Coding", "Vibe Coding", "AI 编程", "主要用自然语言描述目标，让 AI 生成和修改代码的开发方式。", "你像导演讲结果，AI 像技术团队快速搭建。", "原型、个人工具和快速验证。", "能跑不等于可维护、安全或适合生产。", ["coding-agent", "ide"]),
  term("coding-agent", "编程智能体", "Coding Agent", "AI 编程", "能阅读代码库、修改文件、运行命令和验证结果的 AI。", "从只会补一句代码，升级为能接完整工单的结对程序员。", "开发、测试、重构和代码审查。", "仍需明确权限、检查改动并运行测试。", ["agent", "vibe-coding"]),
  term("ide", "集成开发环境", "IDE", "AI 编程", "把代码编辑、运行、调试和项目管理放在一起的软件。", "程序员的工作台。", "Cursor、VS Code、Windsurf 等工具选型。", "IDE 是工作界面，底层模型可能来自不同公司。", ["cli", "coding-agent"]),
  term("cli", "命令行工具", "CLI", "AI 编程", "通过文字命令在终端里操作软件。", "没有按钮的控制台，输入明确命令就执行。", "Codex CLI、Claude Code、Gemini CLI 和自动化。", "命令行工具权限通常更高，需要看清执行内容。", ["ide", "repository"]),
  term("repository", "代码仓库", "Repository", "AI 编程", "集中保存项目文件和版本历史的地方。", "带时间机器和协作记录的项目文件夹。", "让编程智能体理解完整项目。", "仓库可能包含密钥或隐私文件，接入前要检查。", ["commit", "pull-request"]),
  term("commit", "提交", "Commit", "AI 编程", "记录一组代码变化及说明的版本节点。", "给项目拍一张带备注的快照。", "回溯、审查和协作。", "提交不等于已经发布到线上。", ["repository", "pull-request"]),
  term("pull-request", "合并请求", "Pull Request", "AI 编程", "邀请他人检查并合并一组代码改动。", "把修改稿送审，讨论后再收入正式版。", "代码评审和团队协作。", "AI 生成的 PR 仍需负责人审查。", ["commit", "coding-agent"]),
  term("diffusion", "扩散模型", "Diffusion Model", "图像视频", "从随机噪声逐步还原出图片或视频的生成方法。", "像从雪花屏里一层层洗出画面。", "文生图、图生图和视频生成。", "不是所有新一代生成模型都只用传统扩散结构。", ["seed", "text-to-image"]),
  term("text-to-image", "文生图", "Text-to-Image", "图像视频", "根据文字描述生成图片。", "把文字分镜交给一位极速概念画师。", "海报、概念图、分镜和电商素材。", "人物一致性、文字排版和版权仍需检查。", ["image-to-video", "negative-prompt"]),
  term("image-to-video", "图生视频", "Image-to-Video", "图像视频", "以一张或多张图片为基础生成动态视频。", "给静态分镜加上动作、镜头和时间。", "短片、商品展示、角色动画。", "首帧好看不代表运动自然或主体稳定。", ["text-to-video", "keyframe"]),
  term("text-to-video", "文生视频", "Text-to-Video", "图像视频", "根据文字描述直接生成视频片段。", "把导演口令交给一支虚拟摄制组。", "概念短片、广告预演和社交内容。", "复杂叙事通常仍需分镜、参考素材和后期。", ["image-to-video", "storyboard"]),
  term("negative-prompt", "负面提示词", "Negative Prompt", "图像视频", "告诉生成模型哪些元素或问题不要出现。", "给画师一张“避雷清单”。", "减少多余物体、畸形和不合适风格。", "并非所有模型都支持，也不能保证完全排除。", ["prompt", "text-to-image"]),
  term("keyframe", "关键帧", "Keyframe", "图像视频", "定义动作或镜头关键状态的画面。", "动画里的路标，系统负责补齐路标之间的运动。", "图生视频、角色一致性和剪辑规划。", "关键帧不是最终每一帧。", ["image-to-video", "storyboard"]),
  term("storyboard", "故事板", "Storyboard", "图像视频", "把故事拆成逐镜头画面、动作、声音和时长。", "开拍前的漫画版施工图。", "AIGC 视频、广告和短剧制作。", "只有漂亮单帧、没有镜头逻辑，很难形成完整视频。", ["keyframe", "text-to-video"]),
  term("copyright", "版权与授权", "Copyright & Licensing", "图像视频", "决定素材、角色、音乐和输出能否被合法使用的权利规则。", "会做出来不等于有权发布或商用。", "AIGC 商业项目、作品集和品牌内容。", "平台可生成不等于你拥有输入素材的授权。", ["license", "generative-ai"]),
  term("vision-model", "视觉模型", "Vision Model", "图像视频", "能够识别、理解或生成视觉内容的模型。", "像给模型装上一双会看图的眼睛。", "图片问答、质检、OCR、视觉搜索和多模态助手。", "能描述图片不等于能可靠判断专业影像。", ["multimodal", "text-to-image"]),
  term("checkpoint", "模型检查点", "Checkpoint", "训练与定制", "模型在某个训练阶段保存下来的权重文件。", "像游戏存档，可以从某个进度继续或直接使用。", "下载本地模型、恢复训练和配合 LoRA。", "同名检查点也要核对架构、版本和许可证。", ["lora", "open-weights"]),
  term("reward-model", "奖励模型", "Reward Model", "训练与定制", "学习人类偏好并给模型回答打分的辅助模型。", "像一位学会评分标准的评委。", "偏好训练、候选回答排序和模型对齐。", "评分标准有偏差，优化结果也会带入这种偏差。", ["rlhf", "alignment"]),
  term("automation", "自动化", "Automation", "智能体", "把重复工作交给软件按条件自动执行。", "像设置一条会自己运转的流水线。", "表单处理、内容分发、数据同步和审批提醒。", "自动运行前仍要设计权限、异常处理和人工复核。", ["workflow", "agent"]),
  term("library", "代码库", "Software Library", "开发基础", "别人封装好、可以在项目里直接调用的一组代码。", "像厨房里现成的酱料和半成品，不必每次从零制作。", "快速实现界面、数据处理、网络请求等常见功能。", "引入前要检查维护状态、许可证和安全风险。", ["sdk", "repository"]),
];

export type ModelProduct = {
  slug: string;
  name: string;
  maker: string;
  kind: "通用助手" | "开放模型" | "视频生成";
  origin: "中国" | "全球";
  summary: string;
  bestFor: string[];
  caution: string;
  official: string;
  openness: string;
  access: string;
  editorial: { reasoning: number; coding: number; chinese: number; multimodal: number; value: number };
};

export const models: ModelProduct[] = [
  { slug: "chatgpt", name: "ChatGPT / GPT", maker: "OpenAI", kind: "通用助手", origin: "全球", summary: "覆盖写作、研究、图片、语音和编程的通用 AI 产品；GPT 是底层模型家族，ChatGPT 是面向用户的产品。", bestFor: ["综合办公", "深度研究", "多模态", "编程"], caution: "不同套餐与入口能用到的模型和功能不同。", official: "https://chatgpt.com/", openness: "闭源服务", access: "网页 / App / API / Codex", editorial: { reasoning: 5, coding: 5, chinese: 4, multimodal: 5, value: 4 } },
  { slug: "claude", name: "Claude", maker: "Anthropic", kind: "通用助手", origin: "全球", summary: "以长文本、写作、分析和编程见长的通用助手，Claude Code 是其编程智能体产品。", bestFor: ["长文写作", "代码理解", "复杂分析"], caution: "产品可用地区、套餐和模型版本需要查看官网。", official: "https://claude.ai/", openness: "闭源服务", access: "网页 / App / API / Claude Code", editorial: { reasoning: 5, coding: 5, chinese: 4, multimodal: 4, value: 3 } },
  { slug: "gemini", name: "Gemini", maker: "Google", kind: "通用助手", origin: "全球", summary: "与 Google 生态结合紧密的多模态模型与助手家族，覆盖办公、搜索、开发和视频。", bestFor: ["长上下文", "Google 生态", "多模态"], caution: "不同地区与 Google 产品中的功能开放节奏不同。", official: "https://gemini.google.com/", openness: "闭源服务", access: "网页 / App / API / Gemini CLI", editorial: { reasoning: 5, coding: 4, chinese: 4, multimodal: 5, value: 4 } },
  { slug: "deepseek", name: "DeepSeek", maker: "深度求索", kind: "开放模型", origin: "中国", summary: "以推理、代码和开放权重著称的中国模型家族，适合开发者接入与本地研究。", bestFor: ["中文推理", "代码", "开放部署"], caution: "网页产品、API 与开放权重版本并不完全相同。", official: "https://www.deepseek.com/", openness: "部分开放权重", access: "网页 / App / API / 本地", editorial: { reasoning: 5, coding: 5, chinese: 5, multimodal: 3, value: 5 } },
  { slug: "qwen", name: "通义千问 / Qwen", maker: "阿里巴巴", kind: "开放模型", origin: "中国", summary: "覆盖文本、代码、视觉和多尺寸开放模型的完整家族，国内云服务与本地部署资源丰富。", bestFor: ["中文", "开源生态", "企业接入"], caution: "Qwen 模型家族与通义产品入口要区分。", official: "https://qwen.ai/", openness: "大量开放权重", access: "网页 / App / API / 本地", editorial: { reasoning: 4, coding: 5, chinese: 5, multimodal: 4, value: 5 } },
  { slug: "kimi", name: "Kimi", maker: "月之暗面", kind: "通用助手", origin: "中国", summary: "面向中文用户的通用助手与模型家族，重视长文本、搜索、研究与 Agent 能力。", bestFor: ["中文研究", "长文档", "资料整理"], caution: "实验模型和正式产品能力可能不同。", official: "https://www.kimi.com/", openness: "部分开放权重", access: "网页 / App / API", editorial: { reasoning: 5, coding: 4, chinese: 5, multimodal: 4, value: 5 } },
  { slug: "doubao", name: "豆包 / Seed", maker: "字节跳动", kind: "通用助手", origin: "中国", summary: "豆包是大众 AI 产品，Seed 是字节跳动的模型研发品牌，覆盖语言、图像、视频和语音。", bestFor: ["中文日常", "内容创作", "多模态"], caution: "豆包、即梦、Seed 模型是不同层级的名称。", official: "https://www.doubao.com/", openness: "闭源为主", access: "网页 / App / 火山引擎", editorial: { reasoning: 4, coding: 4, chinese: 5, multimodal: 5, value: 5 } },
  { slug: "glm", name: "智谱清言 / GLM", maker: "智谱 AI", kind: "开放模型", origin: "中国", summary: "中国通用模型与智能体产品家族，覆盖聊天、代码、视觉和开放模型。", bestFor: ["中文", "智能体", "企业 API"], caution: "产品名与模型名不同，选型时要核对具体版本。", official: "https://chatglm.cn/", openness: "部分开放权重", access: "网页 / App / API / 本地", editorial: { reasoning: 4, coding: 4, chinese: 5, multimodal: 4, value: 5 } },
  { slug: "minimax", name: "MiniMax", maker: "MiniMax", kind: "通用助手", origin: "中国", summary: "覆盖语言、语音、音乐和视频的多模态模型公司，海螺 AI 是其视频产品。", bestFor: ["语音", "音乐", "视频", "中文 Agent"], caution: "MiniMax 模型、海螺产品与开放接口需分别比较。", official: "https://www.minimaxi.com/", openness: "部分开放权重", access: "网页产品 / API", editorial: { reasoning: 4, coding: 4, chinese: 5, multimodal: 5, value: 5 } },
  { slug: "llama", name: "Llama", maker: "Meta", kind: "开放模型", origin: "全球", summary: "Meta 发布的开放权重大模型家族，是本地部署、微调和研究生态的重要底座。", bestFor: ["本地部署", "研究", "二次开发"], caution: "开放权重不等于完全开源，商用需阅读许可证。", official: "https://www.llama.com/", openness: "开放权重", access: "下载 / 云服务 / 本地", editorial: { reasoning: 4, coding: 4, chinese: 3, multimodal: 4, value: 5 } },
  { slug: "grok", name: "Grok", maker: "xAI", kind: "通用助手", origin: "全球", summary: "xAI 的通用模型与助手产品，重视实时信息、推理和 X 平台体验。", bestFor: ["实时信息", "推理", "社交内容"], caution: "实时信息仍需核验，地区与套餐可用性会变化。", official: "https://grok.com/", openness: "闭源为主", access: "网页 / App / X / API", editorial: { reasoning: 5, coding: 4, chinese: 3, multimodal: 4, value: 4 } },
  { slug: "hermes", name: "Hermes", maker: "Nous Research", kind: "开放模型", origin: "全球", summary: "Nous Research 的开放模型家族；另有 Hermes Agent 产品。它是专有名称，不是通用 AI 术语。", bestFor: ["开放模型研究", "可控角色", "本地实验"], caution: "Hermes 模型与 Hermes Agent 不应混为一谈。", official: "https://hermes-agent.nousresearch.com/", openness: "开放权重 / 开源 Agent", access: "下载 / 桌面 / CLI", editorial: { reasoning: 4, coding: 3, chinese: 3, multimodal: 2, value: 4 } },
  { slug: "kling", name: "可灵 Kling", maker: "快手", kind: "视频生成", origin: "中国", summary: "面向创作者的图像与视频生成平台，擅长图生视频、镜头运动和商业短片工作流。", bestFor: ["图生视频", "运镜", "广告短片"], caution: "人物、品牌、音乐与参考素材需要确认授权。", official: "https://klingai.com/", openness: "闭源服务", access: "网页 / App / API", editorial: { reasoning: 1, coding: 1, chinese: 5, multimodal: 5, value: 4 } },
  { slug: "seedance", name: "Seedance / 即梦", maker: "字节跳动 Seed", kind: "视频生成", origin: "中国", summary: "支持文生视频、图生视频和多镜头叙事的模型家族；即梦是面向创作者的产品入口之一。", bestFor: ["多镜头", "动作", "中文创意"], caution: "模型能力、即梦产品和 API 开放范围要分别核对。", official: "https://seed.bytedance.com/en/seedance", openness: "闭源服务", access: "即梦 / API", editorial: { reasoning: 1, coding: 1, chinese: 5, multimodal: 5, value: 5 } },
  { slug: "veo", name: "Veo", maker: "Google DeepMind", kind: "视频生成", origin: "全球", summary: "Google 的视频生成模型家族，强调画面质量、提示遵循、镜头与原生音频。", bestFor: ["高质量视频", "原生音频", "电影感"], caution: "可用入口、价格和地区会随版本变化。", official: "https://deepmind.google/models/veo/", openness: "闭源服务", access: "Gemini / Flow / API", editorial: { reasoning: 1, coding: 1, chinese: 3, multimodal: 5, value: 3 } },
  { slug: "sora", name: "Sora", maker: "OpenAI", kind: "视频生成", origin: "全球", summary: "OpenAI 的视频生成产品，支持从文字和视觉素材创建、重混与编辑视频。", bestFor: ["概念视频", "重混", "视觉叙事"], caution: "输出能力、时长与额度取决于产品版本和套餐。", official: "https://sora.com/", openness: "闭源服务", access: "网页产品", editorial: { reasoning: 1, coding: 1, chinese: 3, multimodal: 5, value: 3 } },
  { slug: "runway", name: "Runway", maker: "Runway", kind: "视频生成", origin: "全球", summary: "面向专业创作者的视频生成与编辑平台，提供生成、参考控制和后期工作流。", bestFor: ["专业工作流", "视频编辑", "团队协作"], caution: "平台功能多，初学者需要先掌握镜头和剪辑基础。", official: "https://runwayml.com/", openness: "闭源服务", access: "网页 / API", editorial: { reasoning: 1, coding: 1, chinese: 3, multimodal: 5, value: 3 } },
  { slug: "wan", name: "Wan", maker: "阿里巴巴", kind: "视频生成", origin: "中国", summary: "阿里发布的视频生成模型家族，包含开放权重版本，方便研究和本地工作流。", bestFor: ["开放视频模型", "本地工作流", "二次开发"], caution: "本地运行需要较强硬件，开放版本与商业服务能力不同。", official: "https://wan.video/", openness: "部分开放权重", access: "网页 / API / 本地", editorial: { reasoning: 1, coding: 1, chinese: 4, multimodal: 5, value: 5 } },
  { slug: "vidu", name: "Vidu", maker: "生数科技", kind: "视频生成", origin: "中国", summary: "中国视频生成平台，覆盖文生、图生、参考生视频和动漫内容。", bestFor: ["参考生视频", "动漫", "中文创作"], caution: "角色一致性仍依赖参考图质量和镜头拆分。", official: "https://www.vidu.com/", openness: "闭源服务", access: "网页 / API", editorial: { reasoning: 1, coding: 1, chinese: 5, multimodal: 5, value: 4 } },
  { slug: "hailuo", name: "海螺 AI", maker: "MiniMax", kind: "视频生成", origin: "中国", summary: "MiniMax 面向用户的视频生成产品，适合快速制作短视频、动作和角色片段。", bestFor: ["短视频", "动作", "快速试错"], caution: "长叙事需要分段生成、剪辑与声音设计。", official: "https://hailuoai.video/", openness: "闭源服务", access: "网页 / App", editorial: { reasoning: 1, coding: 1, chinese: 5, multimodal: 5, value: 5 } },
];

export type Tool = {
  slug: string;
  name: string;
  type: "编程" | "创作" | "自动化";
  form: string;
  summary: string;
  bestFor: string;
  beginner: string;
  local: string;
  mcp: string;
  official: string;
};

export const tools: Tool[] = [
  { slug: "codex", name: "Codex", type: "编程", form: "App / CLI / IDE / Cloud", summary: "OpenAI 的编程智能体，可读写代码、运行测试、审查改动并处理长任务。", bestFor: "完整软件任务、并行工作、代码审查", beginner: "中", local: "本地与云端", mcp: "支持", official: "https://developers.openai.com/codex" },
  { slug: "claude-code", name: "Claude Code", type: "编程", form: "CLI / IDE", summary: "Anthropic 的终端编程智能体，擅长理解大型代码库与多步骤修改。", bestFor: "终端工作流、长代码理解", beginner: "中", local: "主要本地执行", mcp: "支持", official: "https://docs.anthropic.com/en/docs/claude-code/overview" },
  { slug: "cursor", name: "Cursor", type: "编程", form: "AI IDE / CLI / Cloud", summary: "以编辑器为中心的 AI 编程环境，Agent、代码补全与差异审查结合紧密。", bestFor: "边写边改、可视化审查", beginner: "低", local: "本地与后台 Agent", mcp: "支持", official: "https://cursor.com/" },
  { slug: "gemini-cli", name: "Gemini CLI", type: "编程", form: "CLI", summary: "Google 的开源终端智能体，适合 Gemini 生态和脚本化使用。", bestFor: "Google 生态、终端自动化", beginner: "中", local: "本地执行", mcp: "支持", official: "https://github.com/google-gemini/gemini-cli" },
  { slug: "github-copilot", name: "GitHub Copilot", type: "编程", form: "IDE / CLI / GitHub", summary: "深度整合 GitHub 与主流编辑器的编程助手和 Agent 产品。", bestFor: "团队开发、GitHub 流程", beginner: "低", local: "本地与云端", mcp: "部分支持", official: "https://github.com/features/copilot" },
  { slug: "windsurf", name: "Windsurf", type: "编程", form: "AI IDE", summary: "围绕 Cascade 智能体构建的 AI 编辑器，强调实时上下文、工作流与部署。", bestFor: "AI 原生编辑体验", beginner: "低", local: "本地执行", mcp: "支持", official: "https://windsurf.com/" },
  { slug: "opencode", name: "OpenCode", type: "编程", form: "CLI / 桌面", summary: "开放的编程智能体前端，可连接不同模型与提供商。", bestFor: "模型自由度、可配置工作流", beginner: "高", local: "本地执行", mcp: "支持", official: "https://opencode.ai/" },
  { slug: "midjourney", name: "Midjourney", type: "创作", form: "网页 / Discord", summary: "以视觉风格和审美表现著称的图像生成平台。", bestFor: "概念图、风格探索、广告视觉", beginner: "低", local: "云端", mcp: "否", official: "https://www.midjourney.com/" },
  { slug: "comfyui", name: "ComfyUI", type: "创作", form: "节点工作流", summary: "用节点搭建图像与视频生成流程的开源工具，可高度控制模型和参数。", bestFor: "专业 AIGC 流程、本地生成", beginner: "高", local: "本地为主", mcp: "社区方案", official: "https://www.comfy.org/" },
  { slug: "kling-tool", name: "可灵 AI", type: "创作", form: "网页 / App", summary: "快手的图像与视频创作平台，中文操作友好。", bestFor: "图生视频、商业短片", beginner: "低", local: "云端", mcp: "否", official: "https://klingai.com/" },
  { slug: "jimeng", name: "即梦 AI", type: "创作", form: "网页 / App", summary: "字节跳动面向创作者的图片与视频生成产品，可使用 Seed 系列能力。", bestFor: "中文内容、多镜头短片", beginner: "低", local: "云端", mcp: "否", official: "https://jimeng.jianying.com/" },
  { slug: "runway-tool", name: "Runway", type: "创作", form: "网页", summary: "集视频生成、编辑和协作于一体的专业创意平台。", bestFor: "完整视频制作流程", beginner: "中", local: "云端", mcp: "否", official: "https://runwayml.com/" },
  { slug: "firefly", name: "Adobe Firefly", type: "创作", form: "网页 / Adobe 应用", summary: "嵌入 Photoshop 等 Adobe 工具的生成式创意能力。", bestFor: "商业设计、现有 Adobe 流程", beginner: "低", local: "云端", mcp: "否", official: "https://firefly.adobe.com/" },
  { slug: "n8n", name: "n8n", type: "自动化", form: "节点工作流", summary: "连接应用、API 与 AI 节点的自动化平台，可云端或自托管。", bestFor: "业务自动化、Agent 工作流", beginner: "中", local: "可自托管", mcp: "可集成", official: "https://n8n.io/" },
  { slug: "dify", name: "Dify", type: "自动化", form: "AI 应用平台", summary: "用于搭建聊天、RAG、工作流和 Agent 应用的开源平台。", bestFor: "企业知识库、低代码 AI 应用", beginner: "中", local: "可自托管", mcp: "支持", official: "https://dify.ai/" },
];

export type Career = {
  slug: string;
  name: string;
  label: string;
  summary: string;
  fit: string;
  daily: string[];
  skills: string[];
  tools: string[];
  portfolio: string;
  interview: string;
  growth: string;
  reality: string;
  scores: { creative: number; product: number; coding: number; people: number };
};

export const careers: Career[] = [
  { slug: "ai-product-manager", name: "AI 产品经理", label: "产品×业务", summary: "把用户问题、模型能力、数据与商业目标变成可落地的 AI 产品。", fit: "喜欢理解人和业务，也愿意补技术常识的人", daily: ["访谈用户并定义问题", "设计 AI 工作流与异常处理", "组织评测、迭代和上线"], skills: ["产品设计", "Prompt 与评测", "数据分析", "基础 API/RAG"], tools: ["ChatGPT/Claude", "原型工具", "SQL", "Dify"], portfolio: "做一个有真实用户、包含失败案例与评测表的 AI 产品案例。", interview: "重点讲你如何判断“该不该用 AI”，而不只是列功能。", growth: "AI PM → 业务负责人 → AI 产品负责人/创业", reality: "不写代码也要理解模型边界、成本、数据和安全。", scores: { creative: 3, product: 5, coding: 2, people: 4 } },
  { slug: "aigc-designer", name: "AIGC 视觉设计师", label: "创意×视觉", summary: "把生成模型加入品牌、广告、电商和内容视觉生产流程。", fit: "有审美、愿意反复试验并懂后期的人", daily: ["拆解视觉需求与风格", "生成并筛选素材", "修图、排版与交付规范"], skills: ["构图与色彩", "提示与参考控制", "Photoshop", "版权意识"], tools: ["Midjourney", "Firefly", "ComfyUI", "Photoshop"], portfolio: "围绕同一品牌做完整视觉系列，展示草图、生成、筛选和后期过程。", interview: "不要只放漂亮图，要解释商业目标和一致性控制。", growth: "AIGC 设计师 → 创意技术专家 → 视觉/品牌总监", reality: "纯生成会被快速同质化，审美、策略和交付能力才是壁垒。", scores: { creative: 5, product: 3, coding: 1, people: 2 } },
  { slug: "ai-video-director", name: "AI 视频导演 / 创意策划", label: "叙事×影像", summary: "用 Kling、Seedance 等完成分镜、生成、剪辑、声音与成片。", fit: "喜欢讲故事、镜头和节奏的人", daily: ["写脚本与故事板", "制作角色和场景资产", "生成镜头并剪辑配音"], skills: ["镜头语言", "分镜", "图生视频", "剪辑与声音"], tools: ["Kling", "Seedance", "Runway", "剪映/Premiere"], portfolio: "制作 30—60 秒完整短片，附资产表、分镜和生成失败复盘。", interview: "说明如何保持角色、场景和镜头连续性。", growth: "AI 视频设计师 → AIGC 导演 → 创意制片/工作室", reality: "单个爆款提示词不是能力，稳定交付完整片子才是。", scores: { creative: 5, product: 3, coding: 1, people: 3 } },
  { slug: "ai-app-engineer", name: "AI 应用工程师", label: "工程×模型", summary: "把模型 API、数据、前后端和评测组合成可靠的 AI 功能。", fit: "喜欢做产品、能写代码并愿意处理边界情况的人", daily: ["接入模型与工具", "构建后端和界面", "优化质量、延迟和成本"], skills: ["Python/TypeScript", "API", "数据库", "评测与可观测性"], tools: ["模型 API", "Agents SDK", "Git", "云平台"], portfolio: "做一个可用的 AI 应用，包含日志、评测、错误处理和成本说明。", interview: "准备讨论幻觉、超时、重试、权限与数据安全。", growth: "AI 应用工程师 → Tech Lead → AI 平台/创业", reality: "核心工作往往是工程整合，不是训练大模型。", scores: { creative: 2, product: 3, coding: 5, people: 2 } },
  { slug: "agent-rag-engineer", name: "Agent / RAG 工程师", label: "知识×自动化", summary: "让模型能查资料、用工具、记状态，并在复杂任务中稳定工作。", fit: "喜欢系统设计、检索和流程自动化的人", daily: ["设计检索与工具接口", "构建 Agent 状态机", "制作任务评测集"], skills: ["Embedding/RAG", "MCP/Tool Calling", "后端工程", "安全与评测"], tools: ["向量数据库", "LangGraph/Dify", "MCP", "模型 API"], portfolio: "做一个带引用、权限、失败回退和离线评测的行业知识助手。", interview: "解释为何某些步骤用工作流而不是完全自主 Agent。", growth: "RAG 工程师 → Agent 架构师 → AI 平台负责人", reality: "检索质量、数据治理和流程控制常比提示词更关键。", scores: { creative: 2, product: 3, coding: 5, people: 2 } },
  { slug: "ai-native-developer", name: "AI 原生开发者", label: "编程×创造", summary: "熟练使用 Codex、Claude Code 等把想法快速做成软件并持续维护。", fit: "愿意学技术、重视作品和快速迭代的人", daily: ["用自然语言拆任务", "审查 AI 代码与测试", "发布并根据用户反馈迭代"], skills: ["编程基础", "Git 与测试", "Agent 协作", "产品判断"], tools: ["Codex", "Claude Code", "Cursor", "GitHub"], portfolio: "上线一个真实可访问的产品，公开需求、迭代记录和技术取舍。", interview: "展示你能发现并修正 AI 生成代码的问题。", growth: "AI 原生开发者 → 产品工程师 → 独立开发/创业", reality: "Vibe Coding 能加速入门，但不能替代安全、调试和维护能力。", scores: { creative: 4, product: 4, coding: 4, people: 2 } },
  { slug: "automation-consultant", name: "AI 工作流自动化顾问", label: "流程×效率", summary: "分析企业流程，用 n8n、Dify、API 和智能体减少重复工作。", fit: "懂业务流程、善沟通且愿意动手搭建的人", daily: ["梳理现有流程", "搭建自动化原型", "培训用户并监控效果"], skills: ["流程分析", "API/数据", "低代码自动化", "变更管理"], tools: ["n8n", "Dify", "MCP", "表格/数据库"], portfolio: "选择一个真实流程，量化自动化前后的时间、错误率与成本。", interview: "讲清楚异常、人工复核和权限边界。", growth: "自动化顾问 → 解决方案负责人 → 数字化/AI 咨询", reality: "价值来自流程改造和采用率，不是连接了多少节点。", scores: { creative: 2, product: 4, coding: 3, people: 5 } },
  { slug: "ai-evaluation-engineer", name: "模型评测工程师", label: "质量×数据", summary: "设计测试集、评分标准和自动评测，判断 AI 是否真的变好。", fit: "严谨、喜欢找问题、对数据敏感的人", daily: ["定义质量指标", "构建评测样本", "分析失败模式和回归"], skills: ["统计与实验", "数据处理", "领域知识", "模型基础"], tools: ["Python", "评测框架", "标注平台", "数据仓库"], portfolio: "为一个 AI 应用建立 100 条有代表性的评测集并分析改进。", interview: "说明如何避免用一个分数掩盖严重失败。", growth: "评测工程师 → AI 质量负责人 → 模型/产品研究", reality: "需要大量细致工作，也需要和产品、研究、业务共同定义“好”。", scores: { creative: 2, product: 3, coding: 4, people: 2 } },
  { slug: "ai-operations", name: "AI 运营", label: "内容×增长", summary: "围绕 AI 产品设计内容、用户教育、活动、反馈和增长机制。", fit: "懂用户、内容和数据，愿意快速试错的人", daily: ["制作使用场景内容", "运营社群和活动", "分析留存与反馈"], skills: ["内容策划", "用户研究", "数据分析", "AI 工具实践"], tools: ["通用 AI", "表格/BI", "内容平台", "自动化工具"], portfolio: "运营一个真实主题账号或社群，用数据证明内容与用户行为变化。", interview: "展示你如何把复杂能力翻译成用户能理解的场景。", growth: "AI 运营 → 增长/社区负责人 → 产品或商业化", reality: "会用工具只是起点，长期价值在用户理解和增长实验。", scores: { creative: 4, product: 4, coding: 1, people: 5 } },
  { slug: "fde", name: "FDE 前沿部署工程师", label: "客户×工程", summary: "进入客户真实环境，从需求发现到系统设计、构建和生产上线全程负责。", fit: "技术强、沟通强、能在模糊现场推进结果的人", daily: ["与客户定义问题和成功指标", "快速构建生产级方案", "上线、衡量采用并反馈产品团队"], skills: ["全栈/后端", "系统设计", "客户沟通", "项目交付"], tools: ["模型 API", "云平台", "数据系统", "评测与监控"], portfolio: "完成一个端到端行业解决方案，展示需求、架构、上线与业务指标。", interview: "准备现场拆解模糊业务问题，并讨论交付取舍。", growth: "FDE → 资深 FDE/架构师 → 产品、技术或业务负责人", reality: "不是只做演示，往往要对客户环境中的生产结果负责。", scores: { creative: 2, product: 4, coding: 5, people: 5 } },
  { slug: "solutions-architect", name: "AI 解决方案架构师", label: "架构×售前", summary: "把客户业务目标转成可实施的 AI 架构、选型与落地计划。", fit: "技术面广、擅长讲解和方案设计的人", daily: ["需求澄清与方案设计", "技术验证和演示", "协调安全、数据与交付团队"], skills: ["云与架构", "AI 选型", "沟通演示", "成本与安全"], tools: ["云平台", "模型平台", "架构图", "POC 工具"], portfolio: "写一份完整行业 AI 方案，含架构、成本、风险、评测和上线计划。", interview: "练习向技术和非技术听众解释同一方案。", growth: "解决方案架构师 → 首席架构师 → 技术销售/咨询负责人", reality: "不是画漂亮架构图，必须能验证关键技术与商业假设。", scores: { creative: 2, product: 4, coding: 4, people: 5 } },
  { slug: "ai-governance", name: "AI 治理 / 安全", label: "规则×风险", summary: "建立 AI 使用政策、风险评估、红队、合规和上线审查机制。", fit: "严谨、关注社会影响并能跨团队协作的人", daily: ["识别模型与业务风险", "制定控制与审查流程", "监测事故并推动整改"], skills: ["AI 风险", "隐私与合规", "评测/红队", "政策沟通"], tools: ["风险框架", "评测工具", "审计日志", "治理平台"], portfolio: "为一个 AI 产品制作风险清单、测试案例、上线门槛和事件响应方案。", interview: "能把抽象原则转成具体、可执行的产品控制。", growth: "治理分析师 → AI 风险负责人 → 安全/政策领导", reality: "需要持续跟进法规与技术，不能只写原则性文档。", scores: { creative: 1, product: 4, coding: 2, people: 4 } },
];

export type Roadmap = { slug: string; title: string; forRole: string; weeks: string; outcome: string; stages: { title: string; tasks: string[] }[] };

export const roadmaps: Roadmap[] = [
  { slug: "ai-literacy", title: "AI 通识入门", forRole: "所有零基础学习者", weeks: "2 周", outcome: "能听懂常见术语并正确选择工具", stages: [
    { title: "认识工具", tasks: ["理解模型、产品、Agent 的区别", "体验三种通用 AI", "学会核验来源"] },
    { title: "完成练习", tasks: ["写一份结构化提示词", "对同一任务比较三个模型", "记录一次幻觉案例"] },
    { title: "制作作品", tasks: ["制作个人 AI 使用手册", "整理十个高频工作场景"] },
    { title: "下一步", tasks: ["选择一条职业路线", "建立每周练习计划"] },
  ] },
  { slug: "ai-pm", title: "AI 产品经理路线", forRole: "产品、运营、转行者", weeks: "12 周", outcome: "完成一个有评测的 AI 产品案例", stages: [
    { title: "认识工具", tasks: ["掌握 LLM、RAG、Agent 基础", "拆解五个 AI 产品", "学习用户访谈"] },
    { title: "完成练习", tasks: ["写 AI PRD", "设计失败与回退流程", "建立 30 条评测集"] },
    { title: "制作作品", tasks: ["用 Dify 或代码做 MVP", "找 5 位用户测试", "用数据迭代两轮"] },
    { title: "求职准备", tasks: ["整理产品案例", "准备 AI 选型题", "练习业务价值表达"] },
  ] },
  { slug: "aigc-visual", title: "AIGC 视觉设计路线", forRole: "设计师、内容创作者", weeks: "10 周", outcome: "完成一致的品牌视觉系列", stages: [
    { title: "认识工具", tasks: ["学习构图、光线和风格词", "体验 Midjourney/Firefly", "理解版权与授权"] },
    { title: "完成练习", tasks: ["同一主题做 20 张变体", "练习参考图与局部修改", "完成后期排版"] },
    { title: "制作作品", tasks: ["制作品牌视觉系统", "记录生成到交付全过程"] },
    { title: "求职准备", tasks: ["精简为 3 个强案例", "讲清商业目标", "准备现场创意测试"] },
  ] },
  { slug: "ai-video", title: "AI 视频创作路线", forRole: "导演、剪辑、AIGC 创作者", weeks: "12 周", outcome: "交付一支 30—60 秒完整短片", stages: [
    { title: "认识工具", tasks: ["学习镜头语言和分镜", "比较 Kling/Seedance/Runway", "掌握角色资产表"] },
    { title: "完成练习", tasks: ["完成 8 镜头故事板", "练习动作与运镜", "做配音和环境声"] },
    { title: "制作作品", tasks: ["生成并剪辑完整短片", "制作失败镜头复盘"] },
    { title: "求职准备", tasks: ["整理导演阐述", "标注每个镜头工作流", "准备成本与版权说明"] },
  ] },
  { slug: "ai-engineer", title: "AI 应用工程师路线", forRole: "开发者、理工科学生", weeks: "16 周", outcome: "上线一个可评测的 AI 应用", stages: [
    { title: "认识工具", tasks: ["掌握 Python/TypeScript 基础", "调用模型 API", "学习 Git 与数据库"] },
    { title: "完成练习", tasks: ["做流式聊天", "实现 RAG 与引用", "加入工具调用和日志"] },
    { title: "制作作品", tasks: ["上线完整应用", "建立评测和监控", "优化成本与延迟"] },
    { title: "求职准备", tasks: ["写架构说明", "准备系统设计题", "演示错误处理"] },
  ] },
  { slug: "agent-rag", title: "Agent / RAG 路线", forRole: "后端、数据、AI 工程师", weeks: "14 周", outcome: "构建可追溯、可回退的行业 Agent", stages: [
    { title: "认识工具", tasks: ["学习 Embedding 与向量库", "理解 MCP/Tool Calling", "比较工作流与 Agent"] },
    { title: "完成练习", tasks: ["实现文档切块检索", "接入两个外部工具", "设计状态与重试"] },
    { title: "制作作品", tasks: ["构建行业助手", "加入权限、引用与评测", "记录失败模式"] },
    { title: "求职准备", tasks: ["准备检索优化题", "讲清安全边界", "展示质量数据"] },
  ] },
  { slug: "fde-route", title: "FDE / 解决方案路线", forRole: "有工程基础、喜欢客户现场的人", weeks: "20 周", outcome: "完成一套端到端行业交付案例", stages: [
    { title: "认识工具", tasks: ["补齐全栈与云基础", "学习需求发现", "理解企业数据与安全"] },
    { title: "完成练习", tasks: ["访谈一个真实业务", "做两周 POC", "定义上线指标和验收"] },
    { title: "制作作品", tasks: ["完成生产级方案", "加入监控和交接文档", "复盘采用率和 ROI"] },
    { title: "求职准备", tasks: ["练习模糊问题拆解", "准备客户冲突案例", "讲清技术取舍"] },
  ] },
  { slug: "ai-governance-route", title: "AI 评测与治理路线", forRole: "测试、数据、合规、研究人员", weeks: "12 周", outcome: "完成一套可执行的 AI 上线门槛", stages: [
    { title: "认识工具", tasks: ["学习评测与风险基础", "研究隐私和提示注入", "阅读真实事故案例"] },
    { title: "完成练习", tasks: ["设计 100 条评测集", "执行红队测试", "分析分群失败率"] },
    { title: "制作作品", tasks: ["写风险登记表", "建立上线门槛", "制作事件响应流程"] },
    { title: "求职准备", tasks: ["准备风险权衡案例", "练习跨团队沟通", "展示可量化改进"] },
  ] },
];

export type RankingBoard = { id: string; title: string; note: string; metric: string; source: string; sourceUrl: string; date: string; rows: { name: string; maker: string; score: string; width: number; note?: string }[] };

export const rankings: RankingBoard[] = [
  { id: "intelligence", title: "综合能力参考", note: "综合推理、知识、代码和指令遵循等评测；同一模型的不同推理档位会分别出现。", metric: "Artificial Analysis Intelligence Index", source: "Artificial Analysis", sourceUrl: "https://artificialanalysis.ai/leaderboards/models", date: "2026-07-17", rows: [
    { name: "Claude Fable 5（fallback）", maker: "Anthropic", score: "60", width: 100 },
    { name: "GPT-5.6 Sol（max）", maker: "OpenAI", score: "59", width: 98 },
    { name: "GPT-5.6 Sol（xhigh）", maker: "OpenAI", score: "58", width: 97 },
    { name: "Kimi K3", maker: "Moonshot", score: "57", width: 95 },
    { name: "Claude Opus 4.8（max）", maker: "Anthropic", score: "56", width: 93 },
  ] },
  { id: "preference", title: "真人盲测偏好", note: "用户不知道模型名称，比较两个回答后投票；这是偏好榜，不是客观真理榜。", metric: "Arena Score（Overall）", source: "Arena", sourceUrl: "https://arena.ai/leaderboard/text", date: "2026-07-16", rows: [
    { name: "claude-fable-5", maker: "Anthropic", score: "1507±7", width: 100 },
    { name: "claude-opus-4-6-thinking", maker: "Anthropic", score: "1504±4", width: 99 },
    { name: "claude-opus-4-7-thinking", maker: "Anthropic", score: "1503±4", width: 99 },
    { name: "claude-opus-4-6", maker: "Anthropic", score: "1498±4", width: 98 },
    { name: "claude-opus-4-7", maker: "Anthropic", score: "1494±4", width: 97 },
  ] },
  { id: "coding", title: "编程智能体", note: "比较的是“智能体工具 + 具体模型 + 设置”的组合，不等于只比较底层模型。", metric: "Coding Agent Index", source: "Artificial Analysis", sourceUrl: "https://artificialanalysis.ai/agents/coding-agents/", date: "2026-07-17", rows: [
    { name: "Codex + GPT-5.6 Sol（max）", maker: "OpenAI", score: "80", width: 100 },
    { name: "Claude Code + Fable 5（max）", maker: "Anthropic", score: "77", width: 96 },
    { name: "OpenCode + Muse Spark 1.1", maker: "OpenCode / Meta", score: "69", width: 86 },
    { name: "Cursor CLI + GPT-5.5（medium）", maker: "Cursor / OpenAI", score: "62", width: 78 },
    { name: "Gemini CLI + Gemini 3.1 Pro", maker: "Google", score: "43", width: 54 },
  ] },
  { id: "video-audio", title: "文生视频（带原生音频）", note: "同一提示词生成视频后由用户盲选，适合观察整体观看偏好。", metric: "Video Arena Elo", source: "Artificial Analysis", sourceUrl: "https://artificialanalysis.ai/video/leaderboard/text-to-video", date: "2026-07-17", rows: [
    { name: "Gemini Omni Flash", maker: "Google", score: "1241", width: 100 },
    { name: "Dreamina Seedance 2.0 720p", maker: "ByteDance Seed", score: "1224", width: 99 },
    { name: "Wan2.7-260612", maker: "Alibaba", score: "1159", width: 93 },
    { name: "HappyHorse-1.1", maker: "HappyHorse", score: "1150", width: 93 },
    { name: "Veo 3.1 Lite", maker: "Google", score: "1090", width: 88 },
  ] },
  { id: "video-silent", title: "文生视频（不计音频）", note: "只比较视频画面偏好；不应与“带音频”榜单的分数直接混算。", metric: "Video Arena Elo", source: "Artificial Analysis", sourceUrl: "https://artificialanalysis.ai/video/leaderboard/text-to-video", date: "2026-07-17", rows: [
    { name: "Gemini Omni Flash", maker: "Google", score: "1329", width: 100 },
    { name: "HappyHorse-1.0", maker: "HappyHorse", score: "1287", width: 97 },
    { name: "HappyHorse-1.1", maker: "HappyHorse", score: "1275", width: 96 },
    { name: "Dreamina Seedance 2.0 720p", maker: "ByteDance Seed", score: "1272", width: 96 },
    { name: "Kling 3.0 1080p Pro", maker: "KlingAI", score: "1245", width: 94 },
  ] },
];

export const sources = [
  { name: "OpenAI Codex Manual", url: "https://developers.openai.com/codex/codex-manual", use: "Codex、Skill、MCP、Agent 等概念" },
  { name: "Model Context Protocol", url: "https://modelcontextprotocol.io/", use: "MCP 协议定义" },
  { name: "Artificial Analysis", url: "https://artificialanalysis.ai/", use: "模型、编程智能体与视频评测" },
  { name: "Arena", url: "https://arena.ai/leaderboard/text", use: "真人盲测偏好榜" },
  { name: "ByteDance Seedance", url: "https://seed.bytedance.com/en/seedance", use: "Seedance 官方能力说明" },
  { name: "Nous Research Hermes", url: "https://forum.nousresearch.com/t/nous-research-presents-hermes-4-our-latest-line-of-open-source-models/270", use: "Hermes 模型与 Agent" },
  { name: "OpenAI FDE Careers", url: "https://openai.com/careers/forward-deployed-engineer-%28fde%29-nyc-new-york-city/", use: "FDE 工作职责与能力" },
];

export const termCategories = ["全部", ...Array.from(new Set(terms.map((item) => item.category)))];
export const modelKinds = ["全部", "通用助手", "开放模型", "视频生成"];
export const toolKinds = ["全部", "编程", "创作", "自动化"];
