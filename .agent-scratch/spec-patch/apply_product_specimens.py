#!/usr/bin/env python3
"""Apply Board/plugin/MCP/Drama product specimens to the local design-system checkout."""
from __future__ import annotations

from pathlib import Path
import re
import sys

ROOT = Path("/Users/nadarlau/Work/1 Projects/Work/Design System/topview-design")
HERE = Path(__file__).resolve().parent

EN_DISPLAY = {
    "creditsTitle": "Credits",
    "creditsBadgeAria": "Credit cost",
    "creditsFree": "(2 free)",
    "creditsCardAria": "Credit balance",
    "creditsLabel": "Credits",
    "creditsLeft": "left",
    "languageLabel": "Language",
    "heroTitle": "Plugin entry cards",
    "heroBoard": "Board",
    "heroBoardSub": "Assets, folders and inspiration",
    "heroDrama": "Drama Studio",
    "heroDramaSub": "Projects, scripts and story assets",
    "heroMotion": "Motion Studio",
    "heroMotionSub": "Pick a proven style, make it your own",
    "heroMotionCta": "Pick a style",
    "projectsTitle": "Projects",
    "projectsHeading": "My Projects",
    "projectsSort": "Newest",
    "projectsSearch": "Search projects",
    "projectsSearchBtn": "Search",
    "projectName": "Untitled project",
    "projectTime": "Updated today",
    "projectsEmptyTitle": "Connect an account to see projects",
    "projectsEmptyDesc": "No project cards without a signed-in host session.",
    "projectsRetry": "Retry",
    "mcpResultTitle": "Creation result",
    "mcpBatchTitle": "Batch creation results",
    "mcpBatchMeta": "1 / 2 Completed",
    "mcpRefresh": "Refresh",
    "mcpImageCreation": "Image creation",
    "mcpCompleted": "Completed",
    "mcpGenerating": "Generating",
    "mcpPrompt": "Prompt",
    "mcpSpec": "seedream · 2K · 1:1",
    "mcpRecreate": "Recreate",
    "pluginBannerTitle": "Model plugin banner",
    "pluginBannerOffer": "Use Topview T1 faster in the Codex plugin",
    "pluginBannerDismiss": "Dismiss",
    "canvasToolbarTitle": "Canvas embed toolbar",
    "canvasToolbarLabel": "Canvas",
    "canvasUseInHost": "Use in host",
    "canvasOpenFull": "Open full Canvas",
}
ZH_DISPLAY = {
    "creditsTitle": "积分",
    "creditsBadgeAria": "积分消耗",
    "creditsFree": "（2 次免费）",
    "creditsCardAria": "积分余额",
    "creditsLabel": "积分",
    "creditsLeft": "剩余",
    "languageLabel": "语言",
    "heroTitle": "插件入口大卡片",
    "heroBoard": "Board",
    "heroBoardSub": "素材、文件夹与灵感",
    "heroDrama": "Drama Studio",
    "heroDramaSub": "项目、脚本与故事资产",
    "heroMotion": "Motion Studio",
    "heroMotionSub": "选一个成熟风格，再做成你的",
    "heroMotionCta": "选风格",
    "projectsTitle": "项目",
    "projectsHeading": "我的项目",
    "projectsSort": "最新",
    "projectsSearch": "搜索项目",
    "projectsSearchBtn": "搜索",
    "projectName": "未命名项目",
    "projectTime": "今天更新",
    "projectsEmptyTitle": "连接账号后查看项目",
    "projectsEmptyDesc": "没有登录宿主会话时，不会出现项目卡片。",
    "projectsRetry": "重试",
    "mcpResultTitle": "创作结果",
    "mcpBatchTitle": "批量创作结果",
    "mcpBatchMeta": "1 / 2 已完成",
    "mcpRefresh": "刷新",
    "mcpImageCreation": "图片创作",
    "mcpCompleted": "已完成",
    "mcpGenerating": "生成中",
    "mcpPrompt": "提示词",
    "mcpSpec": "seedream · 2K · 1:1",
    "mcpRecreate": "重新生成",
    "pluginBannerTitle": "模型插件横幅",
    "pluginBannerOffer": "在 Codex 插件里更快使用 Topview T1",
    "pluginBannerDismiss": "关闭",
    "canvasToolbarTitle": "Canvas 嵌入工具条",
    "canvasToolbarLabel": "Canvas",
    "canvasUseInHost": "在宿主中使用",
    "canvasOpenFull": "打开完整 Canvas",
}

EN_CONTROLS = {
    "composerTitle": "Composer",
    "composerPlaceholder": "Describe your idea, or pick a scene above…",
    "composerAddFiles": "Add files",
    "composerScene": "Scene",
    "composerSend": "Send message",
    "composerFileName": "ref.png",
    "composerRemoveFile": "Remove file",
    "motionTitle": "Motion Studio",
    "motionTemplateA": "Cinematic push-in",
    "motionTemplateB": "Product orbit",
    "motionTemplateC": "Lifestyle pan",
    "motionAgentsAria": "Agent delivery",
    "motionAgentCodex": "Add to Codex chat",
    "motionAgentOther": "Other Agent",
    "motionPickStyle": "Pick a style first",
    "motionPromptPlaceholder": "Describe the video you want to create...",
    "motionAdd": "Add media",
    "motionRatioAria": "Aspect ratio",
    "motionDurationAria": "Duration",
    "motionSubmit": "Add to Codex",
    "audioTitle": "Audio preview",
    "audioPlay": "Play",
}
ZH_CONTROLS = {
    "composerTitle": "输入区",
    "composerPlaceholder": "描述你的想法，或从上方选一个场景…",
    "composerAddFiles": "添加文件",
    "composerScene": "场景",
    "composerSend": "发送",
    "composerFileName": "ref.png",
    "composerRemoveFile": "移除文件",
    "motionTitle": "Motion Studio",
    "motionTemplateA": "电影推进",
    "motionTemplateB": "产品环绕",
    "motionTemplateC": "生活横移",
    "motionAgentsAria": "Agent 投递方式",
    "motionAgentCodex": "加入 Codex 对话",
    "motionAgentOther": "其他 Agent",
    "motionPickStyle": "先选一个风格",
    "motionPromptPlaceholder": "描述你想创作的视频…",
    "motionAdd": "添加素材",
    "motionRatioAria": "画面比例",
    "motionDurationAria": "时长",
    "motionSubmit": "加入 Codex",
    "audioTitle": "音频预览",
    "audioPlay": "播放",
}

EN_FEEDBACK = {
    "progressTitle": "Drama progress",
    "progressParsing": "Parsing",
    "progressOutline": "Outline",
    "progressBeat": "Beat sheet 1/3",
    "progressStyle": "Style",
    "progressDesign": "Design",
    "progressTest": "Test shot",
}
ZH_FEEDBACK = {
    "progressTitle": "Drama 进度条",
    "progressParsing": "解析",
    "progressOutline": "大纲",
    "progressBeat": "分镜 1/3",
    "progressStyle": "风格",
    "progressDesign": "设计",
    "progressTest": "试拍",
}

EN_OVERLAYS = {
    "dramaConfirmTitle": "Drama confirm",
    "dramaConfirmWarnTitle": "Replace current draft?",
    "dramaConfirmWarnMsg": "This clears the current beat sheet and cannot be undone.",
    "dramaConfirmCancel": "Cancel",
    "dramaConfirmContinue": "Continue",
    "dramaConfirmCostTitle": "Confirm image cost",
    "dramaConfirmModel": "Model",
    "dramaConfirmTotal": "Total credits",
    "dramaConfirmBalance": "Balance",
    "dramaConfirmGenerate": "Generate",
}
ZH_OVERLAYS = {
    "dramaConfirmTitle": "Drama 确认弹窗",
    "dramaConfirmWarnTitle": "替换当前草稿？",
    "dramaConfirmWarnMsg": "这会清空当前分镜，且无法撤销。",
    "dramaConfirmCancel": "取消",
    "dramaConfirmContinue": "继续",
    "dramaConfirmCostTitle": "确认图片消耗",
    "dramaConfirmModel": "模型",
    "dramaConfirmTotal": "总积分",
    "dramaConfirmBalance": "余额",
    "dramaConfirmGenerate": "生成",
}


def insert_keys(block: str, keys: dict[str, str]) -> str:
    # Insert before the closing of the object: last `},` or `}` of the block.
    # We find the last non-empty line before the closing brace of this nested object.
    lines = block.splitlines(keepends=True)
    # Find the closing `    },` or `    }` for the object - last line of block usually.
    insert_at = None
    for i in range(len(lines) - 1, -1, -1):
        if lines[i].strip() in {"},", "}"}:
            insert_at = i
            break
    if insert_at is None:
        raise RuntimeError("could not find object end")
    # Detect indentation from previous property line
    indent = "      "
    for j in range(insert_at - 1, -1, -1):
        if ":" in lines[j]:
            indent = re.match(r"^(\s*)", lines[j]).group(1)
            break
    new_lines = []
    for k, v in keys.items():
        # skip if already present
        if re.search(rf"\b{re.escape(k)}\s*:", block):
            continue
        new_lines.append(f'{indent}{k}: "{v}",\n')
    if not new_lines:
        return block
    # Ensure previous last property has trailing comma
    prev = insert_at - 1
    while prev >= 0 and lines[prev].strip() == "":
        prev -= 1
    if prev >= 0 and lines[prev].rstrip().endswith('"') and not lines[prev].rstrip().endswith(','):
        lines[prev] = lines[prev].rstrip("\n") + ",\n"
    elif prev >= 0 and re.search(r'"\s*$', lines[prev]) and not lines[prev].rstrip().endswith(','):
        lines[prev] = lines[prev].rstrip("\n") + ",\n"
    lines[insert_at:insert_at] = new_lines
    return "".join(lines)


def patch_translations(path: Path) -> None:
    text = path.read_text()

    def patch_lang(text: str, lang_marker: str, section: str, keys: dict[str, str]) -> str:
        # Find `section: {` after lang_marker roughly by locating both occurrences carefully.
        # Prefer the occurrence after the language root.
        lang_idx = text.find(lang_marker)
        if lang_idx < 0:
            raise RuntimeError(f"missing {lang_marker}")
        # search section from lang_idx
        m = re.search(rf"(\n    {re.escape(section)}: \{{)", text[lang_idx:])
        if not m:
            raise RuntimeError(f"missing section {section} after {lang_marker}")
        start = lang_idx + m.start(1) + 1  # at `    section: {`
        # brace match
        brace_start = text.find("{", start)
        depth = 0
        end = None
        for i, ch in enumerate(text[brace_start:], brace_start):
            if ch == "{":
                depth += 1
            elif ch == "}":
                depth -= 1
                if depth == 0:
                    end = i + 1
                    break
        if end is None:
            raise RuntimeError(f"unclosed {section}")
        block = text[start:end]
        new_block = insert_keys(block, keys)
        return text[:start] + new_block + text[end:]

    # English is first `en: {` / or the file uses structure translations = { en: {...}, zh: {...}}
    # Detect
    if "\n  en: {" in text or text.lstrip().startswith("export"):
        en_marker = "  en:"
        zh_marker = "  zh:"
        if "  en:" not in text:
            # maybe `en: {` without two spaces - try Language map differently
            # File uses: export const translations: Record<Language, ...> = { en: {...}, zh: {...}}
            en_marker = "\nen:"
            zh_marker = "\nzh:"
            if "\nen:" not in text:
                en_marker = "en:"
                zh_marker = "zh:"
    else:
        en_marker = "en:"
        zh_marker = "zh:"

    # More reliable: find `en: {` and `zh: {` at indent of 2 spaces
    for marker in ["  en: {", "en: {"]:
        if marker in text:
            en_marker = marker
            break
    for marker in ["  zh: {", "zh: {"]:
        if marker in text:
            zh_marker = marker
            break

    text = patch_lang(text, en_marker, "display", EN_DISPLAY)
    text = patch_lang(text, zh_marker, "display", ZH_DISPLAY)
    text = patch_lang(text, en_marker, "controls", EN_CONTROLS)
    text = patch_lang(text, zh_marker, "controls", ZH_CONTROLS)
    text = patch_lang(text, en_marker, "feedback", EN_FEEDBACK)
    text = patch_lang(text, zh_marker, "feedback", ZH_FEEDBACK)
    text = patch_lang(text, en_marker, "overlays", EN_OVERLAYS)
    text = patch_lang(text, zh_marker, "overlays", ZH_OVERLAYS)

    # Widen page lines slightly
    text = text.replace(
        'pageLine: "Badges, tags, tabs, avatars, and cards."',
        'pageLine: "Badges, tags, tabs, avatars, cards, credits, entry cards, projects, and creation results."',
        1,
    )
    text = text.replace(
        'pageLine: "徽章、标签、页签、头像和卡片。"',
        'pageLine: "徽章、标签、页签、头像、卡片、积分、入口卡、项目与创作结果。"',
        1,
    )
    path.write_text(text)
    print("translations patched")


def patch_display(path: Path) -> None:
    text = path.read_text()
    if 'id="display-credits"' in text or "id='display-credits'" in text or 'id="display-hero"' in text:
        print("Display already patched")
        return
    frag = (HERE / "display-sections.tsxfrag").read_text()
    if "import './product-specimens.css'" not in text:
        text = text.replace(
            "import './display-specimens.css';\n",
            "import './display-specimens.css';\nimport './product-specimens.css';\n",
            1,
        )
    # Add sr-only helper if missing - use existing or add class via CSS; use visually hidden span style inline? Better add CSS.
    needle = "      <section id=\"display-home-tabs\" className=\"scroll-mt-8\">"
    if needle not in text:
        raise RuntimeError("display-home-tabs section missing")
    # Insert new sections before home-tabs? Or after. After home-tabs before closing div is fine - insert before final closing of root.
    # Insert after home-tabs section end, before `    </div>\n  );`
    marker = "      </section>\n    </div>\n  );\n};\n\nexport default Display;"
    if marker not in text:
        # try flexible
        m = re.search(r"(      </section>\n)(    </div>\n  \);\n\};\n\nexport default Display;)", text)
        if not m:
            raise RuntimeError("could not find Display end marker")
        text = text[: m.start(2)] + frag + "\n" + text[m.start(2) :]
    else:
        text = text.replace(marker, "      </section>\n" + frag + "\n    </div>\n  );\n};\n\nexport default Display;", 1)
    # Ensure projects search has sr-only - add CSS for .sr-only in product-specimens if needed
    path.write_text(text)
    print("Display patched")


def patch_controls(path: Path) -> None:
    text = path.read_text()
    if 'id="controls-composer"' in text:
        print("Controls already patched")
        return
    frag = (HERE / "controls-sections.tsxfrag").read_text()
    if "import './product-specimens.css'" not in text:
        text = text.replace(
            "import './controls-specimens.css';\n",
            "import './controls-specimens.css';\nimport './product-specimens.css';\n",
            1,
        )
    # Add state variables near other useState
    if "const [motionAgent" not in text:
        # Find a useState line to insert after
        m = re.search(r"const \[batchMode, setBatchMode\] = useState\(false\);", text)
        if not m:
            m = re.search(r"const \[sliderSm, setSliderSm\] = useState\([^)]*\);", text)
        if not m:
            raise RuntimeError("could not find Controls state insertion point")
        insert = (
            m.group(0)
            + "\n  const [motionAgent, setMotionAgent] = useState<'codex' | 'other'>('codex');\n"
            + "  const [motionRatio, setMotionRatio] = useState('16:9');\n"
            + "  const [ratioOpen, setRatioOpen] = useState(false);\n"
            + "  const [motionDuration, setMotionDuration] = useState(16);\n"
            + "  const [motionTemplate, setMotionTemplate] = useState(0);"
        )
        text = text[: m.start()] + insert + text[m.end() :]
    marker = "      </section>\n    </div>\n  );\n};\n\nexport default Controls;"
    m = re.search(r"(      </section>\n)(    </div>\n  \);\n\};\n\nexport default Controls;)", text)
    if not m:
        raise RuntimeError("could not find Controls end marker")
    text = text[: m.start(2)] + frag + "\n" + text[m.start(2) :]
    # Wire aria-pressed for templates using motionTemplate state - frag already uses onClick setMotionTemplate
    # Fix frag: it uses aria-pressed={index === 0} static - replace with state
    text = text.replace(
        "aria-pressed={index === 0}",
        "aria-pressed={motionTemplate === index}",
    )
    path.write_text(text)
    print("Controls patched")


def patch_feedback(path: Path) -> None:
    text = path.read_text()
    if 'id="feedback-progress"' in text:
        print("Feedback already patched")
        return
    frag = (HERE / "feedback-sections.tsxfrag").read_text()
    if "import './product-specimens.css'" not in text:
        # Feedback imports glass-specimens and skeleton
        if "import './glass-specimens.css';" in text:
            text = text.replace(
                "import './glass-specimens.css';\n",
                "import './glass-specimens.css';\nimport './product-specimens.css';\n",
                1,
            )
        else:
            text = "import './product-specimens.css';\n" + text
    # Insert after short toast section, before skeleton
    needle = '      <section id="feedback-skeleton"'
    if needle not in text:
        raise RuntimeError("feedback-skeleton missing")
    text = text.replace(needle, frag + "\n" + needle, 1)
    path.write_text(text)
    print("Feedback patched")


def patch_overlays(path: Path) -> None:
    text = path.read_text()
    if 'id="overlays-confirm-drama"' in text:
        print("Overlays already patched")
        return
    frag = (HERE / "overlays-sections.tsxfrag").read_text()
    if "import './product-specimens.css'" not in text:
        text = text.replace(
            "import './overlays-specimens.css';\n",
            "import './overlays-specimens.css';\nimport './product-specimens.css';\n",
            1,
        )
    m = re.search(r"(      </section>\n)(    </div>\n  \);\n\};\n\nexport default Overlays;)", text)
    if not m:
        # Overlays may end differently due to Hover/Menu
        m = re.search(r"(    </div>\n  \);\n\};\n\nexport default Overlays;)", text)
        if not m:
            raise RuntimeError("could not find Overlays end")
        text = text[: m.start(1)] + frag + "\n" + text[m.start(1) :]
    else:
        text = text[: m.start(2)] + frag + "\n" + text[m.start(2) :]
    path.write_text(text)
    print("Overlays patched")


def ensure_sr_only_css(css_path: Path) -> None:
    text = css_path.read_text()
    if ".displaySpecimens .sr-only" not in text and ".sr-only{" not in text:
        text += """
.displaySpecimens .sr-only,
.controlSpecimens .sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
"""
        css_path.write_text(text)


def main() -> int:
    if not ROOT.exists():
        print("ROOT missing", ROOT, file=sys.stderr)
        return 1
    css_src = HERE / "product-specimens.css"
    css_dst = ROOT / "pages/Components/product-specimens.css"
    css_dst.write_text(css_src.read_text())
    ensure_sr_only_css(css_dst)
    print("wrote", css_dst)

    patch_translations(ROOT / "translations.ts")
    patch_display(ROOT / "pages/Components/Display.tsx")
    patch_controls(ROOT / "pages/Components/Controls.tsx")
    patch_feedback(ROOT / "pages/Components/Feedback.tsx")
    patch_overlays(ROOT / "pages/Components/Overlays.tsx")
    print("DONE")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
