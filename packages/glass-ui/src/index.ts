import { computed, type App } from 'vue'
import './styles/index.scss'

import { GlassConfigProvider } from './components/config-provider'
import { GlassButton } from './components/button'
import { GlassInput } from './components/input'
import { GlassTextarea } from './components/textarea'
import { GlassSwitch } from './components/switch'
import { GlassSelect } from './components/select'
import { GlassSlider } from './components/slider'
import { GlassTag } from './components/tag'
import { GlassCard } from './components/card'
import { GlassAlert } from './components/alert'
import { GlassTabs } from './components/tabs'
import { GlassDialog } from './components/dialog'
import { GlassSpace } from './components/space'
import { GlassDivider } from './components/divider'
import { GlassLink } from './components/link'
import { GlassBadge } from './components/badge'
import { GlassAvatar } from './components/avatar'
import { GlassProgress } from './components/progress'
import { GlassEmpty } from './components/empty'
import { GlassSkeleton } from './components/skeleton'
import { GlassResult } from './components/result'
import { GlassCheckbox, GlassCheckboxGroup } from './components/checkbox'
import { GlassRadio, GlassRadioGroup } from './components/radio'
import { GlassInputNumber } from './components/input-number'
import { GlassForm, GlassFormItem } from './components/form'
import { GlassRate } from './components/rate'
import { GlassCollapse } from './components/collapse'
import { GlassSegmented } from './components/segmented'
import { GlassTooltip } from './components/tooltip'
import { GlassPopover } from './components/popover'
import { GlassPopconfirm } from './components/popconfirm'
import { GlassCarousel, GlassCarouselItem } from './components/carousel'
import { GlassTimeline, GlassTimelineItem } from './components/timeline'
import { GlassCalendar } from './components/calendar'
import { GlassDatePicker } from './components/date-picker'
import { GlassTimePicker } from './components/time-picker'
import { GlassImage } from './components/image'
import { GlassInfiniteScroll } from './components/infinite-scroll'
import { GlassScrollbar } from './components/scrollbar'
import { GlassDrawer } from './components/drawer'
import { GlassMessage, showMessage, closeMessage, closeAllMessages, resetMessages, messages } from './components/message'
import { GlassNotification, showNotification, closeNotification, closeAllNotifications, resetNotifications, notifications } from './components/notification'
import { GlassBacktop } from './components/backtop'
import { GlassLoading } from './components/loading'
import { GlassTable } from './components/table'
import { GlassPagination } from './components/pagination'
import { GlassBreadcrumb } from './components/breadcrumb'
import { GlassSteps } from './components/steps'
import { GlassDropdown } from './components/dropdown'
import { GlassMenu } from './components/menu'
import { GlassTree } from './components/tree'
import { GlassTreeSelect } from './components/tree-select'
import {
  GlassIcon,
  createGlassIconMask,
  registerGlassIcons,
  resolveGlassIcon,
  unregisterGlassIcons,
} from './components/icon'
import { GlassConfigKey } from './composables/useGlassConfig'
import type { ComponentSize, GlassTheme } from './types'
import { setLocale } from './i18n'

export * from './types'
export {
  GlassConfigProvider,
  GlassButton,
  GlassInput,
  GlassTextarea,
  GlassSwitch,
  GlassSelect,
  GlassSlider,
  GlassTag,
  GlassCard,
  GlassAlert,
  GlassTabs,
  GlassDialog,
  GlassSpace,
  GlassDivider,
  GlassLink,
  GlassBadge,
  GlassAvatar,
  GlassProgress,
  GlassEmpty,
  GlassSkeleton,
  GlassResult,
  GlassCheckbox,
  GlassCheckboxGroup,
  GlassRadio,
  GlassRadioGroup,
  GlassInputNumber,
  GlassForm,
  GlassFormItem,
  GlassRate,
  GlassCollapse,
  GlassSegmented,
  GlassTooltip,
  GlassPopover,
  GlassPopconfirm,
  GlassCarousel,
  GlassCarouselItem,
  GlassTimeline,
  GlassTimelineItem,
  GlassCalendar,
  GlassDatePicker,
  GlassTimePicker,
  GlassImage,
  GlassInfiniteScroll,
  GlassScrollbar,
  GlassDrawer,
  GlassMessage,
  GlassNotification,
  GlassBacktop,
  GlassLoading,
  GlassTable,
  GlassPagination,
  GlassBreadcrumb,
  GlassSteps,
  GlassDropdown,
  GlassMenu,
  GlassTree,
  GlassTreeSelect,
  GlassIcon,
  createGlassIconMask,
  registerGlassIcons,
  resolveGlassIcon,
  unregisterGlassIcons,
}
export { GlassConfigKey, useGlassConfig, provideGlassConfig } from './composables/useGlassConfig'
export { useGlassModel } from './composables/useGlassModel'
export { GlassFormItemKey, provideGlassFormItem, useGlassFormItem } from './composables/useFormItem'
export { buildThemeCss, DEFAULT_THEME_CONFIG, parseCssVariables } from './theme/themeTokens'
export type { ThemeConfig, ThemeMetrics, ThemePalette } from './theme/themeTokens'
export {
  showMessage,
  closeMessage,
  closeAllMessages,
  resetMessages,
  messages,
  showNotification,
  closeNotification,
  closeAllNotifications,
  resetNotifications,
  notifications,
}
export {
  DEFAULT_LOCALE,
  getLocaleMessages,
  loadLocale,
  mergeLocaleMessages,
  registerLocaleLoader,
  setLocale,
  useI18n,
} from './i18n'
export type { GlassDictionary, GlassLocale, LocaleLoader } from './i18n'

export type { GlassConfigProviderProps } from './components/config-provider'
export type { GlassButtonProps } from './components/button'
export type { GlassInputProps, GlassInputEmits } from './components/input'
export type {
  GlassTextareaProps,
  GlassTextareaEmits,
  GlassTextareaResize,
} from './components/textarea'
export type { GlassSwitchProps, GlassSwitchEmits } from './components/switch'
export type {
  GlassSelectProps,
  GlassSelectEmits,
  GlassSelectOption,
  GlassSelectModelValue,
  GlassSelectSingleValue,
} from './components/select'
export type { GlassSliderProps, GlassSliderEmits } from './components/slider'
export type { GlassTagProps, GlassTagEmits } from './components/tag'
export type { GlassCardProps } from './components/card'
export type { GlassAlertProps, GlassAlertEmits, GlassAlertType } from './components/alert'
export type { GlassTabsProps, GlassTabsEmits, GlassTabItem } from './components/tabs'
export type { GlassDialogProps, GlassDialogEmits } from './components/dialog'
export type { GlassSpaceProps } from './components/space'
export type { GlassDividerProps } from './components/divider'
export type { GlassLinkProps, GlassLinkEmits } from './components/link'
export type { GlassBadgeProps } from './components/badge'
export type { GlassAvatarProps } from './components/avatar'
export type { GlassProgressProps, GlassProgressStatus } from './components/progress'
export type { GlassEmptyProps } from './components/empty'
export type { GlassSkeletonProps } from './components/skeleton'
export type { GlassResultProps, GlassResultStatus } from './components/result'
export type {
  GlassCheckboxProps,
  GlassCheckboxEmits,
  GlassCheckboxGroupProps,
  GlassCheckboxGroupEmits,
  GlassCheckboxValue,
} from './components/checkbox'
export type {
  GlassRadioProps,
  GlassRadioEmits,
  GlassRadioGroupProps,
  GlassRadioGroupEmits,
  GlassRadioValue,
} from './components/radio'
export type { GlassInputNumberProps, GlassInputNumberEmits } from './components/input-number'
export type {
  GlassFormProps,
  GlassFormRule,
  GlassFormRuleTrigger,
  GlassFormExpose,
  GlassFormItemProps,
  GlassFormItemEmits,
} from './components/form'
export type { GlassRateProps, GlassRateEmits } from './components/rate'
export type { GlassCollapseProps, GlassCollapseEmits, GlassCollapseItem } from './components/collapse'
export type { GlassSegmentedProps, GlassSegmentedEmits, GlassSegmentedOption } from './components/segmented'
export type {
  GlassTooltipProps,
  GlassTooltipPlacement,
  GlassTooltipTrigger,
} from './components/tooltip'
export type {
  GlassPopoverProps,
  GlassPopoverEmits,
  GlassPopoverPlacement,
  GlassPopoverTrigger,
} from './components/popover'
export type { GlassPopconfirmProps, GlassPopconfirmEmits } from './components/popconfirm'
export type {
  GlassCarouselProps,
  GlassCarouselEmits,
  GlassCarouselItemProps,
  GlassCarouselDirection,
  GlassCarouselArrow,
  GlassCarouselIndicatorPosition,
  GlassCarouselTrigger,
} from './components/carousel'
export type {
  GlassTimelineProps,
  GlassTimelineItemProps,
  GlassTimelinePlacement,
  GlassTimelineNodeSize,
} from './components/timeline'
export type {
  GlassCalendarProps,
  GlassCalendarEmits,
  GlassCalendarFirstDay,
} from './components/calendar'
export type { GlassDatePickerProps, GlassDatePickerEmits } from './components/date-picker'
export type { GlassTimePickerProps, GlassTimePickerEmits } from './components/time-picker'
export type { GlassImageProps, GlassImageEmits, GlassImageFit } from './components/image'
export type {
  GlassInfiniteScrollProps,
  GlassInfiniteScrollEmits,
} from './components/infinite-scroll'
export type {
  GlassScrollbarProps,
  GlassScrollbarEmits,
  GlassScrollbarExpose,
  GlassScrollbarVisibility,
  GlassScrollbarAxis,
  GlassScrollbarScrollPayload,
} from './components/scrollbar'
export type { GlassDrawerProps, GlassDrawerEmits, GlassDrawerSide } from './components/drawer'
export type {
  GlassMessageProps,
  GlassMessageEmits,
  GlassMessageOptions,
  GlassMessageHandle,
  GlassMessageType,
} from './components/message'
export type {
  GlassNotificationProps,
  GlassNotificationEmits,
  GlassNotificationOptions,
  GlassNotificationHandle,
  GlassNotificationType,
} from './components/notification'
export type { GlassBacktopProps } from './components/backtop'
export type { GlassLoadingProps } from './components/loading'
export type {
  GlassTableProps,
  GlassTableEmits,
  GlassTableColumn,
  GlassTableSortChange,
  GlassTableSortOrder,
} from './components/table'
export type { GlassPaginationProps, GlassPaginationEmits } from './components/pagination'
export type {
  GlassBreadcrumbProps,
  GlassBreadcrumbEmits,
  GlassBreadcrumbItem,
} from './components/breadcrumb'
export type { GlassStepsProps, GlassStepsEmits, GlassStepItem, GlassStepsStatus } from './components/steps'
export type {
  GlassDropdownProps,
  GlassDropdownEmits,
  GlassDropdownItem,
  GlassDropdownPlacement,
  GlassDropdownTrigger,
} from './components/dropdown'
export type {
  GlassMenuProps,
  GlassMenuEmits,
  GlassMenuItem,
  GlassMenuKey,
  GlassMenuMode,
  GlassMenuTrigger,
} from './components/menu'
export type { GlassTreeProps, GlassTreeEmits, GlassTreeValue } from './components/tree'
export type {
  GlassTreeSelectProps,
  GlassTreeSelectEmits,
  GlassTreeSelectValue,
} from './components/tree-select'
export type {
  GlassIconProps,
  GlassIconRegistry,
  GlassIconRegistryValue,
} from './components/icon'

const components = [
  ['GlassConfigProvider', GlassConfigProvider],
  ['GlassButton', GlassButton],
  ['GlassInput', GlassInput],
  ['GlassTextarea', GlassTextarea],
  ['GlassSwitch', GlassSwitch],
  ['GlassSelect', GlassSelect],
  ['GlassSlider', GlassSlider],
  ['GlassTag', GlassTag],
  ['GlassCard', GlassCard],
  ['GlassAlert', GlassAlert],
  ['GlassTabs', GlassTabs],
  ['GlassDialog', GlassDialog],
  ['GlassSpace', GlassSpace],
  ['GlassDivider', GlassDivider],
  ['GlassLink', GlassLink],
  ['GlassBadge', GlassBadge],
  ['GlassAvatar', GlassAvatar],
  ['GlassProgress', GlassProgress],
  ['GlassEmpty', GlassEmpty],
  ['GlassSkeleton', GlassSkeleton],
  ['GlassResult', GlassResult],
  ['GlassCheckbox', GlassCheckbox],
  ['GlassCheckboxGroup', GlassCheckboxGroup],
  ['GlassRadio', GlassRadio],
  ['GlassRadioGroup', GlassRadioGroup],
  ['GlassInputNumber', GlassInputNumber],
  ['GlassForm', GlassForm],
  ['GlassFormItem', GlassFormItem],
  ['GlassRate', GlassRate],
  ['GlassCollapse', GlassCollapse],
  ['GlassSegmented', GlassSegmented],
  ['GlassTooltip', GlassTooltip],
  ['GlassPopover', GlassPopover],
  ['GlassPopconfirm', GlassPopconfirm],
  ['GlassCarousel', GlassCarousel],
  ['GlassCarouselItem', GlassCarouselItem],
  ['GlassTimeline', GlassTimeline],
  ['GlassTimelineItem', GlassTimelineItem],
  ['GlassCalendar', GlassCalendar],
  ['GlassDatePicker', GlassDatePicker],
  ['GlassTimePicker', GlassTimePicker],
  ['GlassImage', GlassImage],
  ['GlassInfiniteScroll', GlassInfiniteScroll],
  ['GlassScrollbar', GlassScrollbar],
  ['GlassDrawer', GlassDrawer],
  ['GlassMessage', GlassMessage],
  ['GlassNotification', GlassNotification],
  ['GlassBacktop', GlassBacktop],
  ['GlassLoading', GlassLoading],
  ['GlassTable', GlassTable],
  ['GlassPagination', GlassPagination],
  ['GlassBreadcrumb', GlassBreadcrumb],
  ['GlassSteps', GlassSteps],
  ['GlassDropdown', GlassDropdown],
  ['GlassMenu', GlassMenu],
  ['GlassTree', GlassTree],
  ['GlassTreeSelect', GlassTreeSelect],
  ['GlassIcon', GlassIcon],
] as const

export interface GlassUIOptions {
  locale?: string
  theme?: GlassTheme
  size?: ComponentSize
  color?: string
}

export default {
  install(app: App, options?: GlassUIOptions) {
    for (const [name, component] of components) {
      app.component(name, component)
    }
    if (options?.theme || options?.size || options?.color) {
      app.provide(GlassConfigKey, {
        theme: computed(() => options?.theme ?? 'light'),
        size: computed(() => options?.size ?? 'default'),
        color: computed(() => options?.color),
      })
    }
    if (options?.locale) {
      void setLocale(options.locale)
    }
  },
}
