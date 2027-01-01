<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  GlassButton,
  GlassCheckbox,
  GlassCheckboxGroup,
  GlassForm,
  GlassFormItem,
  GlassInput,
  GlassInputNumber,
  GlassRadio,
  GlassRadioGroup,
  GlassRate,
  GlassDatePicker,
  GlassSelect,
  GlassSlider,
  GlassSwitch,
  GlassTextarea,
  GlassTimePicker,
  GlassTreeSelect,
  type GlassCheckboxValue,
  type GlassRadioValue,
  type GlassTreeSelectValue,
} from '@dhlx/glass-ui'

defineProps<{ name: string }>()

const channelOptions = [
  { label: '单通道', value: 'single' },
  { label: '双通道', value: 'dual' },
  { label: '四通道（暂不可用）', value: 'quad', disabled: true },
]

const treeData = [
  {
    label: '华东区域',
    value: 'east',
    children: [
      { label: '上海', value: 'sh' },
      { label: '杭州', value: 'hz' },
    ],
  },
  {
    label: '华北区域',
    value: 'north',
    children: [{ label: '北京', value: 'bj' }],
  },
]

const inputBasic = ref('配网终端 A')
const inputSearch = ref('')
const inputPassword = ref('secret')
const inputSmall = ref('small')
const inputLarge = ref('large')
const inputSlot = ref('')
const textareaBasic = ref('设备巡检记录：配网终端 A 通信正常，通道双工。')
const textareaEmpty = ref('')
const dateBasic = ref('2026-12-31')
const dateEmpty = ref('')
const timeBasic = ref('09:30')
const timeSeconds = ref('09:30:15')

const numBasic = ref(8)
const numPrecision = ref(1.5)
const numRange = ref(50)
const numNoControls = ref(12)
const numDisabled = ref(5)

const selectBasic = ref<string | number>('dual')
const selectMultiple = ref<Array<string | number>>(['single'])
const selectDisabled = ref<string | number>('dual')
const selectSmall = ref<string | number>('single')

const switchOn = ref(true)
const switchOff = ref(false)
const switchDisableOn = ref(true)
const switchColor = ref(true)

const sliderBasic = ref(40)
const sliderStep = ref(30)
const sliderDisabled = ref(25)
const sliderColor = ref(60)

const checkboxSingle = ref(true)
const checkboxIndeterminate = ref(false)
const checkboxIndeterminateDisplay = ref(true)
const checkboxGroupH = ref<GlassCheckboxValue[]>(['a'])
const checkboxGroupV = ref<GlassCheckboxValue[]>(['b'])
const checkboxDisableOn = ref(true)

const radioH = ref<GlassRadioValue>('a')
const radioV = ref<GlassRadioValue>('b')
const radioDisabled = ref<GlassRadioValue>('a')

const rateBasic = ref(3)
const rateHalf = ref(3.5)
const rateScore = ref(4)
const rateDisabled = ref(3)
const rateCustom = ref(4)

const formBasic = reactive({ name: '配网终端 A', channel: 'dual' })
const formTop = reactive({ name: '配网终端 B', channel: 'single' })
const formError = reactive({ name: '', channel: '' })
const formDisabled = reactive({ name: '配网终端 C', channel: 'dual' })

const treeBasic = ref<GlassTreeSelectValue>('sh')
const treeMultiple = ref<GlassTreeSelectValue>(['sh', 'hz'])
const treeDisabled = ref<GlassTreeSelectValue>('sh')
const treeSmall = ref<GlassTreeSelectValue>('bj')
</script>

<template>
  <div class="docs-demo-grid">
    <template v-if="name === 'input'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础输入与清空</h4>
        <GlassInput v-model="inputBasic" clearable placeholder="请输入设备名称" />
        <GlassInput v-model="inputSearch" placeholder="可清空输入框" clearable />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">前后缀图标</h4>
        <GlassInput v-model="inputSearch" prefix-icon="ep:search" placeholder="搜索设备" />
        <GlassInput v-model="inputBasic" suffix-icon="ep:setting" placeholder="带设置图标" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">密码框与禁用</h4>
        <GlassInput v-model="inputPassword" type="password" placeholder="请输入密码" />
        <GlassInput v-model="inputBasic" disabled placeholder="禁用状态" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">组合插槽</h4>
        <GlassInput v-model="inputSlot" placeholder="搜索关键词">
          <template #prepend>指令</template>
          <template #append>查询</template>
        </GlassInput>
        <GlassInput v-model="inputSlot" prefix-icon="ep:search" placeholder="图标 + 插槽">
          <template #suffix><GlassButton size="small" round>搜索</GlassButton></template>
        </GlassInput>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassInput v-model="inputSmall" size="small" placeholder="Small" />
        <GlassInput v-model="inputBasic" size="default" placeholder="Default" />
        <GlassInput v-model="inputLarge" size="large" placeholder="Large" />
      </section>
    </template>

    <template v-else-if="name === 'input-number'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础步进</h4>
        <GlassInputNumber v-model="numBasic" :min="0" :max="99" :step="1" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">小数与精度</h4>
        <GlassInputNumber v-model="numPrecision" :step="0.5" :precision="1" :min="0" :max="10" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">范围限制</h4>
        <GlassInputNumber v-model="numRange" :min="0" :max="100" :step="10" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">无步进按钮</h4>
        <GlassInputNumber v-model="numNoControls" :controls="false" placeholder="仅输入" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用与尺寸</h4>
        <GlassInputNumber v-model="numDisabled" disabled />
        <GlassInputNumber v-model="numBasic" size="large" :max="99" />
      </section>
    </template>

    <template v-else-if="name === 'select'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础单选</h4>
        <GlassSelect v-model="selectBasic" :options="channelOptions" clearable placeholder="请选择通信通道" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">多选模式</h4>
        <GlassSelect v-model="selectMultiple" :options="channelOptions" multiple clearable placeholder="请选择多个通道" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用状态</h4>
        <GlassSelect v-model="selectDisabled" :options="channelOptions" disabled />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassSelect v-model="selectSmall" :options="channelOptions" size="small" />
        <GlassSelect v-model="selectBasic" :options="channelOptions" size="large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用选项</h4>
        <GlassSelect v-model="selectBasic" :options="channelOptions" placeholder="包含禁用选项" />
      </section>
    </template>

    <template v-else-if="name === 'textarea'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础文本域与字数统计</h4>
        <GlassTextarea v-model="textareaBasic" :rows="3" :maxlength="120" show-word-limit clearable />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自适应高度与禁用</h4>
        <GlassTextarea v-model="textareaEmpty" autosize placeholder="输入内容自动增高" />
        <GlassTextarea :model-value="textareaBasic" disabled />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸与深色玻璃</h4>
        <div class="docs-preview__row">
          <GlassTextarea v-model="textareaEmpty" size="small" :rows="2" placeholder="小尺寸" />
          <GlassTextarea v-model="textareaEmpty" size="large" :rows="2" placeholder="大尺寸" />
        </div>
        <div class="docs-demo__dark">
          <GlassTextarea v-model="textareaBasic" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'date-picker'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础日期选择</h4>
        <GlassDatePicker v-model="dateBasic" clearable />
        <span class="docs-preview__text">当前值：{{ dateBasic }}</span>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">空值与禁用</h4>
        <div class="docs-preview__row">
          <GlassDatePicker v-model="dateEmpty" placeholder="请选择日期" clearable />
          <GlassDatePicker v-model="dateBasic" disabled />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸与深色玻璃</h4>
        <div class="docs-preview__row">
          <GlassDatePicker v-model="dateBasic" size="small" />
          <GlassDatePicker v-model="dateBasic" size="large" />
        </div>
        <div class="docs-demo__dark">
          <GlassDatePicker v-model="dateBasic" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'time-picker'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础时间选择</h4>
        <GlassTimePicker v-model="timeBasic" clearable />
        <span class="docs-preview__text">当前值：{{ timeBasic }}</span>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">精确到秒与禁用</h4>
        <div class="docs-preview__row">
          <GlassTimePicker v-model="timeSeconds" show-seconds />
          <GlassTimePicker v-model="timeBasic" disabled />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸与深色玻璃</h4>
        <div class="docs-preview__row">
          <GlassTimePicker v-model="timeBasic" size="small" />
          <GlassTimePicker v-model="timeBasic" size="large" />
        </div>
        <div class="docs-demo__dark">
          <GlassTimePicker v-model="timeBasic" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'switch'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础开关</h4>
        <div class="docs-preview__row">
          <GlassSwitch v-model="switchOn" />
          <span class="docs-preview__text">{{ switchOn ? '已开启' : '已关闭' }}</span>
        </div>
        <div class="docs-preview__row">
          <GlassSwitch v-model="switchOff" />
          <span class="docs-preview__text">{{ switchOff ? '已开启' : '已关闭' }}</span>
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用状态</h4>
        <div class="docs-preview__row">
          <GlassSwitch :model-value="true" disabled />
          <GlassSwitch :model-value="false" disabled />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <div class="docs-preview__row">
          <GlassSwitch v-model="switchOn" size="small" />
          <GlassSwitch v-model="switchOn" size="default" />
          <GlassSwitch v-model="switchOn" size="large" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <div class="docs-preview__row">
          <GlassSwitch v-model="switchColor" color="#a855f7" />
          <GlassSwitch v-model="switchColor" color="#10b981" />
        </div>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色玻璃</h4>
        <div class="docs-demo__dark docs-preview__row">
          <GlassSwitch v-model="switchOn" glassTheme="dark" />
          <GlassSwitch v-model="switchOff" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'slider'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础滑块</h4>
        <GlassSlider v-model="sliderBasic" :min="0" :max="100" />
        <span class="docs-preview__text">当前值：{{ sliderBasic }}</span>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">指定步长</h4>
        <GlassSlider v-model="sliderStep" :min="0" :max="100" :step="10" />
        <span class="docs-preview__text">步长 10，当前值：{{ sliderStep }}</span>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用状态</h4>
        <GlassSlider v-model="sliderDisabled" disabled />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色与尺寸</h4>
        <GlassSlider v-model="sliderColor" color="#a855f7" />
        <GlassSlider v-model="sliderBasic" size="large" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">深色玻璃</h4>
        <div class="docs-demo__dark">
          <GlassSlider v-model="sliderBasic" glassTheme="dark" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'checkbox'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">单个复选框</h4>
        <GlassCheckbox v-model="checkboxSingle" label="同意用户协议" />
        <GlassCheckbox v-model="checkboxIndeterminate" label="接收通知" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">横向复选框组</h4>
        <GlassCheckboxGroup v-model="checkboxGroupH" direction="horizontal">
          <GlassCheckbox value="a" label="选项 A" />
          <GlassCheckbox value="b" label="选项 B" />
          <GlassCheckbox value="c" label="选项 C" />
        </GlassCheckboxGroup>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">纵向复选框组</h4>
        <GlassCheckboxGroup v-model="checkboxGroupV" direction="vertical">
          <GlassCheckbox value="a" label="通道一" />
          <GlassCheckbox value="b" label="通道二" />
          <GlassCheckbox value="c" label="通道三" />
        </GlassCheckboxGroup>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">半选与禁用</h4>
        <GlassCheckbox v-model="checkboxIndeterminateDisplay" label="部分选中" indeterminate />
        <GlassCheckbox :model-value="true" disabled label="禁用选中" />
        <GlassCheckbox :model-value="false" disabled label="禁用未选" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <div class="docs-preview__row">
          <GlassCheckbox v-model="checkboxSingle" size="small" label="Small" />
          <GlassCheckbox v-model="checkboxSingle" size="large" label="Large" />
        </div>
      </section>
    </template>

    <template v-else-if="name === 'radio'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">横向单选组</h4>
        <GlassRadioGroup v-model="radioH" direction="horizontal">
          <GlassRadio value="a" label="选项 A" />
          <GlassRadio value="b" label="选项 B" />
          <GlassRadio value="c" label="选项 C" />
        </GlassRadioGroup>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">纵向单选组</h4>
        <GlassRadioGroup v-model="radioV" direction="vertical">
          <GlassRadio value="a" label="通道一" />
          <GlassRadio value="b" label="通道二" />
          <GlassRadio value="c" label="通道三" />
        </GlassRadioGroup>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用选项</h4>
        <GlassRadioGroup v-model="radioDisabled">
          <GlassRadio value="a" label="可用选项" />
          <GlassRadio value="b" label="禁用选项" disabled />
        </GlassRadioGroup>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassRadioGroup v-model="radioH" size="small">
          <GlassRadio value="a" label="Small A" />
          <GlassRadio value="b" label="Small B" />
        </GlassRadioGroup>
        <GlassRadioGroup v-model="radioH" size="large">
          <GlassRadio value="a" label="Large A" />
          <GlassRadio value="b" label="Large B" />
        </GlassRadioGroup>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <GlassRadioGroup v-model="radioH" color="#a855f7">
          <GlassRadio value="a" label="紫色 A" />
          <GlassRadio value="b" label="紫色 B" />
        </GlassRadioGroup>
      </section>
    </template>

    <template v-else-if="name === 'rate'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础评分</h4>
        <GlassRate v-model="rateBasic" />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">半星评分</h4>
        <GlassRate v-model="rateHalf" allow-half />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">显示分数</h4>
        <GlassRate v-model="rateScore" show-score clearable />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用状态</h4>
        <GlassRate v-model="rateDisabled" disabled show-score />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色与数量</h4>
        <GlassRate v-model="rateCustom" color="#f59e0b" />
        <GlassRate v-model="rateCustom" :max="10" size="large" />
      </section>
    </template>

    <template v-else-if="name === 'form'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础表单</h4>
        <GlassForm :model="formBasic" label-position="left" label-width="84px">
          <GlassFormItem prop="name" label="设备名称">
            <GlassInput v-model="formBasic.name" clearable placeholder="请输入设备名称" />
          </GlassFormItem>
          <GlassFormItem prop="channel" label="通信通道">
            <GlassSelect v-model="formBasic.channel" :options="channelOptions" placeholder="请选择通道" />
          </GlassFormItem>
          <GlassButton type="primary">提交</GlassButton>
        </GlassForm>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">顶部标签</h4>
        <GlassForm :model="formTop" label-position="top">
          <GlassFormItem prop="name" label="设备名称">
            <GlassInput v-model="formTop.name" placeholder="请输入设备名称" />
          </GlassFormItem>
          <GlassFormItem prop="channel" label="通信通道">
            <GlassSelect v-model="formTop.channel" :options="channelOptions" />
          </GlassFormItem>
        </GlassForm>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">校验错误提示</h4>
        <GlassForm :model="formError" label-position="left" label-width="84px">
          <GlassFormItem prop="name" label="设备名称" required error="设备名称不能为空">
            <GlassInput v-model="formError.name" placeholder="请输入设备名称" />
          </GlassFormItem>
          <GlassFormItem prop="channel" label="通信通道" required error="请选择通信通道">
            <GlassSelect v-model="formError.channel" :options="channelOptions" placeholder="请选择通道" />
          </GlassFormItem>
        </GlassForm>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用表单</h4>
        <GlassForm :model="formDisabled" label-position="left" label-width="84px" disabled>
          <GlassFormItem prop="name" label="设备名称">
            <GlassInput v-model="formDisabled.name" />
          </GlassFormItem>
          <GlassFormItem prop="channel" label="通信通道">
            <GlassSelect v-model="formDisabled.channel" :options="channelOptions" />
          </GlassFormItem>
        </GlassForm>
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">右侧标签</h4>
        <GlassForm :model="formBasic" label-position="right" label-width="84px">
          <GlassFormItem prop="name" label="设备名称">
            <GlassInput v-model="formBasic.name" />
          </GlassFormItem>
        </GlassForm>
      </section>
    </template>

    <template v-else-if="name === 'tree-select'">
      <section class="docs-demo">
        <h4 class="docs-demo__title">基础树形选择</h4>
        <GlassTreeSelect
          v-model="treeBasic"
          :data="treeData"
          clearable
          default-expand-all
          placeholder="请选择区域"
        />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">多选模式</h4>
        <GlassTreeSelect
          v-model="treeMultiple"
          :data="treeData"
          multiple
          clearable
          default-expand-all
          placeholder="请选择多个区域"
        />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">禁用状态</h4>
        <GlassTreeSelect v-model="treeDisabled" :data="treeData" disabled default-expand-all />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">尺寸</h4>
        <GlassTreeSelect v-model="treeSmall" :data="treeData" size="small" default-expand-all />
        <GlassTreeSelect v-model="treeBasic" :data="treeData" size="large" default-expand-all />
      </section>
      <section class="docs-demo">
        <h4 class="docs-demo__title">自定义颜色</h4>
        <GlassTreeSelect v-model="treeBasic" :data="treeData" color="#a855f7" default-expand-all />
      </section>
    </template>
  </div>
</template>
