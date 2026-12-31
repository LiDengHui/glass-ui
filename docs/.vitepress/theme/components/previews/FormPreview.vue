<script setup lang="ts">
import { reactive } from 'vue'
import {
  GlassCheckbox,
  GlassCheckboxGroup,
  GlassForm,
  GlassFormItem,
  GlassInput,
  GlassInputNumber,
  GlassRadio,
  GlassRadioGroup,
  GlassRate,
  GlassSelect,
  GlassSlider,
  GlassSwitch,
  GlassTreeSelect,
  type GlassCheckboxValue,
  type GlassRadioValue,
  type GlassTreeSelectValue,
} from '@dhlx/glass-ui'

defineProps<{ name: string }>()

const model = reactive({
  name: '配网终端 A',
  count: 8,
  channel: 'dual' as string | number | '',
  enabled: true,
  level: 62,
  checkbox: true,
  checkboxGroup: ['a'] as GlassCheckboxValue[],
  radio: 'a' as GlassRadioValue,
  rate: 3.5,
  treeSelect: 'sh' as GlassTreeSelectValue,
})

const channelOptions = [
  { label: '单通道', value: 'single' },
  { label: '双通道', value: 'dual' },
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
</script>

<template>
  <div class="docs-preview__stack">
    <template v-if="name === 'input'">
      <div class="docs-preview__row">
        <GlassInput
          v-model="model.name"
          clearable
          prefix-icon="ep:search"
          placeholder="请输入设备名称"
        />
        <GlassInput
          v-model="model.name"
          suffix-icon="ep:setting"
          placeholder="带后缀图标"
        />
      </div>
    </template>

    <template v-else-if="name === 'input-number'">
      <GlassInputNumber v-model="model.count" :min="0" :max="99" :step="1" />
    </template>

    <template v-else-if="name === 'select'">
      <GlassSelect
        v-model="model.channel"
        :options="channelOptions"
        clearable
        placeholder="请选择通信通道"
      />
    </template>

    <template v-else-if="name === 'switch'">
      <div class="docs-preview__row">
        <GlassSwitch v-model="model.enabled" />
        <span class="docs-preview__text">{{ model.enabled ? '已开启' : '已关闭' }}</span>
        <GlassSwitch v-model="model.enabled" size="small" />
        <GlassSwitch v-model="model.enabled" size="large" />
      </div>
    </template>

    <template v-else-if="name === 'slider'">
      <GlassSlider v-model="model.level" :min="0" :max="100" :step="5" />
    </template>

    <template v-else-if="name === 'checkbox'">
      <div class="docs-preview__stack">
        <GlassCheckbox v-model="model.checkbox" label="同意用户协议" />
        <GlassCheckboxGroup v-model="model.checkboxGroup" direction="horizontal">
          <GlassCheckbox value="a" label="选项 A" />
          <GlassCheckbox value="b" label="选项 B" />
          <GlassCheckbox value="c" label="选项 C" />
        </GlassCheckboxGroup>
      </div>
    </template>

    <template v-else-if="name === 'radio'">
      <GlassRadioGroup v-model="model.radio" direction="horizontal">
        <GlassRadio value="a" label="选项 A" />
        <GlassRadio value="b" label="选项 B" />
        <GlassRadio value="c" label="选项 C" />
      </GlassRadioGroup>
    </template>

    <template v-else-if="name === 'rate'">
      <GlassRate v-model="model.rate" :max="5" allow-half show-score clearable />
    </template>

    <template v-else-if="name === 'form'">
      <GlassForm :model="model" label-position="left" label-width="84px">
        <GlassFormItem prop="name" label="设备名称">
          <GlassInput v-model="model.name" clearable placeholder="请输入设备名称" />
        </GlassFormItem>
        <GlassFormItem prop="channel" label="通信通道">
          <GlassSelect
            v-model="model.channel"
            :options="channelOptions"
            placeholder="请选择通信通道"
          />
        </GlassFormItem>
      </GlassForm>
    </template>

    <template v-else-if="name === 'tree-select'">
      <GlassTreeSelect
        v-model="model.treeSelect"
        :data="treeData"
        clearable
        default-expand-all
        placeholder="请选择区域"
      />
    </template>
  </div>
</template>
