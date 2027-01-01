<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { GlassConfigProvider } from '@dhlx/glass-ui'
import BasicPreview from './previews/BasicPreview.vue'
import ConfigPreview from './previews/ConfigPreview.vue'
import DataPreview from './previews/DataPreview.vue'
import FeedbackPreview from './previews/FeedbackPreview.vue'
import FormPreview from './previews/FormPreview.vue'
import NavigationPreview from './previews/NavigationPreview.vue'

const props = defineProps<{ name: string }>()

const groups: Record<string, string[]> = {
  basic: ['button', 'divider', 'icon', 'link', 'space'],
  form: [
    'checkbox',
    'date-picker',
    'form',
    'input',
    'input-number',
    'radio',
    'rate',
    'select',
    'slider',
    'switch',
    'textarea',
    'time-picker',
    'tree-select',
  ],
  data: [
    'avatar',
    'badge',
    'calendar',
    'card',
    'carousel',
    'collapse',
    'empty',
    'image',
    'infinite-scroll',
    'progress',
    'scrollbar',
    'skeleton',
    'table',
    'tag',
    'timeline',
    'tree',
  ],
  navigation: ['backtop', 'breadcrumb', 'dropdown', 'menu', 'pagination', 'segmented', 'steps', 'tabs'],
  feedback: [
    'alert',
    'dialog',
    'drawer',
    'loading',
    'message',
    'notification',
    'popconfirm',
    'popover',
    'result',
    'tooltip',
  ],
  config: ['config-provider'],
}

const group = computed(
  () => Object.entries(groups).find(([, names]) => names.includes(props.name))?.[0] ?? '',
)
const { isDark } = useData()
</script>

<template>
  <div class="docs-preview">
    <GlassConfigProvider :theme="isDark ? 'dark' : 'light'">
      <BasicPreview v-if="group === 'basic'" :name="name" />
      <FormPreview v-else-if="group === 'form'" :name="name" />
      <DataPreview v-else-if="group === 'data'" :name="name" />
      <NavigationPreview v-else-if="group === 'navigation'" :name="name" />
      <FeedbackPreview v-else-if="group === 'feedback'" :name="name" />
      <ConfigPreview v-else-if="group === 'config'" :name="name" />
    </GlassConfigProvider>
  </div>
</template>
