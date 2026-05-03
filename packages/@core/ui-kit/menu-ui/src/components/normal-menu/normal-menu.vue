<script setup lang="ts">
import type { MenuRecordRaw } from '@vben-core/typings';

import type { NormalMenuProps } from './normal-menu';

import { useNamespace } from '@vben-core/composables';
import { VbenIcon } from '@vben-core/shadcn-ui';

interface Props extends NormalMenuProps {}

defineOptions({
  name: 'NormalMenu',
});

const props = withDefaults(defineProps<Props>(), {
  activePath: '',
  collapse: false,
  menus: () => [],
  theme: 'dark',
});

const emit = defineEmits<{
  enter: [MenuRecordRaw];
  select: [MenuRecordRaw];
}>();

const { b, e, is } = useNamespace('normal-menu');

function menuIcon(menu: MenuRecordRaw) {
  return props.activePath === menu.path
    ? menu.activeIcon || menu.icon
    : menu.icon;
}
</script>

<template>
  <ul
    :class="[
      theme,
      b(),
      is('collapse', collapse),
      is(theme, true),
      is('rounded', rounded),
    ]"
    class="relative"
  >
    <template v-for="menu in menus" :key="menu.path">
      <li
        :class="[e('item'), is('active', activePath === menu.path)]"
        @click="() => emit('select', menu)"
        @mouseenter="() => emit('enter', menu)"
      >
        <VbenIcon :class="e('icon')" :icon="menuIcon(menu)" fallback />

        <span :class="e('name')" class="truncate"> {{ menu.name }}</span>
      </li>
    </template>
  </ul>
</template>
<style lang="scss" scoped>
$namespace: vben;

.#{$namespace}-normal-menu {
  --menu-item-margin-y: 8px;
  --menu-item-margin-x: 8px;
  --menu-item-padding-y: 14px;
  --menu-item-padding-x: 24px;
  --menu-item-radius: 50px;

  height: calc(100% - 4px);

  &.is-rounded {
    --menu-item-radius: 50px;
    --menu-item-margin-x: 8px;
  }

  &.is-dark {
    .#{$namespace}-normal-menu__item {
      @apply text-foreground/80;

      &:not(.is-active):hover {
        @apply text-foreground;
      }

      &.is-active {
        .#{$namespace}-normal-menu__name,
        .#{$namespace}-normal-menu__icon {
          @apply text-foreground;
        }
      }
    }
  }

  &.is-collapse {
    .#{$namespace}-normal-menu__name {
      width: 0;
      height: 0;
      margin-top: 0;
      overflow: hidden;
      opacity: 0;
    }

    .#{$namespace}-normal-menu__icon {
      font-size: calc(var(--font-size-base, 16px) * 1.25);
    }
  }

  &__item {
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 12px;
    padding: var(--menu-item-padding-y) var(--menu-item-padding-x);
    margin: var(--menu-item-margin-y) var(--menu-item-margin-x);
    color: hsl(var(--foreground) / 70%);
    cursor: pointer;
    border-radius: var(--menu-item-radius);
    background-color: white;
    box-shadow: rgb(0 0 0 / 5%) 0 0 8px;
    border: 0;
    letter-spacing: 1px;
    transition: all 0.5s ease;

    &.is-active {
      background-color: hsl(261deg 80% 48%);
      box-shadow: rgb(93 24 220) 0px 7px 29px 0px;

      .#{$namespace}-normal-menu__name,
      .#{$namespace}-normal-menu__icon {
        color: hsl(0, 0%, 100%);
        letter-spacing: 3px;
      }
    }

    &:not(.is-active):hover {
      background-color: hsl(261deg 80% 48%);
      color: hsl(0, 0%, 100%);
      box-shadow: rgb(93 24 220) 0px 7px 29px 0px;
      letter-spacing: 3px;

      .#{$namespace}-normal-menu__name,
      .#{$namespace}-normal-menu__icon {
        color: hsl(0, 0%, 100%);
        letter-spacing: 3px;
      }
    }

    &:active {
      transform: translateY(3px);
      transition: 100ms;
    }
  }

  &__icon {
    max-height: 20px;
    font-size: calc(var(--font-size-base, 16px) * 1.25);
    transition: all 0.25s ease;
  }

  &__name {
    margin-top: 0;
    margin-bottom: 0;
    font-size: calc(var(--font-size-base, 16px) * 0.875);
    font-weight: 500;
    text-transform: uppercase;
    transition: all 0.5s ease;
  }
}
</style>
