$(document).ready(function() {
  const slidesData = [
    { img: 'https://i.ibb.co/qCkd9jS/img1.jpg', title: 'Switzerland', desc: 'Beautiful mountains and lakes.' },
    { img: 'https://i.ibb.co/jrRb11q/img2.jpg', title: 'Finland', desc: 'Land of a thousand lakes.' },
    { img: 'https://i.ibb.co/NSwVv8D/img3.jpg', title: 'Iceland', desc: 'Fire and ice landscapes.' },
    { img: 'https://i.ibb.co/Bq4Q0M8/img4.jpg', title: 'Australia', desc: 'Beaches, cities and kangaroos.' },
    { img: 'https://i.ibb.co/jTQfmTq/img5.jpg', title: 'Netherlands', desc: 'Windmills and tulip fields.' },
    { img: 'https://i.ibb.co/RNkk6L0/img6.jpg', title: 'Ireland', desc: 'Emerald green beauty.' }
  ];
  const $slider = $('#slider');
  slidesData.forEach(slide => {
    const $item = $(`
      <div class="item" style="background-image: url(${slide.img});">
        <div class="content">
          <div class="name">${slide.title}</div>
          <div class="des">${slide.desc}</div>
          <button>See More</button>
        </div>
      </div>
    `);
    $slider.append($item);
  });  
  $('.next').on('click', function() {
    const $first = $('.item').first();
    $slider.append($first);
  });
  $('.prev').on('click', function() {
    const $last = $('.item').last();
    $slider.prepend($last);
  });
});