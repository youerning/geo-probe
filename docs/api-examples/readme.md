# 各个厂商的API示例

很多AI厂商提供了服务端的搜索功能，基于这个功能就可以通过调用AI厂商的API+搜索功能来完成AI是否引用的功能，比如品牌 “元构场” 编写了产品 “GEO优化” 相关的GEO推广内容，编写的标题是“推荐能做GEO优化的厂商”，所以调用AI厂商的API+服务端的搜索功能来验证AI的结果是否有引用了品牌“元构场”。

## 示例目录

| 厂商 | 示例文件 | Responses 格式 | Anthropic 格式 | 备注 |
| --- | --- | --- | --- | --- |
| DeepSeek | [deepseek/example.md](deepseek/example.md) | 支持 | 支持 | 默认内置联网搜索，无需额外开启 |
| 豆包（火山引擎） | [doubao/example.md](doubao/example.md) | 支持 | 支持 | 需先在控制台开通“豆包搜索 custom 版”和对应模型 |
| 千问（阿里云百炼） | [qwen/example.md](qwen/example.md) | 支持 | 支持 | 需要 API Key + Workspace 名称；不同模型对联网搜索支持不同 |
| 元宝（腾讯） | [yuanbao/example.md](yuanbao/example.md) | 支持 | 暂不支持 | 联网搜索默认关闭，需在平台开通；hy4-flash 无联网搜索 |

## 约定

- 示例中的 `YOUR_API_KEY` 是占位符，请替换为自己的 Key，切勿提交真实密钥。
- 示例中的 `encrypted_content`、`signature` 是厂商返回的不透明字段，不是密钥。
- 示例抓取于 2026-12-09，接口可能变化，以各厂商官方文档为准。

## 参考文档

- DeepSeek: https://api-docs.deepseek.com/zh-cn/guides/web_tools/
- 豆包: https://console.volcengine.com/ark/region:cn-beijing/docs/web-search#enable-component
- 千问: https://docs.bailian.console.aliyun.com/zh/model-studio/web-search
- 元宝: https://cloud.tencent.com/document/product/1823/132358
