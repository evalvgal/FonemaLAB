tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        display: ['Quicksand', 'Nunito', 'sans-serif'],
      },
      colors: {
        cream: '#FFFBF5',
        peach: '#FFE8D6',
        coral: '#FF7B6B',
        tealSoft: '#2BB3A3',
        skySoft: '#4DA8DA',
        berry: '#8B5CF6',
        ink: '#2D3748',
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(45, 55, 72, 0.12)',
        card: '0 6px 20px -6px rgba(45, 55, 72, 0.08)',
        btn: '0 4px 0 rgba(0, 0, 0, 0.08)',
      }
    }
  }
};
