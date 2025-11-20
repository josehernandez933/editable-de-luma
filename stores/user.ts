import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    isAuthenticated: false,
    currentUser: null,
    view: 'home',
  }),
  actions: {
    login(user) {
      this.isAuthenticated = true;
      this.currentUser = user;
      this.view = 'dashboard';
    },
    logout() {
      this.isAuthenticated = false;
      this.currentUser = null;
      this.view = 'home';
    },
    setView(view) {
      this.view = view;
    },
  },
});
