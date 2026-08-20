import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "溺水急救";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "drowning",
    description: "溺水急救：按场景返回关键处置步骤（急救内容请以专业培训为准）。",
    parameters: {"kind":{"type":"string","description":"类型：自救/施救/儿童，默认自救"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const kind = a.kind || "自救";
  const t = { "自救": "仰漂节省体力，不乱扑腾，呼救", "施救": "优先抛绳/浮具，勿盲目下水；下水救人从背后接近", "儿童": "溺水无声且快速，看护者视线不离开" }[kind] || "呼救+寻求帮助";
  return { output: { kind, actions: t, note: "溺水急救：救上岸后先检查呼吸，无呼吸立即CPR（先按压后吹气），清除口鼻异物，保暖送医。溺水者不可倒挂控水。" } };
})(args),
  }));
}

export { apply, inject, name };
