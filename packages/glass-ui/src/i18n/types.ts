export type GlassLocale = 'zh-CN' | 'en-US' | (string & {})

export interface GlassDictionary {
  common: {
    loading: string
    empty: string
    confirm: string
    cancel: string
  }
  input: {
    placeholder: string
    clear: string
    showPassword: string
    hidePassword: string
  }
  textarea: {
    placeholder: string
    clear: string
  }
  datePicker: {
    placeholder: string
    clear: string
  }
  timePicker: {
    placeholder: string
    clear: string
    now: string
    hour: string
    minute: string
    second: string
  }
  select: {
    placeholder: string
    clear: string
    noData: string
  }
  switch: {
    toggle: string
  }
  tag: {
    close: string
  }
  alert: {
    defaultTitle: string
    close: string
  }
  dialog: {
    title: string
    close: string
  }
  inputNumber: {
    label: string
    increase: string
    decrease: string
    clear: string
  }
  rate: {
    label: string
    star: string
  }
  collapse: {
    expand: string
    collapse: string
  }
  drawer: {
    title: string
    close: string
  }
  notification: {
    close: string
  }
  message: {
    close: string
  }
  backtop: {
    label: string
  }
  table: {
    sortAsc: string
    sortDesc: string
    clearSort: string
    selectAll: string
    selectRow: string
  }
  tree: {
    label: string
    expand: string
    collapse: string
  }
  slider: {
    label: string
  }
  progress: {
    label: string
  }
  pagination: {
    label: string
    total: string
    prev: string
    next: string
    more: string
    page: string
  }
  breadcrumb: {
    label: string
  }
  steps: {
    label: string
  }
  menu: {
    label: string
  }
  form: {
    required: string
    invalid: string
  }
  segmented: {
    label: string
  }
  result: {
    title: string
  }
  carousel: {
    label: string
    prev: string
    next: string
    goTo: string
  }
  image: {
    loadError: string
    preview: string
    close: string
    prev: string
    next: string
  }
  tabs: {
    add: string
    close: string
    newTab: string
  }
  calendar: {
    label: string
    prevMonth: string
    nextMonth: string
    prevYear: string
    nextYear: string
    prevDecade: string
    nextDecade: string
    selectYear: string
    selectMonth: string
    today: string
  }
  infiniteScroll: {
    loading: string
    finished: string
  }
}
