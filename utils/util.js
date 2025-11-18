// utils/util.js
const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

/**
 * 统一错误处理函数
 */
function handleError(error, context = '') {
  console.error(`错误发生于: ${context}`, error);
  
  // 可能的话，将错误记录到日志
  if (typeof wx !== 'undefined' && wx.getSystemInfoSync) {
    const systemInfo = wx.getSystemInfoSync();
    const userInfo = wx.getStorageSync('userInfo') || {};
    
    // 在实际项目中，这里可以将错误信息发送到服务器记录
    console.log('错误详情:', {
      timestamp: new Date().toISOString(),
      context: context,
      error: error.message || error,
      stack: error.stack,
      systemInfo: {
        model: systemInfo.model,
        system: systemInfo.system,
        platform: systemInfo.platform
      },
      userInfo: userInfo.openid ? userInfo.openid : 'anonymous'
    });
  }
}

/**
 * 统一的日志记录函数
 */
function logEvent(eventType, data) {
  console.log(`[${new Date().toISOString()}] ${eventType}:`, data);
  
  // 在实际项目中，这里可以将日志发送到服务器
  // 例如，记录用户行为、错误信息等
}

/**
 * 带错误处理的异步操作包装器
 */
async function safeExecute(asyncFunc, context = 'unknown') {
  try {
    return await asyncFunc();
  } catch (error) {
    handleError(error, context);
    throw error; // 重新抛出错误以便调用方可以处理
  }
}

module.exports = {
  formatTime,
  handleError,
  logEvent,
  safeExecute
}