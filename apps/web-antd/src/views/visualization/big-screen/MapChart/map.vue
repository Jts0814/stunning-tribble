<template>
  <div ref="chartRef" class="map-container"></div>
</template>

<script setup>
import { ref, onMounted, nextTick, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

// 导入你本地的石家庄 JSON
import gao from '../../../../assets/gao/shijiaz.json'

const chartRef = ref(null)
let myChart = null

// 主题状态
const isThemeB = ref(localStorage.getItem('bigScreenTheme') === 'themeB')

// 监听主题变化
const handleThemeChange = (e) => {
  isThemeB.value = e.detail === 'themeB'
  updateChartTheme()
}

const handleStorageChange = (e) => {
  if (e.key === 'bigScreenTheme') {
    isThemeB.value = e.newValue === 'themeB'
    updateChartTheme()
  }
}

// 更新地图主题
const updateChartTheme = () => {
  if (!myChart) return

  const option = myChart.getOption()

  if (isThemeB.value) {
    // 蓝绿主题：外围浅中心深渐变（偏黑蓝紫）
    option.visualMap[0].textStyle.color = '#00FFFF'
    option.visualMap[0].inRange.color = ['#E0FFFF', '#7FFFD4', '#40E0D0', '#2F4F4F', '#1A1A2E']
    option.geo[0].itemStyle.areaColor = '#40E0D0'
    option.geo[0].itemStyle.borderColor = '#00FFFF'
    option.geo[0].itemStyle.shadowColor = 'rgba(0,255,255,0.5)'
    option.geo[0].label.color = '#00FFFF'
    option.geo[0].emphasis.itemStyle.areaColor = '#1A1A2E'
  } else {
    // 橙色主题：保持原有配置
    option.visualMap[0].textStyle.color = '#fff'
    option.visualMap[0].inRange.color = ['#122747', '#1d5f99', '#269fec', '#00f0ff']
    option.geo[0].itemStyle.areaColor = '#122747'
    option.geo[0].itemStyle.borderColor = '#00f0ff'
    option.geo[0].itemStyle.shadowColor = 'rgba(0,240,255,0.5)'
    option.geo[0].label.color = '#fff'
    option.geo[0].emphasis.itemStyle.areaColor = '#ff9900'
  }

  myChart.setOption(option)
}

// 石家庄区县数据
const data = [
  { name: '长安区', value: 160 },
  { name: '桥西区', value: 180 },
  { name: '新华区', value: 140 },
  { name: '裕华区', value: 190 },
  { name: '藁城区', value: 120 },
  { name: '鹿泉区', value: 100 },
  { name: '栾城区', value: 90 },
  { name: '正定县', value: 130 },
  { name: '井陉县', value: 70 },
  { name: '晋州市', value: 85 },
  { name: '新乐市', value: 75 },
  { name: '灵寿县', value: 60 },
  { name: '高邑县', value: 55 },
  { name: '深泽县', value: 50 },
  { name: '赞皇县', value: 45 },
  { name: '平山县', value: 70 },
  { name: '元氏县', value: 65 },
  { name: '赵县', value: 68 },
  { name: '无极县', value: 62 },
  { name: '辛集市', value: 72 },
  { name: '井陉矿区', value: 30 },
  { name: '行唐县', value: 55 },
]

// 🔥 飞线起点：藁城区到所有区县（坐标与 effectScatter 点位一致）
const linesData = [
  // 到其他区县
  { fromName: '藁城区', toName: '裕华区', coords: [[114.71, 38.04], [114.52, 38.01]] },
  { fromName: '藁城区', toName: '鹿泉区', coords: [[114.71, 38.04], [114.32, 38.09]] },
  { fromName: '藁城区', toName: '正定县', coords: [[114.71, 38.04], [114.57, 38.15]] },
  { fromName: '藁城区', toName: '栾城区', coords: [[114.71, 38.04], [114.65, 37.90]] },
  { fromName: '藁城区', toName: '晋州市', coords: [[114.71, 38.04], [115.05, 38.03]] },
  { fromName: '藁城区', toName: '新乐市', coords: [[114.71, 38.04], [114.68, 38.35]] },
  { fromName: '藁城区', toName: '无极县', coords: [[114.71, 38.04], [114.98, 38.18]] },
  { fromName: '藁城区', toName: '灵寿县', coords: [[114.71, 38.04], [114.38, 38.31]] },
  { fromName: '藁城区', toName: '长安区', coords: [[114.71, 38.04], [114.55, 38.05]] },
  { fromName: '藁城区', toName: '桥西区', coords: [[114.71, 38.04], [114.48, 38.03]] },
  { fromName: '藁城区', toName: '新华区', coords: [[114.71, 38.04], [114.46, 38.06]] },
  { fromName: '藁城区', toName: '井陉县', coords: [[114.71, 38.04], [114.15, 38.03]] },
  { fromName: '藁城区', toName: '高邑县', coords: [[114.71, 38.04], [114.60, 37.60]] },
  { fromName: '藁城区', toName: '深泽县', coords: [[114.71, 38.04], [115.20, 38.18]] },
  { fromName: '藁城区', toName: '赞皇县', coords: [[114.71, 38.04], [114.38, 37.65]] },
  { fromName: '藁城区', toName: '平山县', coords: [[114.71, 38.04], [114.20, 38.25]] },
  { fromName: '藁城区', toName: '元氏县', coords: [[114.71, 38.04], [114.52, 37.75]] },
  { fromName: '藁城区', toName: '赵县', coords: [[114.71, 38.04], [114.78, 37.75]] },
  { fromName: '藁城区', toName: '辛集市', coords: [[114.71, 38.04], [115.22, 37.92]] },
  { fromName: '藁城区', toName: '井陉矿区', coords: [[114.71, 38.04], [114.05, 38.08]] },
  { fromName: '藁城区', toName: '行唐县', coords: [[114.71, 38.04], [114.55, 38.45]] },
]

onMounted(async () => {
  await nextTick()
  setTimeout(() => {
    if (!chartRef.value) return
    echarts.registerMap('shijiazhuang', gao)

    myChart = echarts.init(chartRef.value)
    const option = {
      backgroundColor: 'transparent',
      tooltip: { trigger: 'item', formatter: '{b}<br/>热度：{c}' },
      visualMap: {
        min: 0, max: 200,
        left: 'left',
        bottom: 20,
        text: ['高热度', '低热度'],
        textStyle: { color: '#fff' },
        inRange: { color: ['#122747', '#1d5f99', '#269fec', '#00f0ff'] },
        seriesIndex: 0
      },
      // 🔥 强立体效果（阴影 + 发光边框 + 下凹/凸起）
      geo: {
        map: 'shijiazhuang',
        roam: 'move',
        zoom: 1.15,
        label: { show: true, color: '#fff', fontSize: 12 },
        itemStyle: {
          areaColor: '#122747',
          borderColor: '#00f0ff',
          borderWidth: 2,
          shadowBlur: 15,
          shadowColor: 'rgba(0,240,255,0.5)', // 立体阴影
          shadowOffsetX: 0,
          shadowOffsetY: 2
        },
        emphasis: { itemStyle: { areaColor: '#ff9900' } }
      },
      series: [
        {
          type: 'map',
          geoIndex: 0,
          data: data
        },
        // 🔥 动态飞线（流动效果）
        {
          type: 'lines',
          zlevel: 3,
          coordinateSystem: 'geo',
          effect: {
            show: true,
            period: 4,
            trailLength: 0.8,
            symbol: 'circle',
            symbolSize: 6,
            color: '#ffd700'
          },
          lineStyle: {
            color: '#ffd700',
            width: 2,
            opacity: 0.8,
            curveness: 0.3
          },
          data: linesData
        },
        // 🔥 飞线流动光点
        {
          type: 'lines',
          zlevel: 4,
          coordinateSystem: 'geo',
          effect: {
            show: true,
            period: 4,
            trailLength: 0.5,
            symbol: 'circle',
            symbolSize: 4,
            color: '#fff'
          },
          lineStyle: {
            color: '#fff',
            width: 1,
            opacity: 0.9,
            curveness: 0.3
          },
          data: linesData
        },
        // 🔥 目的地红色光点
        {
          type: 'effectScatter',
          coordinateSystem: 'geo',
          zlevel: 4,
          symbolSize: 5,
          showEffectOn: 'render',
          visualMap: false,
          rippleEffect: {
            brushType: 'stroke',
            scale: 5,
            period: 3,
            color: '#ff0000'
          },
          itemStyle: {
            color: '#ff0000',
            shadowBlur: 20,
            shadowColor: '#ff0000'
          },
          emphasis: {
            scale: true
          },
          tooltip: {
            show: true,
            formatter: function(params) {
              return params.name + '<br/>坐标: [' + params.value[0].toFixed(2) + ', ' + params.value[1].toFixed(2) + ']';
            }
          },
          data: [
            { name: '藁城区', value: [114.71, 38.04, 120] },
            { name: '裕华区', value: [114.52, 38.01, 190] },
            { name: '长安区', value: [114.55, 38.05, 160] },
            { name: '桥西区', value: [114.48, 38.03, 180] },
            { name: '新华区', value: [114.46, 38.06, 140] },
            { name: '鹿泉区', value: [114.32, 38.09, 100] },
            { name: '栾城区', value: [114.65, 37.90, 90] },
            { name: '正定县', value: [114.57, 38.15, 130] },
            { name: '井陉县', value: [114.15, 38.03, 70] },
            { name: '晋州市', value: [115.05, 38.03, 85] },
            { name: '新乐市', value: [114.68, 38.35, 75] },
            { name: '灵寿县', value: [114.38, 38.31, 60] },
            { name: '高邑县', value: [114.60, 37.60, 55] },
            { name: '深泽县', value: [115.20, 38.18, 50] },
            { name: '赞皇县', value: [114.38, 37.65, 45] },
            { name: '平山县', value: [114.20, 38.25, 70] },
            { name: '元氏县', value: [114.52, 37.75, 65] },
            { name: '赵县', value: [114.78, 37.75, 68] },
            { name: '无极县', value: [114.98, 38.18, 62] },
            { name: '辛集市', value: [115.22, 37.92, 72] },
            { name: '井陉矿区', value: [114.05, 38.08, 30] },
            { name: '行唐县', value: [114.55, 38.45, 55] }
          ]
        },
        // 🔥 伪 3D 柱状凸起（显示热度高度）
        {
          type: 'scatter',
          coordinateSystem: 'geo',
          symbolSize: 0,
          data: data.map(item => ({
            name: item.name,
            value: [null, null, item.value / 5]
          })),
          itemStyle: { color: '#00f0ff' }
        }
      ]
    }

    myChart.setOption(option)
    window.addEventListener('resize', () => myChart.resize())

    // 监听主题变化
    window.addEventListener('bigScreenThemeChange', handleThemeChange)
    window.addEventListener('storage', handleStorageChange)

    // 根据当前主题初始化颜色
    if (isThemeB.value) {
      updateChartTheme()
    }
  }, 300)
})

onUnmounted(() => {
  myChart?.dispose()
  window.removeEventListener('resize', () => myChart.resize())
  window.removeEventListener('bigScreenThemeChange', handleThemeChange)
  window.removeEventListener('storage', handleStorageChange)
})
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  min-height: 600px;
}
</style>
