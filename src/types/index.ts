export type ContentType = 'software' | 'video';
export type SourceType = 'github' | 'manual' | 'youtube' | 'mega';
export type PlaybackMode = 'embed' | 'external';

export interface PortfolioContent {
  $id?: string; $createdAt?: string; $updatedAt?: string;
  title: string; slug: string; description: string; shortDescription?: string;
  contentType: ContentType; sourceType: SourceType; sourceId?: string;
  sourceUrl?: string; embedUrl?: string; playbackMode?: PlaybackMode;
  thumbnailUrl?: string; thumbnailFileId?: string; repositoryUrl?: string;
  liveDemoUrl?: string; clientName?: string; categories: string[]; tags: string[];
  technologies: string[]; isFeatured: boolean; isPublished: boolean; isVisible: boolean;
  displayOrder: number; publishedAt?: string; archivedAt?: string; durationSeconds?: number;
  showDownloadLink?: boolean; manualFields?: string[]; sourceSnapshot?: string;
}
export type ContentInput = Omit<PortfolioContent, '$id' | '$createdAt' | '$updatedAt'>;

export interface PersonChannel {
  $id?: string; $createdAt?: string; $updatedAt?: string;
  name: string; username?: string; avatarUrl?: string; description?: string;
  channelId: string; channelUrl?: string; ownerName?: string; channelType?: string;
  displayOrder: number; isActive: boolean;
}
export type YouTubeChannel = PersonChannel;
export interface SocialLink { $id?: string; label: string; platform: string; url: string; isVisible: boolean; displayOrder: number; }
export interface NavigationLink { $id?: string; label: string; href: string; isVisible: boolean; displayOrder: number; }
export interface SiteSettings { $id?: string; brandName: string; contactTitle: string; contactDescription: string; contactEmail: string; footerText: string; }
export interface NavLink { label: string; href: string; }

/** @deprecated Eski localStorage bileşenleri için geriye uyumluluk. */
export interface Video { $id?: string; title: string; embedUrl: string; category: 'portfolio' | 'content_creator'; thumbnailUrl?: string; }
/** @deprecated Eski localStorage bileşenleri için geriye uyumluluk. */
export interface Project { $id?: string; name: string; description: string; githubUrl: string; demoUrl?: string; tags: string[]; }
