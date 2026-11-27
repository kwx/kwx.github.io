var itemList = [
    {
        "title": "搜索",
        "web": [
            { "name": "百度", "url": "https://www.baidu.com/" },
            { "name": "Google", "url": "https://www.google.com.hk/" }
        ]
    },
    {
        "title": "科技资讯",
        "web": [
            { "name": "36氪", "url": "https://www.36kr.com/" },
            { "name": "量子位", "url": "https://www.qbitai.com/" },
            { "name": "机器之心", "url": "https://www.jiqizhixin.com/" },
            { "name": "IT之家", "url": "https://www.ithome.com/" },
            { "name": "HackerNews", "url": "https://news.ycombinator.com/" },
            { "name": "HackerNewsCN", "url": "https://www.supertechfans.com/cn" },
            { "name": "InfoQ", "url": "https://www.infoq.cn/" }
        ]
    },
    {
        "title": "AI 对话",
        "web": [
            { "name": "DeepSeek", "url": "https://chat.deepseek.com/" },
            { "name": "豆包", "url": "https://www.doubao.com/chat" },
            { "name": "千问", "url": "https://www.qianwen.com/" },
            { "name": "ChatGPT", "url": "https://chatgpt.com/" },
            { "name": "Claude", "url": "https://claude.ai/" },
            { "name": "Gemini", "url": "https://gemini.google.com/" },
            { "name": "Grok", "url": "https://grok.com/" },
            { "name": "Kimi", "url": "https://www.kimi.com/" },
            { "name": "文心", "url": "https://wenxin.baidu.com/" },
            { "name": "元宝", "url": "https://yuanbao.tencent.com/chat" },
            { "name": "智谱清言", "url": "https://chatglm.cn/" },
            { "name": "Perplexity", "url": "https://www.perplexity.ai/" },
            { "name": "秘塔AI搜索", "url": "https://metaso.cn/" }
        ]
    },
    {
        "title": "AI 编程",
        "web": [
            { "name": "Cursor", "url": "https://cursor.com/" },
            { "name": "Windsurf", "url": "https://windsurf.com/" },
            { "name": "Copilot", "url": "https://github.com/features/copilot" },
            { "name": "Qoder", "url": "https://qoder.com/" },
            { "name": "v0", "url": "https://v0.app/" },
            { "name": "方舟-CodingPlan", "url": "https://www.volcengine.com/activity/codingplan" }
        ]
    },
    {
        "title": "AI 平台",
        "web": [
            { "name": "DeepSeek(开放平台)", "url": "https://platform.deepseek.com/" },
            { "name": "智谱开放平台", "url": "https://bigmodel.cn/" },
            { "name": "OpenRouter", "url": "https://openrouter.ai/" },
            { "name": "Hugging Face", "url": "https://huggingface.co/" },
            { "name": "HF 镜像", "url": "https://hf-mirror.com/" },
            { "name": "魔塔社区", "url": "https://www.modelscope.cn/aigc" },
            { "name": "Ollama", "url": "https://ollama.com/" },
            { "name": "LM Studio", "url": "https://lmstudio.ai/" },
            { "name": "LangChain", "url": "https://www.langchain.com/" },
            { "name": "MCP", "url": "https://modelcontextprotocol.io/" },
            { "name": "Dify", "url": "https://dify.ai/" }
        ]
    },
    {
        "title": "效率服务",
        "web": [
            { "name": "欧陆词典", "url": "https://dict.eudic.net/" },
            { "name": "Google云端硬盘", "url": "https://drive.google.com/" },
            { "name": "印象笔记", "url": "https://www.yinxiang.com/" },
            { "name": "网易云阅读", "url": "https://yuedu.163.com/" },
            { "name": "163邮箱", "url": "https://mail.163.com/" }
        ]
    },
    {
        "title": "代码托管",
        "web": [
            { "name": "Github", "url": "https://www.github.com/" },
            { "name": "Gitee", "url": "https://gitee.com/" },
            { "name": "Bitbucket", "url": "https://bitbucket.org/" }
        ]
    },
    {
        "title": "编程文档",
        "web": [
            { "name": ".Net 文档", "url": "https://learn.microsoft.com/zh-cn/dotnet/" },
            { "name": "c# 教程", "url": "https://learn.microsoft.com/zh-cn/dotnet/csharp/tour-of-csharp/" },
            { "name": "cheat.sh", "url": "https://cheat.sh/" },
            { "name": "Python 语法参考", "url": "https://www.runoob.com/python3/python3-tutorial.html" },
            { "name": "Unity Cg Programming", "url": "https://en.wikibooks.org/wiki/Cg_Programming/Unity" },
            { "name": "Haskell 手册", "url": "https://www.haskell.org/hoogle" },
            { "name": "Lua 语法参考", "url": "https://www.runoob.com/lua/lua-tutorial.html" },
            { "name": "Redis 教程", "url": "https://www.runoob.com/redis/redis-tutorial.html" },
            { "name": "Linux 命令大全", "url": "https://www.runoob.com/linux/linux-command-manual.html" },
            { "name": "Git参考", "url": "https://git-scm.com/" },
            { "name": "Php 手册", "url": "https://www.php.net/manual/zh/" },
            { "name": "GatewayWorker 手册", "url": "https://www.workerman.net/doc/gateway-worker/" },
            { "name": "swoole 官网", "url": "https://www.swoole.com/" },
            { "name": "swoole 文档", "url": "https://wiki.swoole.com/" }
        ]
    },
    {
        "title": "Unity3D 相关",
        "web": [
            { "name": "Unity3D官网", "url": "https://unity.com/" },
            { "name": "Unity3D-assetstore", "url": "https://assetstore.unity.com/" },
            { "name": "Unity 社区", "url": "https://developer.unity.cn/" },
            { "name": "Bugly", "url": "https://bugly.qq.com/v2/index" }
        ]
    },
    {
        "title": "素材资源",
        "web": [
            { "name": "OpenGameArt", "url": "https://opengameart.org/" },
            { "name": "Spriters-Resource", "url": "https://www.spriters-resource.com/" },
            { "name": "爱给素材", "url": "https://www.aigei.com/" },
            { "name": "CG Joy", "url": "https://www.cgjoy.com/" },
            { "name": "Giphy[GIF]", "url": "https://giphy.com/" }
        ]
    },
    {
        "title": "社区问答",
        "web": [
            { "name": "CSDN", "url": "https://www.csdn.net/" },
            { "name": "Stackoverflow", "url": "https://stackoverflow.com/" },
            { "name": "Segmentfault", "url": "https://segmentfault.com/" },
            { "name": "掘金", "url": "https://juejin.cn/" },
            { "name": "Quora", "url": "https://www.quora.com/" }
        ]
    },
    {
        "title": "在线工具",
        "web": [
            { "name": "Json解析", "url": "https://www.json.cn/" },
            { "name": "时间戳转换", "url": "https://tool.chinaz.com/Tools/unixtime.aspx" },
            { "name": "天气预报", "url": "https://wttr.in/" }
        ]
    },
    {
        "title": "娱乐",
        "web": [
            { "name": "腾讯视频", "url": "https://v.qq.com/" },
            { "name": "电影天堂", "url": "https://www.dytt8899.com/" },
            { "name": "爱奇艺", "url": "https://www.iqiyi.com/" },
            { "name": "YouTube", "url": "https://www.youtube.com/" },
            { "name": "哔哩哔哩", "url": "https://www.bilibili.com/" },
            { "name": "CCTV5", "url": "https://tv.cctv.com/cctv5/" }
        ]
    },
    {
        "title": "购物",
        "web": [
            { "name": "淘宝", "url": "https://www.taobao.com/" },
            { "name": "京东", "url": "https://www.jd.com/" },
            { "name": "当当", "url": "https://www.dangdang.com/" }
        ]
    }
];
