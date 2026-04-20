export const authService = {
  async register(email, password, name) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
        if (users.find(u => u.email === email)) {
          reject(new Error('Email already exists.'));
        } else {
          const newUser = { id: Date.now().toString(), email, name };
          users.push(newUser);
          localStorage.setItem('mockUsers', JSON.stringify(users));
          localStorage.setItem('currentUser', JSON.stringify(newUser));
          resolve(newUser);
        }
      }, 800);
    });
  },

  async login(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
        const user = users.find(u => u.email === email); 
        if (user) {
          localStorage.setItem('currentUser', JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error('Invalid email or password.'));
        }
      }, 800);
    });
  },

  async logout() {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem('currentUser');
        resolve();
      }, 400);
    });
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  }
};
