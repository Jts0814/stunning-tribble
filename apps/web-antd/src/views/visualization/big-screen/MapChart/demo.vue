<template>
  <div ref="chartRef" class="map-container"></div>
</template>

<script setup>
import { ref, onMounted, nextTick, onUnmounted } from 'vue'
import * as echarts from 'echarts'

// 🔥 直接导入你本地的 石家庄 JSON 文件（绝对正确）
// 🔥 直接导入本地 JSON 文件（最稳定）
// ../../ 表示向上跳转三级目录，分别跳出 MapChart、big-screen、visualization 文件夹
import gao from '../../../../assets/gao/shijiaz.json'

const chartRef = ref(null)
let myChart = null

// 石家庄各区县数据
const data = [
  { name: '长安区', value: 160 },
  { name: '桥西区', value: 180 },
  { name: '藁城区', value: 180 },
  { name: '新华区', value: 140 },
  { name: '裕华区', value: 190 },
  { name: '桥城区', value: 120 },
  { name: '鹿泉区', value: 100 },
  { name: '栾城区', value: 90 },
  { name: '正定县', value: 130 },
  { name: '井陉县', value: 70 },
   { name: '井陉矿区', value: 20 },
  { name: '晋州市', value: 85 },
  { name: '新乐市', value: 75 },
  { name: '灵寿县', value: 60 },
  { name: '高邑县', value: 55 },
  { name: '深泽县', value: 50 },
  { name: '赞皇县', value: 45 },
  { name: '平山县', value: 70 },
  { name: '元氏县', value: 65 },
  { name: '赵县', value: 68 },
  { name: '桥城区', value: 120 },
  { name: '无极县', value: 185 },
  { name: '辛集市', value: 85 },
   { name: '行唐县', value: 85 },


]

onMounted(async () => {
  await nextTick()

  setTimeout(() => {
    if (!chartRef.value) return

    // 注册地图（使用你本地 JSON）
    echarts.registerMap('shijiazhuang', gao)

    // 初始化图表
    myChart = echarts.init(chartRef.value)
    const option = {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        formatter: '{b}<br/>热度：{c}',
        textStyle: { color: '#fff' },
        backgroundColor: 'rgba(0,0,0,0.7)',
        borderColor: '#00f0ff',
      },
      visualMap: {
        min: 0,
        max: 200,
        left: 'left',
        bottom: 20,
        text: ['高热度', '低热度'],
        textStyle: { color: '#ccc' },
        inRange: { color: ['#122747', '#1d5f99', '#269fec', '#00f0ff'] },
      },
      series: [{
        type: 'map',
        map: 'shijiazhuang', // 必须和注册名一致
        roam: true,
        zoom: 1.15,
        label: { show: true, color: '#fff', fontSize: 12 },
        itemStyle: { areaColor: '#122747', borderColor: '#00f0ff', borderWidth: 1 },
        emphasis: { itemStyle: { areaColor: '#ff9900' } },
        data: data
      }]
    }

    myChart.setOption(option)
    window.addEventListener('resize', () => myChart.resize())
  }, 300)
})

onUnmounted(() => {
  myChart?.dispose()
  window.removeEventListener('resize', () => myChart?.resize())
})
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  min-height: 500px;
}
</style>
