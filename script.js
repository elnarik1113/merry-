const button = document.querySelector('.music-toggle');
const song = document.querySelector('#song');

const general = [
  ['IMG_3196.jpg', 'осень · рядом с тобой даже обычный день особенный'],
  ['IMG_2674.jpg', 'зима · с тобой тепло в любую погоду'],
  ['IMG_2609.jpg', 'осень · наши прогулки хочется повторять'],
  ['IMG_7949.jpg', 'осень · всё впереди, если мы вместе'],
  ['14.jpg', 'осень · твой взгляд — моё любимое место'],
  ['15.jpg', 'осень · рядом с тобой спокойно быть собой'],
  ['16.jpg', 'лето · счастье иногда выглядит именно так'],
  ['18.jpg', 'лето · пусть этот момент длится дольше'],
  ['20.jpg', 'лето · наша маленькая вселенная'],
  ['21.jpg', 'лето · ты делаешь мои дни светлее'],
  ['22.jpg', 'лето · вечер красивее, когда ты рядом'],
  ['23.jpg', 'лето · люблю наши тихие прогулки'],
  ['32.jpg', 'лето · вместе нам горы по колено'],
  ['33.jpg', 'лето · каждый наш кадр — маленькое навсегда'],
  ['34.jpg', 'лето · спасибо за каждый день рядом'],
  ['36.jpg', 'осень · даже дождливый вечер с тобой тёплый']
];

const solo = [
  ['36.jpg', 'ты — моя любимая причина улыбаться'],
  ['38.jpg', 'красивее тебя для меня никого нет'],
  ['41.jpg', 'моя самая красивая девочка'],
  ['42.jpg', 'моя нежность, моя радость, моя любовь'],
  ['43.jpg', 'моя сладкоежка и самая любимая'],
  ['фото 3.jpg', 'в каждом образе ты особенная'],
  ['фотооооооооооооооо.jpg', 'смотрю на тебя и думаю: как же мне повезло']
];

function render(target, items, alt) {
  document.querySelector(target).innerHTML = items.map(([name, caption], index) =>
    `<figure class="photo ${index % 5 === 0 ? 'photo--wide' : ''}"><img src="photos/${encodeURIComponent(name)}" alt="${alt}" loading="lazy"><figcaption>${caption}</figcaption></figure>`
  ).join('');
}

render('.memories .gallery', general, 'Наш момент');
render('#solo-gallery', solo, 'Ты — моя любимая');

let playing = false;
button.addEventListener('click', async () => {
  if (!song.src) return;
  if (playing) {
    song.pause();
    playing = false;
    button.innerHTML = '♫ <span>включить музыку</span>';
  } else {
    await song.play();
    playing = true;
    button.innerHTML = 'Ⅱ <span>пауза</span>';
  }
});
