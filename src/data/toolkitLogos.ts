export interface OfficialToolkitLogoAsset {
  src: string;
  width: number;
  height: number;
  surface: string;
  pad?: string;
}

export const OFFICIAL_TOOLKIT_LOGOS: Record<string, OfficialToolkitLogoAsset> = {
  pr: { src: '/media/logos/adobe-pr.svg', width: 60, height: 60, surface: '#00005B', pad: '0px' },
  ae: { src: '/media/logos/adobe-ae.svg', width: 60, height: 60, surface: '#00005B', pad: '0px' },
  vm: { src: '/media/logos/vmix-logo.png', width: 280, height: 106, surface: '#FFFFFF', pad: '6px' },
  ps: { src: '/media/logos/adobe-lr.svg', width: 60, height: 60, surface: '#001E36', pad: '0px' },
  vscode: { src: '/media/logos/vscode.svg', width: 48, height: 48, surface: '#0F1724', pad: '11px' },
  antigravity: { src: '/media/logos/antigravity.png', width: 64, height: 64, surface: '#0B0A09', pad: '11px' }
};
