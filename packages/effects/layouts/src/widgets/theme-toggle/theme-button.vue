<script lang="ts" setup>
import { nextTick, ref, watch } from 'vue';

interface Props {
  type?: 'icon' | 'normal';
}

defineOptions({
  name: 'ThemeToggleButton',
});

const props = withDefaults(defineProps<Props>(), {
  type: 'icon',
});

const isDark = defineModel<boolean>();
const isTransitioning = ref(false);

watch(isDark, (newVal) => {
  isTransitioning.value = true;
  setTimeout(() => {
    isTransitioning.value = false;
  }, 400);
});

function toggleTheme(event: MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
  
  const target = event.target as HTMLElement;
  const checkbox = target.closest('.switch')?.querySelector('input');
  if (checkbox) {
    (checkbox as HTMLInputElement).checked = !isDark.value;
  }
  
  const isAppearanceTransition =
    document.startViewTransition &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
  if (!isAppearanceTransition) {
    isDark.value = !isDark.value;
    return;
  }
  
  const x = event.clientX;
  const y = event.clientY;
  const endRadius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  
  const transition = document.startViewTransition(async () => {
    isDark.value = !isDark.value;
    await nextTick();
  });
  
  transition.ready.then(() => {
    const clipPath = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${endRadius}px at ${x}px ${y}px)`,
    ];
    const animate = document.documentElement.animate(
      {
        clipPath: isDark.value ? [...clipPath].toReversed() : clipPath,
      },
      {
        duration: 450,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        pseudoElement: isDark.value
          ? '::view-transition-old(root)'
          : '::view-transition-new(root)',
      },
    );
    animate.onfinish = () => {
      transition.skipTransition();
    };
  });
}
</script>

<template>
  <label class="switch" @click="toggleTheme">
    <input id="input" type="checkbox" :checked="isDark" />
    <div class="slider round">
      <!-- 星星 -->
      <div class="stars">
        <svg id="star-1" class="star" viewBox="0 0 24 24">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
        </svg>
        <svg id="star-2" class="star" viewBox="0 0 24 24">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
        </svg>
        <svg id="star-3" class="star" viewBox="0 0 24 24">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
        </svg>
        <svg id="star-4" class="star" viewBox="0 0 24 24">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
        </svg>
      </div>
      
      <!-- 云朵 -->
      <div class="clouds">
        <svg id="cloud-1" class="cloud" viewBox="0 0 100 60">
          <ellipse cx="50" cy="40" rx="35" ry="18" fill="white"/>
          <ellipse cx="30" cy="35" rx="20" ry="15" fill="white"/>
          <ellipse cx="70" cy="35" rx="18" ry="14" fill="white"/>
        </svg>
        <svg id="cloud-2" class="cloud" viewBox="0 0 60 40">
          <ellipse cx="30" cy="28" rx="22" ry="12" fill="rgba(255,255,255,0.8)"/>
          <ellipse cx="15" cy="24" rx="12" ry="10" fill="rgba(255,255,255,0.8)"/>
          <ellipse cx="45" cy="24" rx="10" ry="8" fill="rgba(255,255,255,0.8)"/>
        </svg>
      </div>

      <!-- 太阳/月亮 -->
      <div class="sun-moon">
        <!-- 太阳光芒 -->
        <div class="sun-rays">
          <span v-for="i in 8" :key="i" class="ray"></span>
        </div>
        <!-- 月亮暗部 -->
        <div class="moon-shadow"></div>
      </div>
    </div>
  </label>
</template>

<style scoped>
.switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
  cursor: pointer;
}

.switch #input {
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #87CEEB;
  transition: background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 0;
  overflow: hidden;
}

.slider.round {
  border-radius: 34px;
}

/* 夜间模式背景 */
#input:checked + .slider {
  background-color: #1a1a2e;
}

.sun-moon {
  position: absolute;
  width: 26px;
  height: 26px;
  left: 4px;
  bottom: 4px;
  background-color: #FFD700;
  border-radius: 50%;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), 
              background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1),
              box-shadow 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 0 10px rgba(255, 215, 0, 0.8),
              0 0 20px rgba(255, 215, 0, 0.4);
  z-index: 2;
}

/* 夜间模式 - 月亮 */
#input:checked + .slider .sun-moon {
  transform: translateX(26px);
  background-color: #F5F5F5;
  box-shadow: 0 0 8px rgba(255, 255, 255, 0.5),
              0 0 15px rgba(255, 255, 255, 0.3);
}

/* 太阳光芒 */
.sun-rays {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.ray {
  position: absolute;
  width: 3px;
  height: 12px;
  background-color: #FFD700;
  left: 50%;
  top: -8px;
  transform-origin: center 19px;
  transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1),
              background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 0 6px rgba(255, 215, 0, 0.8);
}

.ray:nth-child(1) { transform: rotate(0deg); }
.ray:nth-child(2) { transform: rotate(45deg); }
.ray:nth-child(3) { transform: rotate(90deg); }
.ray:nth-child(4) { transform: rotate(135deg); }
.ray:nth-child(5) { transform: rotate(180deg); }
.ray:nth-child(6) { transform: rotate(225deg); }
.ray:nth-child(7) { transform: rotate(270deg); }
.ray:nth-child(8) { transform: rotate(315deg); }

/* 夜间模式隐藏太阳光芒 */
#input:checked + .slider .sun-rays {
  opacity: 0;
}

/* 月亮暗部阴影 */
.moon-shadow {
  position: absolute;
  width: 18px;
  height: 18px;
  background-color: #1a1a2e;
  border-radius: 50%;
  top: 2px;
  right: -8px;
  transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1),
              transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
}

#input:checked + .slider .moon-shadow {
  opacity: 1;
  transform: translateX(2px);
}

/* 云朵 */
.clouds {
  position: absolute;
  width: 100%;
  height: 100%;
  transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.cloud {
  position: absolute;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

#cloud-1 {
  width: 40px;
  height: 24px;
  right: 8px;
  top: 5px;
}

#cloud-2 {
  width: 28px;
  height: 18px;
  right: 4px;
  bottom: 6px;
  opacity: 0.7;
}

/* 夜间模式隐藏云朵 */
#input:checked + .slider .clouds {
  opacity: 0;
}

/* 星星 */
.stars {
  position: absolute;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

#input:checked + .slider .stars {
  opacity: 1;
}

.star {
  position: absolute;
  animation: twinkle 2s infinite cubic-bezier(0.4, 0, 0.2, 1);
  color: white;
}

#star-1 {
  width: 8px;
  height: 8px;
  top: 8px;
  left: 8px;
  animation-delay: 0s;
}

#star-2 {
  width: 5px;
  height: 5px;
  top: 18px;
  left: 12px;
  animation-delay: 0.3s;
}

#star-3 {
  width: 6px;
  height: 6px;
  top: 22px;
  left: 6px;
  animation-delay: 0.6s;
}

#star-4 {
  width: 4px;
  height: 4px;
  top: 10px;
  left: 20px;
  animation-delay: 0.9s;
}

@keyframes twinkle {
  0%, 100% {
    opacity: 0.3;
    transform: scale(0.8);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
}
</style>