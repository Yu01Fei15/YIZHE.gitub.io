// 图片滚动效果
function initImageSlider() {
  const sliderWrapper = document.querySelector('.slider-wrapper');
  const sliderItems = document.querySelectorAll('.slider-item');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  
  if (!sliderWrapper || !sliderItems.length) return;
  
  let currentIndex = 0;
  const itemCount = sliderItems.length;
  const itemWidth = 100;
  
  // 复制第一张图片到末尾，实现无缝循环
  const firstSlide = sliderItems[0].cloneNode(true);
  sliderWrapper.appendChild(firstSlide);
  
  // 自动滚动
  let autoSlideInterval = setInterval(nextSlide, 7000);
  
  function nextSlide() {
    currentIndex++;
    updateSlider();
    
    // 当滚动到最后一张（复制的第一张）时，立即重置到第一张，实现无缝循环
    if (currentIndex === itemCount) {
      setTimeout(() => {
        currentIndex = 0;
        // 禁用过渡效果
        sliderWrapper.style.transition = 'none';
        updateSlider();
        // 重新启用过渡效果
        setTimeout(() => {
          sliderWrapper.style.transition = 'transform 2s ease';
        }, 50);
      }, 2000);
    }
  }
  
  function prevSlide() {
    if (currentIndex === 0) {
      // 如果当前是第一张，先快速滚动到最后一张（复制的第一张）
      currentIndex = itemCount;
      sliderWrapper.style.transition = 'none';
      updateSlider();
      setTimeout(() => {
        sliderWrapper.style.transition = 'transform 2s ease';
        currentIndex--;
        updateSlider();
      }, 50);
    } else {
      currentIndex--;
      updateSlider();
    }
  }
  
  function updateSlider() {
    const translateX = -currentIndex * itemWidth;
    sliderWrapper.style.transform = `translateX(${translateX}%)`;
  }
  
  // 按钮事件
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      clearInterval(autoSlideInterval);
      nextSlide();
      autoSlideInterval = setInterval(nextSlide, 7000);
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      clearInterval(autoSlideInterval);
      prevSlide();
      autoSlideInterval = setInterval(nextSlide, 7000);
    });
  }
}

// 导航高亮功能
function initNavHighlight() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  
  if (!navLinks.length || !sections.length) return;
  
  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}

// 返回顶部按钮功能
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  
  if (!backToTopBtn) return;
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// 背景音乐功能
function initBackgroundMusic() {
  // 检查文件路径
  console.log('Background music path:', 'voice/2月28日.MP3');
  
  const backgroundMusic = new Audio('voice/2月28日.MP3');
  backgroundMusic.volume = 0.4; // 设置音量为40%
  console.log('Background music volume set to:', backgroundMusic.volume);
  backgroundMusic.loop = false; // 不使用默认循环
  
  const musicToggle = document.getElementById('musicToggle');
  const musicIcon = document.getElementById('musicIcon');
  
  let isMusicPlaying = false;
  let playInterval = null;
  
  // 监听音频加载事件
  backgroundMusic.addEventListener('loadeddata', () => {
    console.log('Background music loaded successfully');
  });
  
  backgroundMusic.addEventListener('error', (e) => {
    console.error('Error loading background music:', e);
  });
  
  // 播放结束后等待25秒再重新播放
  backgroundMusic.addEventListener('ended', () => {
    if (isMusicPlaying) {
      setTimeout(() => {
        if (isMusicPlaying) {
          backgroundMusic.play().catch((e) => {
            console.error('Error playing music after interval:', e);
          });
        }
      }, 25000); // 25秒间隔
    }
  });
  
  // 切换音乐播放状态
  function toggleMusic() {
    if (isMusicPlaying) {
      // 停止音乐
      backgroundMusic.pause();
      backgroundMusic.currentTime = 0;
      isMusicPlaying = false;
      musicIcon.classList.add('muted');
      musicToggle.title = '开启背景音乐';
      console.log('Background music stopped');
    } else {
      // 开始音乐
      backgroundMusic.play().then(() => {
        isMusicPlaying = true;
        musicIcon.classList.remove('muted');
        musicToggle.title = '关闭背景音乐';
        console.log('Background music started playing');
      }).catch((e) => {
        console.error('Error playing music:', e);
      });
    }
  }
  
  // 绑定音乐切换按钮事件
  if (musicToggle) {
    musicToggle.addEventListener('click', toggleMusic);
  }
  
  // 尝试自动播放
  try {
    backgroundMusic.play().then(() => {
      isMusicPlaying = true;
      musicIcon.classList.remove('muted');
      musicToggle.title = '关闭背景音乐';
      console.log('Background music started playing automatically');
    }).catch((e) => {
      console.log('Auto play failed, waiting for user interaction:', e);
      // 自动播放失败，添加点击事件监听器
      const playMusicOnClick = () => {
        try {
          backgroundMusic.play().then(() => {
            isMusicPlaying = true;
            musicIcon.classList.remove('muted');
            musicToggle.title = '关闭背景音乐';
            console.log('Background music started playing on click');
            // 播放成功后移除事件监听器
            document.removeEventListener('click', playMusicOnClick);
          }).catch((e) => {
            console.error('Error playing music on click:', e);
          });
        } catch (e) {
          console.error('Error in click handler:', e);
        }
      };
      
      // 添加点击事件监听器
      document.addEventListener('click', playMusicOnClick);
      console.log('Click listener added for background music');
    });
  } catch (e) {
    console.error('Error in background music initialization:', e);
  }
}

// 模式切换功能
function initModeToggle() {
  const modeToggle = document.getElementById('modeToggle');
  const modeIcon = document.getElementById('modeIcon');
  
  if (!modeToggle || !modeIcon) return;
  
  // 检查本地存储中的模式设置
  const savedMode = localStorage.getItem('darkMode');
  if (savedMode === 'true') {
    document.body.classList.add('dark-mode');
    modeIcon.className = 'mode-icon sun';
    modeIcon.innerHTML = '';
    modeToggle.title = '关闭夜间模式';
  } else {
    modeIcon.className = 'mode-icon moon';
    modeIcon.innerHTML = '';
    modeToggle.title = '开启夜间模式';
  }
  
  // 点击切换模式
  modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
      modeIcon.className = 'mode-icon sun';
      modeIcon.innerHTML = '';
      modeToggle.title = '关闭夜间模式';
      localStorage.setItem('darkMode', 'true');
    } else {
      modeIcon.className = 'mode-icon moon';
      modeIcon.innerHTML = '';
      modeToggle.title = '开启夜间模式';
      localStorage.setItem('darkMode', 'false');
    }
  });
}



// 初始化所有功能
function initAll() {
  console.log('开始初始化所有功能');
  initImageSlider();
  initNavHighlight();
  initBackToTop();
  initBackgroundMusic();
  initModeToggle();
  console.log('所有功能初始化完成');
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initAll);