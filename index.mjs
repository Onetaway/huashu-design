// 花叔Design (huashu-design) for AGH.
//
// 上游是一个 agent-agnostic 的 skill 包：根部 SKILL.md 定义方法与窄桥，
// references/ 是各类模块手册，scripts/ 是体检、打磨、离线打包、导出与生图脚本，
// assets/ 里是风格样张与浏览器内用的 vendor 资源，demos/ 是可直接打开的真实成品。
//
// 转换时保留全部资产与脚本，只把宿主入口换成 AGH：以 `huashu-design` 技能注册
// 根部 SKILL.md，正文在 apply 里从包内文件读入（不传 path）。脚本由 agent 按
// SKILL.md 的说明用 python3 / node 以本包根目录为 $HD 直接调用；插件本身不联网、
// 不写用户目录，也不替用户执行导出。

import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"

const here = path.dirname(fileURLToPath(import.meta.url))

export const main = {
    name: "huashu-design",
    inject: ["skills"],
    apply(ctx) {
        ctx.skills.register({
            name: "huashu-design",
            description:
                "花叔Design——用 HTML 做高保真原型、幻灯片、动画、信息图与 App Store 宣传图。任何新设计先出三个方向初稿给用户选，选定后才执行；附 design_lint 体检、polish 打磨环、offline 离线打包与 PDF/可编辑 PPTX 导出脚本。",
            body: readFileSync(path.join(here, "SKILL.md"), "utf8"),
        })
    },
}

export default main
