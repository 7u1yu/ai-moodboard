export interface InspirationItem {
  id: string;
  type: 'image' | 'palette' | 'material' | 'texture';
  title: string;
  colors: string[];
  emoji: string;
  description: string;
  style: string;
}

export interface Template {
  id: string;
  icon: string;
  label: string;
  options: string[];
}

export const STYLE_TEMPLATES: Template[] = [
  { id: 'style', icon: '🎨', label: '风格', options: ['极简主义', '北欧风', '工业风', '日式侘寂', '包豪斯', '孟菲斯', '新中式', '赛博朋克', '波西米亚'] },
  { id: 'color', icon: '🌈', label: '色彩倾向', options: ['暖色系', '冷色系', '大地色', '莫兰迪', '黑白灰', '马卡龙', '霓虹色', '自然森林'] },
  { id: 'material', icon: '🪵', label: '材质偏好', options: ['木质', '金属', '玻璃', '石材', '织物', '皮革', '陶瓷', '混凝土'] },
  { id: 'mood', icon: '💭', label: '情感基调', options: ['温暖治愈', '冷静专业', '活力四射', '优雅高级', '自然有机', '科技未来', '复古怀旧', '轻盈通透'] },
];

export function generateInspirations(style: string, colors: string[], _materials: string[], _moods: string[]): InspirationItem[] {
  const items: InspirationItem[] = [];
  const baseColors = colors.length > 0 ? colors : ['#6366f1', '#8b5cf6', '#a78bfa'];
  const baseStyle = style || '极简主义';

  for (let i = 0; i < 12; i++) {
    const types = ['image', 'palette', 'material', 'texture'] as const;
    const type = types[i % 4];
    const shuffled = [...baseColors].sort(() => Math.random() - 0.5).slice(0, 3);
    const colorPalette = type === 'palette' ? [...shuffled, ...baseColors].slice(0, 4) : shuffled.slice(0, 2);

    const titles: Record<string, string[]> = {
      image: ['概念草图', '氛围参考', '造型探索', '视觉效果'],
      palette: ['主色调', '辅助色盘', '色彩搭配'],
      material: ['材质样本', '表面处理', '肌理参考'],
      texture: ['纹理图案', '织物肌理', '表面质感'],
    };

    items.push({
      id: `${type}-${i}`,
      type,
      title: `${baseStyle}·${titles[type][i % titles[type].length]}`,
      colors: colorPalette,
      emoji: ['🪑', '🛋️', '💡', '🖼️', '🏺', '🪴', '📐', '🎯', '✨', '🌟', '💎', '🔮'][i],
      description: `${baseStyle}风格，融合${colorPalette.slice(0,2).join('与')}色调`,
      style: baseStyle,
    });
  }
  return items;
}
