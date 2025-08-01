document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const errorMsg = document.getElementById('error-msg');

  const loginSection = document.getElementById('login-section');
  const homeSection = document.getElementById('home-section');
  const coursesSection = document.getElementById('courses-section');

  const viewCoursesBtn = document.getElementById('view-courses');
  const backBtn = document.getElementById('back-btn');
  const courseContainer = document.getElementById('course-container');

  const courseData = [
    {
      title: 'Introduction to Programming',
      description: 'Learn the basics of programming in various languages.'
    },
    {
      title: 'Web Development Bootcamp',
      description: 'A comprehensive guide to building modern web applications.'
    },
    {
      title: 'Data Science with Python',
      description: 'Learn Python for data science and machine learning.'
    }
  ];

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (email.value === 'user@example.com' && password.value === '1234') {
      errorMsg.style.display = 'none';
      loginSection.style.display = 'none';
      homeSection.style.display = 'block';
    } else {
      errorMsg.style.display = 'block';
    }
  });

  viewCoursesBtn.addEventListener('click', () => {
    homeSection.style.display = 'none';
    coursesSection.style.display = 'block';

    courseContainer.innerHTML = '';

    courseData.forEach(course => {
      const card = document.createElement('div');
      card.className = 'course-card';
      card.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <button class="view-btn" onclick="alert('Opening ${course.title}...')">View Details</button>
      `;
      courseContainer.appendChild(card);
    });
  });

  backBtn.addEventListener('click', () => {
    coursesSection.style.display = 'none';
    homeSection.style.display = 'block';
  });
});
