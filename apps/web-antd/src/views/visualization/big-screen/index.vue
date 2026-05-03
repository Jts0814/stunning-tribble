<template>
  <div class="screen-container" :class="{ 'theme-b': isThemeB }">
    <!-- 背景光效 -->
    <div class="bg-effects">
      <div class="light-beam left"></div>
      <div class="light-beam right"></div>
      <div class="center-glow"></div>
    </div>

    <!-- 蓝绿主题科技粒子 -->
    <div v-if="isThemeB" class="tech-particles">
      <div v-for="(style, index) in particleStyles" :key="index" class="particle" :style="style"></div>
    </div>

    <!-- 顶部标题 -->
    <div class="header">
      <div class="title-decoration left">
        <div class="deco-line"></div>
        <div class="deco-dot"></div>
      </div>
      <h1 class="main-title">石信工校园舆情监控大屏</h1>
      <div class="title-decoration right">
        <div class="deco-dot"></div>
        <div class="deco-line"></div>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 左侧栏 -->
      <div class="left-section">
        <!-- 实时舆情数 -->
        <div class="data-card">
          <div class="card-header">
            <span class="card-icon">📊</span>
            <span class="card-title">实时舆情数</span>
          </div>
          <div class="big-number">{{ realTimeCount.toLocaleString() }}</div>
          <div class="number-bar">
            <div class="bar-fill" :style="{ width: realTimeBarWidth + '%' }"></div>
          </div>
        </div>

        <!-- 敏感舆情 -->
        <div class="data-card">
          <div class="card-header">
            <span class="card-icon">⚠️</span>
            <span class="card-title">敏感舆情</span>
          </div>
          <div class="big-number orange">{{ sensitiveCount.toLocaleString() }}</div>
          <div class="number-bar orange">
            <div class="bar-fill" :style="{ width: sensitiveBarWidth + '%' }"></div>
          </div>
        </div>

        <!-- 舆情来源排行 -->
        <div class="chart-card">
          <div class="card-header">
            <span class="card-icon">📈</span>
            <span class="card-title">舆情来源排行</span>
          </div>
          <div class="bar-chart">
            <div v-for="(item, index) in sourceRank" :key="index" class="bar-item">
              <span class="bar-label">{{ item.name }}</span>
              <div class="bar-track">
                <div class="bar-fill gradient" :style="{ width: item.width + '%' }"></div>
              </div>
              <span class="bar-value">{{ item.value.toLocaleString() }}</span>
            </div>
          </div>
        </div>

        <!-- 24小时舆情趋势 -->
        <div class="chart-card">
          <div class="card-header">
            <span class="card-icon">📉</span>
            <span class="card-title">24小时舆情趋势</span>
          </div>
          <div class="line-chart">
            <svg viewBox="0 0 300 100" class="chart-svg">
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style="stop-color:#ff9500;stop-opacity:0.8" />
                  <stop offset="100%" style="stop-color:#ff9500;stop-opacity:0" />
                </linearGradient>
              </defs>
              <path d="M0,80 Q30,70 50,60 T100,50 T150,45 T200,55 T250,40 T300,30" 
                    fill="none" stroke="#ff9500" stroke-width="2"/>
              <path d="M0,80 Q30,70 50,60 T100,50 T150,45 T200,55 T250,40 T300,30 L300,100 L0,100 Z" 
                    fill="url(#lineGradient)" opacity="0.3"/>
              <circle cx="50" cy="60" r="3" fill="#ff9500"/>
              <circle cx="100" cy="50" r="3" fill="#ff9500"/>
              <circle cx="150" cy="45" r="3" fill="#ff9500"/>
              <circle cx="200" cy="55" r="3" fill="#ff9500"/>
              <circle cx="250" cy="40" r="3" fill="#ff9500"/>
            </svg>
            <div class="chart-labels">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>24:00</span>
            </div>
          </div>
        </div>

        <!-- 热门关键字 -->
        <div class="keywords-card">
          <div class="card-header">
            <span class="card-icon">🔥</span>
            <span class="card-title">热门关键字</span>
          </div>
          <div class="keywords-cloud">
            <span class="keyword large">期末考试</span>
            <span class="keyword medium">食堂</span>
            <span class="keyword small">宿舍</span>
            <span class="keyword large">选课</span>
            <span class="keyword medium">图书馆</span>
            <span class="keyword small">快递</span>
            <span class="keyword medium">社团</span>
            <span class="keyword large">校园网</span>
            <span class="keyword small">空调</span>
            <span class="keyword medium">停水</span>
            <span class="keyword small">占座</span>
            <span class="keyword medium">维修</span>
          </div>
        </div>
      </div>

      <!-- 中间区域 -->
      <div class="center-section">
        <div class="center-display">
          <div class="time-display">{{ currentTime }}</div>
          <div class="center-label">累计监测舆情总量</div>
          <div class="center-number">{{ totalCount.toLocaleString() }}</div>
          <div class="center-sub">
            <span class="sub-label">处理率：</span>
            <span class="sub-value">{{ handleRate }}%</span>
          </div>
        </div>

        <!-- 舆情热力地图 -->
        <div class="map-card">
          <div class="map-title">校园舆情地域分布热力图</div>
          <div class="map-container">
             <MapChart />
            <!-- <svg viewBox="0 0 400 300" class="map-svg"> -->
              <!-- <defs>
                <radialGradient id="heat1" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" style="stop-color:#ff6b35;stop-opacity:0.9" />
                  <stop offset="100%" style="stop-color:#ff6b35;stop-opacity:0" />
                </radialGradient>
                <radialGradient id="heat2" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" style="stop-color:#ff9500;stop-opacity:0.8" />
                  <stop offset="100%" style="stop-color:#ff9500;stop-opacity:0" />
                </radialGradient>
                <radialGradient id="heat3" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" style="stop-color:#ffd700;stop-opacity:0.7" />
                  <stop offset="100%" style="stop-color:#ffd700;stop-opacity:0" />
                </radialGradient>
              </defs> -->
              <!-- 地图轮廓 -->
              <!-- <path d="M100,80 L150,70 L200,65 L250,70 L300,85 L340,110 L360,150 L355,190 L340,220 L300,240 L250,250 L200,255 L150,250 L110,230 L80,200 L70,160 L75,120 L85,90 Z" 
                    fill="rgba(255,107,53,0.1)" stroke="#ff6b35" stroke-width="1.5"/> -->
              <!-- 热力点 -->
              <!-- <circle cx="200" cy="150" r="35" fill="url(#heat1)" class="pulse"/>
              <circle cx="280" cy="120" r="28" fill="url(#heat2)" class="pulse" style="animation-delay: 0.5s"/>
              <circle cx="150" cy="180" r="25" fill="url(#heat2)" class="pulse" style="animation-delay: 1s"/>
              <circle cx="320" cy="170" r="22" fill="url(#heat3)" class="pulse" style="animation-delay: 1.5s"/>
              <circle cx="120" cy="130" r="20" fill="url(#heat3)" class="pulse" style="animation-delay: 2s"/> -->
            <!-- </svg> -->
          </div>
        </div>
      </div>

      <!-- 右侧栏 -->
      <div class="right-section">
        <!-- 情感分析占比 -->
        <div class="gauge-card">
          <div class="card-header">
            <span class="card-icon">🎯</span>
            <span class="card-title">情感分析占比</span>
          </div>
          <div class="gauge-container">
            <div class="gauge-circle">
              <svg viewBox="0 0 100 100" class="gauge-svg">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="8"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#ff9500" stroke-width="8" 
                        stroke-dasharray="188.5" stroke-dashoffset="50" stroke-linecap="round"
                        transform="rotate(-90 50 50)"/>
              </svg>
              <div class="gauge-value">73.2%</div>
              <div class="gauge-label">正面情绪</div>
            </div>
          </div>
          <div class="gauge-legend">
            <div class="legend-row">
              <span class="dot orange"></span>
              <span>正面情绪</span>
              <span class="percent">73.2%</span>
            </div>
            <div class="legend-row">
              <span class="dot yellow"></span>
              <span>中性情绪</span>
              <span class="percent">18.5%</span>
            </div>
            <div class="legend-row">
              <span class="dot red"></span>
              <span>负面情绪</span>
              <span class="percent">8.3%</span>
            </div>
          </div>
        </div>

        <!-- 实时预警 -->
        <div class="list-card">
          <div class="card-header">
            <span class="card-icon">🔔</span>
            <span class="card-title">实时预警</span>
          </div>
          <div class="warning-list">
            <div v-for="(item, index) in warningList" :key="index" class="warning-item" :class="item.level">
              <span class="warning-time">{{ item.time }}</span>
              <span class="warning-text">{{ item.text }}</span>
              <span class="warning-tag">{{ item.tag }}</span>
            </div>
          </div>
        </div>

        <!-- 热门话题TOP5 -->
        <div class="rank-card">
          <div class="card-header">
            <span class="card-icon">🔥</span>
            <span class="card-title">热门话题TOP5</span>
          </div>
          <div class="rank-list">
            <div v-for="(item, index) in hotTopics" :key="index" class="rank-item">
              <span class="rank-num" :class="{ top: index < 3 }">{{ index + 1 }}</span>
              <span class="rank-name">{{ item.name }}</span>
              <div class="rank-bar">
                <div class="rank-fill" :style="{ width: item.width + '%' }"></div>
              </div>
              <span class="rank-count">{{ item.count }}万</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.screen-container {
  width: 100%;
  height: 96vh;
  background: linear-gradient(180deg, #0a0a0f 0%, #1a1a2e 50%, #0f0f1a 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* 背景光效 */
.bg-effects {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.light-beam {
  position: absolute;
  top: -50%;
  width: 200px;
  height: 200%;
  background: linear-gradient(90deg, transparent, rgba(255,149,0,0.1), transparent);
  transform: rotate(15deg);
}

.light-beam.left {
  left: 10%;
  animation: beamMove 8s infinite;
}

.light-beam.right {
  right: 10%;
  transform: rotate(-15deg);
  animation: beamMove 8s infinite reverse;
}

.center-glow {
  position: absolute;
  top: 20%;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 400px;
  background: radial-gradient(ellipse, rgba(255,107,53,0.15) 0%, transparent 70%);
  pointer-events: none;
}

@keyframes beamMove {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.6; }
}

/* 顶部标题 */
.header {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 40px;
  position: relative;
  z-index: 10;
}

.title-decoration {
  display: flex;
  align-items: center;
  gap: 10px;
}

.deco-line {
  width: 150px;
  height: 2px;
  background: linear-gradient(90deg, transparent, #ff9500, #ff6b35);
}

.title-decoration.right .deco-line {
  background: linear-gradient(90deg, #ff6b35, #ff9500, transparent);
}

.deco-dot {
  width: 8px;
  height: 8px;
  background: #ff9500;
  border-radius: 50%;
  box-shadow: 0 0 10px #ff9500;
}

.main-title {
  font-size: 2.5rem;
  font-weight: bold;
  background: linear-gradient(180deg, #fff 0%, #ff9500 50%, #ff6b35 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 30px;
  text-shadow: 0 0 30px rgba(255,149,0,0.5);
  letter-spacing: 4px;
}

/* 主内容区 */
.main-content {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  gap: 20px;
  padding: 0 30px 20px;
  position: relative;
  z-index: 10;
}

/* 左右栏通用样式 */
.left-section,
.right-section {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

/* 卡片通用样式 */
.data-card,
.chart-card,
.gauge-card,
.list-card,
.rank-card,
.keywords-card {
  background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(255,149,0,0.2);
  border-radius: 12px;
  padding: 15px;
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;
}
.keywords-card {
  min-height: 100px;
}

.rank-card {
  min-height: 295px;
}
.data-card::before,
.chart-card::before,
.gauge-card::before,
.list-card::before,
.rank-card::before,
.keywords-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #ff9500, transparent);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.card-icon {
  font-size: 1.1rem;
}

.card-title {
  font-size: 0.95rem;
  color: #ff9500;
  font-weight: 600;
}

/* 大数据展示 */
.big-number {
  font-size: 2.2rem;
  font-weight: bold;
  color: #ff9500;
  text-shadow: 0 0 20px rgba(255,149,0,0.5);
  margin-bottom: 8px;
}

.big-number.orange {
  color: #ff6b35;
  text-shadow: 0 0 20px rgba(255,107,53,0.5);
}

.number-bar {
  height: 6px;
  background: rgba(255,255,255,0.1);
  border-radius: 3px;
  overflow: hidden;
}

.number-bar.orange .bar-fill {
  background: linear-gradient(90deg, #ff6b35, #ff9500);
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #ff9500, #ffd700);
  border-radius: 3px;
  transition: width 1s ease;
}

/* 柱状图 */
.bar-chart {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bar-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.bar-label {
  width: 50px;
  font-size: 0.8rem;
  color: rgba(255,255,255,0.7);
}

.bar-track {
  flex: 1;
  height: 8px;
  background: rgba(255,255,255,0.1);
  border-radius: 4px;
  overflow: hidden;
}

.bar-fill.gradient {
  background: linear-gradient(90deg, #ff6b35, #ff9500, #ffd700);
}

.bar-value {
  width: 50px;
  font-size: 0.8rem;
  color: #ff9500;
  text-align: right;
}

/* 折线图 */
.line-chart {
  padding: 10px 0;
}

.chart-svg {
  width: 100%;
  height: 80px;
}

.chart-labels {
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
  font-size: 0.7rem;
  color: rgba(255,255,255,0.5);
}

/* 热门关键字 */
.keywords-card {
  flex: 1;
  min-height: 0;
  max-height: 180px;
  overflow: hidden;
}

.keywords-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 5px;
  align-content: flex-start;
  overflow-y: auto;
  max-height: calc(100% - 40px);
}

.keyword {
  padding: 4px 10px;
  border-radius: 20px;
  background: rgba(255,149,0,0.1);
  border: 1px solid rgba(255,149,0,0.3);
  color: #ff9500;
  font-size: 0.8rem;
  transition: all 0.3s ease;
  cursor: pointer;
}

.keyword:hover {
  background: rgba(255,149,0,0.2);
  border-color: #ff9500;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255,149,0,0.3);
}

.keyword.large {
  font-size: 0.95rem;
  padding: 6px 14px;
  background: rgba(255,149,0,0.15);
  font-weight: bold;
}

.keyword.medium {
  font-size: 0.95rem;
  padding: 7px 16px;
}

.keyword.small {
  font-size: 0.8rem;
  padding: 5px 12px;
  opacity: 0.8;
}

/* 中间区域 */
.center-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.center-display {
  text-align: center;
  padding: 20px;
  background: linear-gradient(135deg, rgba(255,107,53,0.1) 0%, rgba(255,149,0,0.1) 100%);
  border: 1px solid rgba(255,149,0,0.3);
  border-radius: 16px;
  position: relative;
}

.center-display::before {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: 18px;
  background: linear-gradient(45deg, #ff6b35, #ff9500, #ffd700, #ff9500, #ff6b35);
  z-index: -1;
  opacity: 0.5;
}

.time-display {
  font-size: 0.9rem;
  color: rgba(255,255,255,0.6);
  margin-bottom: 10px;
}

.center-label {
  font-size: 1rem;
  color: rgba(255,255,255,0.8);
  margin-bottom: 15px;
}

.center-number {
  font-size: 3.5rem;
  font-weight: bold;
  background: linear-gradient(180deg, #fff 0%, #ff9500 50%, #ff6b35 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 40px rgba(255,149,0,0.5);
  margin-bottom: 10px;
}

.center-sub {
  font-size: 0.9rem;
}

.sub-label {
  color: rgba(255,255,255,0.6);
}

.sub-value {
  color: #ff9500;
  font-weight: bold;
}

/* 地图卡片 */
.map-card {
  flex: 1;
  background: linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%);
  border: 1px solid rgba(255,149,0,0.15);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.map-title {
  text-align: center;
  font-size: 1.1rem;
  color: #ff9500;
  margin-bottom: 15px;
}

.map-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.map-svg {
  width: 100%;
  height: 100%;
  max-height: 250px;
}

.pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.1); }
}

/* 仪表盘 */
.gauge-container {
  display: flex;
  justify-content: center;
  margin-bottom: 15px;
}

.gauge-circle {
  position: relative;
  width: 120px;
  height: 120px;
}

.gauge-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.gauge-value {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 1.5rem;
  font-weight: bold;
  color: #ff9500;
}

.gauge-label {
  position: absolute;
  bottom: 25%;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.75rem;
  color: rgba(255,255,255,0.6);
}

.gauge-legend {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.legend-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.85rem;
  color: rgba(255,255,255,0.8);
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 5px;
}

.dot.orange { background: #ff9500; }
.dot.yellow { background: #ffd700; }
.dot.red { background: #ff4444; }

.percent {
  color: #ff9500;
  font-weight: bold;
}

/* 预警列表 */
.warning-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.warning-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background: rgba(255,255,255,0.03);
  border-radius: 8px;
  border-left: 3px solid;
}

.warning-item.high {
  border-left-color: #ff4444;
}

.warning-item.medium {
  border-left-color: #ff9500;
}

.warning-item.low {
  border-left-color: #ffd700;
}

.warning-time {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.5);
  width: 45px;
}

.warning-text {
  flex: 1;
  font-size: 0.85rem;
  color: rgba(255,255,255,0.9);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.warning-tag {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: bold;
}

.warning-item.high .warning-tag {
  background: rgba(255,68,68,0.2);
  color: #ff4444;
}

.warning-item.medium .warning-tag {
  background: rgba(255,149,0,0.2);
  color: #ff9500;
}

.warning-item.low .warning-tag {
  background: rgba(255,215,0,0.2);
  color: #ffd700;
}

/* 排行榜 */
.rank-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rank-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.rank-num {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.1);
  border-radius: 4px;
  font-size: 0.8rem;
  color: rgba(255,255,255,0.6);
}

.rank-num.top {
  background: linear-gradient(135deg, #ff6b35, #ff9500);
  color: #fff;
}

.rank-name {
  width: 100px;
  font-size: 0.85rem;
  color: rgba(255,255,255,0.9);
}

.rank-bar {
  flex: 1;
  height: 6px;
  background: rgba(255,255,255,0.1);
  border-radius: 3px;
  overflow: hidden;
}

.rank-fill {
  height: 100%;
  background: linear-gradient(90deg, #ff6b35, #ff9500);
  border-radius: 3px;
}

.rank-count {
  width: 60px;
  font-size: 0.8rem;
  color: #ff9500;
  text-align: right;
}

/* ========== 主题B：蓝绿科技风 ========== */
.theme-b {
  background: linear-gradient(180deg, #0d1b2a 0%, #1b3a4b 50%, #0a1628 100%);
}

.theme-b .light-beam {
  background: linear-gradient(90deg, transparent, rgba(0,200,180,0.12), transparent);
}

.theme-b .center-glow {
  background: radial-gradient(ellipse, rgba(0,200,180,0.18) 0%, transparent 70%);
}

.theme-b .deco-line {
  background: linear-gradient(90deg, transparent, #00c9b7, #00e5d4);
}

.theme-b .title-decoration.right .deco-line {
  background: linear-gradient(90deg, #00e5d4, #00c9b7, transparent);
}

.theme-b .deco-dot {
  background: #00c9b7;
  box-shadow: 0 0 12px #00c9b7;
}

.theme-b .main-title {
  background: linear-gradient(180deg, #e0f7fa 0%, #00c9b7 50%, #00e5d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 35px rgba(0,200,180,0.4);
}

.theme-b .data-card,
.theme-b .chart-card,
.theme-b .gauge-card,
.theme-b .list-card,
.theme-b .rank-card,
.theme-b .keywords-card {
  background: linear-gradient(135deg, rgba(0,50,80,0.6) 0%, rgba(0,40,60,0.4) 100%);
  border: 1px solid rgba(0,200,180,0.35);
}

.theme-b .data-card::before,
.theme-b .chart-card::before,
.theme-b .gauge-card::before,
.theme-b .list-card::before,
.theme-b .rank-card::before,
.theme-b .keywords-card::before {
  background: linear-gradient(90deg, transparent, #00c9b7, transparent);
}

.theme-b .card-title {
  color: #00e5d4;
}

.theme-b .big-number {
  color: #00e5d4;
  text-shadow: 0 0 25px rgba(0,200,180,0.5);
}

.theme-b .big-number.orange {
  color: #00c9b7;
  text-shadow: 0 0 25px rgba(0,200,180,0.5);
}

.theme-b .number-bar.orange .bar-fill {
  background: linear-gradient(90deg, #00c9b7, #00e5d4);
}

.theme-b .bar-fill {
  background: linear-gradient(90deg, #00c9b7, #00e5d4, #80ffea);
}

.theme-b .bar-fill.gradient {
  background: linear-gradient(90deg, #00a896, #00c9b7, #00e5d4);
}

.theme-b .bar-value {
  color: #00e5d4;
}

.theme-b .keyword {
  background: rgba(0,200,180,0.15);
  border: 1px solid rgba(0,200,180,0.4);
  color: #00e5d4;
}

.theme-b .keyword:hover {
  background: rgba(0,200,180,0.25);
  border-color: #00c9b7;
  box-shadow: 0 4px 15px rgba(0,200,180,0.35);
}

.theme-b .keyword.large {
  background: rgba(0,200,180,0.18);
}

.theme-b .center-display {
  background: linear-gradient(135deg, rgba(0,200,180,0.12) 0%, rgba(0,230,212,0.12) 100%);
  border: 1px solid rgba(0,200,180,0.4);
}

.theme-b .center-display::before {
  background: linear-gradient(45deg, #00a896, #00c9b7, #00e5d4, #00c9b7, #00a896);
}

.theme-b .center-number {
  background: linear-gradient(180deg, #e0f7fa 0%, #00c9b7 50%, #00e5d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 50px rgba(0,200,180,0.4);
}

.theme-b .sub-value {
  color: #00e5d4;
}

.theme-b .map-card {
  background: linear-gradient(135deg, rgba(0,50,80,0.5) 0%, rgba(0,40,60,0.3) 100%);
  border: 1px solid rgba(0,200,180,0.25);
}

.theme-b .map-title {
  color: #00e5d4;
}

.theme-b .gauge-svg circle:nth-child(2) {
  stroke: #00c9b7;
}

.theme-b .gauge-value {
  color: #00e5d4;
}

.theme-b .dot.orange { background: #00c9b7; }
.theme-b .dot.yellow { background: #00e5d4; }
.theme-b .dot.red { background: #ff6b6b; }

.theme-b .percent {
  color: #00e5d4;
}

.theme-b .warning-item.high {
  border-left-color: #ff6b6b;
}

.theme-b .warning-item.medium {
  border-left-color: #00e5d4;
}

.theme-b .warning-item.low {
  border-left-color: #00c9b7;
}

.theme-b .warning-item {
  background: rgba(0,50,80,0.3);
}

.theme-b .warning-item.high .warning-tag {
  background: rgba(255,107,107,0.2);
  color: #ff6b6b;
}

.theme-b .warning-item.medium .warning-tag {
  background: rgba(0,230,212,0.2);
  color: #00e5d4;
}

.theme-b .warning-item.low .warning-tag {
  background: rgba(0,200,180,0.2);
  color: #00c9b7;
}

.theme-b .rank-num.top {
  background: linear-gradient(135deg, #00a896, #00c9b7);
}

.theme-b .rank-fill {
  background: linear-gradient(90deg, #00a896, #00c9b7);
}

.theme-b .rank-count {
  color: #00e5d4;
}

/* 科技粒子效果 */
.tech-particles {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;
}

.particle {
  position: absolute;
  bottom: 0;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, transparent 70%);
  border-radius: 50%;
  animation: particleRise linear infinite;
  will-change: transform, opacity;
}

@keyframes particleRise {
  0% {
    transform: translateY(0);
    opacity: 0;
  }
  10% {
    opacity: 0.8;
  }
  70% {
    opacity: 0.6;
  }
  95% {
    opacity: 0.1;
  }
  100% {
    transform: translateY(-100vh);
    opacity: 0;
  }
}
</style>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import MapChart from './MapChart/map.vue'

// 主题切换（主题A:橙色科技风 / 主题B:蓝绿科技风）
const isThemeB = ref(false) // false=橙色主题(默认), true=蓝绿主题

const toggleTheme = () => {
  isThemeB.value = !isThemeB.value
  localStorage.setItem('bigScreenTheme', isThemeB.value ? 'themeB' : 'themeA')
}

// 初始化主题（读取用户偏好）
const initTheme = () => {
  const savedTheme = localStorage.getItem('bigScreenTheme')
  if (savedTheme === 'themeB') {
    isThemeB.value = true
  }

  // 监听localStorage变化（响应其他页面的切换）
  window.addEventListener('storage', (e) => {
    if (e.key === 'bigScreenTheme') {
      isThemeB.value = e.newValue === 'themeB'
    }
  })

  // 监听自定义事件（响应同一页面的切换）
  window.addEventListener('bigScreenThemeChange', (e) => {
    isThemeB.value = e.detail === 'themeB'
  })
}

// 科技粒子样式（初始化时计算，避免每次渲染位置变化）
const particleStyles = ref([])

const initParticles = () => {
  particleStyles.value = []
  for (let i = 0; i < 80; i++) {
    particleStyles.value.push({
      left: `${Math.random() * 100}%`,
      bottom: '0',
      width: `${Math.random() * 4 + 2}px`,
      height: `${Math.random() * 4 + 2}px`,
      animationDuration: `${Math.random() * 10 + 8}s`,
      animationDelay: `${Math.random() * 15}s`
    })
  }
}

// 实时时间
const currentTime = ref('')
const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

// 数字滚动动画
const animateNumber = (target, duration = 2000) => {
  const start = 0
  const startTime = performance.now()
  
  return new Promise((resolve) => {
    const update = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const current = Math.floor(start + (target - start) * easeOutQuart)
      
      if (progress < 1) {
        requestAnimationFrame(update)
      } else {
        resolve(current)
      }
    }
    requestAnimationFrame(update)
  })
}

// 实时舆情数
const realTimeCount = ref(0)
const realTimeBarWidth = ref(0)

// 敏感舆情
const sensitiveCount = ref(0)
const sensitiveBarWidth = ref(0)

// 舆情来源排行
const sourceRank = ref([
  { name: '微博', value: 0, target: 9024, width: 90 },
  { name: '抖音', value: 0, target: 7521, width: 75 },
  { name: '知乎', value: 0, target: 5832, width: 60 },
  { name: '贴吧', value: 0, target: 4156, width: 45 },
  { name: '小红书', value: 0, target: 3089, width: 35 }
])

// 累计监测舆情总量
const totalCount = ref(0)
const handleRate = ref(0)

// 情感分析
const emotionData = ref({
  positive: 73.2,
  neutral: 18.5,
  negative: 8.3
})

// 实时预警列表
const warningList = ref([
  { time: '18:58', text: '食堂卫生问题引发热议', level: 'high', tag: '高危' },
  { time: '18:45', text: '宿舍停水通知未及时发布', level: 'medium', tag: '中危' },
  { time: '18:30', text: '图书馆占座现象严重', level: 'low', tag: '低危' },
  { time: '18:15', text: '校园网网速慢投诉增多', level: 'medium', tag: '中危' },
  { time: '18:00', text: '社团活动场地申请困难', level: 'low', tag: '低危' }
])

// 热门话题TOP5
const hotTopics = ref([
  { name: '期末考试安排', count: 0, target: 31.4, width: 95 },
  { name: '食堂新菜品', count: 0, target: 28.7, width: 82 },
  { name: '宿舍空调维修', count: 0, target: 24.5, width: 70 },
  { name: '校园快递站', count: 0, target: 19.3, width: 55 },
  { name: '选课系统', count: 0, target: 15.8, width: 42 }
])

// 动态更新数据
let intervalId = null

const startDynamicUpdate = () => {
  // 初始化数字动画
  animateNumber(232425, 2000).then(val => realTimeCount.value = val)
  animateNumber(2425, 2000).then(val => sensitiveCount.value = val)
  animateNumber(23242511, 2500).then(val => totalCount.value = val)
  
  // 进度条动画
  setTimeout(() => {
    realTimeBarWidth.value = 75
    sensitiveBarWidth.value = 35
  }, 100)
  
  // 来源排行动画
  sourceRank.value.forEach((item, index) => {
    setTimeout(() => {
      animateNumber(item.target, 1500).then(val => item.value = val)
    }, index * 200)
  })
  
  // 热门话题动画
  hotTopics.value.forEach((item, index) => {
    setTimeout(() => {
      const start = 0
      const duration = 1500
      const startTime = performance.now()
      
      const update = (currentTime) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        item.count = (start + (item.target - start) * easeOutQuart).toFixed(1)
        
        if (progress < 1) {
          requestAnimationFrame(update)
        }
      }
      requestAnimationFrame(update)
    }, index * 200)
  })
  
  // 处理率动画
  setTimeout(() => {
    const start = 0
    const target = 98.5
    const duration = 2000
    const startTime = performance.now()
    
    const update = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      handleRate.value = (start + (target - start) * easeOutQuart).toFixed(1)
      
      if (progress < 1) {
        requestAnimationFrame(update)
      }
    }
    requestAnimationFrame(update)
  }, 500)
  
  // 定时更新
  intervalId = setInterval(() => {
    // 实时舆情数随机波动
    realTimeCount.value += Math.floor(Math.random() * 10) - 3
    if (realTimeCount.value < 232000) realTimeCount.value = 232000
    
    // 敏感舆情随机波动
    sensitiveCount.value += Math.floor(Math.random() * 5) - 2
    if (sensitiveCount.value < 2400) sensitiveCount.value = 2400
    
    // 累计总量持续增长
    totalCount.value += Math.floor(Math.random() * 50) + 10
    
    // 更新来源排行
    sourceRank.value.forEach(item => {
      item.value += Math.floor(Math.random() * 20) - 5
      if (item.value < 0) item.value = 0
    })
    
    // 更新热门话题
    hotTopics.value.forEach(item => {
      item.count = (parseFloat(item.count) + (Math.random() * 0.5 - 0.1)).toFixed(1)
      if (parseFloat(item.count) < 0) item.count = '0.0'
    })
  }, 3000)
}

onMounted(() => {
  initParticles()
  initTheme()
  updateTime()
  startDynamicUpdate()
  setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>
