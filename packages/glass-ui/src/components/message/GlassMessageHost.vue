<script setup lang="ts">
import GlassMessage from './GlassMessage.vue'
import { closeMessage, messages } from './state'
</script>

<template>
  <div class="gu-message-host">
    <TransitionGroup name="gu-message-list">
      <GlassMessage
        v-for="item in messages"
        :key="item.id"
        v-bind="item.options"
        @close="closeMessage(item.id)"
      />
    </TransitionGroup>
  </div>
</template>

<style lang="scss" scoped>
@use '../../styles/mixins.scss' as mix;

.gu-message-host {
  @include mix.glass-notice-host(var(--glass-z-message), center, auto, 50%, translateX(-50%));
}

.gu-message-list-enter-active,
.gu-message-list-leave-active {
  @include mix.glass-fade-slide-transition;
}

.gu-message-list-enter-from,
.gu-message-list-leave-to {
  opacity: 0;
  transform: translateY(calc(-1 * var(--glass-space-md)));
}
</style>
