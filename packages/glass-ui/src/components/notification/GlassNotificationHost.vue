<script setup lang="ts">
import GlassNotification from './GlassNotification.vue'
import { closeNotification, notifications } from './state'
</script>

<template>
  <div class="gu-notification-host">
    <TransitionGroup name="gu-notification-list">
      <GlassNotification
        v-for="item in notifications"
        :key="item.id"
        v-bind="item.options"
        @close="closeNotification(item.id)"
      />
    </TransitionGroup>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-notification-host {
  @include mix.glass-notice-host(var(--glass-z-notification), flex-end, var(--glass-space-lg));
}

.gu-notification-list-enter-active,
.gu-notification-list-leave-active {
  @include mix.glass-fade-slide-transition;
}

.gu-notification-list-enter-from,
.gu-notification-list-leave-to {
  opacity: 0;
  transform: translateX(var(--glass-space-xl));
}
</style>
