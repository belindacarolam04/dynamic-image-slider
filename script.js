const slidesData = [
  { 
    img: 'https://i.ibb.co/qCkd9jS/img1.jpg', 
    title: 'Switzerland', 
    desc: 'Beautiful mountains and lakes.', 
    link: 'https://en.wikipedia.org/wiki/Switzerland'
  },
  { 
    img: 'https://i.ibb.co/NSwVv8D/img3.jpg', 
    title: 'Iceland', 
    desc: 'Fire and ice landscapes.', 
    link: 'https://en.wikipedia.org/wiki/Iceland'
  },
  { 
    img: 'https://i.ibb.co/Bq4Q0M8/img4.jpg', 
    title: 'Australia', 
    desc: 'Beaches, cities and kangaroos.', 
    link: 'https://en.wikipedia.org/wiki/Australia'
  },
  { 
    img: 'https://i.ibb.co/jTQfmTq/img5.jpg', 
    title: 'Netherlands', 
    desc: 'Windmills and tulip fields.', 
    link: 'https://en.wikipedia.org/wiki/Netherlands'
  },
  { 
    img: 'https://i.ibb.co/RNkk6L0/img6.jpg', 
    title: 'Ireland', 
    desc: 'Emerald green beauty.', 
    link: 'https://en.wikipedia.org/wiki/Ireland'
  }
];
const slider = document.getElementById('slider');
slidesData.forEach(slide => {
  const item = document.createElement('div');
  item.classList.add('item');
  item.style.backgroundImage = `url(${slide.img})`;
  const content = document.createElement('div');
  content.classList.add('content');
  content.innerHTML = `
    <div class="name">${slide.title}</div>
    <div class="des">${slide.desc}</div>
    <a href="${slide.link}" target="_blank"><button>See More</button></a>
  `;
  item.appendChild(content);
  slider.appendChild(item);
});
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');
next.addEventListener('click', () => {
  const items = document.querySelectorAll('.item');
  slider.appendChild(items[0]);
});
prev.addEventListener('click', () => {
  const items = document.querySelectorAll('.item');
  slider.prepend(items[items.length - 1]);
});