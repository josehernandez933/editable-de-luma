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

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password?: string;
}

export const useUserStore = defineStore('user', {
  state: () => ({
    // Estado de autenticación
    isAuthenticated: false,
    currentUser: null as UserData | null,
    view: 'home' as string,
    registrationData: {
      firstName: '',
      lastName: '',
      email: '',
      phone: ''
    } as UserData,

    // Estado de perfiles
    profiles: [] as Profile[],
    currentProfile: null as Profile | null
  }),
  actions: {
    // Métodos de autenticación
    login(user: UserData) {
      this.isAuthenticated = true;
      this.currentUser = user;
      this.view = 'dashboard';
    },

    logout() {
      this.isAuthenticated = false;
      this.currentUser = null;
      this.view = 'home';
    },

    setView(view: string) {
      this.view = view;
    },

    async registerUser(userData: UserData) {
      try {
        // Simulación de registro exitoso
        // En producción, aquí iría la llamada a la API
        this.currentUser = userData;
        this.isAuthenticated = true;
        this.view = 'dashboard';

        return {
          success: true,
          message: 'Registro exitoso'
        };
      } catch (error) {
        return {
          success: false,
          message: 'Error al registrar usuario'
        };
      }
    },

    updateRegistrationData(data: Partial<UserData>) {
      this.registrationData = {
        ...this.registrationData,
        ...data
      };
    },

    // Métodos de perfiles
    async fetchProfile() {
      try {
        const response = await fetch('/api/profiles');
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
      this.currentProfile = profile;
    },
  },
})
