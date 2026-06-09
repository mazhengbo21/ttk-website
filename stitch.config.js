// Stitch 配置文件
// 在项目根目录创建 stitch.config.js

module.exports = {
  // 设计系统配置
  designSystem: {
    colors: {
      primary: '#1f6f46',    // 主色：深绿色
      secondary: '#b58a3c',  // 辅助色：金色
      background: '#ffffff', // 背景色
      text: '#132018',       // 文字颜色
    },
    fonts: {
      heading: 'Inter, sans-serif',
      body: 'Inter, sans-serif',
    },
    spacing: {
      xs: '4px',
      sm: '8px',
      md: '16px',
      lg: '24px',
      xl: '32px',
    },
    borderRadius: {
      sm: '4px',
      md: '8px',
      lg: '12px',
    },
  },
  
  // 组件配置
  components: {
    button: {
      primary: {
        backgroundColor: '#1f6f46',
        color: '#ffffff',
        borderRadius: '8px',
        padding: '12px 24px',
      },
      secondary: {
        backgroundColor: 'transparent',
        color: '#1f6f46',
        border: '2px solid #1f6f46',
        borderRadius: '8px',
        padding: '12px 24px',
      },
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      padding: '24px',
    },
  },
  
  // 响应式断点
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
};
