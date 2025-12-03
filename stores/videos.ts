import { defineStore } from 'pinia'

interface Video {
  id: number;
  title: string;
  thumbnail: string;
  youtubeId: string;
  youtubeUrl: string;
  rate: number;
  duration: number;
  instructor: string;
  category: string;
}

export const useVideosStore = defineStore('videos', {
  state: () => ({
    videos: [] as Video[],
    currentVideo: null as Video | null,
  }),
  actions: {
    async fetchVideos() {
      try {
        const response = await fetch('/api/videos');
        const data: Video[] = await response.json();
        this.videos = data;
        if (this.videos.length > 0) {
          this.setCurrentVideo(this.videos[0] as Video);
        }
      } catch (error) {
        console.error('Error fetching videos:', error);
      }
    },
    setCurrentVideo(video: Video) {
      this.currentVideo = video;
    },
  },
})
