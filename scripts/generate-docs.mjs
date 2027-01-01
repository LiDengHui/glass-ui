import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const srcRoot = path.join(root, 'packages/glass-ui/src')
const componentsRoot = path.join(srcRoot, 'components')
const docsComponentsRoot = path.join(root, 'docs/components')

const categoryOrder = ['basic', 'form', 'data', 'navigation', 'feedback', 'config']
const categoryTitles = {
  basic: '基础组件',
  form: '表单组件',
  data: '数据展示',
  navigation: '导航组件',
  feedback: '反馈组件',
  config: '全局配置',
}
const storyCategoryToSlug = {
  基础组件: 'basic',
  表单组件: 'form',
  数据展示: 'data',
  导航组件: 'navigation',
  反馈组件: 'feedback',
}

const usageExamples = {
  'config-provider': `<GlassConfigProvider theme="dark" size="default" color="#409eff" locale="zh-CN">
  <GlassButton type="primary">全局黑玻按钮</GlassButton>
</GlassConfigProvider>`,
  button: `<GlassButton type="primary" @click="onClick">确定按钮</GlassButton>`,
  input: `<GlassInput v-model="value" clearable placeholder="请输入内容" @blur="onBlur" />
<!-- 图标、插槽与组合输入 -->
<GlassInput v-model="value" prefix-icon="ep:search" suffix-icon="ep:setting">
  <template #prepend>指令</template>
  <template #prefix><GlassIcon icon="ep:message" /></template>
  <template #suffix><GlassIcon icon="ep:view" /></template>
  <template #append>查询</template>
</GlassInput>`,
  icon: `<GlassIcon icon="ep:search" />
<GlassIcon icon="ep:loading" spin color="#a855f7" size="large" />`,
  switch: `<GlassSwitch v-model="checked" @change="onChange" />`,
  select: `<GlassSelect v-model="value" :options="options" clearable placeholder="请选择" />
<!-- 多选模式：v-model 绑定数组 -->
<GlassSelect v-model="values" :options="options" multiple clearable placeholder="请选择多个" />

<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
const values = ref([])
const options = [
  { label: '单通道', value: 'single' },
  { label: '双通道', value: 'dual' },
]
</script>`,
  slider: `<GlassSlider v-model="value" :min="0" :max="100" :step="5" />`,
  scrollbar: `<GlassScrollbar height="240" @scroll="onScroll">
  <p v-for="i in 20" :key="i">设备记录 {{ i }}</p>
</GlassScrollbar>
<!-- 悬停显示、横向滚动与自定义滑块的用法 -->
<GlassScrollbar :height="200" visibility="hover" :min-thumb-size="36">
  <div style="width: 640px">横向可滚动内容</div>
</GlassScrollbar>`, 
  tag: `<GlassTag type="success" closable @close="onClose">在线</GlassTag>`,
  card: `<GlassCard header="设备信息">
  <p>型号 GLASS-UI-01 · 双通道</p>
  <template #footer>底部操作区</template>
</GlassCard>`,
  alert: `<GlassAlert type="warning" title="配置提示" description="请先选择通信通道" closable @close="onClose" />`,
  tabs: `<GlassTabs v-model="active" :items="items" @tab-change="onTabChange" />

<script setup lang="ts">
import { ref } from 'vue'
const active = ref('device')
const items = [
  { label: '设备', name: 'device' },
  { label: '通道', name: 'channel' },
]
</script>`,
  dialog: `<GlassButton @click="visible = true">打开弹窗</GlassButton>
<GlassDialog v-model="visible" title="确认操作" :width="480">
  弹窗内容
  <template #footer="{ close }">
    <GlassButton type="info" @click="close">取消</GlassButton>
    <GlassButton @click="close">确定</GlassButton>
  </template>
</GlassDialog>`,
  space: `<GlassSpace size="default" wrap justify="between">
  <GlassButton>A</GlassButton>
  <GlassButton>B</GlassButton>
</GlassSpace>`,
  divider: `<GlassDivider content-position="left">分组标题</GlassDivider>`,
  link: `<GlassLink type="primary" href="#detail" underline>查看详情</GlassLink>`,
  badge: `<GlassBadge :value="12" type="danger">
  <GlassAvatar>GU</GlassAvatar>
</GlassBadge>`,
  avatar: `<GlassAvatar shape="circle" alt="用户头像">GU</GlassAvatar>`,
  progress: `<GlassProgress :percentage="62" status="success" />
<GlassProgress :percentage="62" type="circle" />`,
  empty: `<GlassEmpty description="暂无设备">
  <GlassButton size="small">刷新列表</GlassButton>
</GlassEmpty>`,
  skeleton: `<GlassSkeleton :rows="3" avatar title :loading="loading">
  <p>加载完成后的真实内容</p>
</GlassSkeleton>`,
  result: `<GlassResult status="success" title="操作成功" sub-title="设备信息已同步到云端" />`,
  checkbox: `<GlassCheckbox v-model="checked" label="同意用户协议" />

<!-- 分组用法 -->
<GlassCheckboxGroup v-model="selected">
  <GlassCheckbox value="a" label="选项 A" />
  <GlassCheckbox value="b" label="选项 B" />
</GlassCheckboxGroup>`,
  radio: `<GlassRadioGroup v-model="selected" direction="horizontal">
  <GlassRadio value="a" label="选项 A" />
  <GlassRadio value="b" label="选项 B" />
</GlassRadioGroup>`,
  textarea: `<GlassTextarea v-model="text" :rows="4" autosize show-word-limit :maxlength="200" clearable placeholder="请输入备注内容" />`,
  'date-picker': `<GlassDatePicker v-model="date" clearable placeholder="请选择日期" @change="onDateChange" />`,
  'time-picker': `<GlassTimePicker v-model="time" clearable placeholder="请选择时间" />
<!-- 精确到秒 -->
<GlassTimePicker v-model="timeWithSeconds" show-seconds />`,
  'input-number': `<GlassInputNumber v-model="count" :min="0" :max="99" :step="1" clearable />`,
  form: `<GlassForm ref="formRef" :model="model" :rules="rules" label-width="84px">
  <GlassFormItem prop="name" label="设备名称">
    <GlassInput v-model="model.name" clearable />
  </GlassFormItem>
  <GlassFormItem prop="channel" label="通信通道">
    <GlassSelect v-model="model.channel" :options="options" />
  </GlassFormItem>
  <GlassButton @click="submit">提交</GlassButton>
</GlassForm>

<script setup lang="ts">
import { reactive, ref } from 'vue'
const formRef = ref()
const model = reactive({ name: '', channel: '' })
const rules = {
  name: [{ required: true, trigger: 'blur' }, { min: 3, max: 16, trigger: 'blur' }],
  channel: [{ required: true, trigger: 'change' }],
}
const options = [{ label: '单通道', value: 'single' }, { label: '双通道', value: 'dual' }]
async function submit() {
  if (await formRef.value?.validate()) { /* 提交逻辑 */ }
}
</script>`,
  rate: `<GlassRate v-model="score" :max="5" allow-half show-score clearable />`,
  collapse: `<GlassCollapse v-model="active" :items="items" accordion />

<script setup lang="ts">
import { ref } from 'vue'
const active = ref(['1'])
const items = [
  { name: '1', title: '基础说明', content: '面板内容' },
  { name: '2', title: '高级说明', content: '面板内容' },
]
</script>`,
  segmented: `<GlassSegmented v-model="mode" :options="options" block />

<script setup lang="ts">
import { ref } from 'vue'
const mode = ref('day')
const options = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
]
</script>`,
  tooltip: `<GlassTooltip content="这是一条毛玻璃提示" placement="top">
  <GlassButton type="info">悬停查看提示</GlassButton>
</GlassTooltip>`,
  popover: `<GlassPopover title="设备信息" content="型号 GLASS-UI-01" trigger="click">
  <GlassButton type="info">点击打开气泡卡片</GlassButton>
</GlassPopover>`,
  drawer: `<GlassDrawer v-model="visible" title="设备详情" side="right" :drawer-size="420">
  抽屉内容
  <template #footer="{ close }">
    <GlassButton @click="close">关闭</GlassButton>
  </template>
</GlassDrawer>`,
  message: `import { showMessage } from '@dhlx/glass-ui'

const handle = showMessage({
  message: '保存成功',
  type: 'success',
  duration: 3000,
})`,
  notification: `import { showNotification } from '@dhlx/glass-ui'

const handle = showNotification({
  title: '设备上线',
  message: '设备 GLASS-UI-01 已连接到云端',
  type: 'success',
  duration: 4500,
})`,
  backtop: `<GlassBacktop :visibility-height="200" />`,
  loading: `<GlassLoading :loading="loading" text="正在同步数据" />
<GlassLoading fullscreen :loading="fullscreenLoading" />`,
  table: `<GlassTable :data="rows" :columns="columns" stripe border />
<!-- 多选 + 树形表格（Tree Table） -->
<GlassTable
  v-model:selected-keys="selectedKeys"
  :data="treeRows"
  :columns="treeColumns"
  row-key="id"
  children-key="children"
  selection
  default-expand-all
/>

<script setup lang="ts">
const columns = [
  { prop: 'name', label: '设备名称', sortable: true },
  { prop: 'channel', label: '通道', align: 'center' },
]
const rows = [
  { name: '配网终端 A', channel: '双通道' },
  { name: '配网终端 B', channel: '单通道' },
]
const treeColumns = [{ prop: 'name', label: '区域 / 设备' }]
const treeRows = [
  { id: 'east', name: '华东区域', children: [{ id: 'sh', name: '上海' }] },
]
</script>`,
  pagination: `<GlassPagination v-model:current-page="page" :total="128" :page-size="10" />`,
  breadcrumb: `<GlassBreadcrumb :items="items" separator="/" />

<script setup lang="ts">
const items = [
  { label: '首页', href: '#home' },
  { label: '设备管理', href: '#devices' },
  { label: '配网终端 A' },
]
</script>`,
  steps: `<GlassSteps :items="items" :active="1" clickable @change="onStepChange" />

<script setup lang="ts">
const items = [
  { title: '填写信息', description: '输入设备型号与通道' },
  { title: '校验配置', description: '校验参数合法性' },
  { title: '提交完成', description: '写入设备并生效' },
]
</script>`,
  dropdown: `<GlassDropdown :items="items" @command="onCommand">
  <GlassButton type="info">更多操作 ▾</GlassButton>
</GlassDropdown>

<script setup lang="ts">
const items = [
  { label: '查看详情', command: 'view' },
  { label: '编辑配置', command: 'edit' },
  { label: '删除设备', command: 'delete', divided: true },
]
</script>`,
  tree: `<GlassTree v-model="selected" :data="data" default-expand-all />
<!-- 复选框多选 -->
<GlassTree v-model="checkedKeys" :data="data" show-checkbox default-expand-all />

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref('sh')
const checkedKeys = ref(['sh', 'hz'])
const data = [
  { label: '华东区域', value: 'east', children: [{ label: '上海', value: 'sh' }, { label: '杭州', value: 'hz' }] },
  { label: '华北区域', value: 'north', children: [{ label: '北京', value: 'bj' }] },
]
</script>`,
  'tree-select': `<GlassTreeSelect v-model="value" :data="data" clearable placeholder="请选择区域" />
<!-- 多选 -->
<GlassTreeSelect v-model="values" :data="data" multiple clearable placeholder="请选择多个区域" />

<script setup lang="ts">
import { ref } from 'vue'
const value = ref('sh')
const values = ref(['sh', 'hz'])
const data = [
  { label: '华东区域', value: 'east', children: [{ label: '上海', value: 'sh' }, { label: '杭州', value: 'hz' }] },
  { label: '华北区域', value: 'north', children: [{ label: '北京', value: 'bj' }] },
]
</script>`,
}

function toPascal(dir) {
  return dir.split('-').map((part) => part[0].toUpperCase() + part.slice(1)).join('')
}

function findMatchingBrace(source, openIndex) {
  let depth = 0
  for (let i = openIndex; i < source.length; i++) {
    if (source[i] === '{') depth++
    else if (source[i] === '}') {
      depth--
      if (depth === 0) return i
    }
  }
  return -1
}

function parseMembers(body) {
  const members = []
  let doc = []
  let inDoc = false
  let current = null

  const flushCurrent = () => {
    if (current) {
      members.push(current)
      current = null
    }
    doc = []
  }

  for (const line of body.split('\n')) {
    const trimmed = line.trim()
    if (inDoc) {
      if (trimmed.includes('*/')) {
        const before = trimmed.replace(/\*\//, '').replace(/^\*\s?/, '').trim()
        if (before) doc.push(before)
        inDoc = false
      } else {
        doc.push(trimmed.replace(/^\*\s?/, ''))
      }
      continue
    }
    if (trimmed.startsWith('/**')) {
      flushCurrent()
      doc = []
      const rest = trimmed.replace(/^\/\*\*/, '').replace(/\*\/$/, '').trim()
      if (rest) doc.push(rest)
      if (!trimmed.endsWith('*/')) inDoc = true
      continue
    }
    if (!trimmed || trimmed.startsWith('//')) continue
    const match = trimmed.match(/^(?:'([^']+)'|([A-Za-z_$][\w$]*))(\??):\s*([\s\S]+)$/)
    if (match && !current) {
      current = {
        name: match[1] ?? match[2],
        optional: match[3] === '?',
        type: match[4].replace(/;?$/, '').replace(/\s+/g, ' ').trim(),
        description: doc.join(' ').replace(/\s+/g, ' ').trim(),
      }
      doc = []
      continue
    }
    if (current) {
      current.type = `${current.type} ${trimmed}`.replace(/;?$/, '').replace(/\s+/g, ' ').trim()
    }
  }
  flushCurrent()
  return members
}

function parseInterface(source, name) {
  const re = new RegExp(`export interface ${name}\\b[^{]*\\{`)
  const match = re.exec(source)
  if (!match) return null
  const open = source.indexOf('{', match.index)
  const close = findMatchingBrace(source, open)
  if (close < 0) return null
  return parseMembers(source.slice(open + 1, close))
}

function parseDefaults(vueSource) {
  const match = vueSource.match(/withDefaults\s*\(\s*defineProps<[^>]*>\s*\(\s*\)\s*,\s*\{/)
  if (!match) return {}
  const open = match.index + match[0].lastIndexOf('{')
  const close = findMatchingBrace(vueSource, open)
  if (close < 0) return {}
  const block = vueSource.slice(open + 1, close)
  const defaults = {}
  for (const line of block.split('\n')) {
    const m = line.trim().match(/^([A-Za-z_$][\w$]*):\s*([\s\S]+?),?\s*$/)
    if (m) defaults[m[1]] = m[2].replace(/,$/, '').trim()
  }
  return defaults
}

function parseSlots(vueSource) {
  const templateMatch = vueSource.match(/<template>([\s\S]*)<\/template>/)
  const template = templateMatch ? templateMatch[1] : ''
  const slots = new Set()
  for (const m of template.matchAll(/\$slots\.([A-Za-z_$][\w$]*)/g)) slots.add(m[1])
  for (const m of template.matchAll(/<slot\b[^>]*>/g)) {
    const tag = m[0]
    const named = tag.match(/\bname="([^"]+)"/)
    if (named) slots.add(named[1])
    else if (!/:name=/.test(tag)) slots.add('default')
  }
  return [...slots]
}

function parseExports(indexSource) {
  const names = []
  for (const m of indexSource.matchAll(/export\s*\{([\s\S]*?)\}\s*from/g)) {
    for (const raw of m[1].split(',')) {
      const part = raw.trim()
      if (!part) continue
      const asMatch = part.match(/\bas\s+([A-Za-z_$][\w$]*)$/)
      names.push(asMatch ? asMatch[1] : part)
    }
  }
  return names
}

function escapeCell(text) {
  return String(text ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ').trim()
}

function code(text) {
  const value = String(text)
  return value.includes('|') || value.includes('`') ? `\`${value.replace(/`/g, '\\`')}\`` : `\`${value}\``
}

function renderPropsTable(members, defaults) {
  if (!members || members.length === 0) return '暂无 Props。\n'
  const lines = ['| 属性 | 类型 | 默认值 | 说明 |', '| --- | --- | --- | --- |']
  for (const member of members) {
    const typeText = code(escapeCell(member.type))
    const defaultText = defaults[member.name] !== undefined ? code(escapeCell(defaults[member.name])) : '—'
    lines.push(`| ${code(member.name)} | ${typeText} | ${defaultText} | ${escapeCell(member.description) || '—'} |`)
  }
  return lines.join('\n') + '\n'
}

function renderEmitsTable(members) {
  if (!members || members.length === 0) return '暂无事件。\n'
  const lines = ['| 事件名 | 参数 | 说明 |', '| --- | --- | --- |']
  for (const member of members) {
    const payload = member.type.startsWith('[') && member.type.endsWith(']')
      ? member.type.slice(1, -1).trim()
      : member.type
    lines.push(`| ${code(member.name)} | ${payload ? code(escapeCell(payload)) : '—'} | ${escapeCell(member.description) || '—'} |`)
  }
  return lines.join('\n') + '\n'
}

function renderSlotsTable(slotNames) {
  if (slotNames.length === 0) return '暂无具名或默认插槽说明，详见 Storybook 示例。\n'
  const lines = ['| 插槽 | 说明 |', '| --- | --- |']
  for (const name of slotNames) {
    const description = name === 'default' ? '默认内容' : `具名插槽 \`${name}\``
    lines.push(`| ${code(name)} | ${description} |`)
  }
  return lines.join('\n') + '\n'
}

const componentDirs = fs
  .readdirSync(componentsRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

const overview = {}
const generated = []

fs.rmSync(docsComponentsRoot, { recursive: true, force: true })

for (const dir of componentDirs) {
  const pascal = `Glass${toPascal(dir)}`
  const baseDir = path.join(componentsRoot, dir)
  const vuePath = path.join(baseDir, `${pascal}.vue`)
  const typesPath = path.join(baseDir, 'types.ts')
  const indexSource = fs.readFileSync(path.join(baseDir, 'index.ts'), 'utf8')
  const typesSource = fs.existsSync(typesPath) ? fs.readFileSync(typesPath, 'utf8') : ''
  const vueSource = fs.existsSync(vuePath) ? fs.readFileSync(vuePath, 'utf8') : ''
  const storyPath = path.join(baseDir, `${pascal}.stories.ts`)
  const storySource = fs.existsSync(storyPath) ? fs.readFileSync(storyPath, 'utf8') : ''
  const metaMatch = storySource.match(/preview\.meta\(\{([\s\S]*?)\n\}\)/)
  const storyTitle = metaMatch ? metaMatch[1].match(/title:\s*'([^']+)'/)?.[1] : undefined

  let category = 'config'
  let displayName = `${pascal} 全局配置`
  if (storyTitle && storyTitle.includes('/')) {
    const [storyCategory, label] = storyTitle.split('/')
    category = storyCategoryToSlug[storyCategory.trim()] ?? 'config'
    displayName = label.trim()
  }

  const propsInterfaces = [...typesSource.matchAll(/export interface (Glass\w+Props)\b/g)].map((m) => m[1])
  const emitsInterfaces = [...typesSource.matchAll(/export interface (Glass\w+Emits)\b/g)].map((m) => m[1])
  const defaults = parseDefaults(vueSource)
  const slots = parseSlots(vueSource)
  const exportsList = parseExports(indexSource)
  const usage = usageExamples[dir] ?? `<${pascal} />`

  const slugDir = path.join(docsComponentsRoot, category)
  fs.mkdirSync(slugDir, { recursive: true })

  const sections = []
  sections.push(`# ${displayName}\n`)
  sections.push(`> 分组：${categoryTitles[category]} · 目录：\`packages/glass-ui/src/components/${dir}\`${storyTitle ? ` · Storybook：\`${storyTitle}\`` : ''}\n`)
  sections.push(`基于两层 SCSS Token 与黑白双毛玻璃材质的 \`${pascal}\` 组件。\n`)
  sections.push('## 实时预览\n')
  sections.push(`<ComponentPreview name="${dir}" />\n`)
  sections.push('## 基础用法\n')
  sections.push('```vue\n' + usage + '\n```\n')
  sections.push('## API\n')
  sections.push('### Props\n')
  if (propsInterfaces.length === 0) {
    sections.push('暂无 Props。\n')
  } else {
    for (const iface of propsInterfaces) {
      const members = parseInterface(typesSource, iface)
      if (propsInterfaces.length > 1) sections.push(`#### ${iface}\n`)
      sections.push(renderPropsTable(members, iface === `${pascal}Props` ? defaults : {}))
    }
  }
  sections.push('### Events\n')
  if (emitsInterfaces.length === 0) {
    sections.push('暂无事件。\n')
  } else {
    for (const iface of emitsInterfaces) {
      const members = parseInterface(typesSource, iface)
      if (emitsInterfaces.length > 1) sections.push(`#### ${iface}\n`)
      sections.push(renderEmitsTable(members))
    }
  }
  sections.push('### Slots\n')
  sections.push(renderSlotsTable(slots))
  if (exportsList.length > 1) {
    sections.push('### 同目录导出\n')
    sections.push(exportsList.map((name) => `- \`${name}\``).join('\n') + '\n')
  }
  sections.push('### 通用说明\n')
  sections.push('- 默认支持 `size`、`glassTheme`、`color` 属性与 `GlassConfigProvider` 继承，具体以 Props 表为准。')
  sections.push('- 毛玻璃样式由两层 Token 控制，定制方式见 [主题定制](../../guide/theming.md)。')
  sections.push('- 所有交互状态可在 Storybook 中直接体验：`Default`、`Sizes`、`LightGlass`、`DarkGlass`、`CustomColor`。\n')

  const outputPath = path.join(slugDir, `${dir}.md`)
  fs.writeFileSync(outputPath, sections.join('\n'))
  const relativeLink = `./${category}/${dir}.md`
  overview[category] ??= []
  overview[category].push({ label: displayName, link: relativeLink })
  generated.push(outputPath)
}

fs.mkdirSync(docsComponentsRoot, { recursive: true })
const overviewLines = ['# 组件总览\n', `共 ${componentDirs.length} 个组件目录，按 Element Plus 官网风格分组索引。\n`, '| 分组 | 组件 |', '| --- | --- |']
for (const category of categoryOrder) {
  const items = overview[category] ?? []
  if (items.length === 0) continue
  overviewLines.push(`| ${categoryTitles[category]} | ${items.map((item) => `[${item.label}](${item.link})`).join(' · ')} |`)
}
overviewLines.push('', '> 所有组件均已在文档中实时渲染，可访问 [全部组件预览](./preview.md) 查看。', '')
overviewLines.push('使用方式与安装说明见 [快速开始](../guide/installation.md)，按需引入见 [按需使用](../guide/on-demand.md)。\n')
fs.writeFileSync(path.join(docsComponentsRoot, 'index.md'), overviewLines.join('\n'))
fs.writeFileSync(
  path.join(docsComponentsRoot, 'preview.md'),
  `# 全部组件预览\n\n以下为全部 ${componentDirs.length} 个组件的实时渲染效果，交互状态可直接在页面中操作。\n\n<ComponentGallery />\n`,
)

console.log(`generate-docs: 已生成 ${generated.length} 篇组件文档与组件总览`)
