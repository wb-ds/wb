export const dictionary = {
  zh: {
    // Navbar
    'nav.history': '历史记录',
    'nav.pricing': '定价方案',
    'nav.login': '登录',
    'nav.logout': '退出登录',
    'nav.settings': '设置',
    
    // Hero
    'hero.badge': '由 Gemini 2.5 AI 强力驱动',
    'hero.title.1': '文件转换',
    'hero.title.2': '从未如此智能',
    'hero.subtitle': '无缝转换您的文档、图片和数据。体验由先进 AI 技术赋能的下一代文件处理服务，精准、高效、流畅。',
    'hero.cta': '开始转换',

    // Settings
    'settings.title': '设置',
    'settings.general': '通用',
    'settings.language': '界面语言',
    'settings.language.desc': '选择您偏好的显示语言',
    'settings.theme': '外观主题',
    'settings.theme.desc': '深色模式 (默认)',
    'settings.conversion': '转换与下载',
    'settings.autoDownload': '自动下载',
    'settings.autoDownload.desc': '转换完成后立即下载文件',
    'settings.notifications': '处理通知',
    'settings.notifications.desc': '任务完成时播放提示音或弹窗',
    'settings.data': '数据管理',
    'settings.clearData': '清除本地数据',
    'settings.clearData.desc': '这将清除您的浏览器中的所有转换历史记录。此操作无法撤销。',
    'settings.clearHistory': '清空历史记录',
    'settings.footer': 'FlowConvert v1.0.0',
    'settings.loggedIn': '已登录',
    'settings.notLoggedIn': '未登录',

    // Notifications
    'toast.historyCleared': '历史记录已清空',
    'toast.conversionSuccess': '转换成功！',
    'toast.conversionComplete': '所有任务处理完成',
    'toast.copySuccess': '内容已复制到剪贴板',
    'toast.copyFail': '复制失败',

    // Workspace
    'workspace.back': '返回工具列表',
    'workspace.batchMode': '批量转换模式',
    'workspace.clear': '清空',
    'workspace.convertAll': '全部转换',
    'workspace.processing': '处理中...',
    'workspace.dragDrop': '拖放文件到此处',
    'workspace.dragDropDesc': '支持批量上传',
    'workspace.selectFile': '选择文件',
    'workspace.addMore': '添加更多文件',
    'workspace.preview': '预览',
    'workspace.previewSource': '源码视图',
    'workspace.previewRender': '渲染视图',
    'workspace.download': '下载结果',
    'workspace.copy': '复制内容',
    'workspace.error.binary': 'AI 模式不支持直接读取此格式，已为您执行标准转换模拟。',
  },
  en: {
    // Navbar
    'nav.history': 'History',
    'nav.pricing': 'Pricing',
    'nav.login': 'Sign In',
    'nav.logout': 'Sign Out',
    'nav.settings': 'Settings',

    // Hero
    'hero.badge': 'Powered by Gemini 2.5 AI',
    'hero.title.1': 'File Conversion',
    'hero.title.2': 'Reimagined with AI',
    'hero.subtitle': 'Seamlessly convert your documents, images, and data. Experience next-gen file processing empowered by advanced AI—precise, efficient, and smooth.',
    'hero.cta': 'Start Converting',

    // Settings
    'settings.title': 'Settings',
    'settings.general': 'General',
    'settings.language': 'Interface Language',
    'settings.language.desc': 'Select your preferred display language',
    'settings.theme': 'Appearance',
    'settings.theme.desc': 'Dark Mode (Default)',
    'settings.conversion': 'Conversion & Download',
    'settings.autoDownload': 'Auto Download',
    'settings.autoDownload.desc': 'Download files immediately after conversion',
    'settings.notifications': 'Notifications',
    'settings.notifications.desc': 'Play sound or show toast when tasks finish',
    'settings.data': 'Data Management',
    'settings.clearData': 'Clear Local Data',
    'settings.clearData.desc': 'This will remove all conversion history from your browser. This action cannot be undone.',
    'settings.clearHistory': 'Clear History',
    'settings.footer': 'FlowConvert v1.0.0',
    'settings.loggedIn': 'Logged in',
    'settings.notLoggedIn': 'Not logged in',

    // Notifications
    'toast.historyCleared': 'History cleared successfully',
    'toast.conversionSuccess': 'Conversion successful!',
    'toast.conversionComplete': 'All tasks completed',
    'toast.copySuccess': 'Copied to clipboard',
    'toast.copyFail': 'Copy failed',

    // Workspace
    'workspace.back': 'Back to Tools',
    'workspace.batchMode': 'Batch Mode',
    'workspace.clear': 'Clear',
    'workspace.convertAll': 'Convert All',
    'workspace.processing': 'Processing...',
    'workspace.dragDrop': 'Drag & Drop files here',
    'workspace.dragDropDesc': 'Batch upload supported',
    'workspace.selectFile': 'Select Files',
    'workspace.addMore': 'Add More Files',
    'workspace.preview': 'Preview',
    'workspace.previewSource': 'Source View',
    'workspace.previewRender': 'Render View',
    'workspace.download': 'Download',
    'workspace.copy': 'Copy',
    'workspace.error.binary': 'AI mode cannot read this format directly. Standard simulation executed.',
  }
};

export type Language = keyof typeof dictionary;
export type DictionaryKey = keyof typeof dictionary.zh;