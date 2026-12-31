import assert from 'node:assert/strict'
import * as sass from 'sass'

const loadPaths = [process.cwd()]
const compile = (withClause = '') =>
  sass.compileString(`@use "packages/glass-ui/src/styles/index.scss"${withClause};`, { loadPaths }).css

function getVar(css, name, selector = ':root') {
  const escapedSelector = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const blockRe = new RegExp(`${escapedSelector}\\s*\\{([^}]*)\\}`, 'g')
  let match
  let value
  while ((match = blockRe.exec(css)) !== null) {
    const decl = match[1].match(new RegExp(`${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:\\s*([^;]+);`))
    if (decl) value = decl[1].trim()
  }
  return value
}

const px = (v) => Number.parseFloat(v)
const near = (actual, expected, msg) => assert.ok(Math.abs(actual - expected) < 0.05, `${msg}: 期望 ${expected}，实际 ${actual}`)

// 1. 默认派生公式：第二层 = 第一层 × 倍数（含平方）
const base = compile()
assert.equal(px(getVar(base, '--glass-font-md')), 14)
assert.equal(px(getVar(base, '--glass-padding-x')), 14 * 0.5 * Math.pow(1.5, 2))
assert.equal(px(getVar(base, '--glass-control-height')), 14 * 2.5)
assert.equal(px(getVar(base, '--glass-control-height', '.glass-size-small')), 14 * 2.5 / 1.25)
assert.equal(px(getVar(base, '--glass-control-height', '.glass-size-large')), 14 * 2.5 * 1.25)

// 三档尺寸类的字号/边距/间距/圆角全部派生自对应第二层基数
for (const [tier, sel] of [['small', '.glass-size-small'], ['default', ':root'], ['large', '.glass-size-large']]) {
  assert.ok(getVar(base, '--glass-font-size', sel), `${tier} 字号变量存在`)
  assert.ok(getVar(base, '--glass-padding-x', sel), `${tier} 横向边距存在`)
  assert.ok(getVar(base, '--glass-gap', sel), `${tier} 间距存在`)
  assert.ok(getVar(base, '--glass-radius', sel), `${tier} 圆角存在`)
}
near(px(getVar(base, '--glass-font-size', '.glass-size-small')), 14 / 1.2, 'small 字号')
near(px(getVar(base, '--glass-font-size', '.glass-size-large')), 14 * 1.2, 'large 字号')
near(px(getVar(base, '--glass-padding-x', '.glass-size-small')), 7 * 1.5, 'small 横向边距')
near(px(getVar(base, '--glass-padding-x', '.glass-size-large')), 7 * Math.pow(1.5, 3), 'large 横向边距')
near(px(getVar(base, '--glass-gap', '.glass-size-small')), 7 / 1.5, 'small gap')

// 2. 基础层统一替换：只改 $font-base，字体、边距、控件尺寸、圆角全部按比例联动
const l1Font = compile(' with ($font-base: 20px)')
const factor = 20 / 14
near(px(getVar(l1Font, '--glass-font-md')), 20, 'font-md 跟随 font-base')
near(px(getVar(l1Font, '--glass-padding-x')), 15.75 * factor, 'padding-x 按比例跟随 font-base')
near(px(getVar(l1Font, '--glass-control-height')), 35 * factor, 'control-height 按比例跟随 font-base')
near(px(getVar(l1Font, '--glass-radius')), 9.8 * factor, 'radius 按比例跟随 font-base')
assert.equal(px(getVar(l1Font, '--glass-leading-body')), px(getVar(base, '--glass-leading-body')), '行高倍数保持不变')

// 3. 精确层精确替换：只改 $font-md / $space-lg 互不干扰
const l2Font = compile(' with ($font-md: 18px)')
assert.equal(px(getVar(l2Font, '--glass-font-md')), 18)
near(px(getVar(l2Font, '--glass-padding-x')), 15.75, '精确改 font-md 不影响 padding-x')
near(px(getVar(l2Font, '--glass-control-height')), 35, '精确改 font-md 不影响 control-height')

const l2Space = compile(' with ($space-lg: 24px)')
near(px(getVar(l2Space, '--glass-padding-x')), 24, '精确改 space-lg 影响 default 档位 padding-x')
assert.equal(px(getVar(l2Space, '--glass-font-md')), 14, '精确改 space-lg 不影响 font-md')

// 4. 动效比例令牌派生与覆盖
near(px(getVar(base, '--glass-motion-fast')), 0.2 / 1.5, 'motion-fast = duration-base / duration-ratio')
near(px(getVar(base, '--glass-motion-slow')), 0.3, 'motion-slow = duration-base * duration-ratio')
const l1Motion = compile(' with ($duration-base: 0.3s)')
near(px(getVar(l1Motion, '--glass-motion-slow')), 0.45, '改 duration-base 后 slow 按比例变为 0.45s')
const l2Motion = compile(' with ($motion-normal: 0.25s)')
assert.equal(getVar(l2Motion, '--glass-motion-normal'), '0.25s')
near(px(getVar(l2Motion, '--glass-motion-slow')), 0.3, '精确改 motion-normal 不影响 motion-slow')

// 5. 基础色统一替换与主题背景派生
const paletteBlue = `("blue": #123456, "green": #67c23a, "amber": #e6a23c, "red": #f56c6c, "gray": #909399, "white": #ffffff, "paper-light": #ffffff, "paper-dark": #0c111e, "ink-light": #18213d, "ink-dark": #f3f6ff, "overlay": #0a0f1e)`
const l1Color = compile(` with ($glass-palette: ${paletteBlue})`)
assert.equal(getVar(l1Color, '--glass-color-primary').toLowerCase(), '#123456')
assert.equal(getVar(l1Color, '--glass-accent').trim(), 'var(--glass-color-primary)')
assert.equal(getVar(base, '--glass-bg-surface', '.glass-theme-light'), 'rgba(255, 255, 255, 0.1)')
assert.equal(getVar(base, '--glass-bg-surface', '.glass-theme-dark'), 'rgba(12, 17, 30, 0.3)')
assert.equal(getVar(base, '--glass-border-color', '.glass-theme-light'), 'rgba(255, 255, 255, 0.5)')
assert.equal(getVar(base, '--glass-border-color', '.glass-theme-dark'), 'rgba(255, 255, 255, 0.26)')
assert.equal(getVar(base, '--glass-divider-color', '.glass-theme-light'), 'rgba(255, 255, 255, 0.24)')
assert.equal(getVar(base, '--glass-divider-color', '.glass-theme-dark'), 'rgba(255, 255, 255, 0.12)')
assert.equal(getVar(base, '--glass-inset-top', '.glass-theme-light'), 'rgba(255, 255, 255, 0.9)')
assert.equal(getVar(base, '--glass-inset-top', '.glass-theme-dark'), 'rgba(255, 255, 255, 0.48)')
assert.equal(getVar(base, '--glass-inset-bottom', '.glass-theme-light'), 'rgba(255, 255, 255, 0.16)')
assert.equal(getVar(base, '--glass-inset-bottom', '.glass-theme-dark'), 'rgba(255, 255, 255, 0.08)')

// 6. 磨砂材质与下拉模糊参数派生
assert.equal(getVar(base, '--glass-blur'), '28px')
assert.equal(getVar(base, '--glass-blur-dropdown'), '35px')
assert.equal(getVar(base, '--glass-bg-dropdown', '.glass-theme-light'), 'rgba(255, 255, 255, 0.55)')
assert.equal(getVar(base, '--glass-bg-dropdown', '.glass-theme-dark'), 'rgba(12, 17, 30, 0.76)')
assert.equal(getVar(base, '--glass-bg-notice', '.glass-theme-light'), 'rgba(255, 255, 255, 0.32)')
assert.equal(getVar(base, '--glass-bg-notice', '.glass-theme-dark'), 'rgba(12, 17, 30, 0.56)')
const blurFactorCustom = compile(' with ($blur-factor: 6)')
assert.equal(getVar(blurFactorCustom, '--glass-blur'), '42px')
assert.equal(getVar(blurFactorCustom, '--glass-blur-dropdown'), '52.5px')
assert.equal(px(getVar(blurFactorCustom, '--glass-padding-x')), 15.75, '改 blur-factor 不影响间距')

// 7. 新增常用组件精确层令牌：派生与精确覆盖
assert.equal(px(getVar(base, '--glass-drawer-width')), 7 * 60)
assert.equal(getVar(base, '--glass-progress-height-ratio'), '0.2')
assert.equal(getVar(base, '--glass-rate-scale'), '1.7')
assert.equal(getVar(base, '--glass-z-popper'), '3000')
assert.equal(getVar(base, '--glass-z-message'), '4000')
const l1Drawer = compile(' with ($font-base: 20px)')
near(px(getVar(l1Drawer, '--glass-drawer-width')), (20 * 0.5) * 60, '抽屉宽度随第一层字号基数联动')
const l2Drawer = compile(' with ($drawer-width: 520px)')
assert.equal(getVar(l2Drawer, '--glass-drawer-width'), '520px', '精确改 drawer-width 生效')
assert.equal(px(getVar(l2Drawer, '--glass-control-height')), 35, '精确改 drawer-width 不影响控件高度')

// 8. 滚动条令牌：尺寸跟随空间基数，滑块颜色由各主题文字色派生
assert.equal(px(getVar(base, '--glass-scrollbar-size')), 10.5)
assert.equal(getVar(base, '--glass-scrollbar-size'), getVar(base, '--glass-space-md'))
const l1Scrollbar = compile(' with ($font-base: 20px)')
near(px(getVar(l1Scrollbar, '--glass-scrollbar-size')), (20 * 0.5) * 1.5, '滚动条尺寸随第一层字号基数联动')
const l2Scrollbar = compile(' with ($scrollbar-size: 16px)')
assert.equal(getVar(l2Scrollbar, '--glass-scrollbar-size'), '16px', '精确改 scrollbar-size 生效')
assert.equal(getVar(base, '--glass-scrollbar-thumb', '.glass-theme-light'), 'rgba(24, 33, 61, 0.3)')
assert.equal(getVar(base, '--glass-scrollbar-thumb-hover', '.glass-theme-light'), 'rgba(24, 33, 61, 0.46)')
assert.equal(getVar(base, '--glass-scrollbar-thumb', '.glass-theme-dark'), 'rgba(243, 246, 255, 0.3)')
assert.equal(getVar(base, '--glass-scrollbar-thumb-active', '.glass-theme-dark'), 'rgba(243, 246, 255, 0.6)')

// 9. 圆角层级：外层统一基础圆角，内部条目按 --glass-item-radius-ratio 派生
assert.equal(getVar(base, '--glass-item-radius-ratio'), '0.7')
const l2Item = compile(' with ($item-radius-ratio: 0.6)')
assert.equal(getVar(l2Item, '--glass-item-radius-ratio'), '0.6')
assert.equal(getVar(l2Item, '--glass-menu-radius-ratio'), undefined, '旧 --glass-menu-radius-ratio 已移除')
assert.equal(getVar(l2Item, '--glass-card-radius-ratio'), undefined, '旧 --glass-card-radius-ratio 已移除')

console.log('verify-tokens: 两层 SCSS Token 派生与替换规则全部断言通过')
