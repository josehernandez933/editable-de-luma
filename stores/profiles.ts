import { defineStore } from 'pinia'

interface Profile {
    id: number;
    name: string;
    avatar: string;
    bio: string;
    path: string;
    type: string;
    joinedAt: string;
    interests: string[];
}

export const useUserStore = defineStore('user', {
  state: () => ({
    // Estado del usuario
    profiles: [] as Profile[],
    currentProfile: null as Profile | null
  }),
  actions: {
    async fetchProfile() {
      try {
        const response = await fetch('/api/profiles'); // Corregido: Endpoint a /api/profiles

        const data: Profile[] = await response.json(); 
        console.log(data); 
        
        this.profiles = data; 
                
        if (this.profiles.length > 0) {
              this.setCurrentProfile(this.profiles[0] as Profile);
        }

        console.log('Datos cargados:', this.profiles);

      } catch (error) {
        console.error('Error fetching profiles:', error); 
      }
    },
    setCurrentProfile(profile: Profile) {
      this.currentProfile = profile; // Corregido: Asignar a currentProfile
    },    
  },
})
