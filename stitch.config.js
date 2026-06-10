// Stitch 配置文件 — TTK 涂泰克官网设计系统
// 颜色值对应 src/styles/tailwind.css 的 @theme

module.exports = {
  // 设计系统配置
  designSystem: {
    colors: {
      primary: '#001f61',       // 主色：深蓝
      accent: '#a2d40a',        // 强调色：亮绿
      background: '#ffffff',    // 背景色
      surface: '#f5f7fb',       // 浅背景
      text: '#1e2a3a',          // 主文字
      textSecondary: '#5a6874', // 辅助文字
      border: '#e2e8f0',        // 边框色
    },
    fonts: {
      heading: "'Inter', system-ui, sans-serif",
      body: "'Inter', system-ui, sans-serif",
      mono: "'SF Mono', Monaco, Consolas, monospace",
      icons: "'Material Symbols Outlined'",
    },
    spacing: {
      xs: '4px',
      sm: '8px',
      md: '16px',
      lg: '24px',
      xl: '32px',
      sectionPadding: '5rem',
      pageMaxWidth: '1280px',
    },
    borderRadius: {
      button: '4px',
      card: '8px',
      panel: '12px',
      pill: '999px',
    },
  },

  // 组件配置
  components: {
    button: {
      primary: {
        backgroundColor: '#a2d40a',
        color: '#001f61',
        borderRadius: '4px',
        padding: '12px 24px',
        fontWeight: '500',
        boxShadow: '0 2px 8px rgba(162,212,10,0.2)',
      },
      dark: {
        backgroundColor: '#001f61',
        color: '#ffffff',
        borderRadius: '4px',
        padding: '12px 24px',
        fontWeight: '500',
        boxShadow: '0 2px 8px rgba(0,31,97,0.15)',
      },
      ghost: {
        backgroundColor: 'transparent',
        color: '#001f61',
        border: '1px solid rgba(0,31,97,0.2)',
        borderRadius: '4px',
        padding: '12px 24px',
      },
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
      border: '1px solid #e2e8f0',
      hover: {
        boxShadow: '0 4px 12px rgba(0,31,97,0.08)',
      },
    },
    hero: {
      gradient: 'linear-gradient(90deg, rgba(0,31,97,0.88) 0%, rgba(0,31,97,0.55) 40%, rgba(0,31,97,0.15) 65%, transparent 100%)',
      heightDesktop: '792px',
      heightMobile: '672px',
    },
    section: {
      paddingDesktop: '5rem',
      paddingMobile: '3rem',
      backgroundSolid: '#001f61',
      backgroundSubtle: '#f5f7fb',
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
