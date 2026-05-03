<script lang="ts" setup>
import { Page } from '@vben/common-ui';
import { computed, onMounted, ref } from 'vue';

// ==================== 筛选条件 ====================
const searchKeyword = ref('');
const filterAccount = ref('');
const filterTopic = ref('');
const filterRegion = ref('');
const filterDateRange = ref('');
const filterNoteType = ref(''); // 笔记类型：测评/开箱/吐槽
const filterAccountType = ref(''); // 账号类型：KOL/KOC/素人
const filterSentiment = ref(''); // 情感标签：正面/负面/中性
const filterNoise = ref(true); // 去噪：排除广告/水军/重复内容
const commentSortBy = ref<'hot' | 'time'>('hot'); // 评论排序方式

// ==================== 选中项 ====================
const selectedItem = ref<any>(null);

// ==================== 负面关键词列表 ====================
const negativeKeywords = ['差', '垃圾', '坑', '骗', '假', '难吃', '难用', '后悔', '失望', '烂', '吐槽', '避雷'];

// ==================== 词云数据 ====================
const wordCloudData = ref([
  { text: '推荐', value: 100, type: 'positive' },
  { text: '好用', value: 85, type: 'positive' },
  { text: '喜欢', value: 80, type: 'positive' },
  { text: '不错', value: 75, type: 'positive' },
  { text: '值得', value: 70, type: 'positive' },
  { text: '便宜', value: 65, type: 'positive' },
  { text: '质量差', value: 60, type: 'negative' },
  { text: '失望', value: 55, type: 'negative' },
  { text: '坑人', value: 50, type: 'negative' },
  { text: '不好', value: 45, type: 'negative' },
  { text: '咖啡', value: 90, type: 'neutral' },
  { text: '穿搭', value: 88, type: 'neutral' },
  { text: '美食', value: 82, type: 'neutral' },
  { text: '旅行', value: 78, type: 'neutral' },
  { text: '考研', value: 72, type: 'neutral' },
]);

// ==================== 表格数据 - 增强版 ====================
const tableData = ref([
  {
    id: 1,
    platform: '小红书',
    platformIcon: '📕',
    title: '新开的咖啡店打卡',
    content: '今天去了这家新开的咖啡店，环境超级好，咖啡也很香！推荐给大家～',
    author: '咖啡爱好者',
    accountType: 'KOC',
    noteType: '测评',
    region: '北京',
    tags: ['咖啡', '探店', '美食'],
    publishTime: '2024-01-15 14:30',
    updateTime: '2024-01-15 16:45',
    likes: 1250,
    comments: 380,
    shares: 120,
    sentiment: 'positive',
    sourceUrl: 'https://xiaohongshu.com/note/1',
    isAd: false,
    isSpam: false,
    hasOCR: true,
    ocrText: '菜单：拿铁 35元，美式 28元',
    hasSubtitle: false,
    replies: [
      {
        id: 101,
        author: '用户A',
        content: '看起来不错，在哪里呀？',
        time: '2024-01-15 15:00',
        likes: 45,
        children: [
          {
            id: 1011,
            author: '咖啡爱好者',
            content: '在市中心万达广场旁边～',
            time: '2024-01-15 15:10',
            likes: 23
          }
        ]
      },
      {
        id: 102,
        author: '用户B',
        content: '价格怎么样？',
        time: '2024-01-15 15:20',
        likes: 32,
        children: [
          {
            id: 1021,
            author: '咖啡爱好者',
            content: '人均30-50，性价比很高',
            time: '2024-01-15 15:25',
            likes: 18
          },
          {
            id: 1022,
            author: '用户C',
            content: '确实，我去过，挺划算的',
            time: '2024-01-15 15:30',
            likes: 12
          }
        ]
      },
      {
        id: 103,
        author: '用户D',
        content: '下次一起去！',
        time: '2024-01-15 16:00',
        likes: 28,
        children: []
      }
    ]
  },
  {
    id: 2,
    platform: '小红书',
    platformIcon: '📕',
    title: '宿舍改造完成！',
    content: '宿舍改造完成！ins风书桌布置分享✨花了两周时间终于搞定',
    author: '改造达人',
    accountType: 'KOL',
    noteType: '开箱',
    region: '上海',
    tags: ['宿舍', '改造', 'ins风'],
    publishTime: '2024-01-14 20:15',
    updateTime: '2024-01-14 22:30',
    likes: 3420,
    comments: 560,
    shares: 890,
    sentiment: 'positive',
    sourceUrl: 'https://xiaohongshu.com/note/2',
    isAd: false,
    isSpam: false,
    hasOCR: true,
    ocrText: '收纳盒：宜家 29.9元',
    hasSubtitle: true,
    subtitleText: '今天给大家看看我的新桌面',
    replies: [
      {
        id: 201,
        author: '学生A',
        content: '求链接！',
        time: '2024-01-14 20:30',
        likes: 67,
        children: [
          {
            id: 2011,
            author: '改造达人',
            content: '在置顶评论里哦',
            time: '2024-01-14 20:35',
            likes: 34
          }
        ]
      }
    ]
  },
  {
    id: 3,
    platform: '小红书',
    platformIcon: '📕',
    title: '北京周边小众景点',
    content: '周末去哪儿？北京周边小众景点推荐🏔️人少景美不踩雷',
    author: '旅行博主',
    accountType: 'KOL',
    noteType: '测评',
    region: '北京',
    
    tags: ['旅行', '周末', '景点'],
    publishTime: '2024-01-13 12:00',
    updateTime: '2024-01-13 15:20',
    likes: 2100,
    comments: 340,
    shares: 560,
    sentiment: 'positive',
    sourceUrl: 'https://xiaohongshu.com/note/3',
    isAd: false,
    isSpam: false,
    hasOCR: false,
    hasSubtitle: false,
    replies: [
      {
        id: 301,
        author: '旅行者',
        content: '收藏了！',
        time: '2024-01-13 12:30',
        likes: 45,
        children: []
      }
    ]
  },
  {
    id: 4,
    platform: '小红书',
    platformIcon: '📕',
    title: 'OOTD | 温柔系穿搭',
    content: 'OOTD | 今日份穿搭分享，温柔系女孩必备💕这套衣服质量太差了，不推荐',
    author: '时尚博主',
    accountType: 'KOC',
    noteType: '吐槽',
    region: '广州',
    tags: ['OOTD', '穿搭', '温柔'],
    publishTime: '2024-01-12 09:30',
    updateTime: '2024-01-12 09:30',
    likes: 5680,
    comments: 920,
    shares: 1200,
    sentiment: 'negative',
    sourceUrl: 'https://xiaohongshu.com/note/4',
    isAd: false,
    isSpam: false,
    hasOCR: true,
    ocrText: '衣服：ZARA 299元',
    hasSubtitle: false,
    replies: [
      {
        id: 401,
        author: '粉丝A',
        content: '太美了！求衣服链接',
        time: '2024-01-12 10:00',
        likes: 89,
        children: [
          {
            id: 4011,
            author: '时尚博主',
            content: '在评论区置顶啦',
            time: '2024-01-12 10:05',
            likes: 45
          }
        ]
      },
      {
        id: 402,
        author: '粉丝B',
        content: '包包是什么牌子的？',
        time: '2024-01-12 10:30',
        likes: 56,
        children: []
      }
    ]
  },
  {
    id: 5,
    platform: '小红书',
    platformIcon: '📕',
    title: '自制低卡减脂餐',
    content: '自制低卡减脂餐，一周瘦3斤不是梦🥗健康又好吃',
    author: '健康生活',
    accountType: '素人',
    noteType: '测评',
    region: '深圳',
    tags: ['减脂', '健康', '美食'],
    publishTime: '2024-01-11 18:00',
    updateTime: '2024-01-11 20:15',
    likes: 8900,
    comments: 1200,
    shares: 2300,
    sentiment: 'positive',
    sourceUrl: 'https://xiaohongshu.com/note/5',
    isAd: true,
    isSpam: false,
    hasOCR: true,
    ocrText: '食材：鸡胸肉 200g',
    hasSubtitle: true,
    subtitleText: '今天做一道简单的减脂餐',
    replies: [
      {
        id: 501,
        author: '减肥达人',
        content: '看起来好好吃！',
        time: '2024-01-11 18:30',
        likes: 123,
        children: [
          {
            id: 5011,
            author: '健康生活',
            content: '真的很好吃，而且饱腹感很强',
            time: '2024-01-11 18:35',
            likes: 67
          },
          {
            id: 5012,
            author: '用户E',
            content: '已经收藏了，明天开始做',
            time: '2024-01-11 19:00',
            likes: 34
          }
        ]
      }
    ]
  },
  {
    id: 6,
    platform: '小红书',
    platformIcon: '📕',
    title: '考研经验分享',
    content: '考研经验分享 | 三个月上岸985🎓分享我的备考心得',
    author: '学霸学姐',
    accountType: 'KOC',
    noteType: '测评',
    region: '杭州',
    tags: ['考研', '经验', '学习'],
    publishTime: '2024-01-10 11:20',
    updateTime: '2024-01-10 11:20',
    likes: 12500,
    comments: 2100,
    shares: 4500,
    sentiment: 'positive',
    sourceUrl: 'https://xiaohongshu.com/note/6',
    isAd: false,
    isSpam: false,
    hasOCR: false,
    hasSubtitle: false,
    replies: [
      {
        id: 601,
        author: '考研党',
        content: '学姐太厉害了！',
        time: '2024-01-10 11:40',
        likes: 234,
        children: []
      },
      {
        id: 602,
        author: '大三学生',
        content: '可以分享下复习计划吗？',
        time: '2024-01-10 12:00',
        likes: 156,
        children: [
          {
            id: 6021,
            author: '学霸学姐',
            content: '已经整理成笔记了，在主页置顶',
            time: '2024-01-10 12:10',
            likes: 89
          }
        ]
      }
    ]
  }
]);

// ==================== 过滤后的数据 ====================
const filteredData = computed(() => {
  let data = tableData.value;
  
  // 去噪：排除广告/水军/重复内容
  if (filterNoise.value) {
    data = data.filter(item => !item.isAd && !item.isSpam);
  }
  
  // 关键词搜索
  if (searchKeyword.value) {
    //关键字转换为小写
    const keyword = searchKeyword.value.toLowerCase();

    data = data.filter(item => {
      return (
        item.title?.toLowerCase().includes(keyword) ||
        item.content.toLowerCase().includes(keyword) ||
        item.tags?.some(tag => tag.toLowerCase().includes(keyword))
      );
    });
  }
  
  // 账号筛选
  if (filterAccount.value) {
    data = data.filter(item => item.author.includes(filterAccount.value));
  }
  
  // 话题筛选
  if (filterTopic.value) {
    data = data.filter(item => item.tags?.some(tag => tag.includes(filterTopic.value)));
  }
  
  // 地域筛选
  if (filterRegion.value) {
    data = data.filter(item => item.region === filterRegion.value);
  }
  
  // 笔记类型筛选
  if (filterNoteType.value) {
    data = data.filter(item => item.noteType === filterNoteType.value);
  }
  
  // 账号类型筛选
  if (filterAccountType.value) {
    data = data.filter(item => item.accountType === filterAccountType.value);
  }
  
  // 情感标签筛选
  if (filterSentiment.value) {
    data = data.filter(item => item.sentiment === filterSentiment.value);
  }
  
  return data;
});

// ==================== 排序后的评论 ====================
const sortedReplies = computed(() => {
  if (!selectedItem.value?.replies) return [];
  
  const replies = [...selectedItem.value.replies];
  if (commentSortBy.value === 'hot') {
    // 按热度排序（点赞数）
    return replies.sort((a, b) => b.likes - a.likes);
  } else {
    // 按时间排序
    return replies.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
  }
});

// ==================== 高亮负面关键词 ====================
function highlightNegativeKeywords(text: string): string {
  let result = text;
  negativeKeywords.forEach(keyword => {
    const regex = new RegExp(keyword, 'g');
    result = result.replace(regex, `<span class="negative-highlight">${keyword}</span>`);
  });
  return result;
}

// ==================== 展开/折叠回复 ====================
const expandedReplies = ref<Set<number>>(new Set());

function toggleReply(replyId: number) {
  if (expandedReplies.value.has(replyId)) {
    expandedReplies.value.delete(replyId);
  } else {
    expandedReplies.value.add(replyId);
  }
}

// ==================== 选择表格行 ====================
function selectRow(item: any) {
  selectedItem.value = item;
}

// ==================== 关闭详情 ====================
function closeDetail() {
  selectedItem.value = null;
}

// ==================== 查看原文 ====================
function viewOriginal(url: string) {
  window.open(url, '_blank');
}

// ==================== 导出数据 ====================
function exportData() {
  const dataStr = JSON.stringify(filteredData.value, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `小红书数据_${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

// ==================== 标记跟进 ====================
const markedItems = ref<Set<number>>(new Set());

function toggleMark(itemId: number) {
  if (markedItems.value.has(itemId)) {
    markedItems.value.delete(itemId);
  } else {
    markedItems.value.add(itemId);
  }
}

// ==================== 获取情感标签样式 ====================
function getSentimentClass(sentiment: string): string {
  switch (sentiment) {
    case 'positive': return 'sentiment-positive';
    case 'negative': return 'sentiment-negative';
    default: return 'sentiment-neutral';
  }
}

function getSentimentText(sentiment: string): string {
  switch (sentiment) {
    case 'positive': return '正面';
    case 'negative': return '负面';
    default: return '中性';
  }
}

// ==================== 词云相关 ====================
const positiveWords = computed(() => wordCloudData.value.filter(w => w.type === 'positive').slice(0, 5));
const negativeWords = computed(() => wordCloudData.value.filter(w => w.type === 'negative').slice(0, 5));
const allWords = computed(() => wordCloudData.value.sort((a, b) => b.value - a.value));

onMounted(() => {
  // 页面加载时的初始化
});
</script>

<template>
  <Page title="小红书内容监测">
    <div class="content-monitor-container">
      <!-- 顶部统计卡片 -->
      <div class="stats-cards">
        <div class="stat-card">
          <div class="stat-icon">📊</div>
          <div class="stat-info">
            <div class="stat-value">{{ tableData.length }}</div>
            <div class="stat-label">总笔记数</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">😊</div>
          <div class="stat-info">
            <div class="stat-value">{{ tableData.filter(i => i.sentiment === 'positive').length }}</div>
            <div class="stat-label">正面评价</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">😞</div>
          <div class="stat-info">
            <div class="stat-value">{{ tableData.filter(i => i.sentiment === 'negative').length }}</div>
            <div class="stat-label">负面评价</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">👁️</div>
          <div class="stat-info">
            <div class="stat-value">{{ tableData.reduce((sum, i) => sum + i.likes, 0).toLocaleString() }}</div>
            <div class="stat-label">总点赞数</div>
          </div>
        </div>
      </div>

      <!-- 词云区域 -->
      <div class="wordcloud-section">
        <div class="wordcloud-card">
          <h4>🔥 高频词云</h4>
          <div class="wordcloud">
            <span
              v-for="word in allWords"
              :key="word.text"
              class="word-tag"
              :class="word.type"
              :style="{ fontSize: `${0.8 + word.value / 100}rem` }"
            >
              {{ word.text }}
            </span>
          </div>
        </div>
        <div class="wordcloud-card">
          <h4>😊 正面 TOP 词</h4>
          <div class="word-list">
            <div v-for="(word, index) in positiveWords" :key="word.text" class="word-item">
              <span class="word-rank">{{ index + 1 }}</span>
              <span class="word-text">{{ word.text }}</span>
              <span class="word-count">{{ word.value }}</span>
            </div>
          </div>
        </div>
        <div class="wordcloud-card">
          <h4>😞 负面 TOP 词</h4>
          <div class="word-list">
            <div v-for="(word, index) in negativeWords" :key="word.text" class="word-item">
              <span class="word-rank negative">{{ index + 1 }}</span>
              <span class="word-text">{{ word.text }}</span>
              <span class="word-count">{{ word.value }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 筛选栏 -->
      <div class="filter-section">
        <div class="filter-row">
          <div class="filter-group">
            <input
              v-model="searchKeyword"
              type="text"
              placeholder="🔍 搜索关键词、标题..."
              class="filter-input"
            />
          </div>
          <div class="filter-group">
            <input
              v-model="filterAccount"
              type="text"
              placeholder="👤 账号"
              class="filter-input small"
            />
          </div>
          <div class="filter-group">
            <input
              v-model="filterTopic"
              type="text"
              placeholder="🏷️ 话题标签"
              class="filter-input small"
            />
          </div>
          <!-- <div class="filter-group">
            <select v-model="filterRegion" class="filter-select">
              <option value="">📍 全部地域</option>
              <option value="北京">北京</option>
              <option value="上海">上海</option>
              <option value="广州">广州</option>
              <option value="深圳">深圳</option>
              <option value="杭州">杭州</option>
            </select>
          </div> -->
        </div>
        <div class="filter-row">
          <div class="filter-group">
            <select v-model="filterNoteType" class="filter-select">
              <option value="">📝 全部笔记类型</option>
              <option value="测评">测评</option>
              <option value="开箱">开箱</option>
              <option value="吐槽">吐槽</option>
            </select>
          </div>
          <div class="filter-group">
            <select v-model="filterAccountType" class="filter-select">
              <option value="">👥 全部账号类型</option>
              <option value="KOL">KOL</option>
              <option value="KOC">KOC</option>
              <option value="素人">素人</option>
            </select>
          </div>
          <div class="filter-group">
            <select v-model="filterSentiment" class="filter-select">
              <option value="">😶 全部情感</option>
              <option value="positive">😊 正面</option>
              <option value="negative">😞 负面</option>
              <option value="neutral">😐 中性</option>
            </select>
          </div>
          <div class="filter-group checkbox-group">
            <!-- <label class="checkbox-label">
              <input v-model="filterNoise" type="checkbox" />
              <span>🛡️ 去噪（排除广告/水军）</span>
            </label> -->
          </div>
        </div>
      </div>

      <!-- 操作栏 -->
      <div class="action-section">
        <div class="search-stats">
          共 {{ filteredData.length }} 条内容
        </div>
        <div class="action-buttons">
          <button class="action-btn" @click="exportData">
            📥 导出数据
          </button>
        </div>
      </div>

      <!-- 主内容区 -->
      <div class="main-content">
        <!-- 表格区域 -->
        <div class="table-section" :class="{ 'with-detail': selectedItem }">
          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th class="col-title">标题/内容</th>
                  <th class="col-author">作者</th>
                  <th class="col-type">类型</th>
                  <th class="col-sentiment">情感</th>
                  <th class="col-time">发布时间</th>
                  <th class="col-interaction">互动</th>
                  <th class="col-actions">操作</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="item in filteredData"
                  :key="item.id"
                  :class="{ 'selected': selectedItem?.id === item.id }"
                  @click="selectRow(item)"
                >
                  <td class="col-title">
                    <div class="title-content">
                      <div class="note-title">{{ item.title }}</div>
                      <div class="note-preview">{{ item.content }}</div>
                      <div class="note-tags">
                        <span v-for="tag in item.tags" :key="tag" class="tag">#{{ tag }}</span>
                      </div>
                      <div class="note-features">
                        <span v-if="item.hasOCR" class="feature-tag" title="图片OCR">🖼️ OCR</span>
                        <span v-if="item.hasSubtitle" class="feature-tag" title="视频字幕">🎬 字幕</span>
                        <span v-if="item.isAd" class="feature-tag ad">🚨 广告</span>
                      </div>
                    </div>
                  </td>
                  <td class="col-author">
                    <div class="author-info">
                      <span class="author-name">{{ item.author }}</span>
                      <span class="account-type" :class="item.accountType.toLowerCase()">{{ item.accountType }}</span>
                    </div>
                  </td>
                  <td class="col-type">
                    <span class="note-type">{{ item.noteType }}</span>
                  </td>
                  <td class="col-sentiment">
                    <span class="sentiment-tag" :class="getSentimentClass(item.sentiment)">
                      {{ getSentimentText(item.sentiment) }}
                    </span>
                  </td>
                  <td class="col-time">
                    <div class="time-info">
                      <div>{{ item.publishTime.split(' ')[0] }}</div>
                      <div class="time-small">{{ item.publishTime.split(' ')[1] }}</div>
                    </div>
                  </td>
                  <td class="col-interaction">
                    <div class="interaction-stats">
                      <span>👍 {{ item.likes }}</span>
                      <span>💬 {{ item.comments }}</span>
                      <span>↗️ {{ item.shares }}</span>
                    </div>
                  </td>
                  <td class="col-actions">
                    <div class="action-icons">
                      <button class="icon-btn" @click.stop="viewOriginal(item.sourceUrl)" title="查看原文">
                        🔗
                      </button>
                      <button class="icon-btn" @click.stop="toggleMark(item.id)" title="标记跟进">
                        {{ markedItems.has(item.id) ? '🔖' : '📑' }}
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <!-- 空状态 -->
          <div v-if="filteredData.length === 0" class="empty-state">
            <div class="empty-icon">🔍</div>
            <div class="empty-text">未找到匹配的内容</div>
          </div>
        </div>

        <!-- 详情面板 -->
        <div v-if="selectedItem" class="detail-panel">
          <div class="detail-header">
            <h3>💬 内容详情</h3>
            <button class="close-btn" @click="closeDetail">✕</button>
          </div>
          
          <div class="detail-content">
            <!-- 原内容 -->
            <div class="original-post">
              <div class="post-header">
                <span class="post-platform">📕 小红书</span>
                <span class="post-author">@{{ selectedItem.author }}</span>
                <span class="post-type">{{ selectedItem.noteType }}</span>
              </div>
              <h4 class="post-title">{{ selectedItem.title }}</h4>
              <div class="post-content">{{ selectedItem.content }}</div>
              <div class="post-tags">
                <span v-for="tag in selectedItem.tags" :key="tag" class="tag">#{{ tag }}</span>
              </div>
              
              <!-- OCR内容 -->
              <div v-if="selectedItem.hasOCR" class="ocr-section">
                <h5>🖼️ 图片OCR识别</h5>
                <div class="ocr-text">{{ selectedItem.ocrText }}</div>
              </div>
              
              <!-- 视频字幕 -->
              <div v-if="selectedItem.hasSubtitle" class="subtitle-section">
                <h5>🎬 视频字幕</h5>
                <div class="subtitle-text">{{ selectedItem.subtitleText }}</div>
              </div>
              
              <div class="post-stats">
                <span>❤️ {{ selectedItem.likes }}</span>
                <span>💬 {{ selectedItem.comments }}</span>
                <span>↗️ {{ selectedItem.shares }}</span>
                <span>📍 {{ selectedItem.region }}</span>
              </div>
              <div class="post-actions">
                <a :href="selectedItem.sourceUrl" target="_blank" class="view-source-btn">
                  🔗 查看原文
                </a>
              </div>
            </div>

            <!-- 评论区 -->
            <div class="replies-section">
              <div class="replies-header">
                <h4>评论 ({{ selectedItem.replies?.length || 0 }})</h4>
                <div class="sort-options">
                  <button
                    :class="['sort-btn', { active: commentSortBy === 'hot' }]"
                    @click="commentSortBy = 'hot'"
                  >
                    🔥 热度
                  </button>
                  <button
                    :class="['sort-btn', { active: commentSortBy === 'time' }]"
                    @click="commentSortBy = 'time'"
                  >
                    🕐 时间
                  </button>
                </div>
              </div>
              
              <div class="replies-tree">
                <div v-if="sortedReplies.length > 0" class="tree-container">
                  <div
                    v-for="reply in sortedReplies"
                    :key="reply.id"
                    class="tree-node"
                  >
                    <!-- 一级回复 -->
                    <div class="node-content level-1">
                      <div class="node-header">
                        <span class="node-author">{{ reply.author }}</span>
                        <span class="node-time">{{ reply.time }}</span>
                      </div>
                      <div class="node-text" v-html="highlightNegativeKeywords(reply.content)"></div>
                      <div class="node-actions">
                        <span class="node-likes">❤️ {{ reply.likes }}</span>
                        <button
                          v-if="reply.children && reply.children.length > 0"
                          class="toggle-btn"
                          @click="toggleReply(reply.id)"
                        >
                          {{ expandedReplies.has(reply.id) ? '收起' : '展开' }}回复 ({{ reply.children.length }})
                        </button>
                      </div>
                    </div>

                    <!-- 二级回复 -->
                    <div
                      v-if="reply.children && reply.children.length > 0 && expandedReplies.has(reply.id)"
                      class="children-container"
                    >
                      <div
                        v-for="child in reply.children"
                        :key="child.id"
                        class="tree-node child"
                      >
                        <div class="node-content level-2">
                          <div class="node-header">
                            <span class="node-author">{{ child.author }}</span>
                            <span class="node-time">{{ child.time }}</span>
                          </div>
                          <div class="node-text" v-html="highlightNegativeKeywords(child.content)"></div>
                          <div class="node-actions">
                            <span class="node-likes">❤️ {{ child.likes }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-else class="no-replies">
                  暂无评论
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Page>
</template>

<style scoped>
.content-monitor-container {
  padding: 20px;
  background: hsl(var(--accent) / 0.4);
  min-height: calc(100vh - 120px);
}

/* ==================== 统计卡片 ==================== */
.stats-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.stat-card {
  background: hsl(var(--card));
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px hsl(var(--foreground) / 0.06);
  border: 1px solid hsl(var(--border));
}

.stat-icon {
  font-size: 2rem;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ff2442 0%, #ff6b8a 100%);
  border-radius: 12px;
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: 700;
  color: hsl(var(--foreground));
  line-height: 1;
}

.stat-label {
  font-size: 0.85rem;
  color: hsl(var(--muted-foreground));
  margin-top: 4px;
}

/* ==================== 词云区域 ==================== */
.wordcloud-section {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}

.wordcloud-card {
  background: hsl(var(--card));
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px hsl(var(--foreground) / 0.06);
  border: 1px solid hsl(var(--border));
}

.wordcloud-card h4 {
  margin: 0 0 12px 0;
  font-size: 0.95rem;
  color: hsl(var(--foreground));
}

.wordcloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.word-tag {
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.2s;
}

.word-tag:hover {
  transform: scale(1.1);
}

.word-tag.positive {
  background: hsl(120 60% 90%);
  color: hsl(120 60% 40%);
}

.word-tag.negative {
  background: hsl(0 90% 95%);
  color: hsl(0 80% 60%);
}

.word-tag.neutral {
  background: hsl(220 70% 90%);
  color: hsl(220 70% 50%);
}

.word-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.word-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px solid hsl(var(--border) / 0.5);
}

.word-item:last-child {
  border-bottom: none;
}

.word-rank {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ff2442;
  color: white;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
}

.word-rank.negative {
  background: hsl(0 80% 60%);
}

.word-text {
  flex: 1;
  font-size: 0.9rem;
  color: hsl(var(--foreground));
}

.word-count {
  font-size: 0.8rem;
  color: hsl(var(--muted-foreground));
}

/* ==================== 筛选栏 ==================== */
.filter-section {
  background: hsl(var(--card));
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px hsl(var(--foreground) / 0.06);
  border: 1px solid hsl(var(--border));
}

.filter-row {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.filter-row:last-child {
  margin-bottom: 0;
}

.filter-group {
  flex: 1;
}

.filter-input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid hsl(var(--input));
  border-radius: 8px;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s;
  background: hsl(var(--input-background));
  color: hsl(var(--foreground));
}

.filter-input:focus {
  border-color: #ff2442;
}

.filter-input.small {
  min-width: 120px;
}

.filter-select {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid hsl(var(--input));
  border-radius: 8px;
  font-size: 0.9rem;
  outline: none;
  background: hsl(var(--input-background));
  cursor: pointer;
  color: hsl(var(--foreground));
}

.checkbox-group {
  display: flex;
  align-items: center;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  color: hsl(var(--foreground));
}

.checkbox-label input {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.action-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.search-stats {
  font-size: 0.9rem;
  color: hsl(var(--muted-foreground));
}

.action-buttons {
  display: flex;
  gap: 12px;
}

.action-btn {
  padding: 8px 16px;
  background: #ff2442;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.2s;
}

.action-btn:hover {
  background: #e02040;
}

/* ==================== 主内容区 ==================== */
.main-content {
  display: flex;
  gap: 20px;
  align-items: stretch;
}

/* ==================== 表格区域 ==================== */
.table-section {
  flex: 1;
  background: hsl(var(--card));
  border-radius: 16px;
  box-shadow: 0 2px 12px hsl(var(--foreground) / 0.06);
  border: 1px solid hsl(var(--border));
  overflow: hidden;
  transition: all 0.3s ease;
}

.table-section.with-detail {
  flex: 0 0 55%;
  min-width: 0;
}

.table-container {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
  color: hsl(var(--foreground));
}

.data-table thead {
  background: hsl(var(--accent) / 0.3);
}

.data-table th {
  padding: 14px 10px;
  text-align: left;
  font-weight: 600;
  color: hsl(var(--foreground));
  border-bottom: 2px solid hsl(var(--border));
  white-space: nowrap;
  font-size: 0.85rem;
}

.data-table td {
  padding: 14px 10px;
  border-bottom: 1px solid hsl(var(--border) / 0.5);
  color: hsl(var(--foreground));
  vertical-align: top;
}

.data-table tbody tr {
  cursor: pointer;
  transition: background 0.2s ease;
}

.data-table tbody tr:hover {
  background: hsl(var(--accent) / 0.3);
}

.data-table tbody tr.selected {
  background: hsl(var(--primary) / 0.1);
}

/* 列宽设置 */
.col-title {
  min-width: 280px;
  max-width: 350px;
}

.col-author {
  width: 100px;
}

.col-type,
.col-sentiment {
  width: 70px;
}

.col-time {
  width: 100px;
}

.col-interaction {
  width: 120px;
}

.col-actions {
  width: 80px;
}

.title-content {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.note-title {
  font-weight: 600;
  font-size: 0.95rem;
  color: hsl(var(--foreground));
  line-height: 1.4;
}

.note-preview {
  font-size: 0.85rem;
  color: hsl(var(--muted-foreground));
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.note-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.tag {
  font-size: 0.75rem;
  color: #ff2442;
  background: hsl(0 90% 95%);
  padding: 2px 8px;
  border-radius: 4px;
}

.note-features {
  display: flex;
  gap: 6px;
  margin-top: 4px;
}

.feature-tag {
  font-size: 0.7rem;
  padding: 2px 6px;
  background: hsl(var(--primary) / 0.1);
  color: hsl(var(--primary));
  border-radius: 4px;
}

.feature-tag.ad {
  background: hsl(0 90% 95%);
  color: hsl(0 80% 60%);
}

.author-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.author-name {
  font-weight: 500;
  font-size: 0.9rem;
  color: hsl(var(--foreground));
}

.account-type {
  font-size: 0.7rem;
  padding: 2px 6px;
  border-radius: 4px;
  width: fit-content;
}

.account-type.kol {
  background: hsl(40 90% 95%);
  color: hsl(40 90% 50%);
}

.account-type.koc {
  background: hsl(170 60% 95%);
  color: hsl(170 60% 45%);
}

.account-type.素人 {
  background: hsl(120 60% 95%);
  color: hsl(120 60% 45%);
}

.note-type {
  font-size: 0.8rem;
  padding: 4px 8px;
  background: hsl(var(--accent) / 0.5);
  color: hsl(var(--foreground));
  border-radius: 4px;
}

.sentiment-tag {
  font-size: 0.8rem;
  padding: 4px 10px;
  border-radius: 12px;
  font-weight: 500;
}

.sentiment-positive {
  background: hsl(120 60% 90%);
  color: hsl(120 60% 40%);
}

.sentiment-negative {
  background: hsl(0 90% 95%);
  color: hsl(0 80% 60%);
}

.sentiment-neutral {
  background: hsl(var(--accent) / 0.5);
  color: hsl(var(--muted-foreground));
}

.time-info {
  font-size: 0.85rem;
  color: hsl(var(--foreground));
}

.time-small {
  font-size: 0.75rem;
  color: hsl(var(--muted-foreground));
  margin-top: 2px;
}

.interaction-stats {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.8rem;
  color: hsl(var(--muted-foreground));
}

.action-icons {
  display: flex;
  gap: 8px;
}

.icon-btn {
  background: none;
  border: none;
  font-size: 1.1rem;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: background 0.2s;
}

.icon-btn:hover {
  background: hsl(var(--accent) / 0.5);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: hsl(var(--muted-foreground));
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 1rem;
}

.detail-panel {
  flex: 1;
  background: hsl(var(--card));
  border-radius: 16px;
  box-shadow: 0 2px 12px hsl(var(--foreground) / 0.06);
  border: 1px solid hsl(var(--border));
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - 200px);
  min-width: 0;
}

.detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid hsl(var(--border) / 0.5);
}

.detail-header h3 {
  margin: 0;
  font-size: 1rem;
  color: hsl(var(--foreground));
}

.close-btn {
  background: hsl(var(--accent) / 0.5);
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 0.9rem;
  color: hsl(var(--foreground));
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: hsl(var(--accent) / 0.8);
}

.detail-content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.original-post {
  background: hsl(var(--accent) / 0.3);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}

.post-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.post-platform {
  font-size: 0.8rem;
  font-weight: 600;
  color: #ff2442;
}

.post-author {
  font-size: 0.8rem;
  color: hsl(var(--muted-foreground));
}

.post-type {
  font-size: 0.75rem;
  padding: 2px 8px;
  background: hsl(var(--primary) / 0.1);
  color: hsl(var(--primary));
  border-radius: 4px;
}

.post-title {
  margin: 0 0 10px 0;
  font-size: 1rem;
  color: hsl(var(--foreground));
  line-height: 1.4;
}

.post-content {
  font-size: 0.9rem;
  line-height: 1.6;
  color: hsl(var(--foreground));
  margin-bottom: 12px;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}

.ocr-section,
.subtitle-section {
  background: hsl(var(--card));
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
}

.ocr-section h5,
.subtitle-section h5 {
  margin: 0 0 8px 0;
  font-size: 0.85rem;
  color: hsl(var(--muted-foreground));
}

.ocr-text,
.subtitle-text {
  font-size: 0.85rem;
  color: hsl(var(--foreground));
  line-height: 1.5;
}

.post-stats {
  display: flex;
  gap: 16px;
  font-size: 0.85rem;
  color: hsl(var(--muted-foreground));
  margin-bottom: 12px;
}

.post-actions {
  display: flex;
  gap: 10px;
}

.view-source-btn {
  padding: 8px 16px;
  background: #ff2442;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-size: 0.85rem;
  transition: background 0.2s;
}

.view-source-btn:hover {
  background: #e02040;
}

.replies-section {
  margin-top: 16px;
}

.replies-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.replies-header h4 {
  margin: 0;
  font-size: 0.95rem;
  color: hsl(var(--foreground));
}

.sort-options {
  display: flex;
  gap: 8px;
}

.sort-btn {
  padding: 4px 10px;
  background: hsl(var(--accent) / 0.5);
  border: none;
  border-radius: 4px;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s;
  color: hsl(var(--foreground));
}

.sort-btn.active {
  background: #ff2442;
  color: white;
}

.replies-tree {
  margin-top: 12px;
}

.tree-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tree-node {
  position: relative;
}

.tree-node.child {
  margin-left: 20px;
  padding-left: 12px;
  border-left: 2px solid hsl(var(--border));
}

.node-content {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 10px;
  padding: 12px;
}

.node-content.level-1 {
  background: hsl(0 60% 97%);
  border-color: hsl(0 60% 90%);
}

.node-content.level-2 {
  background: hsl(240 50% 97%);
  border-color: hsl(240 50% 90%);
}

.node-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.node-author {
  font-size: 0.85rem;
  font-weight: 600;
  color: hsl(var(--foreground));
}

.node-time {
  font-size: 0.75rem;
  color: hsl(var(--muted-foreground));
}

.node-text {
  font-size: 0.9rem;
  color: hsl(var(--foreground));
  line-height: 1.5;
  margin-bottom: 8px;
}

:deep(.negative-highlight) {
  background: hsl(0 80% 60%);
  color: white;
  padding: 0 4px;
  border-radius: 3px;
}

.node-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.node-likes {
  font-size: 0.8rem;
  color: #ff2442;
}

.toggle-btn {
  background: none;
  border: none;
  color: hsl(var(--primary));
  font-size: 0.8rem;
  cursor: pointer;
  padding: 0;
}

.toggle-btn:hover {
  text-decoration: underline;
}

.children-container {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.no-replies {
  text-align: center;
  padding: 30px 20px;
  color: hsl(var(--muted-foreground));
  font-size: 0.9rem;
}

/* ==================== 响应式 ==================== */
@media (max-width: 1400px) {
  .wordcloud-section {
    grid-template-columns: 1fr 1fr;
  }
  
  .wordcloud-card:first-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 1200px) {
  .stats-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .main-content {
    flex-direction: column;
  }
  
  .table-section.with-detail {
    flex: 1;
  }
  
  .detail-panel {
    flex: 1;
    max-height: 500px;
  }
}

@media (max-width: 768px) {
  .stats-cards {
    grid-template-columns: 1fr;
  }
  
  .wordcloud-section {
    grid-template-columns: 1fr;
  }
  
  .filter-row {
    flex-direction: column;
  }
  
  .action-section {
    flex-direction: column;
    gap: 12px;
  }
  
  .data-table {
    font-size: 0.8rem;
  }
  
  .data-table th,
  .data-table td {
    padding: 10px 6px;
  }
  
  .col-title {
    min-width: 200px;
    max-width: 250px;
  }
  
  .col-time,
  .col-type {
    display: none;
  }
}
</style>
