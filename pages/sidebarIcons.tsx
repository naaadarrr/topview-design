import React from 'react';

const Stroke: React.FC<{ size: number; stroke: number; children: React.ReactNode }> = ({ size, stroke, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export type SidebarIconId =
  | 'sidebarHome'
  | 'sidebarCanvas'
  | 'sidebarMarketer'
  | 'sidebarFilm'
  | 'sidebarDrama'
  | 'sidebarMotion'
  | 'sidebarBoard'
  | 'sidebarOther'
  | 'sidebarImage'
  | 'sidebarVideo'
  | 'sidebarAudio'
  | 'sidebarPaintbrush'
  | 'sidebarRepeat'
  | 'sidebarSmile'
  | 'sidebarRotate'
  | 'sidebarLightbulb'
  | 'sidebarShirt'
  | 'sidebarCamera'
  | 'sidebarExtend'
  | 'sidebarMotionControl'
  | 'sidebarLink'
  | 'sidebarEraser'
  | 'sidebarSplit'
  | 'sidebarCircleUser'
  | 'sidebarBag'
  | 'sidebarUserPen'
  | 'sidebarSpeech'
  | 'sidebarMic'
  | 'sidebarMusic'
  | 'sidebarBook'
  | 'sidebarCharacter'
  | 'sidebarMountain'
  | 'sidebarBox'
  | 'sidebarCode'
  | 'sidebarPuzzle'
  | 'sidebarShared'
  | 'sidebarClickEdit'
  | 'sidebarUpscale'
  | 'sidebarRecast'
  | 'sidebarClip'
  | 'sidebarDepth'
  | 'sidebarMicDouble'
  | 'sidebarVoiceDesign';

export const SIDEBAR_ICONS: { id: SidebarIconId; en: string; zh: string }[] = [
  { id: 'sidebarHome', en: 'Home', zh: '首页' },
  { id: 'sidebarCanvas', en: 'Canvas', zh: '画布' },
  { id: 'sidebarMarketer', en: 'AI Marketer', zh: 'AI Marketer' },
  { id: 'sidebarFilm', en: 'Film Studio', zh: 'Film Studio' },
  { id: 'sidebarDrama', en: 'Drama Studio', zh: 'Drama Studio' },
  { id: 'sidebarMotion', en: 'Motion Studio', zh: 'Motion Studio' },
  { id: 'sidebarBoard', en: 'Board', zh: 'Board' },
  { id: 'sidebarOther', en: 'Other tools', zh: '其他工具' },
  { id: 'sidebarImage', en: 'Image', zh: '图片' },
  { id: 'sidebarVideo', en: 'Video', zh: '视频' },
  { id: 'sidebarAudio', en: 'Audio', zh: '音频' },
  { id: 'sidebarPaintbrush', en: 'Inpaint', zh: '局部重绘' },
  { id: 'sidebarRepeat', en: 'Character swap', zh: '角色替换' },
  { id: 'sidebarSmile', en: 'Face swap', zh: '换脸' },
  { id: 'sidebarRotate', en: 'Photo angle', zh: '图片角度' },
  { id: 'sidebarLightbulb', en: 'Relight', zh: '重新打光' },
  { id: 'sidebarShirt', en: 'Virtual try-on', zh: '虚拟试穿' },
  { id: 'sidebarCamera', en: 'Product photography', zh: '商品摄影' },
  { id: 'sidebarExtend', en: 'Video extend', zh: '视频延长' },
  { id: 'sidebarMotionControl', en: 'Motion control', zh: '动作控制' },
  { id: 'sidebarLink', en: 'URL to video', zh: '链接转视频' },
  { id: 'sidebarEraser', en: 'Remove watermark', zh: '去水印' },
  { id: 'sidebarSplit', en: 'Separate audio', zh: '分离音频' },
  { id: 'sidebarCircleUser', en: 'AI Avatar', zh: 'AI 头像' },
  { id: 'sidebarBag', en: 'Product avatar', zh: '商品数字人' },
  { id: 'sidebarUserPen', en: 'Design my avatar', zh: '设计数字人' },
  { id: 'sidebarSpeech', en: 'Video lip sync', zh: '视频对口型' },
  { id: 'sidebarMic', en: 'Voiceover', zh: '配音' },
  { id: 'sidebarMusic', en: 'AI Music', zh: 'AI 音乐' },
  { id: 'sidebarBook', en: 'Project assets', zh: '项目素材' },
  { id: 'sidebarCharacter', en: 'Character', zh: '角色' },
  { id: 'sidebarMountain', en: 'Environment', zh: '场景' },
  { id: 'sidebarBox', en: 'Object', zh: '物体' },
  { id: 'sidebarCode', en: 'API', zh: 'API' },
  { id: 'sidebarPuzzle', en: 'Plugins', zh: '插件' },
  { id: 'sidebarShared', en: 'Shared assets', zh: '共享素材' },
  { id: 'sidebarClickEdit', en: 'Click to edit', zh: '点击编辑' },
  { id: 'sidebarUpscale', en: 'Upscale', zh: '高清放大' },
  { id: 'sidebarRecast', en: 'Video recast', zh: '视频重演' },
  { id: 'sidebarClip', en: 'Clip edit', zh: '片段编辑' },
  { id: 'sidebarDepth', en: 'Video depth', zh: '视频深度' },
  { id: 'sidebarMicDouble', en: 'Voice clone', zh: '声音克隆' },
  { id: 'sidebarVoiceDesign', en: 'Voice design', zh: '声音设计' },
];

export function sidebarGlyph(id: SidebarIconId, size: number): React.ReactNode {
  switch (id) {
    case 'sidebarHome':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </Stroke>
      );
    case 'sidebarCanvas':
      return (
        <Stroke size={size} stroke={1.5}>
      <line x1="22" x2="2" y1="6" y2="6" />
      <line x1="22" x2="2" y1="18" y2="18" />
      <line x1="6" x2="6" y1="2" y2="22" />
      <line x1="18" x2="18" y1="2" y2="22" />
    </Stroke>
      );
    case 'sidebarMarketer':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="m3 11 18-5v12L3 14v-3z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </Stroke>
      );
    case 'sidebarFilm':
      return (
        <Stroke size={size} stroke={1.5}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M7 3v18" />
      <path d="M3 7.5h4" />
      <path d="M3 12h18" />
      <path d="M3 16.5h4" />
      <path d="M17 3v18" />
      <path d="M17 7.5h4" />
      <path d="M17 16.5h4" />
    </Stroke>
      );
    case 'sidebarDrama':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" />
      <path d="m6.2 5.3 3.1 3.9" />
      <path d="m12.4 3.4 3.1 4" />
      <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </Stroke>
      );
    case 'sidebarMotion':
      return (
        <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: 5,
        border: '1px solid currentColor',
        fontSize: Math.max(7, Math.round(size * 0.42)),
        fontWeight: 700,
        lineHeight: 1,
        letterSpacing: '-0.04em',
      }}
    >
      AE
    </span>
      );
    case 'sidebarBoard':
      return (
        <Stroke size={size} stroke={1.5}>
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </Stroke>
      );
    case 'sidebarOther':
      return (
        <Stroke size={size} stroke={1.5}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path d="M9 3v18" />
      <path d="M15 3v18" />
    </Stroke>
      );
    case 'sidebarImage':
      return (
        <Stroke size={size} stroke={1.5}>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </Stroke>
      );
    case 'sidebarVideo':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </Stroke>
      );
    case 'sidebarAudio':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M2 10v3" />
      <path d="M6 6v11" />
      <path d="M10 3v18" />
      <path d="M14 8v7" />
      <path d="M18 5v13" />
      <path d="M22 10v3" />
    </Stroke>
      );
    case 'sidebarPaintbrush':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="m14.622 17.897-10.68-2.913" />
      <path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" />
      <path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" />
    </Stroke>
      );
    case 'sidebarRepeat':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v1a4 4 0 0 1-4 4H3" />
    </Stroke>
      );
    case 'sidebarSmile':
      return (
        <Stroke size={size} stroke={1.5}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" x2="9.01" y1="9" y2="9" />
      <line x1="15" x2="15.01" y1="9" y2="9" />
    </Stroke>
      );
    case 'sidebarRotate':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2" />
      <path d="m15.194 13.707 3.814 1.86-1.86 3.814" />
      <path d="M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4" />
    </Stroke>
      );
    case 'sidebarLightbulb':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </Stroke>
      );
    case 'sidebarShirt':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
    </Stroke>
      );
    case 'sidebarCamera':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </Stroke>
      );
    case 'sidebarExtend':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M3 5v14" />
      <path d="M21 12H7" />
      <path d="m15 18 6-6-6-6" />
    </Stroke>
      );
    case 'sidebarMotionControl':
      return (
        <Stroke size={size} stroke={1.5}>
      <circle cx="12" cy="5" r="1" />
      <path d="m9 20 3-6 3 6" />
      <path d="m6 8 6 2 6-2" />
      <path d="M12 10v4" />
    </Stroke>
      );
    case 'sidebarLink':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M9 17H7A5 5 0 0 1 7 7h2" />
      <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
      <line x1="8" x2="16" y1="12" y2="12" />
    </Stroke>
      );
    case 'sidebarEraser':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" />
      <path d="M22 21H7" />
      <path d="m5 11 9 9" />
    </Stroke>
      );
    case 'sidebarSplit':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M16 3h5v5" />
      <path d="M8 3H3v5" />
      <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
      <path d="m15 9 6-6" />
    </Stroke>
      );
    case 'sidebarCircleUser':
      return (
        <Stroke size={size} stroke={1.5}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="10" r="3" />
      <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
    </Stroke>
      );
    case 'sidebarBag':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </Stroke>
      );
    case 'sidebarUserPen':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M11.5 15H7a4 4 0 0 0-4 4v2" />
      <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
      <circle cx="10" cy="7" r="4" />
    </Stroke>
      );
    case 'sidebarSpeech':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.77 5.77 0 0 1 .029 2.758L2 20" />
      <path d="M19.8 17.8a7.5 7.5 0 0 0 .003-10.603" />
      <path d="M17 15a3.5 3.5 0 0 0-.025-4.975" />
    </Stroke>
      );
    case 'sidebarMic':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" x2="12" y1="19" y2="22" />
    </Stroke>
      );
    case 'sidebarMusic':
      return (
        <Stroke size={size} stroke={1.5}>
      <circle cx="8" cy="18" r="4" />
      <path d="M12 18V2l7 4" />
    </Stroke>
      );
    case 'sidebarBook':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    </Stroke>
      );
    case 'sidebarCharacter':
      return (
        <Stroke size={size} stroke={1.5}>
      <circle cx="12" cy="8" r="5" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </Stroke>
      );
    case 'sidebarMountain':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </Stroke>
      );
    case 'sidebarBox':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </Stroke>
      );
    case 'sidebarCode':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </Stroke>
      );
    case 'sidebarPuzzle':
      return (
        <Stroke size={size} stroke={1.5}>
      <path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />
    </Stroke>
      );
    case 'sidebarShared':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 3 4 .5L6.5 21l-4-.5Z" />
      <rect x="11" y="3" width="10.5" height="18" rx=".75" />
      <path d="M16.25 3v18M13.1 8h1M18.35 8h1" />
    </svg>
      );
    case 'sidebarClickEdit':
      return (
        <svg width={size} height={size} viewBox="5 1 28 28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.18 21.89A12 12 0 1 1 12.11 24.82L7.33 26.67Z" />
      <path d="M19 11v8" />
      <path d="M15 15h8" />
    </svg>
      );
    case 'sidebarUpscale':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" />
      <path d="M6.5 8.5v7m4-7v7m-4-3.5h4M14 8.5v7h1a3.5 3.5 0 0 0 0-7h-1Z" />
    </svg>
      );
    case 'sidebarRecast':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="12" r="8" strokeDasharray="0.1 2.4" />
      <circle cx="15" cy="12" r="8" />
    </svg>
      );
    case 'sidebarClip':
      return (
        <svg width={size} height={size} viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">
      <path d="M37.7,123.5h-0.3c-4.6,0-8.3-3.7-8.3-8.3v0c0-4.6,3.7-8.3,8.3-8.3h0.3c4.6,0,8.3,3.7,8.3,8.3v0C46,119.8,42.2,123.5,37.7,123.5z" />
      <path d="M0,81.3v71.2c0,15.5,12.8,28.1,28.6,28.1h22.7v-13.8H28.6c-8,0-14.5-6.4-14.5-14.3V81.3c0-7.9,6.5-14.3,14.5-14.3h22.7V53.2H28.6C12.8,53.2,0,65.8,0,81.3z" />
      <path d="M152.3,105.5v47c0,7.9-6.5,14.3-14.5,14.3H78.7v13.8h59.1c15.8,0,28.6-12.6,28.6-28.1V88.8L152.3,105.5z" />
      <polygon points="105.8,53.8 106.3,53.2 78.7,53.2 78.7,67.1 95.8,67.1 105.7,53.9" />
      <path d="M64.5,200c-3.9,0-7-3.1-7-6.9V25.4c0-3.8,3.1-6.9,7-6.9c3.9,0,7,3.1,7,6.9v167.7C71.5,196.9,68.3,200,64.5,200z" />
      <path d="M195.9,24.6L164.9,1.8c-2.1-1.5-4.7-2.1-7.4-1.6c-2.7,0.6-5.2,2.1-7,4.4l-14.3,18.8l-0.1,0.2l-35.7,46.9c-2.2,2.9-3.4,6.5-3.4,10.1l0.2,32.5c0,2.3,1,4.4,2.8,5.8c1.6,1.2,3.7,1.6,5.8,1.2l0.6-0.1l31.7-9c3.5-1,6.6-3.1,8.9-6.1l35.8-47.1l0.1-0.2L197.1,39C200.7,34.2,200.2,27.8,195.9,24.6z M138.8,98.9c-0.6,0.8-1.4,1.3-2.4,1.6l-28.6,8.1l-0.2-29.3c0-1,0.3-1.9,0.9-2.6l31.2-41.1L170,57.8L138.8,98.9z M177,48.6l-30.2-22.3l11.5-15.2l30.2,22.3L177,48.6z" />
    </svg>
      );
    case 'sidebarDepth':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8.6 3.6 15 7.3v7.4L8.6 18.4 2.2 14.7V7.3Z" />
      <path d="M2.2 7.3 8.6 11l6.4-3.7" />
      <path d="M8.6 11v7.4" />
      <path d="M14.8 20.4 21.2 14" />
      <path d="M18.6 14H21.2V16.6" />
      <path d="M17.4 20.4H14.8V17.8" />
    </svg>
      );
    case 'sidebarMicDouble':
      return (
        <svg width={size} height={size} viewBox="0 0 1024 1024" fill="currentColor" aria-hidden="true">
      <path d="M883.663346 304.209336l-10.494814 24.112476a21.603959 21.603959 0 0 1-39.829099 0l-10.546009-24.061281a186.142166 186.142166 0 0 0-94.658103-96.091542l-32.405938-14.385575a22.627843 22.627843 0 0 1 0-41.108954l30.61414-13.617661A186.244554 186.244554 0 0 0 822.332676 39.84241l10.80198-26.10905a21.603959 21.603959 0 0 1 40.187459 0l10.750785 26.10905a186.295749 186.295749 0 0 0 96.091541 99.214389l30.562947 13.617661a22.627843 22.627843 0 0 1 0 41.108954l-32.405938 14.385575a186.142166 186.142166 0 0 0-94.658104 96.040347zM383.956613 85.456455c173.548389 0 316.789803 129.521364 338.444956 297.131225l96.040347 150.97174c6.296888 9.931678 5.017033 24.778-9.624512 31.023694l-83.548959 35.835951v124.913884c0 47.149872-38.190884 85.340756-85.340757 85.340757h-85.289562v127.985538h-383.956613v-157.575794c0-50.375108-18.634694-97.985728-53.139595-140.988869A341.311832 341.311832 0 0 1 383.956613 85.456455z m0 85.289563a255.971075 255.971075 0 0 0-199.811021 415.952997C230.783521 644.906838 255.971075 711.203346 255.971075 781.08345v72.286231h213.326294l0.051195-127.985537H639.927688v-181.227522l66.091732-28.361595-65.784567-103.412314-2.457322-18.890666A256.022269 256.022269 0 0 0 383.956613 170.797212z m447.488634 554.33096l71.006376 47.303455A467.044824 467.044824 0 0 0 981.23952 512.057849c0-29.180703-2.662099-57.644686-7.730327-85.340756l-82.934628 21.347988c3.532401 20.784851 5.324198 42.184033 5.324198 63.992768 0 78.839091-23.754116 152.046819-64.453516 212.967935z" />
    </svg>
      );
    case 'sidebarVoiceDesign':
      return (
        <svg width={size} height={size} viewBox="96 80 880 672" fill="currentColor" aria-hidden="true">
      <path d="M832 480V352c0-70.692-57.308-128-128-128H320c-70.692 0-128 57.308-128 128v320c0 70.692 57.308 128 128 128h160c17.673 0 32 14.327 32 32 0 17.673-14.327 32-32 32H320c-106.039 0-192-85.961-192-192V352c0-106.039 85.961-192 192-192h384c106.039 0 192 85.961 192 192v128c0 17.673-14.327 32-32 32-17.673 0-32-14.327-32-32z" />
      <path d="M288 424m32 0l0 0q32 0 32 32l0 80q0 32-32 32l0 0q-32 0-32-32l0-80q0-32 32-32Z" />
      <path d="M416 336m32 0l0 0q32 0 32 32l0 256q0 32-32 32l0 0q-32 0-32-32l0-256q0-32 32-32Z" />
      <path d="M544 400m32 0l0 0q32 0 32 32l0 128q0 32-32 32l0 0q-32 0-32-32l0-128q0-32 32-32Z" />
      <path d="M672 448m32 0l0 0q32 0 32 32l0 32q0 32-32 32l0 0q-32 0-32-32l0-32q0-32 32-32Z" />
      <path d="M768 576c17.673 0 32 14.327 32 32v96h96c17.673 0 32 14.327 32 32 0 17.673-14.327 32-32 32h-96v96c0 17.673-14.327 32-32 32-17.673 0-32-14.327-32-32v-96h-96c-17.673 0-32-14.327-32-32 0-17.673 14.327-32 32-32h96v-96c0-17.673 14.327-32 32-32z" />
    </svg>
      );
  }
}
