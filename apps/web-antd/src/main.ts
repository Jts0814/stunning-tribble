import { initPreferences } from '@vben/preferences';
import { unmountGlobalLoading } from '@vben/utils';
import type { App } from 'vue';
// 2. 组件名去掉 Dv 前缀，使用包实际导出的名称
import { BorderBox1, FullScreenContainer } from '@kjgl77/datav-vue3';
import '@kjgl77/datav-vue3/dist/style.css'; // 别忘了样式

import { overridesPreferences } from './preferences';

/**
 * 应用初始化完成之后再进行页面加载渲染
 */

async function initApplication() {
  // name用于指定项目唯一标识
  // 用于区分不同项目的偏好设置以及存储数据的key前缀以及其他一些需要隔离的数据
  const env = import.meta.env.PROD ? 'prod' : 'dev';
  const appVersion = import.meta.env.VITE_APP_VERSION;
  const namespace = `${import.meta.env.VITE_APP_NAMESPACE}-${appVersion}-${env}`;

  // app偏好设置初始化
  await initPreferences({
    namespace,
    overrides: overridesPreferences,
  });

  // 启动应用并挂载
  // vue应用主要逻辑及视图
  const { bootstrap } = await import('./bootstrap');
  await bootstrap(namespace);

  // 移除并销毁loading
  unmountGlobalLoading();
}

initApplication();
export function setupDataV(app: App) {
  // 3. 注册时也用正确的组件名
  app.component('BorderBox1', BorderBox1);
  app.component('FullScreenContainer', FullScreenContainer);
}
