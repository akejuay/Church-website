module.exports = {
  content: [
    "./src/**/*.{html,js}",
  ],
  theme: {
    extend: {
      keyframes: {
         'bounce-gentle': {
            '0% 100%': {
               transform: 'translateY(0)'
            },
            '50%':{
              transform: 'translateY(-20px)'
            },
         }
      },
      animation: {
        'bounce-gentle-slow': 'bounce-gentle 30s ease-in-out infinite'
      },
    },
  },
  plugins: [],
};
